export function write(text) {
  const onCopy = (e) => { e.clipboardData.setData("text/plain", text); e.preventDefault(); };
  document.addEventListener("copy", onCopy, true);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
  document.removeEventListener("copy", onCopy, true);
  return ok;
}

export function read() {
  const ta = document.createElement("textarea");
  document.body.appendChild(ta);
  ta.focus();
  let v = null;
  try { if (document.execCommand("paste")) v = ta.value; } catch (e) { v = null; }
  ta.remove();
  return v;
}

export function clear(expect) {
  const cur = read();
  if (cur === null || cur === expect) write("");
  return { ok: true, cleared: cur === null || cur === expect };
}
