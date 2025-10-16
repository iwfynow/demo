'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"manifest.json": "0bd4d2abc321e0836ee2a59d0ecd7e41",
"version.json": "1a5bc6c2ef87c3c10e5b8ca6c7185061",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"main.dart.js": "7fa02fc1448735ebf4a02c476af61098",
"flutter_bootstrap.js": "65f20a42bedaf0dfe2ce65cfe09a9b04",
"assets/AssetManifest.bin": "d40bb038ad747837711dfc3e076316f7",
"assets/AssetManifest.bin.json": "880dfce4297d79b741b7233f53fdf958",
"assets/AssetManifest.json": "036a5fda372c7aa3d2a4018f79d80514",
"assets/NOTICES": "03dc8f8c86682a2da8883f0e52f5c522",
"assets/FontManifest.json": "578fa61108a9a871931214344b9060a7",
"assets/assets/snack/french_fries.png": "12497b6da2066f5bd8df7f7a4c97e856",
"assets/assets/snack/nuggets.png": "5df27cbb1a2b772793f99356bf7b68ea",
"assets/assets/snack/fried_onion.png": "915b8922f2d89af536b19cd9eb3ee7be",
"assets/assets/snack/onion.png": "915b8922f2d89af536b19cd9eb3ee7be",
"assets/assets/snack/cheese_sticks.png": "a9c69b5f9563af9592da0d91a72155a4",
"assets/assets/burger/vegans.png": "4c1d99d5b263c2959503319600a2d25e",
"assets/assets/burger/vegetarian.png": "e1710cfcccffed8bf01039d5a337b48a",
"assets/assets/burger/classic.png": "d537d1be54aa3903d65b084a09f04c15",
"assets/assets/burger/fish.png": "d6e4e26d39ae9405617dfbf403c98c88",
"assets/assets/burger/chicken.png": "bc7edf7dc508e4076c3ca52f88e5c76a",
"assets/assets/drink/sprite.png": "309ecc2b0f690486077b1c63095db35c",
"assets/assets/drink/cola.png": "0b00617d41c24da940d425928924b2ed",
"assets/assets/drink/fanta.png": "f7ea1409e11cdceffc3e74037fcd7024",
"assets/assets/sauce.png": "e44cb3f79cc0b9c75b50e293330017df",
"assets/assets/snack.png": "4f0d29b367f6078a7968a548435de152",
"assets/assets/pizza/marinara.png": "5767efa0d44da7bdd4b54816f0c6ce85",
"assets/assets/pizza/ortolana.png": "3006cbb4e7d9ba9a01b9f8e8ff7d322c",
"assets/assets/pizza/morbidosa.png": "a09ba831dab7d9e4963a601e2133be0a",
"assets/assets/pizza/porkys.png": "b7baf1e196f60ef242a0fab0769d533e",
"assets/assets/pizza/toscana.png": "2d148b6e49f111e573d3aef4c3869803",
"assets/assets/pizza/margherita.png": "8c8c2ec002eed6588873e9d2ebc52113",
"assets/assets/pizza/francescana.png": "5c950baebaa1f7bb0ba3eb9f08e181f6",
"assets/assets/pizza/diavola.png": "acd65d4013c653ce1cd081989279dd51",
"assets/assets/drink.png": "282485ab9b69b5e07604caa0c42b8fbf",
"assets/assets/maps.png": "e32c367c6a9126b3ccb7fd65dba697b9",
"assets/assets/burger.png": "91d5923ea2e19fd100ba9b3d00246077",
"assets/assets/sauce/garlic.png": "8ab407306f502d3b971fb1b775807c25",
"assets/assets/sauce/bbg.png": "89f05de91ef2be65070780037a062f4e",
"assets/assets/sauce/cheese.png": "6fe69e751a92bc4d85d60b14574204d5",
"assets/assets/pizza.png": "b1552b0bd54930983190d1221420a52c",
"assets/packages/iconsax_flutter/fonts/FlutterIconsax.ttf": "6ebc7bc5b74956596611c6774d8beb5b",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/fonts/MaterialIcons-Regular.otf": "73b100fcbb1594c5e0702f31fdf0539f",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "ec44023fb567c1eeb84ff6b696a6074e",
"/": "ec44023fb567c1eeb84ff6b696a6074e"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
