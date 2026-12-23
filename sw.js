/* Pembersih: alamat lama sudah pindah. Berkas ini mencabut service worker lama dan menghapus cache-nya. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({type: "window"}))
    .then(cs => cs.forEach(c => { try { c.navigate("https://kuawuluhan.vercel.app/"); } catch (e) {} })));
});
