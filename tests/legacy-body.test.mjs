import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateLegacyBody } from '../scripts/editorial/legacy-body.mjs';

test('legacy state bodies reject HTML, autolinks and Hugo directives without echoing content', () => {
  for (const body of ['<script src="https://cdn.jsdelivr.net/npm/untrusted/index.js"></script>', '<img src=x onerror=alert(1)>', '<iframe srcdoc="bad">', '{{< img src="x" >}}', '{{% include "x" %}}', '```html\n<script>bad</script>\n```', '<https://example.org>']) {
    assert.throws(() => validateLegacyBody(body), error => /Unsupported legacy state markup/.test(error.message) && !error.message.includes(body));
  }
});
test('ordinary legacy Markdown, escaped examples and main renderer defenses remain compatible', async () => {
  assert.doesNotThrow(() => validateLegacyBody('# Science\n\n> Quotation\n\n**Bold** [Reference](https://example.org)\n\n![Cover](cover.png)\n\n2 &lt; 3'));
  const config = await readFile(new URL('../hugo.toml', import.meta.url), 'utf8');
  const head = await readFile(new URL('../layouts/partials/head.html', import.meta.url), 'utf8');
  assert.match(config, /\[markup.goldmark.renderer\]\s*unsafe = false/);
  assert.match(head, /script-src 'self' https:\/\/cdn\.jsdelivr\.net\/npm\/fuse\.js@7\.0\.0\/dist\/fuse\.min\.js;/);
});
