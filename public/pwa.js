// let CACHE_NAME = 'learntube_cache_v1';
// const urlsToCache = [
//     '/',
//     '/index.html',
// ];
const self = this;

// self.addEventListener('install', function(event) {
//     // Perform install steps
//     event.waitUntil(
//         caches.open(CACHE_NAME).then(function(cache) {
//             console.log('Opened cache');
//             return cache.addAll(urlsToCache);
//         })
//     );
//     self.skipWaiting();
// });

// self.addEventListener('fetch', function(event) {
//     event.respondWith(caches.match(event.request).then(function(response) {
//         if (response) {
//             return response;
//         }
//         return fetch(event.request);
//     }));
// });

self.addEventListener('install', function (event) {
    console.log('[Service Worker] Installing Service Worker ...', event);
    // event.waitUntil(
    //     caches.open('static').then(function (cache) {
    //         cache.addAll();
    //     })
    // );
});
self.addEventListener('activate', function (event) {
    console.log('[Service Worker] Activating Service Worker ....', event);
});
// self.addEventListener('fetch', function (event) {
//     event.respondWith(
//         caches.match(event.request).then(function (response) {
//             if (response) {
//                 return response;
//             } else {
//                 return fetch(event.request).then(function (res) {
//                     return caches.open('dynamic').then(function (cache) {
//                         cache.put(event.request.url, res.clone());
//                         return res;
//                     });
//                 });
//             }
//         })
//     );
// });