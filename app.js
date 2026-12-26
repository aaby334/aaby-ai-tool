const faces = uploader({ max: 3, size: 1280, quality: 0.9 });
const designs = uploader({
  max: 1, size: 1600, quality: 0.85, input: "designFile", zone: "designDrop", list: "designThumbs",
  // Jika ada contoh desain, gaya diambil dari gambar itu.
  onChange: (p) => {
    $("style").disabled = p.length > 0;
    $("style").previousElementSibling.textContent = p.length ? "Gaya (ikut desain)" : "Gaya";
  },
});

$("buat").onsubmit = (e) => {
  e.preventDefault();
  const status = $("status");
  if (!faces.length && !designs.length) return (status.textContent = "Unggah foto wajah atau gambar desain dulu.");
  if (faces.length && !$("consent").checked) return (status.textContent = "Centang persetujuan foto dulu.");
  const hasFace = faces.length > 0, hasDesign = designs.length > 0;
  submit("/api/generate", {
    images: faces.map(toImage),
    design: hasDesign ? toImage(designs[0]) : null,
    target: $("target").value, style: $("style").value,
    ratio: $("ratio").value, notes: $("notes").value,
  }, (data) => {
    $("prompt").value = data.prompt;
    $("negative").value = data.negative;
    $("summary").textContent = data.ringkasan;
    $("attach").textContent = hasFace
      ? "lampirkan juga foto wajah aslimu saat memakai prompt ini. Teks saja tidak bisa meniru wajah secara akurat." +
        (hasDesign ? " Gambar desain tidak perlu dilampirkan." : "")
      : "kemiripan desain lebih tinggi jika gambar contohnya juga kamu lampirkan sebagai referensi gaya.";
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
  }, hasDesign ? "Menganalisis gambar…" : "Menganalisis wajah…");
};
