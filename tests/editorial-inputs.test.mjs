import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fixture, put, commit } from './editorial-fixtures.mjs';
import { validateNationalSnapshots, sha256, stableJSON, validateBody } from '../scripts/validate-national-snapshots.mjs';
import { resolveStateInputs, pinnedEntries } from '../scripts/resolve-state-inputs.mjs';

test('resolver pins source commits, retains state routes and excludes disabled pilot fetches', async () => {
  const f = await fixture({ enabled: false }); delete f.sources['west-bengal'];
  const lock = await f.resolve(); assert.equal(lock.sources.length, 2); assert.equal(lock.approvals.length, 0);
  assert.match(lock.sources[0].commit, /^[a-f0-9]{40}$/);
  const source = await readFile(path.join(f.root, '.editorial-build/content/news/legacy-story/index.md'), 'utf8');
  assert.match(source, /"states": \[\s*"karnataka"/); assert.doesNotMatch(source, /featureinhomepage/);
  assert.throws(() => pinnedEntries(f.sources.karnataka, 'c'.repeat(40)), /changed pinned/);
  await assert.rejects(f.resolve(), /EEXIST/);
});

test('missing source, file collisions and state routing overrides fail the build', async () => {
  const f = await fixture();
  await assert.rejects(resolveStateInputs({ siteRoot: f.root, output: path.join(f.root, '.editorial-build-missing'), stateDirectories: {}, assetReader: f.assetReader }), /Missing pinned/);
  await put(f.root, 'content/news/legacy-story/index.md', '{"title":"Main owns this path"}');
  await assert.rejects(f.resolve(), /collision/);
  const g = await fixture();
  await put(g.sources.karnataka, 'content/news/legacy-story/index.md', '---\ntitle: State\nurl: /articles/main-story/\n---\n\nHijack'); commit(g.sources.karnataka);
  await assert.rejects(g.resolve(), /cannot control build routing/);
});

test('snapshot validation rejects missing files, hash changes, unsafe mappings, corrupt bytes and draft/future records', async () => {
  const f = await fixture();
  const entry = Object.values(f.manifest.items)[0], snapshot = f.snapshots[0];
  await put(f.root, entry.snapshotPath, stableJSON({ ...snapshot, record: { ...snapshot.record, title: 'Changed' } }));
  await assert.rejects(validateNationalSnapshots(f.root, { assetReader: f.assetReader }), /hash mismatch/);
  for (const change of [s => { s.record.draft = true; }, s => { s.record.date = '2099-01-01T00:00:00Z'; }, s => { s.capturedAssets[0].key = '../private'; }, s => { s.record.body = '<script>bad</script>'; }]) {
    const s = structuredClone(snapshot); change(s); const hash = sha256(stableJSON(s)); entry.approval.snapshotSha256 = hash; entry.snapshotPath = `data/approved-state-snapshots/west-bengal/articles/science-item/${hash}.json`;
    await put(f.root, entry.snapshotPath, stableJSON(s)); await put(f.root, 'data/national-approvals.json', JSON.stringify(f.manifest));
    await assert.rejects(validateNationalSnapshots(f.root, { assetReader: f.assetReader }));
  }
  const g = await fixture();
  await assert.rejects(validateNationalSnapshots(g.root, { assetReader: async () => Buffer.from('bad') }), /checksum/);
  await assert.rejects(validateNationalSnapshots(g.root), /verified capture storage/);
  const missing = Object.values(g.manifest.items)[0]; missing.snapshotPath = missing.snapshotPath.replace(missing.approval.snapshotSha256, 'e'.repeat(64)); missing.approval.snapshotSha256 = 'e'.repeat(64);
  await put(g.root, 'data/national-approvals.json', JSON.stringify(g.manifest));
  await assert.rejects(validateNationalSnapshots(g.root, { assetReader: g.assetReader }), /ENOENT/);
  for (const body of ['[x](javascript:alert(1))', '![x](https://outside.test/image.png)', '{{< embed >}}']) assert.throws(() => validateBody({ body, assets: [] }));
});

test('state inputs reject special Git modes and non-Markdown page injection through resource files', async () => {
  const f = await fixture({ enabled: false }); const source = f.sources.karnataka;
  await put(source, 'content/news/rogue.html', '<h1>Unreviewed injected page</h1>'); commit(source);
  assert.throws(() => pinnedEntries(source), /Unsupported state bundle resource/);
  execFileSync('git', ['-C', source, 'rm', '-q', 'content/news/rogue.html']); commit(source);
  const blob = execFileSync('git', ['-C', source, 'rev-parse', 'HEAD:README.md']).toString().trim();
  execFileSync('git', ['-C', source, 'update-index', '--add', '--cacheinfo', `120000,${blob},content/news/linked`]);
  execFileSync('git', ['-C', source, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'Unsafe fixture']);
  assert.throws(() => pinnedEntries(source), /Unsafe state Git entry/);
});

test('legacy import fails closed on script tags and Hugo directives and retains safe state routes', async () => {
  const f = await fixture({ enabled: false });
  const name = 'content/news/legacy-story/index.md';
  const metadata = '---\ntitle: Legacy state story\ndate: 2026-01-01T00:00:00Z\n---\n\n';
  for (const [index, body] of ['<script src="https://cdn.jsdelivr.net/npm/untrusted/index.js"></script>', '{{< img src="https://untrusted.invalid" >}}'].entries()) {
    await put(f.sources.karnataka, name, metadata + body); commit(f.sources.karnataka);
    await assert.rejects(f.resolve(`.editorial-build-unsafe-${index}`), /Unsupported legacy state markup/);
  }
  await put(f.sources.karnataka, name, metadata + '**Ordinary Markdown** and [reference](https://example.org).'); commit(f.sources.karnataka);
  await f.resolve('.editorial-build-safe'); await f.build('.editorial-build-safe');
  const html = await f.read('news/legacy-story/index.html', '.editorial-build-safe');
  assert.match(html, /<strong>Ordinary Markdown<\/strong>/);
  assert.doesNotMatch(html, /untrusted\/index\.js/);
});
