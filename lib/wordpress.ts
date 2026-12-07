export function wordpressOrigin() {
  const raw = typeof process !== "undefined" ? process.env.NEXT_PUBLIC_WORDPRESS_API_URL : undefined;
  if (!raw) return null;

  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}

export function wordpressImagePattern() {
  const raw = typeof process !== "undefined" ? process.env.NEXT_PUBLIC_WORDPRESS_API_URL : undefined;
  if (!raw) return [];

  try {
    const url = new URL(raw);
    return [
      {
        protocol: url.protocol.replace(":", "") as "http" | "https",
        hostname: url.hostname,
        ...(url.port ? { port: url.port } : {}),
        pathname: "/wp-content/uploads/**",
      },
    ];
  } catch {
    return [];
  }
}

// Rewrites WP upload URLs to same-origin /wp-content paths for next/image.
export function wordpressMediaSrc(sourceUrl: string) {
  const origin = wordpressOrigin();
  if (!origin) return sourceUrl;

  try {
    const media = new URL(sourceUrl);
    if (media.origin === origin && media.pathname.startsWith("/wp-content/")) {
      return media.pathname;
    }
  } catch {
    return sourceUrl;
  }

  return sourceUrl;
}

/**
 * Turn absolute WordPress page URLs into frontend-relative paths.
 * Leaves external URLs, hashes, mailto:, tel:, and already-relative paths alone.
 */
export function toFrontendHref(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return trimmed;

  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  ) {
    return trimmed;
  }

  const origin = wordpressOrigin();
  if (!origin) return trimmed;

  try {
    const parsed = new URL(trimmed);
    if (parsed.origin !== origin) return trimmed;
    const path = `${parsed.pathname}${parsed.search}${parsed.hash}`;
    return path || "/";
  } catch {
    return trimmed;
  }
}
