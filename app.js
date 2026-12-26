const photos = uploader({ max: 3, size: 1280, quality: 0.9 });

$("buat").onsubmit = (e) => {
  e.preventDefault();
  if (!photos.length) return ($("status").textContent = "Pilih minimal 1 foto dulu.");
  if (!$("consent").checked) return ($("status").textContent = "Centang persetujuan foto dulu.");
  submit("/api/generate", {
    images: photos.map(toImage),
    target: $("target").value, style: $("style").value,
    ratio: $("ratio").value, notes: $("notes").value,
  }, (data) => {
    $("prompt").value = data.prompt;
    $("negative").value = data.negative;
    $("summary").textContent = data.ringkasan;
  }, "Menganalisis wajah…");
};
