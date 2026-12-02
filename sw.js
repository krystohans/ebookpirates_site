// ==========================================================================
// eBookPirates - PWA Service Worker (5. Pillér)
// Version: 20261018_v2
// ==========================================================================

const CACHE_NAME = 'ebp-cache-v20261202_m368';

// Előre gyorstárazandó statikus alapfájlok (Core App Shell)
const PRECACHE_ASSETS = [
    './',
    'index.html',
    'styles.css',
    'app.js',
    'web_fordito.js',
    'manifest.json',
    'https://cdn.jsdelivr.net/npm/flag-icons/css/flag-icons.min.css',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css',
    'https://storage.googleapis.com/kalozsziget-assets/tutorial/assets/images/Zozo_SteamPunk_Front_Dirty_02_portrait.png'
];

// 1. INSTALL ESEMÉNY: Alapfájlok letöltése és gyorstárazása
// === [#HEX:F.09.0B.00] START | name: on_install | lines: 11 ===
// @calls: none | @calledBy: none
self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[ServiceWorker] Alapfájlok gyorstárazása...');
            return cache.addAll(PRECACHE_ASSETS).catch((err) => {
                console.warn('[ServiceWorker] Néhány nem kritikus fájl előtöltése sikertelen:', err);
            });
        })
    );
});
// === [#HEX:F.09.0B.00] END ===

// 2. ACTIVATE ESEMÉNY: Korábbi, elavult cache-ek törlése
// === [#HEX:F.09.0C.00] START | name: on_activate | lines: 14 ===
// @calls: none | @calledBy: none
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        console.log('[ServiceWorker] Régi cache törlése:', cache);
                        return caches.delete(cache);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});
// === [#HEX:F.09.0C.00] END ===

// 3. FETCH ESEMÉNY: Intelligens Kettős Stratégia
// === [#HEX:F.06.49.00] START | name: on_fetch | lines: 90 ===
// @calls: [#HEX:B.01.05.00] | @calledBy: none
self.addEventListener('fetch', (event) => {
    const request = event.request;
    const url = request.url;

    // A: KIZÁRÓLAG GET kéréseket kezelünk cache-ből
    if (request.method !== 'GET') {
        return;
    }

    // B: Google Apps Script Backend (doPost/API) SOHA NEM CACHE-ELHETŐ! (Élő adatok védelme)
    if (url.includes('script.google.com') || url.includes('exec') || url.includes('google.script')) {
        return;
    }

    // C: Chrome Extensions és nem-http protokollok kizárása
    if (!url.startsWith('http')) {
        return;
    }

    // D: Fejlesztői környezet (localhost / 127.0.0.1): NE fogjuk el a kéréseket (a böngésző közvetlenül kérdezze le!)
    if (url.includes('localhost') || url.includes('127.0.0.1')) {
        return;
    }

    // D2: Beágyazott SPA modulok, valamint külső P2P AI ONNX/WASM letöltések kizárása
    if (
        url.includes('/kryst_studio/') ||
        url.includes('/kryst_bookreader/') ||
        url.includes('/KrystMapGenerator/') ||
        url.includes('/kryst_vault/') ||
        url.includes('/tools/') ||
        url.includes('huggingface.co') ||
        url.includes('cdn.jsdelivr.net') ||
        url.includes('cdnjs.cloudflare.com') ||
        url.includes('.onnx') ||
        url.includes('.wasm')
    ) {
        return;
    }

    // E: Navigációs kérések (HTML oldalak) -> Network First, garantált nem-üres Offline Fallbackkel
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((networkResponse) => {
                    if (networkResponse && networkResponse.ok) {
                        const clone = networkResponse.clone();
                        caches.open(CACHE_NAME).then((cache) => {
                            cache.put(request, clone);
                        });
                    }
                    return networkResponse;
                })
                .catch(() => {
                    return caches.match(request).then((cachedResponse) => {
                        if (cachedResponse) return cachedResponse;
                        return caches.match('index.html').then((indexFallback) => {
                            return indexFallback || new Response('Offline – a lap jelenleg nem érhető el.', {
                                status: 503,
                                headers: { 'Content-Type': 'text/plain; charset=utf-8' }
                            });
                        });
                    });
                })
        );
        return;
    }

    // F: Statikus eszközök (CSS, JS, Fontok, Képek) -> Stale-While-Revalidate (soha ne adjon null/undefined választ)
    event.respondWith(
        caches.match(request).then((cachedResponse) => {
            const fetchPromise = fetch(request)
                .then((networkResponse) => {
                    if (networkResponse && networkResponse.status === 200) {
                        const responseClone = networkResponse.clone();
                        caches.open(CACHE_NAME).then((cache) => {
                            cache.put(request, responseClone);
                        });
                    }
                    return networkResponse;
                })
                .catch(() => {
                    return cachedResponse || new Response('', { status: 504, statusText: 'Gateway Timeout' });
                });

            // Ha van a memóriában, azonnal visszaadjuk (0 ms), háttérben frissítünk
            return cachedResponse || fetchPromise;
        })
    );
});
// === [#HEX:F.06.49.00] END ===
