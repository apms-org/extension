export function write(text) {
  const onCopy = (e) => { e.clipboardData.setData("text/plain", text); e.preventDefault(); };
  document.addEventListener("copy", onCopy, true);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
  document.removeEventListener("copy", onCopy, true);
  return ok;
}
