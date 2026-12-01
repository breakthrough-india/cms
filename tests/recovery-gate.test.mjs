import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { publicInventory } from '../scripts/public-artifact.mjs';
import { candidate, seal, restore } from '../scripts/recovery-gate.mjs';

const sha = value => createHash('sha256').update(value).digest('hex');

test('recovery refuses changed public bytes, stale approval manifest and wrong selection', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'cms-recovery-gate-'));
  await mkdir(path.join(root, 'public'));
  await mkdir(path.join(root, '.editorial-build'));
  const current = path.join(root, 'current.json');
  const approval = '{"schema_version":1,"items":{}}\n';
  await writeFile(current, approval);
  const registryFile = path.join(root, 'chapters.json');
  const registry = JSON.stringify({ schema_version: 1, mainRepository: 'breakthrough-india/cms', chapters: [{ slug: 'west-bengal', name: 'West Bengal', repository: 'breakthrough-india/cms-west-bengal', enabled: false, collections: ['articles', 'news', 'events'], editorOrigin: 'https://pilot-disabled.invalid' }] }) + '\n';
  await writeFile(registryFile, registry);
  await writeFile(path.join(root, 'public/index.html'), '<h1>Approved A</h1>');
  await writeFile(path.join(root, '.editorial-build/public-artifact.json'), JSON.stringify(await publicInventory(path.join(root, 'public'))) + '\n');
  await writeFile(path.join(root, '.editorial-build/inputs.lock.json'), JSON.stringify({ schema_version: 1, registrySha256: sha(registry), nationalManifestSha256: sha(approval), approvals: [] }) + '\n');
  const receiptFile = path.join(root, 'receipt.json');
  const archive = path.join(root, 'archive.tar.gz');
  await candidate(root, current, 'a'.repeat(40), '123', '456', receiptFile);
  await writeFile(archive, 'archive fixture');
  const receipt = await seal(archive, receiptFile);
  assert.equal(receipt.tag, 'approved-public-123-456');
  await restore(root, current, receiptFile, archive, receipt.tag, receipt.archiveSha256);
  await assert.rejects(restore(root, current, receiptFile, archive, receipt.tag, 'b'.repeat(64)), /receipt/);
  await assert.rejects(candidate(root, current, 'short', '1', '2', path.join(root, 'other.json')), /provenance/);
  await writeFile(path.join(root, 'public/index.html'), '<h1>Changed</h1>');
  await assert.rejects(restore(root, current, receiptFile, archive, receipt.tag, receipt.archiveSha256), /verification failed/);
  await writeFile(path.join(root, 'public/index.html'), '<h1>Approved A</h1>');
  await writeFile(registryFile, registry.replace('pilot-disabled.invalid', 'pilot-changed.invalid'));
  await assert.rejects(restore(root, current, receiptFile, archive, receipt.tag, receipt.archiveSha256), /stale/);
  await writeFile(registryFile, registry);
  const hash = 'c'.repeat(64);
  await writeFile(current, JSON.stringify({ schema_version: 1, items: {
    'west-bengal/articles/fixture': { approval: { state: 'west-bengal', collection: 'articles', id: 'fixture',
      sourceCommit: 'a'.repeat(40), sourceBlobSha: 'b'.repeat(40), snapshotSha256: hash,
      reviewerId: 1, approvedAt: '2026-12-01T00:00:00Z', placements: ['national-list'], status: 'withdrawn' },
    snapshotPath: `data/approved-state-snapshots/west-bengal/articles/fixture/${hash}.json`,
    withdrawal: { reviewerId: 1, withdrawnAt: '2026-12-01T01:00:00Z', reason: 'Test withdrawal' } },
  } }) + '\n');
  await assert.rejects(restore(root, current, receiptFile, archive, receipt.tag, receipt.archiveSha256), /stale/);
  assert.equal((await readFile(receiptFile, 'utf8')).includes('archiveSha256'), true);
});
