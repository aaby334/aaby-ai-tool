const faces = uploader({ max: 5, size: 2000, quality: 0.88 });
const designs = uploader({
  max: 1, size: 1600, quality: 0.85, input: "designFile", zone: "designDrop", list: "designThumbs",
  // Jika ada contoh desain, gaya diambil dari gambar itu.
  onChange: (p) => {
    $("styleSet").disabled = p.length > 0;
    $("styleLabel").textContent = p.length ? "Gaya (ikut contoh desain)" : "Gaya";
  },
});

// Potong wajah yang terdeteksi dari foto asli untuk ditampilkan.
function crop(url, box) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const img = new Image();
  img.onload = () => {
    const [y1, x1, y2, x2] = box.map((v, i) => (v / 1000) * (i % 2 ? img.width : img.height));
    const s = Math.min(Math.max(x2 - x1, y2 - y1) * 1.4, img.width, img.height);
    const x = Math.min(Math.max((x1 + x2 - s) / 2, 0), img.width - s);
    const y = Math.min(Math.max((y1 + y2 - s) / 2, 0), img.height - s);
    canvas.getContext("2d").drawImage(img, x, y, s, s, 0, 0, 128, 128);
  };
  img.src = url;
  return canvas;
}

$("buat").onsubmit = (e) => {
  e.preventDefault();
  const status = $("status");
  if (!faces.length && !designs.length) return (status.textContent = "Unggah foto style atau foto subjek dulu.");
  if (faces.length && !$("consent").checked) return (status.textContent = "Centang persetujuan foto dulu.");
  const sent = [...faces];
  const hasDesign = designs.length > 0;
  const pick = e.target.elements;
  submit("/api/generate", {
    images: sent.map(toImage),
    design: hasDesign ? toImage(designs[0]) : null,
    target: pick.target.value, style: pick.style.value,
    ratio: pick.ratio.value, notes: $("notes").value,
  }, (data) => {
    const n = data.orang.length;
    $("count").textContent = n ? `${n} orang terdeteksi` : "Prompt desain";
    $("prompt").value = data.prompt;
    $("summary").textContent = data.ringkasan;
    $("people").replaceChildren(...data.orang.map((p, i) => {
      const li = document.createElement("li");
      const text = document.createElement("span");
      const name = document.createElement("b");
      name.textContent = `Orang ${i + 1} (foto subjek ${p.foto}). `;
      text.append(name, p.ringkasan);
      li.append(p.box ? crop(sent[p.foto - 1], p.box) : document.createElement("i"), text);
      return li;
    }));
    $("attach").textContent = n && hasDesign
      ? "di Gemini (buat gambar), lampirkan 2 foto urut: 1) foto style, 2) foto subjek (wajahmu), lalu tempel prompt ini dan generate. Urutan jangan kebalik: foto pertama cuma style, wajah diambil persis dari foto kedua." +
        (sent.length > 1 ? " Foto subjek berikutnya lampirkan sesudahnya dengan urutan yang sama." : "") +
        " Teks saja tidak bisa meniru wajah secara akurat." +
        (n > 1 ? " Untuk 2 orang atau lebih, periksa tiap wajah karena AI lebih mudah tertukar." : "")
      : n
        ? "lampirkan juga foto subjek aslinya saat memakai prompt ini. Teks saja tidak bisa meniru wajah secara akurat."
        : "lampirkan foto style sebagai foto pertama saat memakai prompt ini. Wajah di foto itu tidak ditiru.";
    $("colors").replaceChildren(...data.warna.map((hex) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "swatch";
      const chip = document.createElement("i");
      chip.style.background = hex;
      const code = document.createElement("b");
      code.textContent = hex;
      b.append(chip, code);
      b.onclick = async () => {
        if (await copy(hex)) { code.textContent = "Tersalin ✓"; setTimeout(() => (code.textContent = hex), 1500); }
      };
      return b;
    }));
  }, "Mendeteksi wajah dan menyusun prompt…");
};

// Hapus pesan error begitu pengguna mengubah isian.
$("buat").addEventListener("change", () => { if (!$("go").disabled) $("status").textContent = ""; });
