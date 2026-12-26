// Dipakai bersama oleh semua endpoint (file berawalan _ tidak menjadi endpoint di Vercel).
const DEFAULT_MODEL = "gemini-3.8-flash";
// Cadangan bila model utama sibuk (503) / kuota sesaat (429) / pensiun (404).
const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-flash-lite-latest"];
export const MIME = ["image/jpeg", "image/png", "image/webp"];
export const validImage = (i) => MIME.includes(i?.mime) && typeof i.data === "string";

export function guard(req, res) {
  const fail = (code, error) => (res.status(code).json({ error }), false);
  if (req.method !== "POST") return fail(405, "Gunakan metode POST.");
  const { GEMINI_API_KEY, APP_PASSWORD } = process.env;
  if (!GEMINI_API_KEY) return fail(500, "GEMINI_API_KEY belum diisi di server.");
  if (APP_PASSWORD && req.headers["x-app-password"] !== APP_PASSWORD) return fail(401, "Kata sandi aplikasi salah.");
  return true;
}

export class HttpError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

export async function askGemini({ system, parts, schema }) {
  const { GEMINI_API_KEY, GEMINI_MODEL } = process.env;
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: "user", parts }],
    generationConfig: { responseMimeType: "application/json", responseSchema: schema },
  });
  const models = [...new Set([GEMINI_MODEL || DEFAULT_MODEL, ...FALLBACK_MODELS])];
  let r, json;
  const deadline = Date.now() + 55000;
  for (const model of models) {
    const budget = deadline - Date.now();
    if (budget < 8000) break;
    try {
      r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
          signal: AbortSignal.timeout(Math.min(25000, budget)),
          body,
        }
      );
    } catch (e) {
      console.error("Gemini timeout/network", model, e?.name);
      r = null;
      continue;
    }
    json = await r.json();
    if (r.ok) break;
    console.error("Gemini error", model, r.status, json?.error?.message);
    if (![404, 429, 500, 503].includes(r.status)) break;
  }
  if (!r) {
    throw new HttpError(504, "Gemini kelamaan merespons. Coba lagi, atau pakai foto yang lebih kecil.");
  }
  if (!r.ok) {
    throw new HttpError(502, r.status === 429
      ? "Kuota Gemini habis. Coba lagi nanti."
      : r.status === 503
        ? "Model Gemini lagi sibuk banget. Tunggu sebentar lalu coba lagi."
        : `Gemini menolak permintaan (${r.status}). Cek API key dan nama model.`);
  }
  const text = (json.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("");
  if (!text) throw new HttpError(422, "Gambar tidak bisa diproses. Coba gambar lain.");
  return JSON.parse(text);
}

export function sendError(res, e) {
  if (e instanceof HttpError) return res.status(e.code).json({ error: e.message });
  console.error(e);
  return res.status(500).json({ error: "Terjadi kesalahan di server. Coba lagi." });
}
