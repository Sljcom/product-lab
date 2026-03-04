// RSS feed fetching with SSRF protection

const PRIVATE_IP_PATTERNS = [
  /^10\.\d+\.\d+\.\d+$/,
  /^192\.168\.\d+\.\d+$/,
  /^172\.(1[6-9]|2[0-9]|3[01])\.\d+\.\d+$/,
  /^127\.\d+\.\d+\.\d+$/,
  /^::1$/,
  /^localhost$/i,
  /^0\.0\.0\.0$/,
];

export function isPrivateUrl(urlString: string): boolean {
  try {
    const url = new URL(urlString);
    if (url.protocol === "file:") return true;
    const hostname = url.hostname;
    return PRIVATE_IP_PATTERNS.some((pattern) => pattern.test(hostname));
  } catch {
    return true; // Invalid URL = reject
  }
}

export async function fetchWithTimeout(
  url: string,
  timeoutMs = 10_000
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "FeedVault/1.0 (RSS Reader; https://feedvault.app)",
      },
    });
    return response;
  } finally {
    clearTimeout(timeout);
  }
}

const MAX_CONTENT_SIZE = 5 * 1024 * 1024; // 5MB

export async function safeFetch(url: string): Promise<string> {
  if (isPrivateUrl(url)) {
    throw new Error("URL points to a private/internal address");
  }

  const response = await fetchWithTimeout(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  const contentLength = response.headers.get("content-length");
  if (contentLength && parseInt(contentLength) > MAX_CONTENT_SIZE) {
    throw new Error("Feed content too large (max 5MB)");
  }

  const text = await response.text();
  if (text.length > MAX_CONTENT_SIZE) {
    throw new Error("Feed content too large (max 5MB)");
  }

  return text;
}
