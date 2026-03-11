const CACHE_NAME = 'calc-cache-v1';
const urlsToCache = [
    'index.html',
    'manifest.json',
    'icon.png'
];

// ตอนติดตั้งแอป ให้โหลดไฟล์เก็บเข้าโกดัง (Cache)
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
    );
});

// ตอนใช้งานจริง ถ้าไม่มีเน็ต ให้ดึงของจากโกดังมาแสดง
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});