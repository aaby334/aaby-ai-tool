const $ = (id) => document.getElementById(id);

// Perkecil gambar di browser supaya kiriman tetap di bawah batas Vercel (4,5 MB).
async function shrink(file, max, quality) {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  let side = max, q = quality, url;
  do {
    const scale = Math.min(1, side / Math.max(bmp.width, bmp.height));
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    url = canvas.toDataURL("image/jpeg", q);
    side *= 0.85;
    q = Math.max(0.7, q - 0.04);
  } while (url.length > 600000 && side > 600); // 6 gambar tetap muat di batas Vercel
  return url;
}

// Unggah gambar: klik/seret, placeholder skeleton saat diproses, pratinjau bisa dihapus.
function uploader({ max, size, quality, input = "file", zone = "drop", list = "thumbs", onChange = () => {} }) {
  const photos = [];
  const render = () => (onChange(photos), $(list).replaceChildren(...photos.map((url, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Hapus gambar ${i + 1}`);
    const img = new Image();
    img.src = url;
    img.alt = "";
    const x = document.createElement("span");
    x.textContent = "×";
    b.append(img, x);
    b.onclick = () => { photos.splice(i, 1); render(); };
    return b;
  })));
  let queue = Promise.resolve();
  const add = (files) => (queue = queue.then(async () => {
    $("status").textContent = "";
    if (max === 1 && files.length) photos.length = 0;
    for (const f of files) {
      if (photos.length >= max) { $("status").textContent = `Maksimal ${max} gambar.`; break; }
      const sk = document.createElement("div");
      sk.className = "sk thumb";
      $(list).append(sk);
      try { photos.push(await shrink(f, size, quality)); }
      catch { $("status").textContent = `${f.name} tidak bisa dibaca. Gunakan JPG, PNG, atau WEBP.`; }
      render();
    }
  }));
  $(input).onchange = (e) => { add([...e.target.files]); e.target.value = ""; };
  const drop = $(zone);
  drop.ondragover = (e) => { e.preventDefault(); drop.classList.add("over"); };
  drop.ondragleave = () => drop.classList.remove("over");
  drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove("over"); add([...e.dataTransfer.files]); };
  return photos;
}

const toImage = (url) => ({ mime: "image/jpeg", data: url.split(",")[1] });

// Kirim ke server sambil menampilkan skeleton di tempat hasil.
async function submit(path, body, show, loading) {
  const status = $("status");
  $("go").disabled = true;
  $("result").hidden = true;
  $("empty").hidden = true;
  $("skeleton").hidden = false;
  $("skeleton").scrollIntoView({ block: "nearest" });
  status.textContent = loading;
  try {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-app-password": $("pass").value },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) $("passBox").hidden = false;
    if (!res.ok) throw new Error(data.error || `Gagal (${res.status}).`);
    show(data);
    $("skeleton").hidden = true;
    $("result").hidden = false;
    $("result").scrollIntoView();
    status.textContent = "";
  } catch (err) {
    status.textContent = err.message;
    $("empty").hidden = false;
    status.scrollIntoView({ block: "center" });
  } finally {
    $("skeleton").hidden = true;
    $("go").disabled = false;
  }
}

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch { return false; }
}

document.querySelectorAll("[data-copy]").forEach((btn) => {
  const label = btn.textContent;
  btn.onclick = async () => {
    const box = $(btn.dataset.copy);
    if (await copy(box.value)) btn.textContent = "Tersalin ✓";
    else { box.select(); btn.textContent = "Tekan Ctrl+C"; }
    setTimeout(() => (btn.textContent = label), 1800);
  };
});
