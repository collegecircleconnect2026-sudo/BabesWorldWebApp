/**
 * Generates the PLACEHOLDER slide pictures in public/images/lessons/<world>/.
 * Each world gets its own colours and a themed picture in the middle
 * (heart, compass, lighthouse, rainbow…) instead of a generic face.
 *
 * Run with:  node scripts/make-lesson-art.mjs
 *
 * When real artwork arrives, just drop the new files in with the same names
 * (or change the `src` in src/data/lessons.ts) — this script is only for the
 * stand-ins, and will overwrite them if run again.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const INK = "#241e3a";
const OUT = join(process.cwd(), "public", "images", "lessons");

/* ---- Pictures, each drawn around the point (0,0), roughly 260px tall ---- */
const motifs = {
  heart: `
    <path d="M0 95 C-150 0 -120 -120 -45 -110 C-15 -106 0 -80 0 -65 C0 -80 15 -106 45 -110 C120 -120 150 0 0 95 Z" fill="#e5484d" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-62 -70 Q-90 -60 -88 -30" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity="0.7"/>
    <path d="M0 95 L0 150" stroke="#8a5a35" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="-34" cy="138" rx="30" ry="13" fill="#3f9b5c" transform="rotate(-25 -34 138)"/>
    <ellipse cx="34" cy="128" rx="30" ry="13" fill="#3f9b5c" transform="rotate(25 34 128)"/>`,
  compass: `
    <circle r="125" fill="#fff8e6" stroke="${INK}" stroke-width="7"/>
    <circle r="100" fill="none" stroke="#d9ad3c" stroke-width="5"/>
    <g fill="${INK}" font-family="Nunito, Verdana, sans-serif" font-weight="800" font-size="30" text-anchor="middle">
      <text y="-66">N</text><text y="88">S</text><text x="-76" y="11">W</text><text x="76" y="11">E</text>
    </g>
    <polygon points="0,-62 20,0 0,62 -20,0" fill="#e5484d" stroke="${INK}" stroke-width="5" stroke-linejoin="round" transform="rotate(30)"/>
    <polygon points="0,0 20,0 0,62 -20,0" fill="#2d6f94" transform="rotate(30)"/>
    <circle r="11" fill="${INK}"/>`,
  mountain: `
    <polygon points="-170,120 -40,-110 40,10 80,-50 170,120" fill="#b5652f" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="-40,-110 -72,-52 -52,-60 -40,-44 -22,-62 -8,-54" fill="#fff"/>
    <path d="M-120 120 Q-60 60 -10 90 T70 40 T150 120" stroke="#ffd66b" stroke-width="9" fill="none" stroke-dasharray="4 18" stroke-linecap="round"/>
    <circle cx="-10" cy="88" r="14" fill="#e5484d" stroke="${INK}" stroke-width="4"/>`,
  signpost: `
    <rect x="-12" y="-120" width="24" height="250" rx="8" fill="#8a5a35" stroke="${INK}" stroke-width="5"/>
    <polygon points="-10,-110 130,-110 165,-80 130,-50 -10,-50" fill="#e5484d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="10,-30 -130,-30 -165,0 -130,30 10,30" fill="#2d6f94" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <g stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M20 -80 H110"/><path d="M-20 0 H-110"/></g>`,
  lighthouse: `
    <polygon points="-55,130 -35,-60 35,-60 55,130" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="-48,70 -42,20 42,20 48,70" fill="#e5484d"/>
    <polygon points="-39,-10 -36,-40 36,-40 39,-10" fill="#e5484d"/>
    <rect x="-45" y="-100" width="90" height="42" rx="6" fill="#ffd66b" stroke="${INK}" stroke-width="6"/>
    <path d="M-55 -100 L0 -140 L55 -100 Z" fill="#e5484d" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <polygon points="45,-90 190,-140 190,-30" fill="#ffd66b" opacity="0.55"/>
    <polygon points="-45,-90 -190,-140 -190,-30" fill="#ffd66b" opacity="0.55"/>`,
  gift: `
    <rect x="-110" y="-30" width="220" height="155" rx="12" fill="#e5484d" stroke="${INK}" stroke-width="6"/>
    <rect x="-125" y="-75" width="250" height="55" rx="10" fill="#f06a6e" stroke="${INK}" stroke-width="6"/>
    <rect x="-18" y="-75" width="36" height="200" fill="#ffd66b" stroke="${INK}" stroke-width="5"/>
    <path d="M0 -78 C-40 -150 -110 -120 -70 -82 Z" fill="#ffd66b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M0 -78 C40 -150 110 -120 70 -82 Z" fill="#ffd66b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,
  clipboard: `
    <rect x="-105" y="-120" width="210" height="260" rx="18" fill="#8a5a35" stroke="${INK}" stroke-width="6"/>
    <rect x="-85" y="-95" width="170" height="215" rx="8" fill="#fff"/>
    <rect x="-40" y="-135" width="80" height="38" rx="10" fill="#c8ccd6" stroke="${INK}" stroke-width="5"/>
    <path d="M0 45 C-75 -5 -60 -65 -22 -60 C-8 -58 0 -45 0 -38 C0 -45 8 -58 22 -60 C60 -65 75 -5 0 45 Z" fill="#e5484d"/>
    <g stroke="#c8ccd6" stroke-width="8" stroke-linecap="round"><path d="M-55 75 H55"/><path d="M-55 100 H25"/></g>`,
  apple: `
    <path d="M0 -60 C-70 -110 -140 -40 -115 40 C-95 105 -45 130 0 105 C45 130 95 105 115 40 C140 -40 70 -110 0 -60 Z" fill="#e5484d" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-70 -40 Q-95 -10 -88 25" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none" opacity="0.6"/>
    <path d="M0 -60 Q5 -100 20 -125" stroke="#8a5a35" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M14 -100 C40 -140 95 -125 90 -100 C60 -85 30 -90 14 -100 Z" fill="#3f9b5c" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,
  backpack: `
    <path d="M-50 -95 Q-50 -140 0 -140 Q50 -140 50 -95" stroke="${INK}" stroke-width="12" fill="none"/>
    <rect x="-105" y="-100" width="210" height="235" rx="50" fill="#e5484d" stroke="${INK}" stroke-width="6"/>
    <rect x="-70" y="20" width="140" height="90" rx="22" fill="#f06a6e" stroke="${INK}" stroke-width="5"/>
    <path d="M-70 50 H70" stroke="${INK}" stroke-width="5"/>
    <circle cy="-35" r="22" fill="#ffd66b" stroke="${INK}" stroke-width="5"/>
    <polygon points="0,-48 5,-38 16,-37 8,-29 10,-18 0,-24 -10,-18 -8,-29 -16,-37 -5,-38" fill="#e5484d"/>`,
  megaphone: `
    <polygon points="-90,-35 80,-115 80,115 -90,35" fill="#ffd66b" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <rect x="-135" y="-40" width="50" height="80" rx="12" fill="#e5484d" stroke="${INK}" stroke-width="6"/>
    <path d="M-100 40 L-80 110 L-50 110 L-62 40" fill="#2d6f94" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <g stroke="#e5484d" stroke-width="9" stroke-linecap="round" fill="none">
      <path d="M115 -60 Q140 0 115 60"/><path d="M145 -95 Q185 0 145 95"/>
    </g>`,
  noThanks: `
    <path d="M-160 -95 Q-160 -125 -130 -125 H130 Q160 -125 160 -95 V35 Q160 65 130 65 H-20 L-80 120 L-65 65 H-130 Q-160 65 -160 35 Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <text y="-10" text-anchor="middle" font-family="Nunito, Verdana, sans-serif" font-weight="900" font-size="54" fill="#5b3fa0">No thanks!</text>
    <path d="M-150 155 H150" stroke="#8a5a35" stroke-width="14" stroke-linecap="round"/>
    <g stroke="#8a5a35" stroke-width="10"><path d="M-110 155 V200"/><path d="M0 155 V200"/><path d="M110 155 V200"/></g>`,
  trophy: `
    <path d="M-85 -110 H85 V-30 Q85 50 0 60 Q-85 50 -85 -30 Z" fill="#ffd66b" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <g fill="none" stroke="${INK}" stroke-width="6"><path d="M-85 -85 Q-150 -85 -130 -25 Q-115 10 -75 5"/><path d="M85 -85 Q150 -85 130 -25 Q115 10 75 5"/></g>
    <rect x="-18" y="58" width="36" height="40" fill="#d9ad3c" stroke="${INK}" stroke-width="5"/>
    <rect x="-70" y="95" width="140" height="38" rx="8" fill="#8a5a35" stroke="${INK}" stroke-width="5"/>
    <polygon points="0,-90 13,-60 45,-58 20,-38 28,-6 0,-24 -28,-6 -20,-38 -45,-58 -13,-60" fill="#fff"/>`,
  balloons: `
    <g stroke="${INK}" stroke-width="3" fill="none"><path d="M-75 -10 Q-40 80 0 150"/><path d="M0 -40 Q10 60 0 150"/><path d="M80 -5 Q40 80 0 150"/></g>
    <ellipse cx="-80" cy="-70" rx="55" ry="68" fill="#e5484d" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="85" cy="-65" rx="55" ry="68" fill="#2d6f94" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="0" cy="-105" rx="58" ry="72" fill="#ffd66b" stroke="${INK}" stroke-width="5"/>
    <g fill="#fff" opacity="0.6"><ellipse cx="-98" cy="-95" rx="10" ry="18"/><ellipse cx="67" cy="-90" rx="10" ry="18"/><ellipse cx="-18" cy="-132" rx="10" ry="18"/></g>`,
  gradCap: `
    <path d="M-80 0 V70 Q0 115 80 70 V0" fill="${INK}" stroke="${INK}" stroke-width="4"/>
    <polygon points="0,-90 175,-20 0,50 -175,-20" fill="#2a2450" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <circle cy="-20" r="12" fill="#ffd66b"/>
    <path d="M0 -20 L120 25 V95" stroke="#ffd66b" stroke-width="8" fill="none" stroke-linecap="round"/>
    <rect x="108" y="90" width="24" height="45" rx="6" fill="#ffd66b"/>`,
  city: `
    <g stroke="${INK}" stroke-width="5" stroke-linejoin="round">
      <rect x="-170" y="-20" width="90" height="150" fill="#2d6f94"/>
      <rect x="-80" y="-110" width="95" height="240" fill="#e5484d"/>
      <rect x="15" y="-60" width="80" height="190" fill="#ffd66b"/>
      <rect x="95" y="0" width="80" height="130" fill="#3f9b5c"/>
    </g>
    <g fill="#fff" opacity="0.85">
      <rect x="-150" y="5" width="22" height="22"/><rect x="-120" y="5" width="22" height="22"/><rect x="-150" y="45" width="22" height="22"/><rect x="-120" y="45" width="22" height="22"/>
      <rect x="-60" y="-85" width="22" height="22"/><rect x="-25" y="-85" width="22" height="22"/><rect x="-60" y="-45" width="22" height="22"/><rect x="-25" y="-45" width="22" height="22"/><rect x="-60" y="-5" width="22" height="22"/><rect x="-25" y="-5" width="22" height="22"/>
      <rect x="35" y="-35" width="40" height="18"/><rect x="35" y="5" width="40" height="18"/><rect x="35" y="45" width="40" height="18"/>
      <rect x="115" y="25" width="40" height="18"/><rect x="115" y="65" width="40" height="18"/>
    </g>`,
  rainbow: `
    <g fill="none" stroke-width="22" stroke-linecap="butt">
      <path d="M-190 110 A190 190 0 0 1 190 110" stroke="#e5484d"/>
      <path d="M-168 110 A168 168 0 0 1 168 110" stroke="#f28c28"/>
      <path d="M-146 110 A146 146 0 0 1 146 110" stroke="#ffd66b"/>
      <path d="M-124 110 A124 124 0 0 1 124 110" stroke="#3f9b5c"/>
      <path d="M-102 110 A102 102 0 0 1 102 110" stroke="#1f9e9a"/>
      <path d="M-80 110 A80 80 0 0 1 80 110" stroke="#2d6f94"/>
      <path d="M-58 110 A58 58 0 0 1 58 110" stroke="#7a4fb0"/>
    </g>
    <g fill="#fff"><circle cx="-185" cy="112" r="30"/><circle cx="-155" cy="118" r="24"/><circle cx="185" cy="112" r="30"/><circle cx="155" cy="118" r="24"/></g>`,
};

/* ---- Colours: sky, back hill, front hill ------------------------------ */
const worlds = {
  "feeling-forest": { sky: "#d7f0d0", hill: "#8fce87", front: "#63b56a", motif: "heart", trees: true },
  "decision-delta": { sky: "#fdf0cf", hill: "#f2d27a", front: "#d9ad3c", motif: "compass" },
  "coping-canyon": { sky: "#fbe3cf", hill: "#e8b48a", front: "#c98652", motif: "mountain" },
  "divergent-paths": { sky: "#fde2e1", hill: "#f2a8a6", front: "#d96a6a", motif: "signpost" },
  "helping-harbor": { sky: "#d6ecf5", hill: "#8fc7de", front: "#4f9fc2", motif: "lighthouse" },
  "prevention-place": { sky: "#fde7ec", hill: "#f5b8c6", front: "#e48aa0", motif: "gift" },
  clinicians: { sky: "#dcebfa", hill: "#a9cbee", front: "#79a9dc", motif: "clipboard" },
  educators: { sky: "#fcebd5", hill: "#f2c792", front: "#dba15e", motif: "apple" },
  "childrens-adventure": { sky: "#fde3ef", hill: "#f4b2cf", front: "#e183ad", motif: "backpack" },
  "community-activists": { sky: "#dff3e2", hill: "#a5d8ad", front: "#6fbd7c", motif: "megaphone" },
  "peer-pressure-pier": { sky: "#e8e1f7", hill: "#bcaee8", front: "#8f7cd0", motif: "noThanks" },
  "prizes-galore": { sky: "#fde4f0", hill: "#f6b6d3", front: "#e489b5", motif: "trophy" },
  "party-park": { sky: "#fde6ea", hill: "#f7bcc6", front: "#e8909f", motif: "balloons" },
  "teen-institute": { sky: "#fdf1d2", hill: "#f4d387", front: "#ddb04a", motif: "gradCap" },
  "safe-city": { sky: "#dcebfa", hill: "#a9cbee", front: "#79a9dc", motif: "city" },
  "building-a-community": { sky: "#e3f1fb", hill: "#b9dcef", front: "#8cc3e0", motif: "rainbow" },
};

/** A few sparkles, placed differently on each slide so slides feel distinct. */
function sparkles(seed) {
  const spots = [
    [110, 90], [690, 110], [600, 70], [200, 150], [720, 210], [80, 230], [520, 140], [300, 70],
  ];
  return spots
    .filter((_, i) => (i + seed) % 3 !== 0)
    .map(
      ([x, y]) =>
        `<path d="M${x} ${y - 12} L${x + 4} ${y - 4} L${x + 12} ${y} L${x + 4} ${y + 4} L${x} ${y + 12} L${x - 4} ${y + 4} L${x - 12} ${y} L${x - 4} ${y - 4} Z" fill="#fff" opacity="0.8"/>`,
    )
    .join("\n  ");
}

function slideSvg({ sky, hill, front, motif, trees }, n) {
  const sunX = [140, 660, 400, 180, 620][(n - 1) % 5];
  const treeLayer = trees
    ? `<g fill="#3f9b5c"><ellipse cx="110" cy="330" rx="62" ry="80"/><ellipse cx="690" cy="320" rx="66" ry="84"/></g>
  <rect x="100" y="395" width="22" height="75" rx="9" fill="#8a5a35"/>
  <rect x="680" y="388" width="22" height="80" rx="9" fill="#8a5a35"/>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img">
  <rect width="800" height="600" fill="${sky}"/>
  <circle cx="${sunX}" cy="100" r="52" fill="#ffffff" opacity="0.55"/>
  ${sparkles(n)}
  <path d="M0 430 Q200 ${300 + n * 8} 400 420 T800 400 L800 600 L0 600 Z" fill="${hill}"/>
  <path d="M0 500 Q220 400 440 500 T800 480 L800 600 L0 600 Z" fill="${front}" opacity="0.9"/>
  ${treeLayer}
  <ellipse cx="400" cy="505" rx="170" ry="18" fill="${INK}" opacity="0.12"/>
  <g transform="translate(400 330)">${motifs[motif]}
  </g>
  <rect x="300" y="548" width="200" height="34" rx="17" fill="#ffffff" opacity="0.85"/>
  <text x="400" y="571" text-anchor="middle" font-family="Nunito, Verdana, sans-serif" font-size="17" font-weight="700" fill="#514a6b">Placeholder art</text>
</svg>
`;
}

// Slide counts per world (the three original sample lessons have 5 slides).
const slideCounts = { "feeling-forest": 5, "decision-delta": 5, "helping-harbor": 5 };

for (const [id, style] of Object.entries(worlds)) {
  const dir = join(OUT, id);
  mkdirSync(dir, { recursive: true });
  const count = slideCounts[id] ?? 3;
  for (let n = 1; n <= count; n++) {
    writeFileSync(join(dir, `slide-${n}.svg`), slideSvg(style, n));
  }
}
console.log(`Wrote placeholder slides for ${Object.keys(worlds).length} worlds.`);
