document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("detail-container");
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");
  const dataUrl = "assets/data/umkm.json";

  fetch(dataUrl)
    .then((res) => res.json())
    .then((data) => {
      const u = data[id];
      if (!u) {
        container.innerHTML = `<div class="alert alert-danger">Data tidak ditemukan.</div>`;
        return;
      }

      // === TAMPILKAN DETAIL ===
      container.innerHTML = `
      <div class="card">
        <div class="card-body">
          <h2 class="card-title">${u.nama}</h2>
          <p>${u.deskripsi}</p>
          <p><strong>Kategori:</strong> ${u.kategori}</p>
          <p><strong>Alamat:</strong> ${u.alamat}</p>
          <p>${u.alamat_lengkap}</p>

          ${u.galeri ? `
          <h4 class="mt-4">Galeri Foto</h4>
          <div class="gallery-box">
            ${u.galeri.map(g => `<img src="${g}" alt="Foto UMKM">`).join("")}
          </div>` : ""}

          <h4 class="mt-4">Hubungi UMKM</h4>
          <div class="d-flex flex-wrap gap-2 mt-2">

            <a href="https://wa.me/${u.kontak}" target="_blank"
              class="btn-wa">
              <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/whatsapp.svg" alt="wa">
              WhatsApp
            </a>

            ${u.instagram ? `
            <a href="https://instagram.com/${u.instagram}" target="_blank"
              class="btn-ig">
              <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg" alt="ig">
              Instagram
            </a>
            ` : ""}
          </div>

          <h4 class="mt-4">Lokasi UMKM</h4>
          <div id="map" style="height:320px; border-radius:12px;" class="mt-2"></div>

          <div class="button text-center mb-4">
            <a href="katalog.html" class="btn btn-lg btn-cta me-2 mt-3">Kembali</a>
          </div>
        </div>
      </div>
    `;

      // === TAMPILKAN MAP ===
      const map = L.map('map').setView([u.lat, u.lng], 16);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap'
      }).addTo(map);

      L.marker([u.lat, u.lng]).addTo(map)
        .bindPopup(`<b>${u.nama}</b><br>${u.alamat}`)
        .openPopup();
    });
});
