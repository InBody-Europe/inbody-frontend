import { wordpressMediaSrc } from "@/lib/wordpress";

const IFRAME_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

function iframeMarkup(src: string) {
  return `<iframe src="${src}" title="Video" allow="${IFRAME_ALLOW}" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
}

function videoMarkup(src: string) {
  const safeSrc = wordpressMediaSrc(src).replace(/"/g, "&quot;");
  return `<video src="${safeSrc}" controls playsinline preload="metadata" title="Video"></video>`;
}

function srcFromVideoShortcode(input: string): string | null {
  const match = input.match(/\[video[^\]]*?\ssrc=["']([^"']+)["'][^\]]*\]/i);
  return match?.[1]?.trim() || null;
}

function isDirectVideoPath(pathname: string) {
  return /\.(mp4|webm|ogg|m4v)(\?|#|$)/i.test(pathname);
}

function embedUrlFromWatchUrl(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, "");

  if (host === "youtube.com" || host === "m.youtube.com") {
    const id = url.searchParams.get("v");
    return id ? `https://www.youtube.com/embed/${id}` : null;
  }

  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return id ? `https://www.youtube.com/embed/${id}` : null;
  }

  if (host === "vimeo.com") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return id ? `https://player.vimeo.com/video/${id}` : null;
  }

  if (host === "player.vimeo.com") {
    return url.toString();
  }

  return null;
}

/**
 * Normalizes ACF video fields into playable markup:
 * iframe HTML, YouTube/Vimeo URLs, WP [video] shortcodes, or direct MP4/WebM URLs.
 */
export function normalizeOEmbed(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const iframeMatch = trimmed.match(/<iframe[^>]*\ssrc=["']([^"']+)["'][^>]*>/i);
  if (iframeMatch?.[1]) {
    return iframeMarkup(iframeMatch[1]);
  }

  const shortcodeSrc = srcFromVideoShortcode(trimmed);
  if (shortcodeSrc) {
    return videoMarkup(shortcodeSrc);
  }

  try {
    const url = new URL(trimmed);
    const embedSrc = embedUrlFromWatchUrl(url);
    if (embedSrc) return iframeMarkup(embedSrc);
    if (isDirectVideoPath(url.pathname)) return videoMarkup(url.toString());
  } catch {
    return null;
  }

  return null;
}
