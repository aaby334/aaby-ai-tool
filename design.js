const shots = uploader({ max: 1, size: 2000, quality: 0.85 });

$("form").onsubmit = (e) => {
  e.preventDefault();
  if (!shots.length) return ($("status").textContent = "Pilih 1 screenshot dulu.");
  submit("/api/design", { image: toImage(shots[0]), stack: $("stack").value }, (data) => {
    $("summary").textContent = data.ringkasan;
    $("prompt").value = data.prompt;
    $("colors").replaceChildren(...data.warna.map(({ hex, peran }) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "swatch";
      const chip = document.createElement("i");
      chip.style.background = hex;
      const code = document.createElement("b");
      code.textContent = hex;
      const role = document.createElement("small");
      role.textContent = peran;
      b.append(chip, code, role);
      b.onclick = async () => {
        if (await copy(hex)) { code.textContent = "Tersalin ✓"; setTimeout(() => (code.textContent = hex), 1500); }
      };
      return b;
    }));
    $("details").replaceChildren(...data.detail.flatMap(([judul, isi]) => {
      const dt = document.createElement("dt"), dd = document.createElement("dd");
      dt.textContent = judul;
      dd.textContent = isi;
      return [dt, dd];
    }));
  }, "Mengidentifikasi desain…");
};
