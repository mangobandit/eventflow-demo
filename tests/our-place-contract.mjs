import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";

const root = join(import.meta.dirname, "..");
const origin = "https://mxcwedding.com";
const read = (file) => readFileSync(join(root, file), "utf8");
const manifest = JSON.parse(read("manifest.webmanifest"));
assert.equal(manifest.name, "Our Place");
assert.equal(manifest.display, "standalone");
assert.equal(new URL(manifest.start_url, origin).href, origin + "/");
assert.equal(new URL(manifest.scope ?? "/", origin).href, origin + "/");

// Check the actual PNG dimensions as well as the declared icon sizes.
for (const size of [192, 512]) {
  const icon = manifest.icons.find(({ sizes, type }) => sizes === size + "x" + size && type === "image/png");
  assert.ok(icon, "Missing " + size + "px install icon");
  const url = new URL(icon.src, origin);
  assert.equal(url.origin, origin);
  assert.match(url.pathname, /^\/our-place\/.+\.png$/);
  const png = readFileSync(join(root, url.pathname));
  assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a");
  assert.equal(png.readUInt32BE(16), size);
  assert.equal(png.readUInt32BE(20), size);
}

// GitHub Pages serves a separate document for each of these routes.
let entry;
for (const route of ["/", "/auth/callback/", "/calendar/"]) {
  const html = read(route + "index.html");
  assert.match(html, /<title>Our Place<\/title>/i, route);
  assert.match(html, /<div\b[^>]*\bid=["']root["']/i, route);
  assert.match(html, /<link\b(?=[^>]*\brel=["']manifest["'])[^>]*href=["']\/manifest\.webmanifest["']/i, route);
  assert.doesNotMatch(html, /\b(?:guest|config|wedding-chat)\.js\b|Wedding Guest Guide/, route);
  const bundle = html.match(/<script\b[^>]*\bsrc=["'](\/_expo\/static\/js\/web\/[^"']+\.js)["']/i)?.[1];
  assert.ok(bundle, "Missing Expo bundle on " + route);
  entry ??= bundle;
  assert.equal(bundle, entry, "All entry points must load the same app version");
}
assert.ok(read(entry).length > 0, "Expo bundle must exist");
assert.match(read("404.html"), /href="\/">Open Our Place<\/a>/);

// Run the actual worker with in-memory browser APIs. No network calls.
const handlers = new Map();
const self = {
  location: new URL("/sw.js", origin),
  addEventListener: (name, handler) => handlers.set(name, handler),
};
const cache = { match: async () => undefined, put: async () => {} };
runInNewContext(read("sw.js"), {
  self, URL, Request, Response, location: self.location,
  caches: { open: async () => cache, match: cache.match },
  fetch: async () => new Response("app asset"),
});
for (const name of ["install", "activate", "fetch"]) {
  assert.ok(handlers.has(name), "Missing worker handler for " + name);
}
async function handles(path, method = "GET") {
  const pending = [];
  let intercepted = false;
  handlers.get("fetch")({
    request: new Request(new URL(path, origin), { method }),
    waitUntil(task) { pending.push(task); },
    respondWith(task) { intercepted = true; pending.push(task); },
  });
  await Promise.all(pending);
  return intercepted;
}
assert.equal(await handles(entry), true, "The current Expo bundle needs offline support");
assert.equal(await handles(entry, "POST"), false);
for (const path of [
  "/planner.html", "/rsvp.html", "/license.html", "/config.js", "/homes/", "/advent/",
  "/auth/callback/?code=example", "/?invite=example", "/our-place/unlisted-file.js",
  "/_expo/static/js/web/unlisted-file.js", "https://example.test" + entry,
]) {
  assert.equal(await handles(path), false, "Worker must leave this request alone: " + path);
}

console.log("Our Place entry points, install icons and service worker contracts passed.");
