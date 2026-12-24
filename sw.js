/* Pembersih: alamat lama sudah pindah. Berkas ini mencabut service worker lama dan menghapus cache-nya. Pengalihan dilakukan oleh halaman pemberitahuan (index.html), bukan di sini. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.registration.unregister()));
});
