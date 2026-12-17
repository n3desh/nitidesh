// Generates public/og-mokshapat.png, the social preview for the Mokshapat pages.
// The board on the right mirrors the one on the Mokshapat page hero.
// Run: node scripts/make-og-mokshapat.mjs
import sharp from "sharp";
const HI = [6, 15, 23, 38, 47, 61, 70], LO = [11, 29, 44, 56, 66, 77];
const N = 9, CELL = 42, GAP = 6, SIZE = N * CELL + (N - 1) * GAP;
const tiles = Array.from({ length: N * N }, (_, i) => {
  const x = (i % N) * (CELL + GAP), y = Math.floor(i / N) * (CELL + GAP);
  const fill = i === N * N - 1 ? "#ffffff" : HI.includes(i) ? "#f6b27c" : LO.includes(i) ? "#ffffff40" : "#ffffff14";
  return `<rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="6" fill="${fill}"/>`;
}).join("");
const PX = 640, PY = 60, PW = 500, PH = 510;
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f7f3ea"/>
  <circle cx="60" cy="700" r="300" fill="#fbe7d6"/>
  <g transform="translate(70 70)">
    <rect width="64" height="64" rx="15" fill="#24317a"/>
    <text x="11" y="48" font-family="Georgia, serif" font-size="42" font-weight="700" fill="#f7f3ea">N</text>
    <circle cx="47" cy="17" r="4" fill="#d9661a"/>
    <circle cx="47" cy="29" r="4" fill="#d9661a" opacity=".7"/>
    <circle cx="47" cy="41" r="4" fill="#d9661a" opacity=".4"/>
    <text x="82" y="43" font-family="Georgia, serif" font-size="30" font-weight="700" fill="#17181c">NitiDesh</text>
  </g>
  <text x="70" y="270" font-family="Georgia, serif" font-size="84" font-weight="700" fill="#17181c">Mokshapat</text>
  <text x="70" y="368" font-family="Kohinoor Devanagari, Devanagari Sangam MN, sans-serif" font-size="66" font-weight="700" fill="#24317a">मोक्षपट</text>
  <text x="70" y="440" font-family="Helvetica, Arial, sans-serif" font-size="27" fill="#3a3d45">The original snakes and ladders,</text>
  <text x="70" y="476" font-family="Helvetica, Arial, sans-serif" font-size="27" fill="#3a3d45">a game of self-inquiry. Play free</text>
  <text x="70" y="512" font-family="Helvetica, Arial, sans-serif" font-size="27" fill="#3a3d45">in English or Marathi.</text>
  <rect x="70" y="545" width="120" height="6" rx="3" fill="#d9661a"/>
  <rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="32" fill="#24317a"/>
  <g transform="translate(${PX + PW / 2} ${PY + PH / 2}) rotate(-4) translate(${-SIZE / 2} ${-SIZE / 2})">${tiles}</g>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og-mokshapat.png");
console.log("public/og-mokshapat.png written");
