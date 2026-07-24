/// <reference lib="webworker" />

declare const self: ServiceWorkerGlobalScope;

const VERSION = "unquiet-walls-v2";
const STATIC_CACHE = `${VERSION}-static`;
const HTML_CACHE = `${VERSION}-html`;
const MEDIA_CACHE = `${VERSION}-media`;
const CORE_ASSETS = [
  "/",
  "/prompt/",
  "/offline",
  "/fragments/offline",
  "/manifest.webmanifest",
  "/assets/app.js",
  "/assets/app.css",
  "/fonts/italiana-latin-400-normal.woff2",
  "/fonts/afacad-latin-wght-normal.woff2",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-icon.png",
  "/media/unquiet-walls-poster.jpg",
  "/media/unquiet-walls-room.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map(async (asset) => {
          const response = await fetch(new Request(asset, { cache: "reload" }));
          if (response.ok) await cache.put(asset, response);
        })
      );
      await self.skipWaiting();
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    Promise.all([
      caches
        .keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter((key) => key.startsWith("unquiet-walls-") && !key.startsWith(VERSION))
              .map((key) => caches.delete(key))
          )
        ),
      self.clients.claim()
    ])
  );
});

self.addEventListener("message", (event) => {
  const data = event.data as { type?: string; url?: string };
  if (data.type === "SKIP_WAITING") {
    void self.skipWaiting();
  }
  if (data.type === "CACHE_MEDIA" && data.url) {
    event.waitUntil(
      cacheMedia(data.url).then((ok) => {
        event.source?.postMessage({ type: "MEDIA_CACHED", ok });
      })
    );
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isHtmx = request.headers.get("HX-Request") === "true";
  const acceptsHtml =
    request.mode === "navigate" ||
    isHtmx ||
    request.headers.get("Accept")?.includes("text/html");

  if (url.pathname.startsWith("/media/")) {
    event.respondWith(mediaResponse(request));
    return;
  }

  if (acceptsHtml) {
    event.respondWith(networkFirstHtml(request, isHtmx));
    return;
  }

  event.respondWith(cacheFirst(request));
});

async function networkFirstHtml(
  request: Request,
  isHtmx: boolean
): Promise<Response> {
  const cache = await caches.open(HTML_CACHE);
  const key = htmlCacheKey(request.url, isHtmx);

  try {
    const response = await fetch(request);
    if (response.ok) {
      await cache.put(key, response.clone());
    }
    return response;
  } catch {
    const cached = await cache.match(key);
    if (cached) return cached;

    const staticCache = await caches.open(STATIC_CACHE);
    const fallback = await staticCache.match(
      isHtmx ? "/fragments/offline" : "/offline"
    );
    if (fallback) return fallback;

    return new Response(
      isHtmx
        ? '<aside class="inline-offline" role="status"><strong>The network is quiet.</strong><span>This fragment is not cached yet.</span></aside>'
        : "<!doctype html><title>Offline — Unquiet Walls</title><main><h1>The room is still here.</h1><p>Reconnect to continue.</p></main>",
      {
        status: 503,
        headers: { "Content-Type": "text/html; charset=utf-8" }
      }
    );
  }
}

function htmlCacheKey(urlValue: string, isHtmx: boolean): Request {
  const url = new URL(urlValue);
  if (isHtmx) url.searchParams.set("__htmx_fragment", "1");
  return new Request(url.toString());
}

async function cacheFirst(request: Request): Promise<Response> {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(STATIC_CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

async function mediaResponse(request: Request): Promise<Response> {
  const cache = await caches.open(MEDIA_CACHE);
  const cacheKey = new Request(request.url);
  const cached = await cache.match(cacheKey);
  const range = request.headers.get("Range");

  if (cached && range) {
    return createRangeResponse(cached, range);
  }
  if (cached) return cached;

  const response = await fetch(request);
  if (!range && response.ok && response.status === 200) {
    await cache.put(cacheKey, response.clone());
  }
  return response;
}

async function cacheMedia(url: string): Promise<boolean> {
  const cache = await caches.open(MEDIA_CACHE);
  const cacheKey = new Request(url);
  if (await cache.match(cacheKey)) return true;

  try {
    const response = await fetch(cacheKey);
    if (response.ok && response.status === 200) {
      await cache.put(cacheKey, response);
      return true;
    }
    return false;
  } catch {
    // Media caching is opportunistic; document resilience remains intact.
    return false;
  }
}

async function createRangeResponse(
  response: Response,
  rangeHeader: string
): Promise<Response> {
  const buffer = await response.arrayBuffer();
  const total = buffer.byteLength;
  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);

  if (!match) {
    return new Response(buffer, {
      status: 200,
      headers: response.headers
    });
  }

  let start = match[1] ? Number(match[1]) : 0;
  let end = match[2] ? Number(match[2]) : total - 1;

  if (!match[1] && match[2]) {
    const suffixLength = Number(match[2]);
    start = Math.max(0, total - suffixLength);
    end = total - 1;
  }

  start = Math.max(0, start);
  end = Math.min(total - 1, end);

  if (start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${total}` }
    });
  }

  const headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Range", `bytes ${start}-${end}/${total}`);
  headers.set("Content-Length", String(end - start + 1));

  return new Response(buffer.slice(start, end + 1), {
    status: 206,
    statusText: "Partial Content",
    headers
  });
}

export {};
