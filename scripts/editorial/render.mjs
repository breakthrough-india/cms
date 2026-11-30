// Deliberately limited Markdown, matching the portal preview's headings, lists,
// bold and explicit links. Escape first; never pass source HTML to Hugo's renderer.
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function renderBody(body, assets = new Map()) {
  function inline(text) {
    const pattern = /(!?)\[([^\]]*)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
    let html = '', start = 0;
    for (const m of text.matchAll(pattern)) {
      html += esc(text.slice(start, m.index));
      if (m[4]) html += `<strong>${esc(m[4])}</strong>`;
      else if (m[1]) {
        const asset = assets.get(m[3]);
        if (!asset) throw new Error('Image lacks a verified local capture.');
        html += `<img src="${esc(asset)}" alt="${esc(m[2])}" loading="lazy" decoding="async">`;
      } else {
        let allowed = /^#[A-Za-z0-9_-]+$/.test(m[3]);
        try { const u = new URL(m[3]); allowed ||= u.protocol === 'https:' && !u.username && !u.password; } catch { /* Render unsupported links as text. */ }
        html += allowed ? `<a href="${esc(m[3])}" rel="noopener noreferrer">${esc(m[2])}</a>` : esc(m[0]);
      }
      start = m.index + m[0].length;
    }
    return html + esc(text.slice(start));
  }
  return body.split('\n').map(line => {
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) { const level = Math.min(heading[1].length + 2, 6); return `<h${level}>${inline(heading[2])}</h${level}>`; }
    if (/^[-*] /.test(line)) return `<ul><li>${inline(line.slice(2))}</li></ul>`;
    return line ? `<p>${inline(line)}</p>` : '';
  }).join('\n');
}
