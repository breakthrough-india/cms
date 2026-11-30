import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fixture, put, commit } from './editorial-fixtures.mjs';
import { execFileSync } from 'node:child_process';

test('Hugo national surfaces render approved A while state pages retain latest B', async () => {
  const f = await fixture(); let assetReads = 0; const readAsset = f.assetReader;
  f.assetReader = async asset => { assetReads++; return readAsset(asset); };
  const lock = await f.resolve(); assert.equal(lock.approvals.length, 3); assert.equal(assetReads, 2); await f.build();
  assert.equal((await readdir(path.join(f.root, '.editorial-build/public/editorial-assets'))).length, 2);
  for (const name of ['index.html', 'articles/index.html', 'news/index.html', 'events/index.html', 'index.xml', 'articles/index.xml', 'news/index.xml']) {
    const output = await f.read(name); assert.match(output, /Approved A/); assert.doesNotMatch(output, /Latest B|Legacy state selected/);
    assert.match(output, /approved-states/);
  }
  const search = await f.read('index.json'); assert.match(search, /Approved A body/); assert.doesNotMatch(search, /Latest B|Legacy state selected/);
  const state = await f.read('states/west-bengal/index.html'); assert.match(state, /Latest B/); assert.doesNotMatch(state, /Approved A/);
  assert.match(await f.read('states/west-bengal/index.xml'), /Latest B/);
  const legacy = await f.read('states/karnataka/index.html'); assert.match(legacy, /Legacy state selected/);
  const taxonomy = await f.read('tags/science/index.html'); assert.doesNotMatch(taxonomy, /Legacy state selected/);
  assert.doesNotMatch(await f.read('articles/main-story/index.html'), /Latest B|Legacy state selected/);
  const approved = await f.read('approved-states/west-bengal/articles/science-item/index.html');
  assert.match(approved, /Approved A body/); assert.doesNotMatch(approved, /Latest B|<script>bad/); assert.match(approved, /download/);
  for (const asset of f.snapshots[0].capturedAssets) {
    const file = `${asset.sha256}.${asset.extension}`;
    assert.match(approved, new RegExp(file));
    const actual = await readFile(path.join(f.root, '.editorial-build/public/editorial-assets', file));
    assert.deepEqual(actual, f.bytes[asset.extension]);
  }
  assert.match(approved, /\/cms\/editorial-assets\//);
  execFileSync('git', ['-C', f.sources['west-bengal'], 'rm', '-qr', 'content']); commit(f.sources['west-bengal']);
  await f.resolve('.editorial-build-deleted-source'); await f.build('.editorial-build-deleted-source');
  assert.match(await f.read('approved-states/west-bengal/articles/science-item/index.html', '.editorial-build-deleted-source'), /Approved A body/);
  assert.doesNotMatch(await f.read('states/west-bengal/index.html', '.editorial-build-deleted-source'), /Latest B/);
});

test('placements and withdrawal remove national outputs without changing state pages or old snapshot data', async () => {
  const f = await fixture({ assets: false });
  for (const entry of Object.values(f.manifest.items)) entry.approval.placements = ['national-list'];
  await put(f.root, 'data/national-approvals.json', JSON.stringify(f.manifest)); await f.resolve(); await f.build();
  assert.doesNotMatch(await f.read('index.html'), /Approved A/); assert.match(await f.read('articles/index.html'), /Approved A/);
  for (const entry of Object.values(f.manifest.items)) { entry.approval.status = 'withdrawn'; entry.withdrawal = { reviewerId: 101, withdrawnAt: '2026-01-03T00:00:00Z', reason: 'Review requested' }; }
  await put(f.root, 'data/national-approvals.json', JSON.stringify(f.manifest));
  await f.resolve('.editorial-build-withdrawn'); await f.build('.editorial-build-withdrawn');
  for (const name of ['index.html', 'index.json', 'index.xml', 'articles/index.html']) assert.doesNotMatch(await f.read(name, '.editorial-build-withdrawn'), /Approved A|Latest B|Legacy state selected/);
  await assert.rejects(stat(path.join(f.root, '.editorial-build-withdrawn/public/approved-states/west-bengal/articles/science-item/index.html')), /ENOENT/);
  assert.match(await f.read('states/west-bengal/index.html', '.editorial-build-withdrawn'), /Latest B/);
  await stat(path.join(f.root, Object.values(f.manifest.items)[0].snapshotPath));
});
