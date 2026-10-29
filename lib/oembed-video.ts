const IFRAME_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

function iframeMarkup(src: string) {
  return `<iframe src="${src}" title="Video" allow="${IFRAME_ALLOW}" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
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

/** Normalizes ACF oEmbed output (iframe HTML or watch URL) into a single iframe. */
export function normalizeOEmbed(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const iframeMatch = trimmed.match(/<iframe[^>]*\ssrc=["']([^"']+)["'][^>]*>/i);
  if (iframeMatch?.[1]) {
    return iframeMarkup(iframeMatch[1]);
  }

  try {
    const embedSrc = embedUrlFromWatchUrl(new URL(trimmed));
    if (embedSrc) return iframeMarkup(embedSrc);
  } catch {
    return null;
  }

  return null;
}
