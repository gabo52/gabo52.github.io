// Genera las imágenes Open Graph (1200x630) en public/og/.
// Uso: npm run og   (vuelve a correrlo si cambias el título o la propuesta de valor)
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = path.join(process.cwd(), "public", "og");

const copy = {
  es: {
    role: "Machine Learning Engineer",
    line1: "IA aplicada a salud y automatización:",
    line2: "del modelo a la aplicación en producción.",
    tags: "PyTorch · deep learning · ultrasonido pulmonar · full stack",
  },
  en: {
    role: "Machine Learning Engineer",
    line1: "Applied AI for healthcare and automation:",
    line2: "from the model to the production app.",
    tags: "PyTorch · deep learning · lung ultrasound · full stack",
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Abanico de ultrasonido simple a la derecha.
function fan(cx, cy, r, a = 40) {
  const p = (rr, d) => [cx + rr * Math.sin((d * Math.PI) / 180), cy + rr * Math.cos((d * Math.PI) / 180)];
  const [lx, ly] = p(r, -a);
  const [rx, ry] = p(r, a);
  const arc = (rr, aa) => {
    const [x1, y1] = p(rr, -aa);
    const [x2, y2] = p(rr, aa);
    return `M${x1},${y1} A${rr},${rr} 0 0 0 ${x2},${y2}`;
  };
  return `
    <path d="M${cx},${cy} L${lx},${ly} A${r},${r} 0 0 0 ${rx},${ry} Z" fill="#132023" stroke="#5fd4c3" stroke-opacity="0.35"/>
    <path d="${arc(r * 0.27, 30)}" stroke="#e9fbf7" stroke-width="5" fill="none" opacity="0.85"/>
    <path d="${arc(r * 0.54, 26)}" stroke="#cfe9e4" stroke-width="3.5" fill="none" opacity="0.4"/>
    <path d="${arc(r * 0.81, 22)}" stroke="#cfe9e4" stroke-width="3" fill="none" opacity="0.18"/>`;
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
  ${fan(1010, 110, 420)}
  <circle cx="84" cy="112" r="6" fill="#5fd4c3"/>
  <text x="102" y="120" font-family="${mono}" font-size="24" fill="#9aa6a3">gabo52.github.io</text>
  <text x="80" y="268" font-family="${sans}" font-size="92" font-weight="600" fill="#e4e9e7">Gabriel Durán</text>
  <text x="82" y="330" font-family="${mono}" font-size="36" fill="#5fd4c3">${esc(t.role)}</text>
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
