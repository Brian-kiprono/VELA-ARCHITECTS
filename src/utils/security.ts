/**
 * Client-side security utilities enforcing safe URL validation,
 * input sanitization, XSS-safe JSON-LD serialization, and clean SVG exports.
 */

const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200D\uFEFF]/g;

export function sanitizeTextInput(value: string, maxLength = 500): string {
  return value.replace(CONTROL_CHARS_RE, '').slice(0, maxLength);
}

/**
 * Validates that a link or media URL uses an explicit safe scheme
 * or root-relative path, blocking javascript:, data:, vbscript:, and // redirects.
 */
export function isSafeUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();

  // Root-relative paths (but never protocol-relative //evil.com)
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}

export function safeHref(url: string, fallback = '/'): string {
  return isSafeUrl(url) ? url.trim() : fallback;
}

/**
 * Safely serializes structured data for <script type="application/ld+json">
 * escaping HTML breakout characters.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Strips potentially active script tags or inline event handlers from
 * generated SVG drawing exports before creating a client-side Blob download.
 */
export function sanitizeSvgForExport(rawSvg: string): string {
  return rawSvg
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?>[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(?:href|xlink:href)\s*=\s*(?:"javascript:[^"]*"|'javascript:[^']*')/gi, '');
}

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
