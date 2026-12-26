const $ = (id) => document.getElementById(id);
let photos = [];

// Perkecil foto di browser supaya total kiriman tetap di bawah batas Vercel (4,5 MB).
async function shrink(file) {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.9);
}

function render() {
  $("thumbs").replaceChildren(...photos.map((url, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Hapus foto ${i + 1}`);
    const img = new Image();
    img.src = url;
    img.alt = "";
    const x = document.createElement("span");
    x.textContent = "×";
    b.append(img, x);
    b.onclick = () => { photos.splice(i, 1); render(); };
    return b;
  }));
}

async function add(files) {
  $("status").textContent = "";
  for (const f of files) {
    if (photos.length >= 3) { $("status").textContent = "Maksimal 3 foto."; break; }
    try { photos.push(await shrink(f)); }
    catch { $("status").textContent = `${f.name} tidak bisa dibaca. Gunakan JPG, PNG, atau WEBP.`; }
  }
  render();
}

$("file").onchange = (e) => { add([...e.target.files]); e.target.value = ""; };
const drop = $("drop");
drop.ondragover = (e) => { e.preventDefault(); drop.classList.add("over"); };
drop.ondragleave = () => drop.classList.remove("over");
drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove("over"); add([...e.dataTransfer.files]); };

$("buat").onsubmit = async (e) => {
  e.preventDefault();
  const status = $("status");
  if (!photos.length) return (status.textContent = "Pilih minimal 1 foto dulu.");
  if (!$("consent").checked) return (status.textContent = "Centang persetujuan foto dulu.");
  $("go").disabled = true;
  status.textContent = "Menganalisis wajah…";
  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-app-password": $("pass").value },
      body: JSON.stringify({
        images: photos.map((u) => ({ mime: "image/jpeg", data: u.split(",")[1] })),
        target: $("target").value, style: $("style").value,
        ratio: $("ratio").value, notes: $("notes").value,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) $("passBox").hidden = false;
    if (!res.ok) throw new Error(data.error || `Gagal (${res.status}).`);
    $("prompt").value = data.prompt;
    $("negative").value = data.negative;
    $("summary").textContent = data.ringkasan;
    $("result").hidden = false;
    $("result").scrollIntoView();
    status.textContent = "";
  } catch (err) {
    status.textContent = err.message;
  } finally {
    $("go").disabled = false;
  }
};

document.querySelectorAll("[data-copy]").forEach((btn) => {
  const label = btn.textContent;
  btn.onclick = async () => {
    const box = $(btn.dataset.copy);
    try { await navigator.clipboard.writeText(box.value); btn.textContent = "Tersalin ✓"; }
    catch { box.select(); btn.textContent = "Tekan Ctrl+C"; }
    setTimeout(() => (btn.textContent = label), 1800);
  };
});
