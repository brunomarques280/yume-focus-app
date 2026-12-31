const release={"version":"37f8ea32c263d63163e2","entry":"./assets/index-BBb6BWya.js","required":["./","./moon.svg","./manifest.webmanifest","./192.png","./512.png","./180.png","./cover.webp","./cat.webp","./assets/dm-sans-extra-wght-normal-DajbPUxc.woff2","./assets/dm-sans-latin-ext-wght-normal-CHYKTauU.woff2","./assets/dm-sans-latin-wght-normal-B-1ZcOuy.woff2","./assets/drag-measure-D1nxlcqj.js","./assets/index-7bTJTkN3.css","./assets/index-BBb6BWya.js","./assets/layout-fetched-Cb7TwNkF.js","./assets/measure-C9-R0dp6.js","./assets/muralha-DSMncQ-t.webp","./assets/muralha-fixa-5PYXQi1J.webp","./assets/outfit-extra-wght-normal-DlMOcSt8.woff2","./assets/outfit-latin-ext-wght-normal-DfYAI4ZV.woff2","./assets/outfit-latin-wght-normal-DvKvCyLK.woff2","./assets/ratinhos-1-DycZC5aH.webp","./assets/ratinhos-10-DnM6YsNd.webp","./assets/ratinhos-2-OxBjkFPb.webp","./assets/ratinhos-3-DICy9Hux.webp","./assets/ratinhos-4-BiogSSE1.webp","./assets/ratinhos-5-D9YyTHXU.webp","./assets/ratinhos-6-CI9n6uF-.webp","./assets/ratinhos-7-yB1Tib9D.webp","./assets/ratinhos-8-DjRVnPRH.webp","./assets/ratinhos-9-DeHWY6dT.webp","./assets/rolldown-runtime-Dl_DZoUm.js","./assets/titas-1-B28XY948.webp","./assets/titas-2-BQZM_x9Q.webp","./assets/titas-3-CEWe-KXT.webp","./scenes/autumn-haven.webp","./scenes/autumn-wide.webp","./scenes/rain.webp","./scenes/portrait.webp","./music/folhas.mp3","./music/cartas.mp3","./music/cais.mp3","./music/ponte.mp3","./music/reflexos.mp3"],"optional":["./scenes/autumn-haven-sm.webp","./scenes/cafe-sm.webp","./scenes/cafe.webp","./scenes/forest-sm.webp","./scenes/forest.webp","./scenes/gold-sm.webp","./scenes/gold.webp","./scenes/portrait-sm.webp","./scenes/rain-sm.webp","./scenes/sakura-sm.webp","./scenes/sakura.webp","./scenes/stars-sm.webp","./scenes/stars.webp","./scenes/train-sm.webp","./scenes/train.webp","./scenes/winter-sm.webp","./scenes/winter.webp"]};
// The build prepends the static files and revision for this scope.
const prefix = 'yume-' + self.registration.scope + '-'
const key = prefix + release.version
const fresh = (url) => new Request(url, { cache: 'reload' })
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(key)
      // Never pair the previous home page in the HTTP cache with new scripts.
      await cache.addAll(release.required.map(fresh))
      const home = await cache.match('./')
      if (!home || !(await home.text()).includes(release.entry)) {
        throw Error('Página e arquivos de versões diferentes')
      }
      await Promise.allSettled(
        release.optional.map((url) => cache.add(fresh(url))),
      )
    })(),
  )
})
// Keep the current version active until all its windows have closed.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const old = (await caches.keys()).filter(
        (name) => name.startsWith(prefix) && name !== key,
      )
      await Promise.all(old.map((name) => caches.delete(name)))
      await self.clients.claim()
    })(),
  )
})
async function partial(response, range) {
  const match = /^bytes=(\d+)-(\d*)$/.exec(range)
  if (!match) return response
  const blob = await response.blob()
  const start = Number(match[1])
  const end =
    match[2] === '' ? blob.size - 1 : Math.min(Number(match[2]), blob.size - 1)
  if (start > end)
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': 'bytes */' + blob.size },
    })
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + blob.size,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  })
}
self.addEventListener('fetch', (event) => {
  const request = event.request,
    url = new URL(request.url),
    scope = self.registration.scope
  if (request.method !== 'GET' || !url.href.startsWith(scope) || url.search)
    return
  const path = './' + url.href.slice(scope.length)
  if (!release.required.includes(path) && !release.optional.includes(path))
    return
  event.respondWith(
    (async () => {
      const cache = await caches.open(key)
      const hit = await cache.match(request, { ignoreVary: true })
      if (hit) {
        const range = request.headers.get('Range')
        return range && path.startsWith('./music/') ? partial(hit, range) : hit
      }
      const result = await fetch(request)
      if (result.status === 200 && release.optional.includes(path))
        await cache.put(request, result.clone())
      return result
    })(),
  )
})
