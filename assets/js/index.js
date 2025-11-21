document.addEventListener("DOMContentLoaded", () => {
  const listContainer = document.getElementById("umkm-list");
  const dataUrl = "assets/data/umkm.json";

  dataList = []

  fetch(dataUrl)
    .then(res => res.json())
    .then(data => {
      dataList = data
      // Ambil daftar kecamatan unik
      const kecamatanList = [...new Set(data.map(u => u.alamat))];

      renderKecamatan(kecamatanList, data);
    });

  // TAMPILKAN DAFTAR KECAMATAN
  function renderKecamatan(kecamatanList, data) {
    listContainer.innerHTML = "";

    kecamatanList.forEach((kec) => {
      const wrapper = document.createElement("div");
      wrapper.className = "col-12 mb-3";

      wrapper.innerHTML = `
        <div class="p-3 border rounded kec-header d-flex justify-content-between align-items-center"
             style="background:#fff; cursor:pointer;">
          <strong>${kec}</strong>
          <span style="font-size:22px;">›</span>
        </div>
        <div class="row g-4 mt-2 d-none" id="content-${kec}"></div>
      `;

      // Saat kecamatan di-klik → tampilkan UMKM-nya
      wrapper.querySelector(".kec-header").addEventListener("click", () => {
        const content = document.getElementById(`content-${kec}`);

        if (content.classList.contains("d-none")) {
          const filtered = data.filter(u => u.alamat === kec);
          renderUMKM(filtered, content);
          content.classList.remove("d-none");
        } else {
          content.classList.add("d-none");
        }
      });

      listContainer.appendChild(wrapper);
    });
  }

  // TAMPILKAN CARD UMKM DALAM KECAMATAN YANG DIPILIH
  function renderUMKM(list, container) {
    container.innerHTML = "";

    list.forEach((u) => {
      const shortDesc = u.deskripsi.substring(0, 80) + "...";

      const card = document.createElement("div");
      card.className = "col-md-4 col-sm-6 col-12";

      card.innerHTML = `
        <div class="card h-100 umkm-card">
          <img src="${u.gambar}" class="card-img-top" alt="${u.nama}">
          <div class="card-body">
            <h5 class="card-title">${u.nama}</h5>
            <p class="card-text"><small>${u.kategori}</small></p>
            <p class="text-muted">${shortDesc}</p>
          </div>
        </div>
      `;

      const id = dataList.indexOf(u);
      card.addEventListener("click", () => {
        window.location.href = `detail.html?id=${id}`;
      });

      container.appendChild(card);
    });
  }
});
