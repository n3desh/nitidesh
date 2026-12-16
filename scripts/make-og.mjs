// Generates public/og-default.png, the social preview used when a page has no cover image.
// Run: node scripts/make-og.mjs
import sharp from "sharp";
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f7f3ea"/>
  <circle cx="1080" cy="-40" r="420" fill="#e6e8f5"/>
  <circle cx="60" cy="700" r="300" fill="#fbe7d6"/>
  <g transform="translate(90 96)">
    <rect width="88" height="88" rx="20" fill="#24317a"/>
    <text x="15" y="66" font-family="Georgia, serif" font-size="58" font-weight="700" fill="#f7f3ea">N</text>
    <circle cx="65" cy="23" r="5.5" fill="#d9661a"/>
    <circle cx="65" cy="40" r="5.5" fill="#d9661a" opacity=".7"/>
    <circle cx="65" cy="57" r="5.5" fill="#d9661a" opacity=".4"/>
    <text x="112" y="58" font-family="Georgia, serif" font-size="40" font-weight="700" fill="#17181c">NitiDesh</text>
  </g>
  <text x="90" y="340" font-family="Georgia, serif" font-size="86" font-weight="600" fill="#17181c">No impossible</text>
  <text x="90" y="440" font-family="Georgia, serif" font-size="86" font-weight="600" fill="#17181c">is <tspan font-style="italic" fill="#24317a">impossible.</tspan></text>
  <text x="90" y="530" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#3a3d45">Nitin Deshmukh · Management, curiosity and Marathi culture</text>
  <rect x="90" y="560" width="120" height="6" rx="3" fill="#d9661a"/>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og-default.png");
console.log("public/og-default.png written");
