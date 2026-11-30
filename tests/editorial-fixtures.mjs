import { mkdtemp, mkdir, writeFile, cp, readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { sha256, stableJSON } from '../scripts/validate-national-snapshots.mjs';
const cms = fileURLToPath(new URL('../', import.meta.url));
export async function put(root, name, content) { const target = path.join(root, name); await mkdir(path.dirname(target), { recursive: true }); await writeFile(target, content); }
export function commit(root) { execFileSync('git', ['-C', root, 'add', '.'], { windowsHide: true }); execFileSync('git', ['-C', root, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'Fixture revision'], { windowsHide: true }); return execFileSync('git', ['-C', root, 'rev-parse', 'HEAD']).toString().trim(); }
export async function fixture({ enabled = true, assets = true } = {}) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'cms-editorial-test-'));
  for (const directory of ['layouts', 'assets', 'i18n', 'static', 'data']) await cp(path.join(cms, directory), path.join(root, directory), { recursive: true });
  await cp(path.join(cms, 'hugo.toml'), path.join(root, 'hugo.toml'));
  for (const collection of ['articles', 'news', 'events', 'states']) await put(root, `content/${collection}/_index.md`, JSON.stringify({ title: collection }));
  await put(root, 'content/articles/main-story/index.md', JSON.stringify({ title: 'Main national story', date: '2026-01-01T00:00:00Z', tags: ['science'] }) + '\n\nMain content.');
  const registry = { schema_version: 1, mainRepository: 'example/main', chapters: [{ slug: 'west-bengal', name: 'West Bengal', repository: 'example/west-bengal', enabled, editorOrigin: 'https://disabled.invalid', collections: ['articles', 'news', 'events'] }] };
  await put(root, 'data/chapters.json', JSON.stringify(registry));
  const sources = {};
  for (const state of ['karnataka', 'kerala', 'west-bengal']) {
    const directory = path.join(root, `source-${state}`); await mkdir(directory);
    execFileSync('git', ['init', '-q', '-b', 'main', directory], { windowsHide: true });
    execFileSync('git', ['-C', directory, 'config', 'core.autocrlf', 'false'], { windowsHide: true });
    execFileSync('git', ['-C', directory, 'remote', 'add', 'origin', `https://github.com/${state === 'west-bengal' ? 'example/west-bengal' : `breakthrough-india/cms-${state}`}.git`], { windowsHide: true });
    await put(directory, 'README.md', 'Test source'); sources[state] = directory;
  }
  const bytes = { png: Buffer.from([137,80,78,71,13,10,26,10,0,0,0,0]), pdf: Buffer.from('%PDF-1.7\nApproved A document') };
  const record = { id: 'science-item', state: 'west-bengal', collection: 'articles', title: 'Approved A article', description: 'Reviewed science', body: '## Approved A body\n\n**Science** [Reference](https://example.org/?a=1&b=2)' + (assets ? '\n![Approved image](cover.png)' : ''), draft: false, date: '2026-01-01T00:00:00Z', lastmod: '2026-01-01T00:00:00Z', languages: ['en'], assets: assets ? [{ id: 'science-cover', path: 'cover.png', kind: 'image' }, { id: 'science-paper', path: 'paper.pdf', kind: 'pdf' }] : [] };
  const capturedAssets = record.assets.map(ref => { const extension = ref.kind === 'pdf' ? 'pdf' : 'png', b = bytes[extension], hash = sha256(b); return { ...ref, sha256: hash, bytes: b.length, extension, mediaType: extension === 'pdf' ? 'application/pdf' : 'image/png', key: `editorial-pilot/approved-assets/${hash}.${extension}` }; }).map(({ kind, ...rest }) => rest);
  const manifest = { schema_version: 1, items: {} }, snapshots = [];
  for (const collection of ['articles', 'news', 'events']) {
    const r = { ...record, collection, title: `Approved A ${collection}`, ...(collection === 'events' ? { event: { startsAt: '2026-12-25T10:00:00Z', location: 'Science hall', registrationEnabled: false } } : {}) };
    const snapshot = { schema_version: 1, state: r.state, collection, id: r.id, sourceCommit: 'a'.repeat(40), sourceBlobSha: 'b'.repeat(40), record: r, capturedAssets };
    const hash = sha256(stableJSON(snapshot)), key = `west-bengal/${collection}/science-item`, snapshotPath = `data/approved-state-snapshots/${key}/${hash}.json`;
    const approval = { state: r.state, collection, id: r.id, sourceCommit: snapshot.sourceCommit, sourceBlobSha: snapshot.sourceBlobSha, snapshotSha256: hash, reviewerId: 101, approvedAt: '2026-01-02T00:00:00Z', placements: ['homepage', 'national-list'], status: 'approved' };
    manifest.items[key] = { approval, snapshotPath }; await put(root, snapshotPath, stableJSON(snapshot)); snapshots.push(snapshot);
    const { body, ...metadata } = { ...r, title: `Latest B ${collection}`, body: 'Latest B edited text', assets: [] };
    await put(sources['west-bengal'], `content/${collection}/science-item/index.md`, JSON.stringify({ schema_version: 1, ...metadata }) + '\n\n' + body);
  }
  await put(sources.karnataka, 'content/news/legacy-story/index.md', '---\ntitle: Legacy state selected story\ndate: 2026-01-01T00:00:00Z\nstates: [kerala]\nfeatureinhomepage: true\ntags: [science]\n---\n\nUnreviewed legacy state story');
  for (const source of Object.values(sources)) commit(source);
  await put(root, 'data/national-approvals.json', JSON.stringify(manifest));
  return { root, sources, manifest, registry, snapshots, bytes, assetReader: async a => bytes[a.extension], async resolve(name = '.editorial-build') { const { resolveStateInputs } = await import('../scripts/resolve-state-inputs.mjs'); return resolveStateInputs({ siteRoot: root, stateDirectories: sources, output: path.join(root, name), assetReader: this.assetReader }); }, async build(name = '.editorial-build') { execFileSync('hugo', ['--source', root, '--config', `hugo.toml,${name}/hugo.json`, '--destination', `${name}/public`, '--baseURL', 'https://example.test/cms/', '--minify'], { windowsHide: true, stdio: 'pipe' }); }, async read(name, build = '.editorial-build') { return readFile(path.join(root, build, 'public', name), 'utf8'); } };
}
