// Versioned editorial-v1 contract copy; reconcile with cms-backend when changing.
class EditorialError extends Error { constructor(status, code, message) { super(message); this.status = status; this.code = code; } }

// Validate nesting and duplicate decoded object keys before using JSON.parse.
// Prefix mode also identifies the end of canonical Hugo JSON front matter.
function parseStrictJSON(source, prefix = false) {
  let i = 0;
  const fail = () => { throw new EditorialError(400, 'INVALID_REQUEST', 'Invalid or duplicate-key JSON.'); };
  const ws = () => { while (/\s/.test(source[i] || '') && i < source.length) i++; };
  function string() {
    const start = i++;
    while (i < source.length) {
      if (source[i] === '\\') { i += 2; continue; }
      if (source[i++] === '"') { try { return JSON.parse(source.slice(start, i)); } catch { fail(); } }
    }
    fail();
  }
  function value(depth) {
    if (depth > 32) fail();
    ws();
    if (source[i] === '"') { string(); return; }
    if (source[i] === '{' || source[i] === '[') {
      const object = source[i++] === '{'; const end = object ? '}' : ']'; const keys = new Set();
      ws(); if (source[i] === end) { i++; return; }
      while (i < source.length) {
        if (object) {
          ws(); if (source[i] !== '"') fail();
          const key = string(); if (keys.has(key)) fail(); keys.add(key);
          ws(); if (source[i++] !== ':') fail();
        }
        value(depth + 1); ws();
        if (source[i] === end) { i++; return; }
        if (source[i++] !== ',') fail();
      }
      fail();
    }
    const start = i;
    while (i < source.length && !/[\s,}\]]/.test(source[i])) i++;
    if (start === i) fail();
    try { const parsed = JSON.parse(source.slice(start, i)); if (typeof parsed === 'number' && !Number.isFinite(parsed)) fail(); }
    catch { fail(); }
  }
  value(0); const end = i; ws(); if (!prefix && i !== source.length) fail();
  try { return { value: JSON.parse(source.slice(0, end)), end }; } catch { fail(); }
}

async function boundedText(stream, maximum) {
  const reader = stream?.getReader(); if (!reader) return '';
  const decoder = new TextDecoder('utf-8', { fatal: true }); let text = ''; let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read(); if (done) break;
      size += value.byteLength;
      if (size > maximum) throw new EditorialError(413, 'CONTENT_TOO_LARGE', 'Content exceeds the allowed size.');
      text += decoder.decode(value, { stream: true });
    }
    return text + decoder.decode();
  } catch (error) {
    await reader.cancel().catch(() => {});
    if (error instanceof EditorialError) throw error;
    throw new EditorialError(400, 'INVALID_REQUEST', 'Invalid UTF-8 content.');
  } finally { reader.releaseLock(); }
}
export { parseStrictJSON, boundedText };
