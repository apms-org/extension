import test from "node:test";
import assert from "node:assert/strict";
import { PENDING_MS, MIN_VISIBLE_MS, GENERATED_MS, MAX_REMOUNTS, sitesOf, newPending, samePending, mergePending, isLive, pendingFor, canShow, extendForShow, isGenerated, mayHide, saveWebsite } from "../src/shared/pending.js";
import { matches } from "../src/shared/domain.js";

const T = 1_000_000;
const login = (o) => Object.assign({ kind: "save", username: "aarav@example.com", password: "s3cret!" }, o || {});

test("sites are registrable domains, deduped", () => {
  assert.deepEqual(sitesOf("https://login.harbor.dev/signin", "https://harbor.dev/"), ["harbor.dev"]);
  assert.deepEqual(sitesOf("https://auth.harbor.dev/frame", "https://shop.example.co.uk/"), ["harbor.dev", "example.co.uk"]);
  assert.deepEqual(sitesOf("https://harbor.dev", null, ""), ["harbor.dev"]);
});

test("a pending login matches later pages on the same site only", () => {
  const p = newPending(login(), sitesOf("https://login.harbor.dev/signin"), T);
  assert.ok(pendingFor(p, "https://login.harbor.dev/signin?next=/", T + 500));
  assert.ok(pendingFor(p, "https://app.harbor.dev/dashboard", T + 3000));
  assert.ok(pendingFor(p, "https://harbor.dev/", T + 3000));
  assert.ok(!pendingFor(p, "https://harbor.dev.evil.dev/", T + 3000));
  assert.ok(!pendingFor(p, "https://example.com/", T + 3000));
  assert.ok(!pendingFor(p, "chrome://newtab", T + 3000));
  assert.ok(!pendingFor(null, "https://harbor.dev/", T));
});

test("localhost and private suffixes keep their own site", () => {
  const p = newPending(login(), sitesOf("http://localhost:8080/login"), T);
  assert.ok(pendingFor(p, "http://localhost:8080/home", T + 1));
  const gh = newPending(login(), sitesOf("https://alice.github.io/login"), T);
  assert.ok(!pendingFor(gh, "https://mallory.github.io/", T + 1));
});

test("a pending login expires after about two minutes", () => {
  const p = newPending(login(), ["harbor.dev"], T);
  assert.equal(p.until - p.at, PENDING_MS);
  assert.equal(PENDING_MS, 120000);
  assert.ok(isLive(p, T + PENDING_MS));
  assert.ok(!isLive(p, T + PENDING_MS + 1));
  assert.ok(!pendingFor(p, "https://harbor.dev/", T + PENDING_MS + 1));
});

test("showing the prompt keeps the login alive for the minimum time", () => {
  const p = newPending(login(), ["harbor.dev"], T);
  const late = extendForShow(p, T + PENDING_MS - 2000);
  assert.equal(late.until, T + PENDING_MS - 2000 + MIN_VISIBLE_MS);
  const early = extendForShow(p, T + 1000);
  assert.equal(early.until, p.until);
  assert.equal(p.until, T + PENDING_MS, "the original record is not changed");
});

test("the same login sent twice is recognised", () => {
  const a = newPending(login(), ["harbor.dev"], T);
  const b = newPending(login({ username: "AARAV@example.com" }), ["harbor.dev"], T + 10);
  assert.ok(samePending(a, b));
  assert.notEqual(a.id, b.id);
  assert.ok(!samePending(a, newPending(login({ password: "other" }), ["harbor.dev"], T)));
  assert.ok(!samePending(a, newPending(login({ kind: "update" }), ["harbor.dev"], T)));
  assert.ok(!samePending(a, newPending(login(), ["example.com"], T)));
  assert.ok(!samePending(a, null));
});

test("a generated password is recognised on its site while it is recent", () => {
  const g = { hash: "h1", sites: ["harbor.dev"], at: T };
  assert.ok(isGenerated(g, "h1", "https://app.harbor.dev/signup", T + 1000));
  assert.ok(!isGenerated(g, "h2", "https://app.harbor.dev/signup", T + 1000));
  assert.ok(!isGenerated(g, "h1", "https://example.com/signup", T + 1000));
  assert.ok(!isGenerated(g, "h1", "https://app.harbor.dev/signup", T + GENERATED_MS + 1));
  assert.ok(!isGenerated(null, "h1", "https://app.harbor.dev/signup", T));
});

test("the prompt never hides before 10 seconds", () => {
  assert.equal(MIN_VISIBLE_MS, 10000);
  assert.ok(!mayHide({ shownAt: T, now: T, hover: false, focus: false }));
  assert.ok(!mayHide({ shownAt: T, now: T + 9999, hover: false, focus: false }));
  assert.ok(mayHide({ shownAt: T, now: T + 10000, hover: false, focus: false }));
});

test("after 10 seconds the prompt stays while hovered or focused", () => {
  assert.ok(!mayHide({ shownAt: T, now: T + 60000, hover: true, focus: false }));
  assert.ok(!mayHide({ shownAt: T, now: T + 60000, hover: false, focus: true }));
  assert.ok(!mayHide({ shownAt: T, now: T + 60000, hover: true, focus: true }));
  assert.ok(mayHide({ shownAt: T, now: T + 60000, hover: false, focus: false }));
});

test("a seen prompt is not shown on later pages", () => {
  const p = newPending(login(), ["harbor.dev"], T);
  assert.ok(canShow(p, "https://harbor.dev/home", T + 1000, false));
  const seen = Object.assign({}, p, { seen: true });
  assert.ok(!canShow(seen, "https://harbor.dev/home", T + 1000, false));
  assert.ok(!canShow(p, "https://example.com/", T + 1000, false));
  assert.ok(!canShow(p, "https://harbor.dev/home", T + PENDING_MS + 1, false));
});

test("a prompt the page removed is mounted again, a few times at most", () => {
  const p = newPending(login(), ["harbor.dev"], T);
  assert.ok(canShow(Object.assign({}, p, { seen: true }), "https://harbor.dev/home", T + 20000, true), "even after it was seen");
  assert.ok(canShow(Object.assign({}, p, { remounts: MAX_REMOUNTS - 1 }), "https://harbor.dev/home", T + 1, true));
  assert.ok(!canShow(Object.assign({}, p, { remounts: MAX_REMOUNTS }), "https://harbor.dev/home", T + 1, true));
  assert.ok(!canShow(p, "https://example.com/", T + 1, true));
  assert.ok(!canShow(p, "https://harbor.dev/home", T + PENDING_MS + 1, true));
});

test("sending the same login again keeps what the earlier record knew", () => {
  const prev = Object.assign(newPending(login(), ["harbor.dev"], T), { seen: true, remounts: 2, until: T + PENDING_MS + 5000 });
  const again = mergePending(prev, newPending(login(), ["harbor.dev"], T + 3000), T + 3000);
  assert.equal(again.id, prev.id);
  assert.equal(again.seen, true);
  assert.equal(again.remounts, 2);
  assert.equal(again.until, T + PENDING_MS + 5000);
  const other = newPending(login({ password: "different" }), ["harbor.dev"], T + 3000);
  assert.equal(mergePending(prev, other, T + 3000), other, "a different login starts fresh");
  const late = newPending(login(), ["harbor.dev"], T + PENDING_MS + 6000);
  assert.equal(mergePending(prev, late, T + PENDING_MS + 6000), late, "an expired record is not reused");
  assert.equal(mergePending(null, late, T), late);
});

test("a saved login keeps the page's port so it matches again", () => {
  assert.equal(saveWebsite("http://localhost:8765/login"), "http://localhost:8765");
  assert.equal(saveWebsite("https://example.com:8443/a"), "https://example.com:8443");
  assert.equal(saveWebsite("https://app.harbor.dev/login?next=/"), "app.harbor.dev");
  assert.equal(saveWebsite("http://localhost/login"), "localhost");
  assert.ok(matches(saveWebsite("http://localhost:8765/login"), "http://localhost:8765/home", "domain"));
  assert.ok(!matches("localhost", "http://localhost:8765/home", "domain"), "the old hostname-only website did not match");
  assert.ok(matches(saveWebsite("https://example.com:8443/a"), "https://example.com:8443/b", "domain"));
});
