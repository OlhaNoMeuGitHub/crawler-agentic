export function normalizeUrl(rawUrl, baseUrl) {
  try {
    if (!rawUrl) return null;

    const trimmed = String(rawUrl).trim();

    if (
      trimmed.startsWith('#') ||
      trimmed.startsWith('mailto:') ||
      trimmed.startsWith('tel:') ||
      trimmed.startsWith('javascript:')
    ) {
      return null;
    }

    const url = new URL(trimmed, baseUrl);

    if (!['http:', 'https:'].includes(url.protocol)) return null;

    url.hash = '';

    return url.toString();
  } catch {
    return null;
  }
}

export function getHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}
