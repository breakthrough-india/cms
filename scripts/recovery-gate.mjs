import { createHash } from 'node:crypto';
import { lstat, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifyPublicArtifact } from './public-artifact.mjs';
import { json as strictJSON, validateManifest } from './validate-national-snapshots.mjs';
import { validateRegistry } from './editorial/record-schema.mjs';

const hex = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const numberId = value => typeof value === 'string' && /^[1-9]\d{0,18}$/.test(value) && Number.isSafeInteger(Number(value));
const sourceSha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const tagFor = (runId, artifactId) => `approved-public-${runId}-${artifactId}`;

async function regularBytes(file, limit = 8 * 1048576) {
  const stat = await lstat(file);
  if (!stat.isFile() || stat.isSymbolicLink() || stat.size > limit) throw new Error('Invalid recovery file.');
  return readFile(file);
}
async function json(file) { return strictJSON(await regularBytes(file)); }

export async function inspectCandidate(root, currentManifest) {
  const inventoryBytes = await regularBytes(path.join(root, '.editorial-build/public-artifact.json'));
  const lockBytes = await regularBytes(path.join(root, '.editorial-build/inputs.lock.json'));
  const currentBytes = await regularBytes(currentManifest);
  const registryBytes = await regularBytes(path.join(path.dirname(currentManifest), 'chapters.json'));
  const inventory = strictJSON(inventoryBytes), lock = strictJSON(lockBytes), current = strictJSON(currentBytes);
  const registry = validateRegistry(strictJSON(registryBytes));
  validateManifest(current, registry);
  if (inventory?.schema_version !== 1 || lock?.schema_version !== 1 ||
      !hex(lock.nationalManifestSha256) || lock.nationalManifestSha256 !== sha(currentBytes) ||
      !hex(lock.registrySha256) || lock.registrySha256 !== sha(registryBytes)) {
    throw new Error('Recovery approval manifest is stale or invalid.');
  }
  await verifyPublicArtifact(path.join(root, 'public'), inventory);
  return { nationalManifestSha256: sha(currentBytes), inventorySha256: sha(inventoryBytes), inputLockSha256: sha(lockBytes) };
}

export async function candidate(root, currentManifest, source, runId, artifactId, receiptFile) {
  if (!sourceSha(source) || !numberId(runId) || !numberId(artifactId)) throw new Error('Invalid recovery provenance.');
  const checks = await inspectCandidate(root, currentManifest);
  const receipt = { schema_version: 1, tag: tagFor(runId, artifactId), sourceSha: source,
    sourceRunId: runId, sourceArtifactId: artifactId, ...checks };
  await writeFile(receiptFile, JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' });
  return receipt;
}

export async function seal(archive, receiptFile) {
  const receipt = await json(receiptFile);
  if (receipt?.schema_version !== 1 || !sourceSha(receipt.sourceSha) || !numberId(receipt.sourceRunId) ||
      !numberId(receipt.sourceArtifactId) || receipt.tag !== tagFor(receipt.sourceRunId, receipt.sourceArtifactId) ||
      !hex(receipt.nationalManifestSha256) || !hex(receipt.inventorySha256) || !hex(receipt.inputLockSha256) ||
      Object.hasOwn(receipt, 'archiveSha256')) throw new Error('Invalid recovery receipt.');
  const bytes = await regularBytes(archive, 1024 * 1048576);
  receipt.archiveSha256 = sha(bytes);
  await writeFile(receiptFile, JSON.stringify(receipt, null, 2) + '\n');
  return receipt;
}

export async function restore(root, currentManifest, receiptFile, archive, expectedTag, expectedDigest) {
  const receipt = await json(receiptFile);
  if (!/^approved-public-[1-9]\d{0,18}-[1-9]\d{0,18}$/.test(expectedTag) || !hex(expectedDigest) ||
      receipt?.schema_version !== 1 || receipt.tag !== expectedTag || receipt.archiveSha256 !== expectedDigest ||
      !sourceSha(receipt.sourceSha) || !numberId(receipt.sourceRunId) || !numberId(receipt.sourceArtifactId) ||
      receipt.tag !== tagFor(receipt.sourceRunId, receipt.sourceArtifactId)) throw new Error('Recovery receipt does not match the selection.');
  if (sha(await regularBytes(archive, 1024 * 1048576)) !== expectedDigest) throw new Error('Recovery archive digest mismatch.');
  const checks = await inspectCandidate(root, currentManifest);
  for (const [key, value] of Object.entries(checks)) if (receipt[key] !== value) throw new Error('Recovery receipt does not match the files.');
  return receipt;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [mode, ...args] = process.argv.slice(2);
    if (mode === 'candidate' && args.length === 6) {
      const receipt = await candidate(...args);
      console.log(`Recovery candidate verified: ${receipt.tag}`);
    } else if (mode === 'seal' && args.length === 2) {
      const receipt = await seal(...args);
      console.log(`Recovery archive sealed: ${receipt.archiveSha256}`);
    } else if (mode === 'restore' && args.length === 6) {
      const receipt = await restore(...args);
      console.log(`Recovery selection verified: ${receipt.tag}`);
    } else throw new Error('Use candidate ROOT CURRENT_MANIFEST SOURCE_SHA RUN_ID ARTIFACT_ID RECEIPT | seal ARCHIVE RECEIPT | restore ROOT CURRENT_MANIFEST RECEIPT ARCHIVE TAG SHA256.');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
