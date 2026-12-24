// Genera las imágenes Open Graph (1200x630) en public/og/.
// Uso: npm run og   (vuelve a correrlo si cambias el título o la propuesta de valor)
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = path.join(process.cwd(), "public", "og");

const copy = {
  es: {
    line1: "Agentes y aplicaciones con LLMs,",
    line2: "y deep learning para salud.",
    tags: "function calling · RAG · PyTorch · full stack",
    note: "conversación de prueba",
    chat: ["2 bolsas de cemento y un foco LED", "consultar_productos", "Total: S/ 64.90", "registrar_pedido"],
  },
  en: {
    line1: "LLM agents and applications,",
    line2: "and deep learning for healthcare.",
    tags: "function calling · RAG · PyTorch · full stack",
    note: "test conversation",
    chat: ["2 bags of cement and an LED bulb", "consultar_productos", "Total: S/ 64.90", "registrar_pedido"],
  },
};
const ROLE = "AI & Machine Learning Engineer";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Conversación del asistente de ventas a la derecha.
function chat([user, tool1, bot, tool2], sans, mono) {
  const tool = (y, t) => `<rect x="790" y="${y}" width="3" height="34" fill="#5fd4c3"/><rect x="806" y="${y}" width="${t.length * 11 + 22}" height="34" rx="5" fill="#12302c"/><text x="817" y="${y + 23}" font-family="${mono}" font-size="18" fill="#5fd4c3">${t}</text>`;
  return `<rect x="760" y="130" width="380" height="314" rx="16" fill="#11171a" stroke="#2a353a"/>
  <rect x="800" y="160" width="316" height="54" rx="12" fill="#e4e9e7"/><text x="958" y="193" text-anchor="middle" font-family="${sans}" font-size="18" fill="#0b0f11">${user}</text>
  ${tool(240, tool1)}
  <rect x="790" y="300" width="190" height="54" rx="12" fill="#0b0f11" stroke="#2a353a"/><text x="812" y="334" font-family="${sans}" font-size="20" fill="#e4e9e7">${bot}</text>
  ${tool(380, tool2)}`;
}

function svg(t) {
  const sans = "'IBM Plex Sans','Segoe UI',Arial,sans-serif";
  const mono = "'IBM Plex Mono',Consolas,'Courier New',monospace";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0b0f11"/>
  <g stroke="#1b2327" stroke-width="1">
    ${Array.from({ length: 50 }, (_, i) => `<line x1="${i * 24}" y1="0" x2="${i * 24}" y2="630"/>`).join("")}
    ${Array.from({ length: 27 }, (_, i) => `<line x1="0" y1="${i * 24}" x2="1200" y2="${i * 24}"/>`).join("")}
  </g>
  <rect x="0" y="0" width="1200" height="630" fill="url(#fade)"/>
  <defs><linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#0b0f11" stop-opacity="0.95"/><stop offset="0.6" stop-color="#0b0f11" stop-opacity="0.6"/><stop offset="1" stop-color="#0b0f11" stop-opacity="0.2"/></linearGradient></defs>
  ${chat(t.chat, sans, mono)}
  <text x="760" y="474" font-family="${mono}" font-size="17" fill="#84918d">${esc(t.note)}</text>
  <circle cx="84" cy="112" r="6" fill="#5fd4c3"/>
  <text x="102" y="120" font-family="${mono}" font-size="24" fill="#9aa6a3">gabo52.github.io</text>
  <text x="80" y="268" font-family="${sans}" font-size="92" font-weight="600" fill="#e4e9e7">Gabriel Durán</text>
  <text x="82" y="330" font-family="${mono}" font-size="33" fill="#5fd4c3">${esc(ROLE)}</text>
  <text x="82" y="420" font-family="${sans}" font-size="34" fill="#c4cdca">${esc(t.line1)}</text>
  <text x="82" y="464" font-family="${sans}" font-size="34" fill="#c4cdca">${esc(t.line2)}</text>
  <text x="82" y="560" font-family="${mono}" font-size="22" fill="#6c7875">${esc(t.tags)}</text>
</svg>`;
}

await mkdir(OUT, { recursive: true });
for (const [lang, t] of Object.entries(copy)) {
  const file = path.join(OUT, `og-${lang}.png`);
  await sharp(Buffer.from(svg(t))).png({ compressionLevel: 9 }).toFile(file);
  console.log("OK", file);
}
