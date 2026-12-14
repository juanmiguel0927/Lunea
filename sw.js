const CACHE_NAME = 'lunea-v3';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './ICO.jpeg',
    './manifest.json',
    './styles.css',
    './tailwind.config.js',
    './cycle-utils.js',
    './backup-crypto.js',
    './drive-sync.js',
    './app.js',
    './vendor/tailwindcss.js',
    './vendor/html2canvas.min.js',
    './vendor/jspdf.umd.min.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS_TO_CACHE))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    if (url.pathname.includes('/vendor/')) {
        event.respondWith(
            caches.match(event.request).then(cached => cached || fetch(event.request).then(res => {
                if (res && res.status === 200) {
                    const clone = res.clone();
                    caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
                }
                return res;
            }))
        );
        return;
    }

    event.respondWith(
        fetch(event.request).then(response => {
            if (response && response.status === 200) {
                const clone = response.clone();
                caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
            }
            return response;
        }).catch(() => caches.match(event.request))
    );
});
