const CACHE_NAME = "dassa-mp3-v15";
// Songs live in their own cache so app updates don't download them again
const MUSIC_CACHE = "dassa-mp3-music";

// "./" is the page itself (some hosts redirect ./index.html, which breaks offline launch)
const CORE = ["./", "./style.css", "./input.js", "./manifest.json"];
const IMAGES = [
    "icon-192.png", "icon-512.png", "play.png", "pause.png", "mascot-bg.webp", "melt.png",
    "frame1.png", "frame2.png", "frame3.png", "frame4.png",
    "frame5.png", "frame6.png", "frame7.png", "frame8.png",
].map((name) => `./images/${name}`);


self.addEventListener("install", (event) => {
    const fresh = (url) => new Request(url, { cache: "reload" });
    event.waitUntil(
        caches.open(CACHE_NAME).then(async (cache) => {
            await cache.addAll(CORE.map(fresh));
            await Promise.allSettled(IMAGES.map((url) => cache.add(fresh(url))));
        })
    );

    self.skipWaiting();
});


self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME && key !== MUSIC_CACHE)
                    .map((key) => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});


// Audio seeking asks for byte ranges, so cut them out of the cached file
async function rangeResponse(request, cached) {
    const blob = await cached.blob();
    const match = /bytes=(\d*)-(\d*)/.exec(request.headers.get("range"));
    if (!match) return new Response(blob, { headers: cached.headers });
    let start = match[1] ? Number(match[1]) : Math.max(0, blob.size - Number(match[2]));
    let end = match[1] && match[2] ? Math.min(Number(match[2]), blob.size - 1) : blob.size - 1;
    if (start >= blob.size) {
        return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${blob.size}` } });
    }
    return new Response(blob.slice(start, end + 1), {
        status: 206,
        headers: {
            "Content-Type": cached.headers.get("Content-Type") || "audio/mpeg",
            "Content-Range": `bytes ${start}-${end}/${blob.size}`,
            "Content-Length": String(end - start + 1),
            "Accept-Ranges": "bytes",
        },
    });
}

self.addEventListener("fetch", (event) => {
    const request = event.request;
    event.respondWith(
        caches.match(request).then((cached) => {
            if (cached) {
                return request.headers.has("range") ? rangeResponse(request, cached) : cached;
            }
            return fetch(request).catch(() =>
                request.mode === "navigate" ? caches.match("./") : Response.error()
            );
        })
    );
});
