// A rejection boundary, not an HTML sanitizer. Never partially strip markup and
// then pass the remainder to Hugo, where it could acquire executable meaning.
export function validateLegacyBody(body) {
  if (typeof body !== 'string' || body.includes('<') || body.includes('{{')) {
    throw new Error('Unsupported legacy state markup. Use ordinary Markdown, escaped text and Markdown links; raw HTML and Hugo directives are not allowed.');
  }
}
