export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDayName(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', { weekday: 'long' });
}

export function getFormattedTime(date: Date = new Date()): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function parseLocalYMD(ymd: string): Date {
  const parts = ymd.split('-').map((n) => parseInt(n, 10));
  if (parts.length === 3 && !parts.some(isNaN)) {
    return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
  }
  return new Date();
}

export function getDayNameFromYMD(ymd: string): string {
  return getDayName(parseLocalYMD(ymd));
}

export function formatReadableDateWithDay(ymd: string): string {
  const d = parseLocalYMD(ymd);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/** Extract YouTube embed URL from watch, youtu.be, shorts, or embed URLs. */
export function getYouTubeEmbedUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    let videoId: string | null = null;

    if (host === 'youtu.be') {
      videoId = parsed.pathname.slice(1).split('/')[0] || null;
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v');
      } else if (parsed.pathname.startsWith('/embed/') || parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/')[2] || null;
      }
    }

    if (!videoId) return null;
    const startParam = parsed.searchParams.get('t') || parsed.searchParams.get('start');
    const startSeconds = startParam ? parseInt(startParam.replace(/s$/i, ''), 10) : NaN;
    const query = !isNaN(startSeconds) && startSeconds > 0 ? `?start=${startSeconds}&rel=0` : '?rel=0';
    return `https://www.youtube.com/embed/${videoId}${query}`;
  } catch {
    return null;
  }
}
