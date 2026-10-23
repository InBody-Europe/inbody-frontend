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
