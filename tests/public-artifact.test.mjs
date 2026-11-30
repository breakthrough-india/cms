import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { publicInventory, verifyPublicArtifact } from '../scripts/public-artifact.mjs';

test('public inventory detects changed/missing/extra bytes and requires a homepage', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'cms-public-artifact-'));
  await assert.rejects(publicInventory(root), /homepage/);
  await writeFile(path.join(root, 'index.html'), '<h1>Approved fixture</h1>');
  const manifest = await publicInventory(root);
  await verifyPublicArtifact(root, manifest);
  await writeFile(path.join(root, 'index.html'), '<h1>Changed fixture</h1>');
  await assert.rejects(verifyPublicArtifact(root, manifest), /verification failed/);
  await writeFile(path.join(root, 'index.html'), '<h1>Approved fixture</h1>');
  await writeFile(path.join(root, 'extra.txt'), 'unexpected');
  await assert.rejects(verifyPublicArtifact(root, manifest), /verification failed/);
  const missing = structuredClone(manifest); missing.files.push({ path: 'missing', bytes: 1, sha256: 'a'.repeat(64) });
  await assert.rejects(verifyPublicArtifact(root, missing), /verification failed/);
});
