import { getHostname } from '../utils/normalizeUrl.js';

const DEFAULT_BLOCKED_EXTENSIONS = [
  '.jpg',
  '.jpeg',
  '.png',
  '.gif',
  '.webp',
  '.svg',
  '.ico',
  '.css',
  '.js',
  '.zip',
  '.rar',
  '.7z',
  '.mp3',
  '.mp4',
  '.avi',
  '.mov',
  '.pdf'
];

export function shouldEnqueueUrl(url, siteConfig) {
  try {
    const parsed = new URL(url);
    const hostname = getHostname(url);

    if (!['http:', 'https:'].includes(parsed.protocol)) return false;

    if (Array.isArray(siteConfig.allowedDomains) && siteConfig.allowedDomains.length > 0) {
      if (!siteConfig.allowedDomains.includes(hostname)) return false;
    }

    const blockedExtensions = siteConfig.blockedExtensions || DEFAULT_BLOCKED_EXTENSIONS;
    const pathname = parsed.pathname.toLowerCase();

    if (blockedExtensions.some((extension) => pathname.endsWith(extension))) {
      return false;
    }

    if (Array.isArray(siteConfig.allowedPathPrefixes) && siteConfig.allowedPathPrefixes.length > 0) {
      const allowedByPath = siteConfig.allowedPathPrefixes.some((prefix) => parsed.pathname.startsWith(prefix));
      if (!allowedByPath) return false;
    }

    return true;
  } catch {
    return false;
  }
}

export function buildEnqueueOptions(siteConfig) {
  const options = {};

  if (Array.isArray(siteConfig.allowedGlobs) && siteConfig.allowedGlobs.length > 0) {
    options.globs = siteConfig.allowedGlobs;
  }

  options.transformRequestFunction = (requestOptions) => {
    if (!shouldEnqueueUrl(requestOptions.url, siteConfig)) {
      return false;
    }

    return requestOptions;
  };

  return options;
}
