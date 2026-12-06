// BỘ SƯU TẬP 100 THÚ CƯNG PIXEL ART TOÀN THÂN (16x16 SẮC NÉT) — 5 BẬC ĐỘ HIẾM + ÂM THANH GACHA

window.SoundFX = (() => {
  let enabled = true;
  let ctx = null;

  function getCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, startOffset, duration, type = 'sine', gainVal = 0.14) {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + startOffset);
    g.gain.setValueAtTime(0.001, c.currentTime + startOffset);
    g.gain.exponentialRampToValueAtTime(gainVal, c.currentTime + startOffset + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + startOffset + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(c.currentTime + startOffset);
    osc.stop(c.currentTime + startOffset + duration + 0.02);
  }

  return {
    isEnabled: () => enabled,
    toggle: () => { enabled = !enabled; return enabled; },
    correct: () => {
      tone(523.25, 0, 0.14, 'triangle', 0.16);
      tone(659.25, 0.1, 0.14, 'triangle', 0.16);
      tone(783.99, 0.2, 0.28, 'triangle', 0.18);
    },
    wrong: () => {
      tone(280, 0, 0.15, 'sine', 0.12);
      tone(230, 0.12, 0.2, 'sine', 0.12);
    },
    chestShake: () => {
      tone(340, 0, 0.08, 'triangle', 0.12);
      tone(440, 0.1, 0.08, 'triangle', 0.12);
      tone(540, 0.2, 0.08, 'triangle', 0.14);
    },
    tick: (pitch = 680) => {
      tone(pitch, 0, 0.04, 'square', 0.05);
    },
    chestOpen: (rarity = 'common') => {
      if (rarity === 'mythic' || rarity === 'legendary') {
        tone(523.25, 0, 0.14, 'triangle', 0.2);
        tone(659.25, 0.09, 0.14, 'triangle', 0.2);
        tone(783.99, 0.18, 0.14, 'triangle', 0.22);
        tone(1046.5, 0.28, 0.22, 'triangle', 0.24);
        tone(1318.5, 0.42, 0.45, 'triangle', 0.24);
      } else {
        tone(523.25, 0, 0.14, 'triangle', 0.18);
        tone(659.25, 0.09, 0.14, 'triangle', 0.18);
        tone(783.99, 0.18, 0.16, 'triangle', 0.18);
        tone(1046.5, 0.28, 0.36, 'triangle', 0.2);
      }
    },
    click: () => {
      tone(600, 0, 0.05, 'sine', 0.06);
    }
  };
})();

// Helper làm sáng/tối màu hex để tạo đổ bóng (shading) sắc nét cho pixel art độ phân giải cao (24x24 & 32x32)
function shadeHex(hex, amt) {
  if (!hex || !hex.startsWith('#') || hex.length !== 7) return hex;
  const num = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (num & 255) + amt));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// Vẽ ngôi sao 4 cánh sắc nét ở độ phân giải cao (24x24 / 32x32)
function pxStar4(cx, cy, color, core = '#ffffff') {
  return `
    <rect x="${cx}" y="${cy - 2}" width="1" height="5" fill="${color}"/>
    <rect x="${cx - 2}" y="${cy}" width="5" height="1" fill="${color}"/>
    <rect x="${cx}" y="${cy}" width="1" height="1" fill="${core}"/>
  `;
}

// Render Pixel Art SVG — ĐỘ PHÂN GIẢI & SỐ PIXEL TĂNG THEO ĐỘ HIẾM!
// • Thường & Hiếm: 16×16 pixel (retro dễ thương)
// • Siêu Hiếm (epic): 24×24 pixel (chi tiết gấp 2.25 lần, cánh tiên & sao 4 cánh)
// • Huyền Thoại & Thần Thoại (legendary / mythic): 32×32 pixel (chi tiết GẤP 4 LẦN — bo góc mượt kiểu Scale2x, đổ bóng sáng/tối, mắt long lanh, cánh lông vũ nhiều tầng & vương miện đính ngọc!)
function pxSvg(rows, palette, accessory = '', rarity = 'common') {
  const H = rows.length;
  const W = rows[0].length;
  const at = (x, y) => (y >= 0 && y < H && x >= 0 && x < W ? rows[y][x] : '.');

  // ---------- 16x16: Thường & Hiếm ----------
  if (rarity === 'common' || rarity === 'rare') {
    let bg = rarity === 'rare' ? `<circle cx="8" cy="8.5" r="7" fill="#ede9fe" opacity="0.65"/>` : '';
    let rects = '';
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const ch = rows[y][x];
        if (ch !== '.' && palette[ch]) {
          rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${palette[ch]}"/>`;
        }
      }
    }
    let fg = '';
    if (accessory === 'bow') {
      fg += `
        <rect x="10" y="2" width="1" height="1" fill="#ec4899"/>
        <rect x="12" y="2" width="1" height="1" fill="#ec4899"/>
        <rect x="11" y="3" width="1" height="1" fill="#be185d"/>
        <rect x="10" y="4" width="1" height="1" fill="#f472b6"/>
        <rect x="12" y="4" width="1" height="1" fill="#f472b6"/>
      `;
    }
    if (rarity === 'rare') {
      fg += `<rect x="1" y="2" width="1" height="1" fill="#8b5cf6"/><rect x="14" y="3" width="1" height="1" fill="#38bdf8"/>`;
    }
    return `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" class="pixel-pet-svg pet-r-${rarity}">${bg}${rects}${fg}</svg>`;
  }

  // ---------- 24x24: Siêu Hiếm (Epic — 2.25× pixel detail!) ----------
  if (rarity === 'epic') {
    let bg = `
      <circle cx="12" cy="12.5" r="11" fill="#fce7f3" opacity="0.75"/>
      <circle cx="12" cy="12.5" r="8" fill="#e9d5ff" opacity="0.6"/>
      <!-- Đôi cánh tiên 24x24 tinh xảo -->
      <rect x="1" y="9" width="4" height="1" fill="#f472b6"/>
      <rect x="0" y="10" width="5" height="2" fill="#f9a8d4"/>
      <rect x="1" y="12" width="4" height="2" fill="#e879f9"/>
      <rect x="2" y="14" width="3" height="1" fill="#c084fc"/>
      <rect x="19" y="9" width="4" height="1" fill="#f472b6"/>
      <rect x="19" y="10" width="5" height="2" fill="#f9a8d4"/>
      <rect x="19" y="12" width="4" height="2" fill="#e879f9"/>
      <rect x="19" y="14" width="3" height="1" fill="#c084fc"/>
    `;
    let rects = '';
    // Map 16x16 body onto 24x24 (center at +4,+4 with 1.25x detail + shading)
    for (let py = 4; py < 20; py++) {
      for (let px = 4; px < 20; px++) {
        const sx = px - 4, sy = py - 4;
        const ch = at(sx, sy);
        if (ch !== '.' && palette[ch]) {
          let col = palette[ch];
          if (ch !== 'k' && ch !== 'e' && ch !== 's') {
            if (at(sx, sy - 1) === 'k') col = shadeHex(col, 18);
            else if (at(sx, sy + 1) === 'k') col = shadeHex(col, -16);
          }
          rects += `<rect x="${px}" y="${py}" width="1" height="1" fill="${col}"/>`;
        }
      }
    }
    let fg = `
      ${pxStar4(3, 3, '#ec4899')}
      ${pxStar4(20, 4, '#a855f7')}
      <rect x="2" y="20" width="1" height="1" fill="#38bdf8"/>
      <rect x="21" y="19" width="1" height="1" fill="#facc15"/>
    `;
    if (accessory === 'crown') {
      fg += `
        <rect x="9" y="1" width="1" height="3" fill="#facc15"/>
        <rect x="11" y="1" width="2" height="3" fill="#fde047"/>
        <rect x="14" y="1" width="1" height="3" fill="#facc15"/>
        <rect x="9" y="3" width="6" height="1" fill="#eab308"/>
        <rect x="11" y="2" width="2" height="1" fill="#ec4899"/>
      `;
    }
    return `<svg viewBox="0 0 24 24" shape-rendering="crispEdges" class="pixel-pet-svg pet-r-epic">${bg}${rects}${fg}</svg>`;
  }

  // ---------- 32x32: Huyền Thoại & Thần Thoại (GẤP 4 LẦN SỐ PIXEL — Scale2x bo góc + đổ bóng + cánh nhiều tầng!) ----------
  const isMyth = rarity === 'mythic';
  let bg = '';
  if (isMyth) {
    bg = `
      <defs>
        <radialGradient id="mythBg32" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
          <stop offset="50%" stop-color="#f472b6" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#6366f1" stop-opacity="0.22"/>
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="15.5" fill="url(#mythBg32)"/>
      <!-- Đôi cánh thiên thần cầu vồng 32x32 chi tiết nhiều tầng lông vũ -->
      <rect x="1" y="9" width="5" height="2" fill="#38bdf8"/>
      <rect x="0" y="11" width="6" height="2" fill="#60a5fa"/>
      <rect x="0" y="13" width="6" height="2" fill="#f472b6"/>
      <rect x="1" y="15" width="5" height="2" fill="#ec4899"/>
      <rect x="2" y="17" width="4" height="2" fill="#fde047"/>
      <rect x="3" y="19" width="3" height="2" fill="#a855f7"/>
      <rect x="4" y="21" width="2" height="1" fill="#c084fc"/>
      <rect x="26" y="9" width="5" height="2" fill="#38bdf8"/>
      <rect x="26" y="11" width="6" height="2" fill="#60a5fa"/>
      <rect x="26" y="13" width="6" height="2" fill="#f472b6"/>
      <rect x="26" y="15" width="5" height="2" fill="#ec4899"/>
      <rect x="26" y="17" width="4" height="2" fill="#fde047"/>
      <rect x="26" y="19" width="3" height="2" fill="#a855f7"/>
      <rect x="26" y="21" width="2" height="1" fill="#c084fc"/>
    `;
  } else {
    bg = `
      <circle cx="16" cy="17" r="15" fill="#fef3c7" opacity="0.88"/>
      <circle cx="16" cy="17" r="11" fill="#fde047" opacity="0.45"/>
      <!-- Đôi cánh hoàng kim 32x32 nhiều lớp -->
      <rect x="1" y="11" width="5" height="2" fill="#fef08a"/>
      <rect x="0" y="13" width="6" height="2" fill="#facc15"/>
      <rect x="1" y="15" width="5" height="2" fill="#f59e0b"/>
      <rect x="2" y="17" width="4" height="2" fill="#fbbf24"/>
      <rect x="3" y="19" width="3" height="2" fill="#d97706"/>
      <rect x="26" y="11" width="5" height="2" fill="#fef08a"/>
      <rect x="26" y="13" width="6" height="2" fill="#facc15"/>
      <rect x="26" y="15" width="5" height="2" fill="#f59e0b"/>
      <rect x="26" y="17" width="4" height="2" fill="#fbbf24"/>
      <rect x="26" y="19" width="3" height="2" fill="#d97706"/>
    `;
  }

  // Scale2x (EPX) upscaling 16x16 → 32x32 với bo góc mịn & đổ bóng sáng-tối từng sub-pixel!
  let rects = '';
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const C = at(x, y);
      const U = at(x, y - 1);
      const D = at(x, y + 1);
      const L = at(x - 1, y);
      const R = at(x + 1, y);

      // 4 sub-pixels (EPX smoothing so diagonal curves look crisp 32x32 instead of blocky!)
      let p1 = C, p2 = C, p3 = C, p4 = C;
      if (U !== D && L !== R) {
        if (U === L && U !== '.') p1 = U;
        if (U === R && U !== '.') p2 = U;
        if (D === L && D !== '.') p3 = D;
        if (D === R && D !== '.') p4 = D;
      }

      const subs = [
        [x * 2,     y * 2,     p1,  14], // top-left highlight
        [x * 2 + 1, y * 2,     p2,   4], // top-right
        [x * 2,     y * 2 + 1, p3,  -4], // bottom-left
        [x * 2 + 1, y * 2 + 1, p4, -14]  // bottom-right subtle shade
      ];

      for (const [sx, sy, ch, delta] of subs) {
        if (ch !== '.' && palette[ch]) {
          let col = palette[ch];
          // Mắt long lanh 2x2 có chấm sáng trắng góc trên-trái!
          if (ch === 'e' && sx === x * 2 && sy === y * 2) {
            col = '#ffffff';
          } else if (ch !== 'k' && ch !== 'e' && ch !== 's') {
            col = shadeHex(col, delta);
          }
          rects += `<rect x="${sx}" y="${sy}" width="1" height="1" fill="${col}"/>`;
        }
      }
    }
  }

  let fg = '';
  if (isMyth) {
    fg = `
      <!-- Vòng hào quang thần thoại + Vương miện kim cương 32x32 -->
      <rect x="9" y="0" width="14" height="1" fill="#fde047"/>
      <rect x="8" y="1" width="1" height="1" fill="#facc15"/>
      <rect x="23" y="1" width="1" height="1" fill="#facc15"/>
      <rect x="11" y="1" width="2" height="3" fill="#38bdf8"/>
      <rect x="15" y="0" width="2" height="4" fill="#ec4899"/>
      <rect x="19" y="1" width="2" height="3" fill="#38bdf8"/>
      <rect x="11" y="3" width="10" height="2" fill="#facc15"/>
      <rect x="15" y="3" width="2" height="1" fill="#ffffff"/>
      <rect x="12" y="4" width="8" height="1" fill="#eab308"/>
      <!-- Ngôi sao 4 cánh lấp lánh 32x32 -->
      ${pxStar4(4, 4, '#38bdf8')}
      ${pxStar4(27, 4, '#ec4899')}
      ${pxStar4(4, 26, '#fde047')}
      ${pxStar4(27, 26, '#a855f7')}
    `;
  } else {
    fg = `
      <!-- Vương miện Hoàng Gia 32x32 đính hồng ngọc -->
      <rect x="11" y="1" width="2" height="4" fill="#facc15"/>
      <rect x="15" y="0" width="2" height="5" fill="#fde047"/>
      <rect x="19" y="1" width="2" height="4" fill="#facc15"/>
      <rect x="11" y="3" width="10" height="2" fill="#eab308"/>
      <rect x="15" y="3" width="2" height="2" fill="#ef4444"/>
      <rect x="12" y="3" width="1" height="1" fill="#38bdf8"/>
      <rect x="19" y="3" width="1" height="1" fill="#38bdf8"/>
      <!-- Sao vàng 4 cánh -->
      ${pxStar4(4, 5, '#facc15')}
      ${pxStar4(27, 6, '#f59e0b')}
      ${pxStar4(26, 26, '#fde047')}
    `;
  }

  return `<svg viewBox="0 0 32 32" shape-rendering="crispEdges" class="pixel-pet-svg pet-r-${rarity}">${bg}${rects}${fg}</svg>`;
}

// 16 Khuôn mẫu Pixel Art toàn thân (16x16) chuẩn đẹp
const SHAPES = {
  cat: [
    '..kk........kk..',
    '.kpk........kpk.',
    '.kOokkkkkkkkoOk.',
    '.koOosOsOsOoOOk.',
    '.kooooooooooOOk.',
    '.koewoooooewoOk.',
    '.kobooopoooboOk.',
    '..kkooooooookk..',
    '...krrrrrrrk....',
    '..kooyyyyook.kk.',
    '..koowwwwoookok.',
    '..koowwwwoookok.',
    '..koowwwwooook..',
    '..koooooooook...',
    '...kk..kk..kk...',
    '....sssssss.....'
  ],
  dog: [
    '.kk..........kk.',
    'kpk..........kpk',
    'koOk........kOok',
    '.koOkkkkkkkkOok.',
    '.koooowwwoooook.',
    '.kooewwwwweoook.',
    '.kboowkkwoobok..',
    '..kkoowpwoook...',
    '...kwwwwwwwkk...',
    '..koowwwwwookk..',
    '.kkoowwwwwwoook.',
    'koooowwwwwwoook.',
    'koooowwwwwwoook.',
    '.kkooowwwwoook..',
    '..kk..k..k..kk..',
    '...ssssssssss...'
  ],
  panda: [
    '.kkk........kkk.',
    'kkkkk......kkkkk',
    '.kkkkkkkkkkkkkk.',
    '.kwwwwwwwwwwwwk.',
    '.kwwkkwwwwkkwwk.',
    '.kwkekwwwwkekwk.',
    '.kwbwwkkkkwwbwk.',
    '..kkwwwwwwwwkk..',
    '...kkkkkkkkkk.g.',
    '..kkkwwwwwwkkgg.',
    '.kkkwwwwwwwwkg..',
    '.kkwwwgwwwwwkk..',
    '..kwwwgwwwwwk...',
    '..kkkwwwwwwkk...',
    '..kkk..kk..kkk..',
    '...ssssssssss...'
  ],
  bunny: [
    '...kk......kk...',
    '...kpk....kpk...',
    '...kpk....kpk...',
    '...kwk....kwk...',
    '..kkwkkkkkkwkk..',
    '..kwwwwwwwwwwk..',
    '..kwewwwwwewwk..',
    '..kbwwwpwwwbwk..',
    '...kkwwwwwwkk...',
    '..kwwwwgwwwwk...',
    '.kwwwwgogwwwwk..',
    '.kwwwwwoowwwwk..',
    '..kwwwwowwwwk...',
    '..kwwwwwwwwwk...',
    '...kk.....kk....',
    '....sssssss.....'
  ],
  chick: [
    '......krk.......',
    '.....krrrk......',
    '....kkkkkkk.....',
    '...kyyyyyyyk....',
    '..kyyyyyyyyyk...',
    '..kyeyyyyyeyk...',
    '..kbyyyooybyk...',
    '..kyyyyoooyyk...',
    '.kkyyyyyyyyykk..',
    'kYyyyyyyyyyyyYk.',
    'kYyyyyyyyyyyyYk.',
    '.kkyyyyyyyyykk..',
    '...kyyyyyyyk....',
    '....kko.okk.....',
    '....oo...oo.....',
    '....sssssss.....'
  ],
  capy: [
    '.......gg.......',
    '......koook.....',
    '......koook.....',
    '..kk..kkkkk.kk..',
    '.kbbkbbbbbbkbbk.',
    '.kbbbbbbbbbbbbk.',
    '.kbbkkbbbbkkbbk.',
    '.kbbbbBBBBbbbbk.',
    '.kbbbBkBBkBbbbk.',
    '..kkbbBBBBbbkk..',
    '..kbbbbbbbbbbk..',
    '.kbbbbbbbbbbbbk.',
    '.kbbbbbbbbbbbbk.',
    '..kbbbk..kbbbk..',
    '..kkkk....kkkk..',
    '...ssssssssss...'
  ],
  fox: [
    '.kk........kk...',
    'kpk........kpk..',
    'kOk........kOk..',
    'kOkkkkkkkkkkOk..',
    '.koooooooooook..',
    '.koewooooewoOk..',
    '.kwwwoooowwwOk..',
    '..kkwwkkwwkk..kk',
    '...kwwwwwwk..kww',
    '..koowwwwoookwwo',
    '..koowwwwoookooo',
    '..koowwwwooookoo',
    '..koooooooookoo.',
    '...kk....kk.kk..',
    '...kk....kk.....',
    '....sssssss.....'
  ],
  penguin: [
    '....kkkkkkkk....',
    '...kddddddddk...',
    '..kddwwwwwwddk..',
    '..kdwwwwwwwwdk..',
    '..kdwewwwweddk..',
    '..kdbwwoowbdk...',
    '...kdwwwwwwdk...',
    '..krrrrrrrrrrk..',
    '.kdkrrwwwwrrkdk.',
    'kddkwwwwwwwwkddk',
    'kddkwwwwwwwwkddk',
    '.kdkwwwwwwwwkdk.',
    '..kkwwwwwwwwkk..',
    '...kddddddddk...',
    '...koo....ook...',
    '....ssssssss....'
  ],
  koala: [
    '.kkk........kkk.',
    'kgggkkkkkkkkgggk',
    'kgwwkggggggkwwgk',
    'kgggkggggggkgggk',
    '.kkkgegggggekkk.',
    '...kgbggkggbgk..',
    '...kggggkggggk..',
    '....kkggggkk....',
    '...kggwwwwggk.a.',
    '..kgggwwwwggkaa.',
    '..kgggwwwwggka..',
    '..kgggwwwwggk...',
    '...kggggggggk...',
    '...kk..kk..kk...',
    '....ssssssss....',
    '................'
  ],
  otter: [
    '..kk........kk..',
    '.kbbkkkkkkkkbbk.',
    '.kbbbbbbbbbbbbk.',
    '.kbbccccccccbbk.',
    '.kbcecccccccebk.',
    '.kbcbcckkccbcbk.',
    '..kkcccccccckk..',
    '...kbbbbbbbbk...',
    '..kbbccppccbbk..',
    '.kbbbcppppcbkbk.',
    '.kbbbccppccbbbk.',
    '..kbbccccccbbk..',
    '..kbbbbbbbbbbkk.',
    '...kk..kk..kkkk.',
    '....ssssssss....',
    '................'
  ],
  bear: [
    '.kkk........kkk.',
    'kbbckkkkkkkkcbbk',
    '.kbbbbbbbbbbbbk.',
    '.kbbebbbbbbebbk.',
    '.kbbbcbbbbcbbbk.',
    '.kbbbcckkccbbbk.',
    '..kkbccccccbkk..',
    '...kbbbbbbbbk...',
    '..kbbbyyyybbbk..',
    '.kbbbbyyyybbbbk.',
    '.kbbbbyyyybbbbk.',
    '..kbbbyyyybbbk..',
    '..kbbbbbbbbbbk..',
    '...kk......kk...',
    '....ssssssss....',
    '................'
  ],
  frog: [
    '..kkkk....kkkk..',
    '.kgwwgk..kgwwgk.',
    '.kgwekggggkewgk.',
    '.kggggggggggggk.',
    '.kgbggggggggbgk.',
    '..kgkkkkkkkkggk.',
    '...kggggggggk...',
    '..kggllllllggk..',
    '.kgggllllllgggk.',
    '.kgggllllllgggk.',
    '..kggggggggggk..',
    '.kkggk....kggkk.',
    'dddddddddddddddd',
    '.dddddddddddddd.',
    '................',
    '................'
  ],
  duck: [
    '......kyk.......',
    '....kkkkkkk.....',
    '...kyyyyyyyk....',
    '..kyyyyyyyyyk...',
    '..kyeyyyyyeyk...',
    '..kbyyooooybk...',
    '...kyyooooyk....',
    '....kkyyyyk.....',
    '..kkkyyyyyykk...',
    '.kyyyyyyyyyyykk.',
    '.kyyyyyyyyyyyyk.',
    '..kyyyyyyyyyyk..',
    'bbbbbbbbbbbbbbbb',
    '.bbwwbbbbbbwwbb.',
    '................',
    '................'
  ],
  seal: [
    '....kkkkkkkk....',
    '...kwwwwwwwwk...',
    '..kwwwwwwwwwwk..',
    '..kwewwwwwwwek..',
    '..kbwwwkkwwwbk..',
    '..kwwwwwwwwwwk..',
    '.kwwwwwwwwwwwwk.',
    'kwwwwwwwwwwwwwwk',
    'kwwwwwwwwwwwwwwk',
    'kwwkwwwwwwwwkwwk',
    '.kk.kwwwwwwk.kk.',
    '....kwwwwwwkkk..',
    '.....kkkkkkkk...',
    '....ssssssss....',
    '................',
    '................'
  ],
  unicorn: [
    '.......ky.......',
    '......kyyk......',
    '...kk.kkkk.kk...',
    '..kppkrrrrkwwk..',
    '..kwwkbbbbkwwk..',
    '...kwwwwwwwwk...',
    '...kwewwwwewk...',
    '...kbwwwwwwbk...',
    '....kwwwwwwk..r.',
    '..kkwwwwwwwwkbb.',
    '.kwwkwwwwwwwwkp.',
    '.kwwkwwwwwwwwk..',
    '..kwwwwwwwwwwk..',
    '...kk......kk...',
    '...yy......yy...',
    '....ssssssss....'
  ],
  dragon: [
    '..ky........yk..',
    '..kyk......kyk..',
    '...kgkkkkkkgk...',
    '..kggggggggggk..',
    '..kgeggggggegk..',
    '..kggggggggggk..',
    '...kggkggkggk...',
    '.kkgkllllllkgkk.',
    'kyygkllllllkgyyk',
    '.kk.kllllllk.kk.',
    '....kggggggk..r.',
    '....kggggggk.or.',
    '....kggggggkko..',
    '....kk....kk....',
    '.....ssssss.....',
    '................'
  ]
};

const RARITY_META = {
  common:    { label: 'Thường • Dễ Thương', praise: 'Chuẩn rồi Trâm Bầu ơi! Bạn thú dễ thương này chạy lon ton về vườn với Trâm Bầu nè!' },
  rare:      { label: 'Hiếm • Lấp Lánh',    praise: 'Woa!! Trâm Bầu mở trúng thú HIẾM rồi nè, mát tay quá trời luôn ạ! ✨' },
  epic:      { label: 'Siêu Hiếm • Cực Cưng', praise: 'TRỜI ƠI ĐỈNH QUÁ TRÂM BẦU ƠI!! Mở ra hẳn thú SIÊU HIẾM luôn nè!! 💜🌟' },
  legendary: { label: 'Huyền Thoại ✨',     praise: '👑 SIÊU PHẨM HUYỀN THOẠI!! Trâm Bầu quá xuất sắc, xứng đáng rước thần thú này về vườn ạ!! 🏆🔥' },
  mythic:    { label: 'THẦN THOẠI 🌈👑',    praise: '🌈👑 BÙNG NỔ VŨ TRỤ!! TRÂM BẦU VỪA MỞ RA THÚ THẦN THOẠI HIẾM NHẤT HỆ MẶT TRỜI!! Xin bái phục Trâm Bầu 1000 điểm!! 💖✨🎇' }
};

// Danh sách đúng 100 con thú Pixel Art toàn thân: 40 Thường + 25 Hiếm + 18 Siêu Hiếm + 11 Huyền Thoại + 6 Thần Thoại
const PET_SPECS = [
  // ==================== 40 THƯỜNG (common) ====================
  ['cat-01', 'Mèo Mướp Bánh Bao', 'common', 'cat', { k:'#5c2d16', o:'#fb923c', O:'#ea580c', s:'#fed7aa', p:'#fda4af', e:'#1e293b', w:'#fff', b:'#fb7185', r:'#ef4444', y:'#facc15' }, ''],
  ['cat-02', 'Mèo Tam Thể Mũm Mĩm', 'common', 'cat', { k:'#334155', o:'#ffffff', O:'#f59e0b', s:'#1e293b', p:'#fda4af', e:'#0f172a', w:'#fff', b:'#fb7185', r:'#ec4899', y:'#fde047' }, ''],
  ['cat-03', 'Mèo Xám Khoai Môn', 'common', 'cat', { k:'#334155', o:'#94a3b8', O:'#64748b', s:'#cbd5e1', p:'#fda4af', e:'#0f172a', w:'#f8fafc', b:'#f472b6', r:'#3b82f6', y:'#facc15' }, ''],
  ['cat-04', 'Mèo Sữa Bông Gòn', 'common', 'cat', { k:'#64748b', o:'#ffffff', O:'#e2e8f0', s:'#f8fafc', p:'#fbcfe8', e:'#1e293b', w:'#fff', b:'#fb7185', r:'#f43f5e', y:'#fde047' }, ''],
  ['cat-05', 'Mèo Đen Mắt Vàng', 'common', 'cat', { k:'#0f172a', o:'#334155', O:'#1e293b', s:'#475569', p:'#fda4af', e:'#facc15', w:'#64748b', b:'#fb7185', r:'#a855f7', y:'#fde047' }, ''],
  ['dog-01', 'Cún Corgi Mông Đào', 'common', 'dog', { k:'#6b3410', o:'#f59e0b', O:'#d97706', p:'#fde68a', w:'#fffbeb', e:'#1e293b', b:'#fb7185', s:'#cbd5e1' }, ''],
  ['dog-02', 'Cún Shiba Bánh Mì', 'common', 'dog', { k:'#78350f', o:'#fbbf24', O:'#d97706', p:'#fef3c7', w:'#ffffff', e:'#1e293b', b:'#f472b6', s:'#cbd5e1' }, ''],
  ['dog-03', 'Cún Husky Ngáo Ngơ', 'common', 'dog', { k:'#1e293b', o:'#64748b', O:'#475569', p:'#e2e8f0', w:'#ffffff', e:'#38bdf8', b:'#fda4af', s:'#cbd5e1' }, ''],
  ['dog-04', 'Cún Poodle Sô-cô-la', 'common', 'dog', { k:'#451a03', o:'#92400e', O:'#78350f', p:'#fcd34d', w:'#fde68a', e:'#0f172a', b:'#fb7185', s:'#cbd5e1' }, ''],
  ['dog-05', 'Cún Bông Trắng Muốt', 'common', 'dog', { k:'#475569', o:'#f8fafc', O:'#e2e8f0', p:'#fbcfe8', w:'#ffffff', e:'#0f172a', b:'#fb7185', s:'#cbd5e1' }, ''],
  ['pan-01', 'Gấu Trúc Ôm Tre', 'common', 'panda', { k:'#1e293b', w:'#ffffff', e:'#38bdf8', b:'#fda4af', g:'#22c55e', s:'#cbd5e1' }, ''],
  ['pan-02', 'Gấu Trúc Mắt Hồng', 'common', 'panda', { k:'#312e81', w:'#fdf2f8', e:'#ec4899', b:'#f472b6', g:'#10b981', s:'#cbd5e1' }, ''],
  ['pan-03', 'Gấu Trúc Nâu Sữa', 'common', 'panda', { k:'#78350f', w:'#fffbeb', e:'#1e293b', b:'#fda4af', g:'#84cc16', s:'#cbd5e1' }, ''],
  ['bun-01', 'Thỏ Bông Ôm Cà Rốt', 'common', 'bunny', { k:'#9f1239', w:'#fff1f2', p:'#fda4af', e:'#1e293b', b:'#fb7185', g:'#22c55e', o:'#f97316', s:'#cbd5e1' }, ''],
  ['bun-02', 'Thỏ Hồng Dâu Tây', 'common', 'bunny', { k:'#be185d', w:'#fbcfe8', p:'#f472b6', e:'#1e293b', b:'#f43f5e', g:'#10b981', o:'#fb923c', s:'#cbd5e1' }, ''],
  ['bun-03', 'Thỏ Xám Mây Mù', 'common', 'bunny', { k:'#334155', w:'#e2e8f0', p:'#fda4af', e:'#0f172a', b:'#fb7185', g:'#22c55e', o:'#f97316', s:'#cbd5e1' }, ''],
  ['bun-04', 'Thỏ Kem Vani', 'common', 'bunny', { k:'#92400e', w:'#fef3c7', p:'#fde68a', e:'#1e293b', b:'#fb7185', g:'#22c55e', o:'#ea580c', s:'#cbd5e1' }, ''],
  ['chk-01', 'Gà Con Chíp Chíp', 'common', 'chick', { k:'#854d0e', r:'#ef4444', y:'#fde047', Y:'#facc15', e:'#1e293b', b:'#fb7185', o:'#f97316', s:'#cbd5e1' }, ''],
  ['chk-02', 'Gà Con Trắng Mập', 'common', 'chick', { k:'#475569', r:'#f43f5e', y:'#ffffff', Y:'#e2e8f0', e:'#0f172a', b:'#fda4af', o:'#f59e0b', s:'#cbd5e1' }, ''],
  ['chk-03', 'Gà Con Hồng Phấn', 'common', 'chick', { k:'#9d174d', r:'#ec4899', y:'#fbcfe8', Y:'#f9a8d4', e:'#1e293b', b:'#f43f5e', o:'#fb923c', s:'#cbd5e1' }, ''],
  ['chk-04', 'Chim Xanh Biếc', 'common', 'chick', { k:'#075985', r:'#0284c7', y:'#7dd3fc', Y:'#38bdf8', e:'#0f172a', b:'#fda4af', o:'#f59e0b', s:'#cbd5e1' }, ''],
  ['ber-01', 'Gấu Nâu Mật Ong', 'common', 'bear', { k:'#451a03', b:'#b45309', c:'#fde68a', e:'#1e293b', y:'#facc15', s:'#cbd5e1' }, ''],
  ['ber-02', 'Gấu Bắc Cực Kem', 'common', 'bear', { k:'#334155', b:'#f8fafc', c:'#e0f2fe', e:'#0f172a', y:'#38bdf8', s:'#cbd5e1' }, ''],
  ['ber-03', 'Gấu Hồng Kẹo Bông', 'common', 'bear', { k:'#9d174d', b:'#f9a8d4', c:'#fce7f3', e:'#1e293b', y:'#fde047', s:'#cbd5e1' }, ''],
  ['ber-04', 'Gấu Xám Ngủ Gật', 'common', 'bear', { k:'#1e293b', b:'#64748b', c:'#cbd5e1', e:'#0f172a', y:'#fbbf24', s:'#cbd5e1' }, ''],
  ['frg-01', 'Ếch Xanh Lá Sen', 'common', 'frog', { k:'#14532d', g:'#22c55e', l:'#bbf7d0', w:'#fff', e:'#0f172a', b:'#fda4af', d:'#15803d' }, ''],
  ['frg-02', 'Ếch Bạc Hà Mát Lạnh', 'common', 'frog', { k:'#115e59', g:'#2dd4bf', l:'#ccfbf1', w:'#fff', e:'#0f172a', b:'#f472b6', d:'#0f766e' }, ''],
  ['frg-03', 'Ếch Chanh Tươi', 'common', 'frog', { k:'#3f6212', g:'#a3e635', l:'#ecfccb', w:'#fff', e:'#0f172a', b:'#fb7185', d:'#4d7c0f' }, ''],
  ['duk-01', 'Vịt Vàng Bơi Sông', 'common', 'duck', { k:'#a16207', y:'#fde047', e:'#1e293b', b:'#38bdf8', o:'#fb923c', w:'#e0f2fe' }, ''],
  ['duk-02', 'Vịt Trắng Hồ Tây', 'common', 'duck', { k:'#475569', y:'#ffffff', e:'#0f172a', b:'#60a5fa', o:'#f97316', w:'#dbeafe' }, ''],
  ['duk-03', 'Vịt Xanh Lá Quạc Quạc', 'common', 'duck', { k:'#166534', y:'#86efac', e:'#0f172a', b:'#38bdf8', o:'#f59e0b', w:'#e0f2fe' }, ''],
  ['sea-01', 'Hải Cẩu Bông Tuyết', 'common', 'seal', { k:'#475569', w:'#f1f5f9', e:'#0f172a', b:'#fda4af', s:'#cbd5e1' }, ''],
  ['sea-02', 'Hải Cẩu Xám Mập', 'common', 'seal', { k:'#334155', w:'#cbd5e1', e:'#0f172a', b:'#f472b6', s:'#cbd5e1' }, ''],
  ['sea-03', 'Hải Cẩu Hồng Đào', 'common', 'seal', { k:'#9d174d', w:'#fce7f3', e:'#1e293b', b:'#fb7185', s:'#cbd5e1' }, ''],
  ['koa-01', 'Gấu Koala Ôm Lá', 'common', 'koala', { k:'#334155', g:'#94a3b8', w:'#f1f5f9', e:'#0f172a', b:'#fda4af', a:'#22c55e', s:'#cbd5e1' }, ''],
  ['koa-02', 'Koala Tím Oải Hương', 'common', 'koala', { k:'#5b21b6', g:'#c4b5fd', w:'#f5f3ff', e:'#1e1b4b', b:'#f472b6', a:'#10b981', s:'#cbd5e1' }, ''],
  ['fox-01', 'Cáo Cam Đuôi Xù', 'common', 'fox', { k:'#7c2d12', o:'#ea580c', O:'#c2410c', p:'#fed7aa', e:'#1e293b', w:'#fff7ed', s:'#cbd5e1' }, ''],
  ['fox-02', 'Cáo Nâu Hạt Dẻ', 'common', 'fox', { k:'#451a03', o:'#b45309', O:'#92400e', p:'#fde68a', e:'#1e293b', w:'#fffbeb', s:'#cbd5e1' }, ''],
  ['pen-01', 'Cánh Cụt Khăn Đỏ', 'common', 'penguin', { k:'#0f172a', d:'#334155', w:'#fff', e:'#0f172a', b:'#fda4af', o:'#f59e0b', r:'#ef4444', s:'#cbd5e1' }, ''],
  ['pen-02', 'Cánh Cụt Khăn Xanh', 'common', 'penguin', { k:'#1e3a8a', d:'#3b82f6', w:'#fff', e:'#0f172a', b:'#fda4af', o:'#f59e0b', r:'#22c55e', s:'#cbd5e1' }, ''],

  // ==================== 25 HIẾM (rare) ====================
  ['cap-01', 'Capybara Đội Quýt', 'rare', 'capy', { k:'#451a03', g:'#22c55e', o:'#fb923c', b:'#b45309', B:'#d97706', s:'#cbd5e1' }, ''],
  ['cap-02', 'Capybara Sữa Tươi', 'rare', 'capy', { k:'#78350f', g:'#16a34a', o:'#facc15', b:'#fcd34d', B:'#fde68a', s:'#cbd5e1' }, ''],
  ['cap-03', 'Capybara Dâu Tây', 'rare', 'capy', { k:'#881337', g:'#22c55e', o:'#f43f5e', b:'#fda4af', B:'#fbcfe8', s:'#cbd5e1' }, 'bow'],
  ['ott-01', 'Rái Cá Ôm Vỏ Sò', 'rare', 'otter', { k:'#451a03', b:'#92400e', c:'#fde68a', e:'#1e293b', p:'#f472b6', s:'#cbd5e1' }, ''],
  ['ott-02', 'Rái Cá Sông Băng', 'rare', 'otter', { k:'#1e3a8a', b:'#60a5fa', c:'#e0f2fe', e:'#0f172a', p:'#38bdf8', s:'#cbd5e1' }, ''],
  ['cat-06', 'Mèo Nơ Hồng Công Chúa', 'rare', 'cat', { k:'#831843', o:'#fbcfe8', O:'#f472b6', s:'#fdf2f8', p:'#f43f5e', e:'#1e293b', w:'#fff', b:'#fb7185', r:'#ec4899', y:'#fde047' }, 'bow'],
  ['cat-07', 'Mèo Matcha Trà Xanh', 'rare', 'cat', { k:'#14532d', o:'#86efac', O:'#4ade80', s:'#dcfce7', p:'#fda4af', e:'#0f172a', w:'#fff', b:'#fb7185', r:'#16a34a', y:'#fde047' }, ''],
  ['cat-08', 'Mèo Tím Khoai Môn', 'rare', 'cat', { k:'#4c1d95', o:'#c4b5fd', O:'#a78bfa', s:'#ede9fe', p:'#f472b6', e:'#1e1b4b', w:'#fff', b:'#fb7185', r:'#7c3aed', y:'#facc15' }, 'bow'],
  ['dog-06', 'Corgi Nơ Hồng Xinh', 'rare', 'dog', { k:'#7c2d12', o:'#fb923c', O:'#ea580c', p:'#fed7aa', w:'#fffbeb', e:'#1e293b', b:'#f472b6', s:'#cbd5e1' }, 'bow'],
  ['dog-07', 'Cún Xanh Bầu Trời', 'rare', 'dog', { k:'#1e3a8a', o:'#60a5fa', O:'#3b82f6', p:'#bfdbfe', w:'#ffffff', e:'#0f172a', b:'#fda4af', s:'#cbd5e1' }, ''],
  ['bun-05', 'Thỏ Ngọc Mặt Trăng', 'rare', 'bunny', { k:'#1e3a8a', w:'#e0f2fe', p:'#93c5fd', e:'#1e293b', b:'#f472b6', g:'#38bdf8', o:'#facc15', s:'#cbd5e1' }, 'star'],
  ['bun-06', 'Thỏ Nơ Hồng Kẹo Ngọt', 'rare', 'bunny', { k:'#9d174d', w:'#ffffff', p:'#f9a8d4', e:'#1e293b', b:'#fb7185', g:'#10b981', o:'#f43f5e', s:'#cbd5e1' }, 'bow'],
  ['fox-03', 'Cáo Tuyết Bắc Cực', 'rare', 'fox', { k:'#334155', o:'#e0f2fe', O:'#bae6fd', p:'#ffffff', e:'#0284c7', w:'#ffffff', s:'#cbd5e1' }, 'star'],
  ['fox-04', 'Cáo Anh Đào Mùa Xuân', 'rare', 'fox', { k:'#9d174d', o:'#f9a8d4', O:'#f472b6', p:'#fce7f3', e:'#1e293b', w:'#fff1f2', s:'#cbd5e1' }, 'bow'],
  ['pen-03', 'Cánh Cụt Hoàng Tử', 'rare', 'penguin', { k:'#1e1b4b', d:'#4338ca', w:'#fff', e:'#0f172a', b:'#fda4af', o:'#facc15', r:'#f59e0b', s:'#cbd5e1' }, 'crown'],
  ['pen-04', 'Cánh Cụt Hồng Dâu', 'rare', 'penguin', { k:'#831843', d:'#ec4899', w:'#fff1f2', e:'#1e293b', b:'#fb7185', o:'#f59e0b', r:'#fde047', s:'#cbd5e1' }, 'bow'],
  ['pan-04', 'Gấu Trúc Hoàng Kim', 'rare', 'panda', { k:'#92400e', w:'#fef9c3', e:'#1e293b', b:'#fb7185', g:'#22c55e', s:'#cbd5e1' }, 'star'],
  ['ber-05', 'Gấu Mật Ong Nơ Đỏ', 'rare', 'bear', { k:'#78350f', b:'#d97706', c:'#fef3c7', e:'#1e293b', y:'#ef4444', s:'#cbd5e1' }, 'bow'],
  ['frg-04', 'Hoàng Tử Ếch Đội Vương Miện', 'rare', 'frog', { k:'#14532d', g:'#22c55e', l:'#dcfce7', w:'#fff', e:'#0f172a', b:'#fb7185', d:'#16a34a' }, 'crown'],
  ['duk-04', 'Vịt Vàng Đội Nơ Hồng', 'rare', 'duck', { k:'#a16207', y:'#fde047', e:'#1e293b', b:'#38bdf8', o:'#f97316', w:'#e0f2fe' }, 'bow'],
  ['sea-04', 'Hải Cẩu Ngọc Bích', 'rare', 'seal', { k:'#065f46', w:'#a7f3d0', e:'#0f172a', b:'#fda4af', s:'#cbd5e1' }, 'star'],
  ['koa-03', 'Koala Bông Tuyết', 'rare', 'koala', { k:'#1e40af', g:'#bfdbfe', w:'#ffffff', e:'#0f172a', b:'#fda4af', a:'#38bdf8', s:'#cbd5e1' }, 'star'],
  ['chk-05', 'Gà Con Đội Vương Miện', 'rare', 'chick', { k:'#854d0e', r:'#f59e0b', y:'#fef08a', Y:'#fde047', e:'#1e293b', b:'#fb7185', o:'#ea580c', s:'#cbd5e1' }, 'crown'],
  ['cat-09', 'Mèo Biển Xanh Dương', 'rare', 'cat', { k:'#0c4a6e', o:'#38bdf8', O:'#0284c7', s:'#bae6fd', p:'#fda4af', e:'#0f172a', w:'#fff', b:'#fb7185', r:'#f59e0b', y:'#fde047' }, ''],
  ['dog-08', 'Cún Tím Mộng Mơ', 'rare', 'dog', { k:'#4c1d95', o:'#a78bfa', O:'#7c3aed', p:'#ddd6fe', w:'#f5f3ff', e:'#1e1b4b', b:'#f472b6', s:'#cbd5e1' }, 'star'],

  // ==================== 18 SIÊU HIẾM (epic) ====================
  ['uni-01', 'Kỳ Lân Cầu Vồng Nhỏ', 'epic', 'unicorn', { k:'#7e22ce', y:'#facc15', w:'#ffffff', p:'#f472b6', r:'#ec4899', b:'#38bdf8', e:'#1e293b', s:'#cbd5e1' }, 'star'],
  ['uni-02', 'Kỳ Lân Anh Đào Hồng', 'epic', 'unicorn', { k:'#be185d', y:'#fde047', w:'#fdf2f8', p:'#f43f5e', r:'#ec4899', b:'#f9a8d4', e:'#1e293b', s:'#cbd5e1' }, 'bow'],
  ['uni-03', 'Kỳ Lân Đại Dương', 'epic', 'unicorn', { k:'#0369a1', y:'#fde047', w:'#f0f9ff', p:'#38bdf8', r:'#0ea5e9', b:'#2dd4bf', e:'#0f172a', s:'#cbd5e1' }, 'star'],
  ['drg-01', 'Rồng Con Hạt Tiêu', 'epic', 'dragon', { k:'#065f46', g:'#10b981', l:'#a7f3d0', y:'#facc15', e:'#0f172a', o:'#f97316', r:'#ef4444', s:'#cbd5e1' }, ''],
  ['drg-02', 'Rồng Con Lửa Đỏ', 'epic', 'dragon', { k:'#7f1d1d', g:'#ef4444', l:'#fecaca', y:'#fde047', e:'#0f172a', o:'#fb923c', r:'#facc15', s:'#cbd5e1' }, 'star'],
  ['drg-03', 'Rồng Con Băng Giá', 'epic', 'dragon', { k:'#1e3a8a', g:'#38bdf8', l:'#e0f2fe', y:'#fde047', e:'#0f172a', o:'#60a5fa', r:'#93c5fd', s:'#cbd5e1' }, 'star'],
  ['drg-04', 'Rồng Con Tím Thạch Anh', 'epic', 'dragon', { k:'#4c1d95', g:'#a855f7', l:'#e9d5ff', y:'#fde047', e:'#0f172a', o:'#ec4899', r:'#f472b6', s:'#cbd5e1' }, 'star'],
  ['cat-10', 'Mèo Thần Tài Chuông Vàng', 'epic', 'cat', { k:'#b91c1c', o:'#ffffff', O:'#fef2f2', s:'#fee2e2', p:'#fda4af', e:'#1e293b', w:'#fff', b:'#fb7185', r:'#ef4444', y:'#facc15' }, 'star'],
  ['cat-11', 'Mèo Vũ Trụ Ngân Hà', 'epic', 'cat', { k:'#1e1b4b', o:'#6366f1', O:'#4338ca', s:'#a5b4fc', p:'#f472b6', e:'#fde047', w:'#e0e7ff', b:'#ec4899', r:'#f59e0b', y:'#fde047' }, 'star'],
  ['fox-05', 'Cáo Lửa Chín Sao', 'epic', 'fox', { k:'#991b1b', o:'#f97316', O:'#ef4444', p:'#fef08a', e:'#fde047', w:'#fef9c3', s:'#cbd5e1' }, 'star'],
  ['fox-06', 'Cáo Bạc Ánh Trăng', 'epic', 'fox', { k:'#312e81', o:'#c7d2fe', O:'#818cf8', p:'#e0e7ff', e:'#1e1b4b', w:'#ffffff', s:'#cbd5e1' }, 'crown'],
  ['cap-04', 'Capybara Hoàng Gia', 'epic', 'capy', { k:'#78350f', g:'#10b981', o:'#facc15', b:'#d97706', B:'#fbbf24', s:'#cbd5e1' }, 'crown'],
  ['ott-03', 'Rái Cá Ngọc Trai', 'epic', 'otter', { k:'#4c1d95', b:'#a78bfa', c:'#f5f3ff', e:'#1e1b4b', p:'#fde047', s:'#cbd5e1' }, 'star'],
  ['pan-05', 'Gấu Trúc Kungfu Vương Miện', 'epic', 'panda', { k:'#0f172a', w:'#ffffff', e:'#f59e0b', b:'#fb7185', g:'#10b981', s:'#cbd5e1' }, 'crown'],
  ['bun-07', 'Thỏ Thiên Thần Pha Lê', 'epic', 'bunny', { k:'#0284c7', w:'#f0f9ff', p:'#7dd3fc', e:'#1e3a8a', b:'#f472b6', g:'#38bdf8', o:'#fde047', s:'#cbd5e1' }, 'crown'],
  ['dog-09', 'Corgi Vàng 24K', 'epic', 'dog', { k:'#854d0e', o:'#facc15', O:'#eab308', p:'#fef9c3', w:'#ffffff', e:'#1e293b', b:'#fb7185', s:'#cbd5e1' }, 'crown'],
  ['pen-05', 'Cánh Cụt Kim Cương', 'epic', 'penguin', { k:'#0369a1', d:'#0ea5e9', w:'#f0f9ff', e:'#0f172a', b:'#f472b6', o:'#fde047', r:'#a855f7', s:'#cbd5e1' }, 'star'],
  ['ber-06', 'Gấu Pha Lê Hồng Ngọc', 'epic', 'bear', { k:'#9f1239', b:'#fb7185', c:'#ffe4e6', e:'#4c0519', y:'#fde047', s:'#cbd5e1' }, 'crown'],

  // ==================== 11 HUYỀN THOẠI (legendary) ====================
  ['leg-01', 'Kỳ Lân Vương Miện Vàng', 'legendary', 'unicorn', { k:'#92400e', y:'#facc15', w:'#fffbeb', p:'#f59e0b', r:'#ec4899', b:'#38bdf8', e:'#1e293b', s:'#fde68a' }, 'crown'],
  ['leg-02', 'Rồng Vàng Hoàng Kim', 'legendary', 'dragon', { k:'#854d0e', g:'#facc15', l:'#fef9c3', y:'#ffffff', e:'#b91c1c', o:'#f97316', r:'#ef4444', s:'#fde68a' }, 'crown'],
  ['leg-03', 'Rồng Ngân Hà Tinh Tú', 'legendary', 'dragon', { k:'#1e1b4b', g:'#6366f1', l:'#c7d2fe', y:'#fde047', e:'#38bdf8', o:'#ec4899', r:'#a855f7', s:'#c7d2fe' }, 'crown'],
  ['leg-04', 'Mèo Thần Tài Điểm 10 VIP', 'legendary', 'cat', { k:'#991b1b', o:'#fffbeb', O:'#fde047', s:'#fef3c7', p:'#fb7185', e:'#1e293b', w:'#fff', b:'#f43f5e', r:'#ef4444', y:'#facc15' }, 'crown'],
  ['leg-05', 'Hồ Ly Chín Đuôi Hồng Ngọc', 'legendary', 'fox', { k:'#831843', o:'#ec4899', O:'#db2777', p:'#fbcfe8', e:'#fde047', w:'#ffffff', s:'#fbcfe8' }, 'crown'],
  ['leg-06', 'Capybara Đại Đế Chín Quýt', 'legendary', 'capy', { k:'#78350f', g:'#22c55e', o:'#facc15', b:'#f59e0b', B:'#fde047', s:'#fde68a' }, 'crown'],
  ['leg-07', 'Thỏ Ngọc Hằng Nga', 'legendary', 'bunny', { k:'#5b21b6', w:'#faf5ff', p:'#e879f9', e:'#4c1d95', b:'#f472b6', g:'#a855f7', o:'#facc15', s:'#e9d5ff' }, 'crown'],
  ['leg-08', 'Cún Hoàng Đế Corgi', 'legendary', 'dog', { k:'#7c2d12', o:'#f59e0b', O:'#ef4444', p:'#fef08a', w:'#fffbeb', e:'#1e293b', b:'#ec4899', s:'#fde68a' }, 'crown'],
  ['leg-09', 'Gấu Trúc Thái Cực', 'legendary', 'panda', { k:'#1e1b4b', w:'#e0e7ff', e:'#facc15', b:'#ec4899', g:'#2dd4bf', s:'#c7d2fe' }, 'crown'],
  ['leg-10', 'Phượng Hoàng Gà Vàng', 'legendary', 'chick', { k:'#991b1b', r:'#ef4444', y:'#fb923c', Y:'#facc15', e:'#fde047', b:'#f43f5e', o:'#fde047', s:'#fed7aa' }, 'crown'],
  ['leg-11', 'Cánh Cụt Hoàng Đế Băng', 'legendary', 'penguin', { k:'#0c4a6e', d:'#0284c7', w:'#ffffff', e:'#38bdf8', b:'#f472b6', o:'#facc15', r:'#facc15', s:'#bae6fd' }, 'crown'],

  // ==================== 6 THẦN THOẠI (mythic) ====================
  ['myt-01', 'Rồng Thần Vũ Trụ Ánh Kim', 'mythic', 'dragon', { k:'#581c87', g:'#ec4899', l:'#fde047', y:'#38bdf8', e:'#ffffff', o:'#facc15', r:'#38bdf8', s:'#f5d0fe' }, 'halo'],
  ['myt-02', 'Kỳ Lân Tinh Tú Bất Tử', 'mythic', 'unicorn', { k:'#312e81', y:'#fde047', w:'#f5f3ff', p:'#38bdf8', r:'#ec4899', b:'#2dd4bf', e:'#facc15', s:'#ddd6fe' }, 'halo'],
  ['myt-03', 'Hồ Ly Thần Bạch Kim', 'mythic', 'fox', { k:'#0f172a', o:'#f8fafc', O:'#38bdf8', p:'#f472b6', e:'#facc15', w:'#ffffff', s:'#e0f2fe' }, 'halo'],
  ['myt-04', 'Mèo Thần Tài Thiên Hà', 'mythic', 'cat', { k:'#701a75', o:'#fef08a', O:'#f59e0b', s:'#ffffff', p:'#ec4899', e:'#38bdf8', w:'#fff', b:'#f43f5e', r:'#ec4899', y:'#38bdf8' }, 'halo'],
  ['myt-05', 'Phượng Hoàng Lửa Bất Diệt', 'mythic', 'chick', { k:'#7f1d1d', r:'#fde047', y:'#ef4444', Y:'#f97316', e:'#ffffff', b:'#fde047', o:'#facc15', s:'#fecaca' }, 'halo'],
  ['myt-06', 'Capybara Thần Thánh Vô Cực', 'mythic', 'capy', { k:'#4c1d95', g:'#2dd4bf', o:'#fde047', b:'#a855f7', B:'#f472b6', s:'#e9d5ff' }, 'halo']
];

window.CUTE_ANIMALS = PET_SPECS.map(([id, name, rarity, shape, pal, acc]) => {
  const meta = RARITY_META[rarity];
  return {
    id,
    name,
    rarity,
    rarityLabel: meta.label,
    praise: meta.praise,
    fact: `${name} thuộc nhóm ${meta.label} — luôn cổ vũ Trâm Bầu chinh phục Toán 9!`,
    svg: (window.MYTHIC_ART_32 && window.MYTHIC_ART_32[id]) ? window.MYTHIC_ART_32[id] : pxSvg(SHAPES[shape], pal, acc, rarity)
  };
});

// Bảng tỉ lệ rớt thú theo độ khó bài tập (có lặp lại!)
window.GACHA_RATES = {
  easy:   { label: 'Rương Bài Dễ (Mức 1)',      common: 78, rare: 16, epic: 4.5, legendary: 1.2, mythic: 0.3 },
  medium: { label: 'Rương Trung Bình (Mức 2 / TN)', common: 55, rare: 28, epic: 12,  legendary: 4.0, mythic: 1.0 },
  hard:   { label: 'Rương VIP Bài Khó (Mức 3)', common: 15, rare: 30, epic: 30,  legendary: 18,  mythic: 7.0 }
};

window.rollGachaAnimal = function (tier = 'easy') {
  const rates = window.GACHA_RATES[tier] || window.GACHA_RATES.easy;
  const r = Math.random() * 100;
  let pickedRarity = 'common';
  let acc = 0;
  for (const key of ['mythic', 'legendary', 'epic', 'rare', 'common']) {
    acc += rates[key];
    if (r < acc) {
      pickedRarity = key;
      break;
    }
  }
  const pool = window.CUTE_ANIMALS.filter(a => a.rarity === pickedRarity);
  return pool[Math.floor(Math.random() * pool.length)];
};
