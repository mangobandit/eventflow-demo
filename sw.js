const CACHE = 'our-place-shell-30da0375ea8cfb';
const FILES = new Set([
  "/index.html",
  "/manifest.webmanifest",
  "/_expo/static/js/web/entry-5a94b32d6836237f795bb55aab19c510.js",
  "/_expo/static/js/web/index-908bae717023f6624fe2e296bf13a3bb.js",
  "/_expo/static/js/web/index-97473f930fda8b3d4d594213d5026dd9.js",
  "/assets/assets/courtyard.3f50e371b5f81cc7cf12b32a1077f4d1.jpg",
  "/assets/assets/luna.8c5f2dec5cb92ecddb6f52a7829c78a9.png",
  "/assets/our-place-vendor/@expo-google-fonts/dm-sans/400Regular/DMSans_400Regular.74f9bb7405caec741a24db735b2c5733.ttf",
  "/assets/our-place-vendor/@expo-google-fonts/dm-sans/600SemiBold/DMSans_600SemiBold.b68921520b1d885dd7f854427cde3e82.ttf",
  "/assets/our-place-vendor/@expo-google-fonts/dm-sans/700Bold/DMSans_700Bold.7a6c1a2c6196d4d0e617b57adb997b3b.ttf",
  "/assets/our-place-vendor/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf",
  "/assets/our-place-vendor/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png",
  "/assets/our-place-vendor/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png",
  "/assets/our-place-vendor/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png",
  "/assets/our-place-vendor/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png",
  "/assets/our-place-vendor/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png",
  "/assets/our-place-vendor/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png",
  "/assets/our-place-vendor/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png",
  "/assets/our-place-vendor/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png",
  "/our-place/icon-180.png",
  "/our-place/icon-192.png",
  "/our-place/icon-32.png",
  "/our-place/icon-512.png",
  "/our-place/launch.js"
]);
const ROUTES = new Set(['/', '/index.html', '/calendar', '/calendar/']);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(Array.from(FILES, path => new Request(path, { cache: 'reload', credentials: 'omit' })));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key !== CACHE && (key.startsWith('our-place-shell-') || key.startsWith('mxc-guest-v'))) {
        await caches.delete(key);
      }
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.search ||
      request.headers.has('authorization') || request.headers.has('range')) return;
  if (request.mode === 'navigate' && ROUTES.has(url.pathname)) {
    event.respondWith(fetch(request, { cache: 'no-cache' }).catch(async () =>
      (await caches.match('/index.html', { cacheName: CACHE })) || Response.error()));
  } else if (FILES.has(url.pathname) && url.pathname !== '/index.html') {
    event.respondWith(caches.match(request, { cacheName: CACHE }).then(hit => hit || fetch(request)));
  }
});
