export function sanitizeFilename(value, maxLength = 160) {
  return String(value)
    .replace(/^https?:\/\//i, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, maxLength) || 'file';
}
