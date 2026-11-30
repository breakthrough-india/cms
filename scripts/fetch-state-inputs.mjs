import { execFileSync } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateRegistry } from './editorial/record-schema.mjs';
import { json, safeRead } from './validate-national-snapshots.mjs';
import { LEGACY_SOURCES } from './resolve-state-inputs.mjs';

export async function fetchStateInputs(siteRoot, destination) {
  const registry = validateRegistry(json(await safeRead(siteRoot, 'data/chapters.json')));
  const sources = [...LEGACY_SOURCES, ...registry.chapters.filter(c => c.enabled)];
  const states = new Set(), repositories = new Set([registry.mainRepository.toLowerCase()]);
  for (const source of sources) {
    if (states.has(source.slug) || repositories.has(source.repository.toLowerCase())) throw new Error('Duplicate source state/repository.');
    states.add(source.slug); repositories.add(source.repository.toLowerCase());
  }
  destination = path.resolve(destination);
  if (!destination.startsWith(path.resolve(siteRoot) + path.sep)) throw new Error('State checkout root must be inside the site.');
  await mkdir(destination); // Never reuse a previous checkout after a failed fetch.
  for (const source of sources) execFileSync('git', ['-c', 'credential.helper=', 'clone', '--depth=1', '--single-branch', '--branch', 'main', '--no-checkout', `https://github.com/${source.repository}.git`, path.join(destination, `state-${source.slug}`)], { windowsHide: true, stdio: 'inherit', timeout: 60000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } });
  return sources;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { await fetchStateInputs(process.cwd(), process.argv[2] || 'state-repos'); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
