'use strict';

importScripts('/uv/uv.bundle.js');
importScripts('/uv/uv.config.js');
importScripts('/uv/uv.sw.js');
importScripts('/adblock.js');

const uv = new UVServiceWorker();

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  if (event.request.url.startsWith(location.origin + __uv$config.prefix)) {
    event.respondWith(isAd(event.request.url)
      ? new Response(null, { status: 204 })
      : uv.fetch(event));
  }
});
