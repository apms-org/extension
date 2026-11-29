// Builds the Firefox extension from the Chrome code in ../chrome, then swaps in
// the Firefox manifest. --zip also packs it for addons.mozilla.org.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { firefoxManifest } from "./manifest.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const chrome = path.join(root, "..", "chrome");
const dist = path.join(root, "dist");
const argv = process.argv.slice(2);
const port = argv.find((a) => a.startsWith("--port="));

execFileSync(process.execPath, [path.join(chrome, "scripts", "build.mjs"), "--out=" + dist].concat(port ? [port] : []), { stdio: "inherit" });

const file = path.join(dist, "manifest.json");
const manifest = firefoxManifest(JSON.parse(fs.readFileSync(file, "utf8")));
fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + "\n");
for (const f of ["offscreen.html", "offscreen.js"]) fs.rmSync(path.join(dist, f), { force: true });

const bg = fs.readFileSync(path.join(dist, "background.js"), "utf8");
if (/^\s*(import|export)\b/m.test(bg) || bg.includes("import.meta")) throw new Error("background.js has module syntax, but Firefox loads it as a classic event page.");
console.log("built firefox/dist");

if (argv.includes("--zip")) {
  const out = path.join(root, "apm-firefox-" + manifest.version + ".zip");
  fs.rmSync(out, { force: true });
  execFileSync("zip", ["-qr", "-X", out, "."], { cwd: dist });
  console.log("wrote " + path.relative(root, out));
}
