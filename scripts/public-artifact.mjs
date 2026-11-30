import { createHash } from 'node:crypto';
import { lstat, readdir, readFile, writeFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export async function publicInventory(directory) {
  const root = path.resolve(directory);
  const resolved = await realpath(root);
  if ((process.platform === 'win32' ? resolved.toLowerCase() !== root.toLowerCase() : resolved !== root) || !(await lstat(root)).isDirectory()) throw new Error('Use a plain public build directory.');
  const files = []; let bytes = 0;
  async function walk(relative = '') {
    for (const entry of await readdir(path.join(root, relative), { withFileTypes: true })) {
      const name = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isSymbolicLink() || /[\x00-\x1f\\]/.test(name)) throw new Error('Unsafe artifact entry.');
      if (entry.isDirectory()) await walk(name);
      else if (entry.isFile()) {
        const file = path.join(root, name), stat = await lstat(file);
        bytes += stat.size;
        if (stat.size > 100 * 1048576 || bytes > 512 * 1048576 || files.length >= 20000) throw new Error('Artifact exceeds supported bounds.');
        const data = await readFile(file);
        if (data.length !== stat.size) throw new Error('Artifact changed during inventory.');
        files.push({ path: name, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') });
      } else throw new Error('Unsupported artifact entry.');
    }
  }
  await walk(); files.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  if (!files.some(f => f.path === 'index.html')) throw new Error('Artifact has no homepage.');
  return { schema_version: 1, files, bytes };
}
export async function verifyPublicArtifact(directory, manifest) {
  const actual = await publicInventory(directory);
  if (JSON.stringify(actual) !== JSON.stringify(manifest)) throw new Error('Public artifact verification failed.');
  return actual;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [mode, directory, manifest, ...extra] = process.argv.slice(2);
    if (!['create', 'verify'].includes(mode) || !directory || !manifest || extra.length) throw new Error('Use create|verify PUBLIC_DIRECTORY MANIFEST_FILE.');
    const root = path.resolve(directory), output = path.resolve(manifest);
    if (output === root || output.startsWith(root + path.sep)) throw new Error('Store the inventory outside the public tree.');
    if (mode === 'create') await writeFile(output, JSON.stringify(await publicInventory(root), null, 2) + '\n', { flag: 'wx' });
    else {
      const stat = await lstat(output);
      if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 8 * 1048576) throw new Error('Invalid artifact inventory.');
      await verifyPublicArtifact(root, JSON.parse(await readFile(output, 'utf8')));
    }
    console.log(`Public artifact ${mode} passed. Deployment/restore acceptance is separate.`);
  } catch { console.error('Public artifact check failed. Preserve the last verified deployment.'); process.exitCode = 1; }
}
