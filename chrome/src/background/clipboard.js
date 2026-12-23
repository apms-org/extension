import { write } from "../shared/clipboard-dom.js";

const OFFSCREEN = "offscreen.html";
let creating = null;

async function ensureOffscreen() {
  if (chrome.runtime.getContexts) {
    const ctx = await chrome.runtime.getContexts({ contextTypes: ["OFFSCREEN_DOCUMENT"], documentUrls: [chrome.runtime.getURL(OFFSCREEN)] });
    if (ctx.length) return;
  }
  if (creating) return creating;
  creating = chrome.offscreen.createDocument({ url: OFFSCREEN, reasons: ["CLIPBOARD"], justification: "Copy secrets you ask for." }).catch((e) => {
    if (!/single offscreen|already exists/i.test(String(e && e.message))) throw e;
  });
  try { await creating; } finally { creating = null; }
}

// Firefox has no offscreen documents, but its background is a page with a DOM,
// so the clipboard work runs right here.
const inline = () => !chrome.offscreen && typeof document !== "undefined";

export async function copy(text) {
  const value = String(text == null ? "" : text);
  if (inline()) return write(value);
  await ensureOffscreen();
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ target: "offscreen", t: "write", text: value }, (res) => {
      resolve(!chrome.runtime.lastError && !!(res && res.ok));
    });
  });
}
