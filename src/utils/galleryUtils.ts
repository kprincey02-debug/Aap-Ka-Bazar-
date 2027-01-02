export type VideoProvider = 'youtube' | 'vimeo' | 'direct';

export interface ParsedVideoSource {
  provider: VideoProvider;
  embedUrl: string;
}

const SAFE_IMAGE_PROTOCOLS = new Set(['http:', 'https:']);

/**
 * Validates that a relative asset path or remote image URL uses a safe scheme.
 */
export function isSafeMediaUrl(url: string): boolean {
  if (!url || typeof url !== 'string') {
    return false;
  }
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return SAFE_IMAGE_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Parses an approved video URL (YouTube, Vimeo, or direct MP4/WebM) into a
 * safe embeddable representation. Returns null for unsupported or unsafe URLs.
 */
export function parseVideoSource(url: string): ParsedVideoSource | null {
  if (!url || typeof url !== 'string') {
    return null;
  }
  const trimmed = url.trim();
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
      return { provider: 'direct', embedUrl: trimmed };
    }
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:') {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

  if (host === 'youtube.com' || host === 'm.youtube.com') {
    const videoId = parsed.searchParams.get('v');
    if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return {
        provider: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
      };
    }
    const embedMatch = parsed.pathname.match(/^\/embed\/([a-zA-Z0-9_-]{6,20})$/);
    if (embedMatch) {
      return {
        provider: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${embedMatch[1]}?rel=0&modestbranding=1`,
      };
    }
    return null;
  }

  if (host === 'youtu.be') {
    const videoId = parsed.pathname.replace(/^\//, '').split('/')[0];
    if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return {
        provider: 'youtube',
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
      };
    }
    return null;
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const match = parsed.pathname.match(/(\d{6,15})/);
    if (match) {
      return {
        provider: 'vimeo',
        embedUrl: `https://player.vimeo.com/video/${match[1]}`,
      };
    }
    return null;
  }

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
    return { provider: 'direct', embedUrl: trimmed };
  }

  return null;
}

/**
 * Normalizes category slugs for consistent filtering comparisons.
 */
export function normalizeCategorySlug(slug: string): string {
  return slug.trim().toLowerCase();
}
