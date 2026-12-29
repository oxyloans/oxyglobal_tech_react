const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

const STORAGE_KEY = "oxyglobal_utm_params";

const SKIP_UTM_HOSTS = new Set([
  "drive.google.com",
  "docs.google.com",
  "forms.gle",
  "www.facebook.com",
  "facebook.com",
  "www.instagram.com",
  "instagram.com",
  "www.linkedin.com",
  "linkedin.com",
]);

export type UtmParams = Partial<Record<(typeof UTM_KEYS)[number], string>>;


export function captureUtmParams(search: string = window.location.search): UtmParams {
  if (typeof window === "undefined") return {};

  const searchParams = new URLSearchParams(search);
  const captured: UtmParams = {};
  let hasNewUtm = false;

  for (const key of UTM_KEYS) {
    const value = searchParams.get(key)?.trim();
    if (value) {
      captured[key] = value;
      hasNewUtm = true;
    }
  }

  if (hasNewUtm) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(captured));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    return captured;
  }

  return getStoredUtmParams();
}

/**
 * Returns the stored UTM parameters for the current session.
 */
export function getStoredUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as UtmParams;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Appends captured UTM parameters (or default referral UTMs) to outbound
 * ecosystem URLs without overwriting existing query parameters.
 */
export function appendUtmToUrl(rawUrl: string): string {
  if (!rawUrl || typeof window === "undefined") return rawUrl;
  if (
    rawUrl.startsWith("#") ||
    rawUrl.startsWith("mailto:") ||
    rawUrl.startsWith("tel:")
  ) {
    return rawUrl;
  }

  try {
    const url = new URL(rawUrl, window.location.origin);
    if (url.origin === window.location.origin) return rawUrl;
    if (SKIP_UTM_HOSTS.has(url.hostname.toLowerCase())) return rawUrl;

    const stored = getStoredUtmParams();
    const paramsToApply: Record<string, string> =
      Object.keys(stored).length > 0
        ? (stored as Record<string, string>)
        : {
            utm_source: "oxyglobal.tech",
            utm_medium: "referral",
          };

    for (const [key, value] of Object.entries(paramsToApply)) {
      if (value && !url.searchParams.has(key)) {
        url.searchParams.set(key, value);
      }
    }

    return url.toString();
  } catch {
    return rawUrl;
  }
}
