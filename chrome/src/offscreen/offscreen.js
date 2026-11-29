import { write, clear } from "../shared/clipboard-dom.js";

chrome.runtime.onMessage.addListener((msg, sender, respond) => {
  if (!msg || msg.target !== "offscreen" || sender.id !== chrome.runtime.id) return;
  if (msg.t === "write") respond({ ok: write(msg.text) });
  else if (msg.t === "clear") respond(clear(msg.expect));
});
