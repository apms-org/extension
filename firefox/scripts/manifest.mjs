// Turns the Chrome manifest into the Firefox one. Firefox has no offscreen
// documents and runs the background as an event page, pm registers no native
// host for it, and content scripts only run where host permissions reach.
export const GECKO_ID = "aaravmaloo06@gmail.com";
const DROP = new Set(["offscreen", "nativeMessaging"]);

export function firefoxManifest(m) {
  const out = Object.assign({}, m);
  delete out.key;
  // Firefox takes a plain string here, Chrome an object.
  out.author = "aaravmaloo";
  delete out.minimum_chrome_version;
  out.background = { scripts: ["background.js"] };
  out.permissions = m.permissions.filter((p) => !DROP.has(p));
  out.host_permissions = ["<all_urls>"].concat(m.host_permissions);
  out.web_accessible_resources = m.web_accessible_resources.map(({ use_dynamic_url, ...r }) => r);
  out.browser_specific_settings = {
    gecko: { id: GECKO_ID, strict_min_version: "128.0", data_collection_permissions: { required: ["none"] } }
  };
  return out;
}
