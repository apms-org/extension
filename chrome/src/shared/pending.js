import { siteOf, parseUrl } from "./domain.js";

// A login waiting for the save or update prompt lives this long after the submit.
export const PENDING_MS = 120000;
// The prompt stays at least this long once it is on screen.
export const MIN_VISIBLE_MS = 10000;
// A password APM generated counts as generated for this long.
export const GENERATED_MS = 30 * 60000;
// How many times one pending login's prompt is mounted again after a page removed it.
export const MAX_REMOUNTS = 3;

export function sitesOf(...urls) {
  return Array.from(new Set(urls.map((u) => siteOf(u || "")).filter(Boolean)));
}

export function newPending(fields, sites, now) {
  return Object.assign({}, fields, { id: now.toString(36) + Math.random().toString(36).slice(2, 8), sites, at: now, until: now + PENDING_MS });
}

export function samePending(a, b) {
  return !!a && !!b && a.kind === b.kind && a.password === b.password && (a.username || "").toLowerCase() === (b.username || "").toLowerCase() && a.sites.join() === b.sites.join();
}

// The same login sent again (a fallback after the submit was already seen) keeps the
// earlier record, so a prompt already on screen or already seen is not shown again.
export function mergePending(prev, next, now) {
  if (!isLive(prev, now) || !samePending(prev, next)) return next;
  return Object.assign({}, next, { id: prev.id, until: Math.max(prev.until, next.until), seen: !!prev.seen, remounts: prev.remounts || 0 });
}

export function isLive(p, now) {
  return !!p && now <= p.until;
}

// True when the pending login belongs on this page: not expired, and the page is on one of its sites.
export function pendingFor(p, url, now) {
  return isLive(p, now) && p.sites.includes(siteOf(url || ""));
}

// Whether to mount the prompt on this page. A prompt that was on screen for
// MIN_VISIBLE_MS without a choice (seen) is not shown on later pages, but one the page
// removed is mounted again on the same page, up to MAX_REMOUNTS times.
export function canShow(p, url, now, remount) {
  if (!pendingFor(p, url, now)) return false;
  return remount ? (p.remounts || 0) < MAX_REMOUNTS : !p.seen;
}

// The website saved with a new login: the hostname, or the origin when the page uses a
// port, so the login matches the page again (http://localhost:8765, not localhost).
export function saveWebsite(url) {
  const u = parseUrl(url);
  if (!u) return "";
  return u.port ? u.origin : u.hostname;
}

// Showing the prompt keeps the pending login alive for at least MIN_VISIBLE_MS more.
export function extendForShow(p, now) {
  return Object.assign({}, p, { until: Math.max(p.until, now + MIN_VISIBLE_MS) });
}

// g is { hash, sites, at } from the last time APM filled a generated password in the tab.
export function isGenerated(g, hash, url, now) {
  return !!g && now - g.at <= GENERATED_MS && g.hash === hash && g.sites.includes(siteOf(url || ""));
}

export function mayHide({ shownAt, now, hover, focus }) {
  return now - shownAt >= MIN_VISIBLE_MS && !hover && !focus;
}
