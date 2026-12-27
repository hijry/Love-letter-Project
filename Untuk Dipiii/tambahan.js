const amplop = document.querySelector('.amplop');
amplop.addEventListener('click', () => {
  amplop.classList.add('buka');

  // kelopak berjatuhan
  for (let i = 0; i < 14; i++) {
    const k = document.createElement('span');
    k.className = 'kelopak';
    k.style.left = Math.random() * 100 + 'vw';
    k.style.animationDuration = 7 + Math.random() * 7 + 's';
    k.style.animationDelay = Math.random() * 6 + 's';
    document.body.appendChild(k);
  }

  // isi muncul pelan saat di-scroll
  const lihat = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('sembunyi'); lihat.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll('figure, .surat h2, .isi-surat').forEach(el => {
    el.classList.add('sembunyi');
    lihat.observe(el);
  });
});

// --- LIGHTBOX FOTO FULL-SCREEN ---
document.addEventListener("DOMContentLoaded", () => {
  // Buat elemen modal lightbox secara otomatis lewat JS (tidak perlu ubah index.html)
  const overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";
  overlay.innerHTML = `
    <button class="lightbox-tutup" aria-label="Tutup foto">&times;</button>
    <img class="lightbox-gambar" src="" alt="">
    <p class="lightbox-caption"></p>
  `;
  document.body.appendChild(overlay);

  const imgFull = overlay.querySelector(".lightbox-gambar");
  const captionFull = overlay.querySelector(".lightbox-caption");
  const btnTutup = overlay.querySelector(".lightbox-tutup");

  // Pasang event klik ke semua foto di dalam galeri kenangan
  const semuaFigure = document.querySelectorAll(".kenangan figure");
  semuaFigure.forEach((fig) => {
    const imgAsli = fig.querySelector(".foto img");
    const captionAsli = fig.querySelector("figcaption");

    if (imgAsli) {
      fig.addEventListener("click", () => {
        imgFull.src = imgAsli.src;
        imgFull.alt = imgAsli.alt || "Foto kenangan";
        captionFull.textContent = captionAsli ? captionAsli.textContent : "";
        overlay.classList.add("aktif");
        document.body.style.overflow = "hidden"; // Kunci scroll halaman di belakang
      });
    }
  });

  // Fungsi menutup lightbox
  const tutupLightbox = () => {
    overlay.classList.remove("aktif");
    document.body.style.overflow = "";
  };

  btnTutup.addEventListener("click", tutupLightbox);

  // Tutup juga kalau area gelap di luar foto di-tap
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      tutupLightbox();
    }
  });
});

// --- EASTER EGG STIKER INTERAKTIF ---
document.addEventListener("DOMContentLoaded", () => {
  // Daftar pesan rahasia untuk tiap nama file stiker (silakan edit kata-katanya sesukamu!)
  const pesanStiker = {
    "Harry-Pawtter": "Wingardium Leviosa~ Semoga harimu selalu penuh keajaiban ✨",
    "spidey-stiker": "I love you 3000!🕸️❤️)",
    "spidey-kamera": "Cekrek! 📸",
    "kucing-imut": "Meow~ Always be happyy babe!",
    "kucing-hiu": "RAWRRRR 🦈🐱",
    "keju": "Say cheese!🧀💛",
    "matahari": "Keep shiningg babeee ☀️"
  };

  // Buat satu elemen balon pesan yang dipakai bergantian
  const balon = document.createElement("div");
  balon.className = "balon-rahasia";
  document.body.appendChild(balon);

  let timerBalon = null;

  const tampilkanBalon = (elStiker, teks) => {
    const rect = elStiker.getBoundingClientRect();
    
    // Posisikan balon di atas tengah stiker (aman agar tidak kepotong pinggir layar HP)
    let posX = rect.left + rect.width / 2;
    const batasKiri = 120;
    const batasKanan = window.innerWidth - 120;
    if (posX < batasKiri) posX = batasKiri;
    if (posX > batasKanan) posX = batasKanan;

    let posY = rect.top - 12;
    // Jika stiker terlalu dekat dengan tepi atas layar, taruh balon di bawah stiker
    if (posY < 70) {
      posY = rect.bottom + 12;
      balon.style.top = `${posY}px`;
      balon.style.bottom = "auto";
    } else {
      balon.style.top = "auto";
      balon.style.bottom = `${window.innerHeight - posY}px`;
    }

    balon.style.left = `${posX}px`;
    balon.textContent = teks;
    balon.classList.add("muncul");

    // Getar halus di HP yang mendukung
    if (navigator.vibrate) {
      navigator.vibrate(35);
    }

    clearTimeout(timerBalon);
    timerBalon = setTimeout(() => {
      balon.classList.remove("muncul");
    }, 3000);
  };

  // Cari semua gambar stiker berdasarkan kunci di pesanStiker
  Object.keys(pesanStiker).forEach((namaKunci) => {
    const daftarGambar = document.querySelectorAll(`img[src*="${namaKunci}"]`);
    daftarGambar.forEach((img) => {
      img.addEventListener("click", (e) => {
        e.stopPropagation();

        // Ulangi animasi membal tiap kali di-tap
        img.classList.remove("stiker-membal");
        void img.offsetWidth; // Trik trigger reflow CSS
        img.classList.add("stiker-membal");

        tampilkanBalon(img, pesanStiker[namaKunci]);
      });
    });
  });
});

// --- MUSIK LATAR OTOMATIS & TOMBOL KONTROL ---
document.addEventListener("DOMContentLoaded", () => {
  const musik = document.createElement("audio");
  musik.id = "bg-music";
  musik.src = "audio/lagu.mp3";
  musik.loop = true;
  musik.preload = "auto";
  document.body.appendChild(musik);

  const btnMusik = document.createElement("button");
  btnMusik.className = "tombol-musik";
  btnMusik.setAttribute("aria-label", "Putar atau Jeda Musik");
  btnMusik.innerHTML = `
    <span class="ikon-musik">♪</span>
    <span class="teks-musik">Putar Lagu</span>
  `;
  document.body.appendChild(btnMusik);

  const teksMusik = btnMusik.querySelector(".teks-musik");
  let sedangDiputar = false;

  const updateTampilanTombol = (aktif) => {
    sedangDiputar = aktif;
    if (aktif) {
      btnMusik.classList.add("berputar");
      teksMusik.textContent = "Jeda Lagu";
    } else {
      btnMusik.classList.remove("berputar");
      teksMusik.textContent = "Putar Lagu";
    }
  };

  btnMusik.addEventListener("click", (e) => {
    e.stopPropagation();
    if (sedangDiputar) {
      musik.pause();
      updateTampilanTombol(false);
    } else {
      musik.play();
      updateTampilanTombol(true);
    }
  });

  // Otomatis nyala saat layar pertama kali disentuh/diklik
  const mulaiOtomatis = () => {
    if (!sedangDiputar) {
      musik.play().then(() => {
        updateTampilanTombol(true);
      }).catch(() => {});
    }
    document.removeEventListener("click", mulaiOtomatis);
    document.removeEventListener("touchstart", mulaiOtomatis);
  };

  document.addEventListener("click", mulaiOtomatis);
  document.addEventListener("touchstart", mulaiOtomatis);
});
