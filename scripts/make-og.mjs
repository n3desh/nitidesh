// Generates public/og-default.png, the social preview used when a page has no cover image.
// Run: node scripts/make-og.mjs
import sharp from "sharp";
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f7f3ea"/>
  <circle cx="1080" cy="-40" r="420" fill="#e6e8f5"/>
  <circle cx="60" cy="700" r="300" fill="#fbe7d6"/>
  <g transform="translate(90 70) scale(1.15)">
  <defs><clipPath id="og"><path d="M50 5 L95 93 L5 93 Z"/></clipPath></defs>
  <g clip-path="url(#og)">
    <rect width="100" height="100" fill="#f1dcb4"/>
    <path d="M0 0 H100 V25 H0 Z" fill="#d9661a"/>
    <path d="M0 100 L0 48 L28.5 48 Q35.3 41.5 42.3 48 Q50 41.5 57.7 48 Q64.7 41.5 71.5 48 L100 48 L100 100 Z" fill="#24317a"/>
  </g>
  <path d="M50 5 L95 93 L5 93 Z" fill="none" stroke="#24317a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M31.18 83L25.87 83L25.87 61.17L31.56 61.17L37.65 71.03Q38.24 72.01 38.80 73.06Q39.37 74.11 39.92 75.38Q40.19 75.98 40.45 76.67Q40.42 76.17 40.39 75.65Q40.29 74.18 40.21 72.80Q40.14 71.41 40.14 70.46L40.14 61.17L45.44 61.17L45.44 83L39.75 83L34.17 73.96Q33.42 72.72 32.81 71.60Q32.20 70.49 31.60 69.19Q31.26 68.47 30.87 67.62Q30.91 68.41 30.97 69.17Q31.06 70.67 31.12 71.90Q31.18 73.14 31.18 73.96L31.18 83M53.94 83L48.83 83L48.83 66.62L53.94 66.62L53.94 83M51.38 64.70Q50.29 64.70 49.52 63.98Q48.74 63.25 48.74 62.24Q48.74 61.22 49.52 60.50Q50.29 59.78 51.38 59.78Q52.48 59.78 53.25 60.49Q54.03 61.20 54.03 62.24Q54.03 63.27 53.25 63.99Q52.48 64.70 51.38 64.70M65.44 83.29Q62.96 83.29 61.05 82.44Q59.14 81.59 58.04 80.09Q56.94 78.59 56.93 76.63L62.11 76.63Q62.14 77.35 62.58 77.90Q63.02 78.46 63.78 78.77Q64.53 79.07 65.48 79.07Q66.44 79.07 67.16 78.74Q67.89 78.40 68.30 77.81Q68.71 77.21 68.71 76.42Q68.71 75.63 68.26 75.03Q67.81 74.43 66.98 74.09Q66.16 73.74 65.04 73.74L62.92 73.74L62.92 70.05L65.04 70.05Q66.01 70.05 66.76 69.71Q67.50 69.38 67.92 68.80Q68.34 68.22 68.34 67.44Q68.34 66.70 67.98 66.13Q67.62 65.57 66.98 65.25Q66.35 64.94 65.50 64.94Q64.60 64.94 63.89 65.25Q63.17 65.57 62.74 66.13Q62.32 66.68 62.32 67.46L57.35 67.46Q57.37 65.52 58.43 64.04Q59.49 62.55 61.33 61.72Q63.17 60.88 65.51 60.88Q67.83 60.88 69.60 61.70Q71.37 62.52 72.35 63.94Q73.33 65.35 73.33 67.12Q73.33 68.94 72.14 70.15Q70.95 71.35 69.06 71.63L69.06 71.79Q70.73 71.98 71.86 72.67Q72.98 73.35 73.55 74.41Q74.13 75.47 74.13 76.82Q74.13 78.69 73.02 80.17Q71.91 81.64 69.95 82.47Q67.99 83.29 65.44 83.29" fill="#ffffff"/>
</g>
  <text x="218" y="140" font-family="Georgia, serif" font-size="44" font-weight="700" fill="#17181c">NitiDesh</text>
  <text x="90" y="340" font-family="Georgia, serif" font-size="74" font-weight="600" fill="#17181c">No impossible</text>
  <text x="90" y="440" font-family="Georgia, serif" font-size="74" font-weight="600" fill="#17181c">is <tspan font-style="italic" fill="#24317a">impossible.</tspan></text>
  <text x="90" y="530" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#3a3d45">Nitin Deshmukh · Management, curiosity and Marathi culture</text>
  <rect x="90" y="560" width="120" height="6" rx="3" fill="#d9661a"/>
</svg>`;
// Portrait on the right, in a circle with a white ring.
const D = 330;
const mask = Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${D / 2}" cy="${D / 2}" r="${D / 2}"/></svg>`);
const face = await sharp("src/assets/nitin-deshmukh.jpg").resize(D, D).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
const ring = Buffer.from(`<svg width="${D + 24}" height="${D + 24}"><circle cx="${(D + 24) / 2}" cy="${(D + 24) / 2}" r="${(D + 24) / 2}" fill="#fffdf8"/></svg>`);
await sharp(Buffer.from(svg))
  .composite([
    { input: ring, left: 1200 - D - 24 - 70, top: 150 - 12 },
    { input: face, left: 1200 - D - 70 - 12, top: 150 },
  ])
  .png()
  .toFile("public/og-default.png");
console.log("public/og-default.png written");
