console.log("I'm service worker and ready to start!");
const url = ["/", "app.js", "styles.css", "https://fonts.gstatic.com/s/materialicons/v67/flUhRq6tzZclQEJ-Vdg-IuiaDsNcIhQ8tQ.woff2",
  "https://unpkg.com/pwacompat"
]

// Prefetching the assets
globalThis.addEventListener("install", e => {
  caches.open("pwa").then(cache => {
    cache.addAll(url);
  })
})

// Stale while revalidate
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Even if the response is in the cache, we fetch it
        // and update the cache for future usage
        const fetchPromise = fetch(event.request).then(
          networkResponse => {
            caches.open("assets").then(cache => {
              cache.put(event.request, networkResponse.clone());
              return networkResponse;
            });
          });
        // We use the currently cached version if it's there
        return response || fetchPromise; // cached or a network fetch
      })
  );
});

// Cache First
// self.addEventListener("fetch", event => {
//   event.respondWith(
//     caches.match(event.request)  // searching in the cache
//       .then(response => {
//         if (response) {
//           // The request is in the cache
//           return response; // cache hit
//         } else {
//           // We need to go to the network
//           return fetch(event.request);  // cache miss
//         }
//       })
//   );
// });

// globalThis.addEventListener("fetch", e => {
//   console.log(`HTTP requested: ${e.request.url}`)
//   e.respondWith(new Response("Testing XD"))
// })