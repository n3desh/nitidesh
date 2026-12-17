// Generates public/og-mokshapat.png, the social preview for the Mokshapat pages.
// Art: src/assets/mokshapat-art.jpg (game icon on white), multiplied onto the paper background.
// Run: node scripts/make-og-mokshapat.mjs
import sharp from "sharp";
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
</svg>`;
const S = 540;
const art = await sharp("src/assets/mokshapat-art.jpg")
  .extract({ left: 212, top: 230, width: 1600, height: 1600 })
  .resize(S, S)
  .png().toBuffer();
await sharp(Buffer.from(svg))
  .composite([{ input: art, left: 1200 - S - 50, top: (630 - S) / 2, blend: "multiply" }])
  .png()
  .toFile("public/og-mokshapat.png");
console.log("public/og-mokshapat.png written");
