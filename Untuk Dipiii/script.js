document.addEventListener("DOMContentLoaded", () => {
  const wadahBintangList = document.querySelectorAll(".wadah-bintang");

  const titikKilau = [
    { top: "5%", left: "34%", size: 5 },
    { top: "14%", left: "33%", size: 4 },
    { top: "20%", left: "29%", size: 6 },
    { top: "28%", left: "22%", size: 5 },
    { top: "35%", left: "20%", size: 7 },
    { top: "38%", left: "43%", size: 5 },
    { top: "42%", left: "29%", size: 6 },
    { top: "46%", left: "15%", size: 4 },
    { top: "52%", left: "30%", size: 7 },
    { top: "57%", left: "7%", size: 5 },
    { top: "63%", left: "14%", size: 6 },
    { top: "68%", left: "26%", size: 4 },
    { top: "72%", left: "46%", size: 5 },
    { top: "76%", left: "63%", size: 6 },
    { top: "80%", left: "75%", size: 7 },
    { top: "85%", left: "53%", size: 5 },
    { top: "91%", left: "78%", size: 6 },
    { top: "95%", left: "60%", size: 5 }
  ];

  wadahBintangList.forEach((wadah) => {
    titikKilau.forEach((titik) => {
      const el = document.createElement("span");
      el.classList.add("kilau");

      el.style.top = titik.top;
      el.style.left = titik.left;
      el.style.width = `${titik.size}px`;
      el.style.height = `${titik.size}px`;

      const durasi = (1.8 + Math.random() * 2.4).toFixed(2);
      const tunda = (Math.random() * 3.5).toFixed(2);

      el.style.setProperty("--durasi", `${durasi}s`);
      el.style.setProperty("--tunda", `${tunda}s`);

      wadah.appendChild(el);
    });
  });
});
