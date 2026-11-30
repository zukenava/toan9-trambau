// Bộ sưu tập 18 thú cưng PIXEL ART TOÀN THÂN (16x16 sắc nét) mở ra từ Rương Kho Báu + Âm thanh vui nhộn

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
    g.gain.exponentialRampToValueAtTime(gainVal, c.currentTime + startOffset + 0.02);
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
      tone(420, 0.1, 0.08, 'triangle', 0.12);
      tone(500, 0.2, 0.08, 'triangle', 0.14);
      tone(620, 0.3, 0.1, 'triangle', 0.15);
    },
    chestOpen: () => {
      tone(523.25, 0, 0.14, 'triangle', 0.18);
      tone(659.25, 0.09, 0.14, 'triangle', 0.18);
      tone(783.99, 0.18, 0.16, 'triangle', 0.18);
      tone(1046.5, 0.28, 0.42, 'triangle', 0.22);
    },
    click: () => {
      tone(600, 0, 0.05, 'sine', 0.06);
    }
  };
})();

// Render 16x16 Pixel Art SVG sắc nét (full body, crispEdges)
function pxSvg(rows, palette) {
  let rects = '';
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch !== '.' && palette[ch]) {
        rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${palette[ch]}"/>`;
      }
    }
  }
  return `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" class="pixel-pet-svg">${rects}</svg>`;
}

window.CUTE_ANIMALS = [
  {
    id: 'cat',
    name: 'Mèo Mướp Bánh Bao',
    rarity: 'common',
    rarityLabel: 'Thường • Dễ Thương',
    praise: 'Meo meo! Trâm Bầu tính siêu chuẩn luôn đó, giữ phong độ nha!',
    fact: 'Mèo Mướp ngồi vẫy đuôi cạnh vở Toán cổ vũ Trâm Bầu mỗi ngày!',
    svg: pxSvg([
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
    ], { k:'#5c2d16', o:'#fb923c', O:'#ea580c', s:'#fed7aa', p:'#fda4af', e:'#1e293b', w:'#ffffff', b:'#fb7185', r:'#ef4444', y:'#facc15' })
  },
  {
    id: 'corgi',
    name: 'Cún Corgi Mông Đào',
    rarity: 'common',
    rarityLabel: 'Thường • Dễ Thương',
    praise: 'Gâu gâu! Đỉnh quá Trâm Bầu ơi, bài này không làm khó được Trâm Bầu rồi!',
    fact: 'Corgi chân ngắn chạy lon ton siêu nhanh, giống tốc độ Trâm Bầu thuộc công thức!',
    svg: pxSvg([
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
    ], { k:'#6b3410', o:'#f59e0b', O:'#d97706', p:'#fde68a', w:'#fffbeb', e:'#1e293b', b:'#fb7185', s:'#cbd5e1' })
  },
  {
    id: 'panda',
    name: 'Gấu Trúc Ôm Tre',
    rarity: 'common',
    rarityLabel: 'Thường • Dễ Thương',
    praise: 'Giỏi lắm luôn! Gấu Trúc tặng Trâm Bầu 10 điểm cố gắng!',
    fact: 'Gấu Trúc ngồi ôm cành tre xanh nhai rộp rộp xem Trâm Bầu giải Hình học!',
    svg: pxSvg([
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
    ], { k:'#1e293b', w:'#ffffff', e:'#38bdf8', b:'#fda4af', g:'#22c55e', s:'#cbd5e1' })
  },
  {
    id: 'bunny',
    name: 'Thỏ Bông Ôm Cà Rốt',
    rarity: 'common',
    rarityLabel: 'Thường • Dễ Thương',
    praise: 'Nhảy cẫng lên vì vui! Trâm Bầu làm bài chuẩn không cần chỉnh!',
    fact: 'Thỏ Bông ôm củ cà rốt cam tươi, dựng đôi tai dài nghe giảng cực chăm!',
    svg: pxSvg([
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
    ], { k:'#9f1239', w:'#fff1f2', p:'#fda4af', e:'#1e293b', b:'#fb7185', g:'#22c55e', o:'#f97316', s:'#cbd5e1' })
  },
  {
    id: 'chick',
    name: 'Gà Con Chíp Chíp',
    rarity: 'common',
    rarityLabel: 'Thường • Dễ Thương',
    praise: 'Chíp chíp! Từng bước nhỏ sẽ tạo nên thành tích siêu to cho Trâm Bầu!',
    fact: 'Gà Con vẫy đôi cánh vàng bé xíu cổ vũ Trâm Bầu hoàn thành từng dòng!',
    svg: pxSvg([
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
    ], { k:'#854d0e', r:'#ef4444', y:'#fde047', Y:'#facc15', e:'#1e293b', b:'#fb7185', o:'#f97316', s:'#cbd5e1' })
  },
  {
    id: 'capybara',
    name: 'Capybara Đội Quýt',
    rarity: 'rare',
    rarityLabel: 'Hiếm • Siêu Chill',
    praise: 'Quá bình tĩnh và thông minh! Trâm Bầu làm Toán nhẹ nhàng như Capybara vậy!',
    fact: 'Capybara đứng 4 chân vững chãi, đội quả quýt trên đầu siêu thư giãn!',
    svg: pxSvg([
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
    ], { k:'#451a03', g:'#22c55e', o:'#fb923c', b:'#b45309', B:'#d97706', s:'#cbd5e1' })
  },
  {
    id: 'fox',
    name: 'Cáo Cam Đuôi Xù',
    rarity: 'rare',
    rarityLabel: 'Hiếm • Lanh Lợi',
    praise: 'Xuất sắc! Đôi mắt tinh anh của Trâm Bầu nhìn ra ngay công thức đúng!',
    fact: 'Cáo Cam có chiếc đuôi bông chóp trắng siêu to và rất thích góc phụ nhau!',
    svg: pxSvg([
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
    ], { k:'#7c2d12', o:'#ea580c', O:'#c2410c', p:'#fed7aa', e:'#1e293b', w:'#fff7ed', s:'#cbd5e1' })
  },
  {
    id: 'penguin',
    name: 'Cánh Cụt Khăn Đỏ',
    rarity: 'rare',
    rarityLabel: 'Hiếm • Đáng Yêu',
    praise: 'Vỗ cánh bồm bộp chúc mừng Trâm Bầu! Giải bài cực mượt!',
    fact: 'Chim Cánh Cụt quàng khăn đỏ ấm áp, đứng trượt băng tính góc dốc bằng sin!',
    svg: pxSvg([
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
    ], { k:'#0f172a', d:'#334155', w:'#ffffff', e:'#0f172a', b:'#fda4af', o:'#f59e0b', r:'#ef4444', s:'#cbd5e1' })
  },
  {
    id: 'koala',
    name: 'Gấu Koala Ôm Lá',
    rarity: 'rare',
    rarityLabel: 'Hiếm • Ngọt Ngào',
    praise: 'Tuyệt vời ông mặt trời! Trâm Bầu đã tiến bộ thêm một bước lớn rồi!',
    fact: 'Koala ôm chặt cành lá xanh và Sổ Tay Bí Kíp để không bao giờ quên!',
    svg: pxSvg([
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
    ], { k:'#334155', g:'#94a3b8', w:'#f1f5f9', e:'#0f172a', b:'#fda4af', a:'#22c55e', s:'#cbd5e1' })
  },
  {
    id: 'otter',
    name: 'Rái Cá Ôm Vỏ Sò',
    rarity: 'epic',
    rarityLabel: 'Cực Hiếm • Siêu Cưng',
    praise: 'Ôi đỉnh chóp! Trâm Bầu vừa mở trúng Rái Cá Cực Hiếm đó!',
    fact: 'Rái Cá nằm ngửa ôm vỏ sò hồng trên bụng siêu đáng yêu!',
    svg: pxSvg([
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
    ], { k:'#451a03', b:'#92400e', c:'#fde68a', e:'#1e293b', p:'#f472b6', s:'#cbd5e1' })
  },
  {
    id: 'unicorn',
    name: 'Kỳ Lân Cầu Vồng',
    rarity: 'legendary',
    rarityLabel: 'Huyền Thoại ✨',
    praise: 'SIÊU PHẨM! Trâm Bầu vừa mở ra Kỳ Lân Huyền Thoại! Quá xứng đáng!',
    fact: 'Kỳ Lân toàn thân trắng muốt với bờm và đuôi 7 sắc cầu vồng rực rỡ!',
    svg: pxSvg([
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
    ], { k:'#7e22ce', y:'#facc15', w:'#ffffff', p:'#f472b6', r:'#ec4899', b:'#38bdf8', e:'#1e293b', s:'#cbd5e1' })
  },
  {
    id: 'luckycat',
    name: 'Mèo Thần Tài Điểm 10',
    rarity: 'legendary',
    rarityLabel: 'Huyền Thoại ✨',
    praise: 'CHÚC MỪNG! Mèo Thần Tài giơ tay vẫy mang điểm 10 Toán 9 tới cho Trâm Bầu!',
    fact: 'Mèo Thần Tài đeo chuông vàng, giơ tay vẫy cổ vũ Trâm Bầu đạt điểm cao!',
    svg: pxSvg([
      '..kk........kk..',
      '.kpk........kpk.',
      '.kwwkkkkkkkkwwk.',
      '.kwwwwwwwwwwwwk.',
      '.kwkkwwwwwwkkwk.',
      '.kbwwwwppwwwwbk.',
      '..kkwwwwwwwwkk..',
      '.krrkrrrrrrkrrk.',
      'kwwkrryyyyrrkwwk',
      'kwwkrrryyrrrkwwk',
      '.kk.kwwwwwwk.kk.',
      '....kwwwwwwk....',
      '....kwwwwwwk....',
      '....kkk..kkk....',
      '.....ssssss.....',
      '................'
    ], { k:'#b91c1c', w:'#ffffff', p:'#fda4af', b:'#fb7185', r:'#ef4444', y:'#facc15', s:'#cbd5e1' })
  },
  {
    id: 'bear',
    name: 'Gấu Nâu Mật Ong',
    rarity: 'common',
    rarityLabel: 'Thường • Dễ Thương',
    praise: 'Ngọt ngào như mật ong! Trâm Bầu giải bài này siêu đỉnh luôn!',
    fact: 'Gấu Nâu ngồi ôm hũ mật ong vàng ươm chờ Trâm Bầu mở rương!',
    svg: pxSvg([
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
    ], { k:'#451a03', b:'#b45309', c:'#fde68a', e:'#1e293b', y:'#facc15', s:'#cbd5e1' })
  },
  {
    id: 'frog',
    name: 'Ếch Xanh Lá Sen',
    rarity: 'common',
    rarityLabel: 'Thường • Vui Nhộn',
    praise: 'Ộp ộp! Nhảy một bước thật xa hướng tới điểm 9–10 Toán nha Trâm Bầu!',
    fact: 'Ếch Xanh ngồi chễm chệ trên chiếc lá sen xanh ôn công thức Hình quạt tròn!',
    svg: pxSvg([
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
    ], { k:'#14532d', g:'#22c55e', l:'#bbf7d0', w:'#ffffff', e:'#0f172a', b:'#fda4af', d:'#15803d' })
  },
  {
    id: 'duck',
    name: 'Vịt Vàng Bơi Sông',
    rarity: 'common',
    rarityLabel: 'Thường • Đáng Yêu',
    praise: 'Quạc quạc! Tuyệt cú mèo, Trâm Bầu làm đúng nhanh quá trời!',
    fact: 'Vịt Vàng mỏ cam bơi tung tăng trên mặt nước xanh mát!',
    svg: pxSvg([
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
    ], { k:'#a16207', y:'#fde047', e:'#1e293b', b:'#38bdf8', o:'#fb923c', w:'#e0f2fe' })
  },
  {
    id: 'seal',
    name: 'Hải Cẩu Bông Tuyết',
    rarity: 'rare',
    rarityLabel: 'Hiếm • Siêu Mềm',
    praise: 'Vỗ tay bôm bốp! Trâm Bầu học Hình học càng ngày càng chắc tay rồi!',
    fact: 'Hải Cẩu nằm tròn xoe như cục bông tuyết vẫy đuôi cổ vũ Trâm Bầu!',
    svg: pxSvg([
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
    ], { k:'#475569', w:'#f1f5f9', e:'#0f172a', b:'#fda4af', s:'#cbd5e1' })
  },
  {
    id: 'squirrel',
    name: 'Sóc Nâu Hạt Dẻ',
    rarity: 'epic',
    rarityLabel: 'Cực Hiếm • Nhanh Trí',
    praise: 'Chao ôi giỏi thế! Sóc Nâu tặng Trâm Bầu 1 rổ hạt dẻ thông minh!',
    fact: 'Sóc Nâu có chiếc đuôi cong siêu bự và hai tay ôm chặt hạt dẻ ngon lành!',
    svg: pxSvg([
      '..kk......kk....',
      '.kOk......kOk...',
      '.kOkkkkkkkkOk.kk',
      '.koooooooooookoo',
      '.koewooooewoOkOo',
      '.kboooopooobOkOo',
      '..kkcccccckk.kOo',
      '...kcccccck..kOo',
      '..koocbbccookkOo',
      '..koocbbccoookOo',
      '..kooccccooooko.',
      '..koooooooookk..',
      '...kk....kk.....',
      '....ssssss......',
      '................',
      '................'
    ], { k:'#7c2d12', o:'#ea580c', O:'#c2410c', c:'#ffedd5', e:'#1e293b', w:'#ffffff', p:'#7c2d12', b:'#92400e', s:'#cbd5e1' })
  },
  {
    id: 'dragon',
    name: 'Rồng Con Hạt Tiêu',
    rarity: 'legendary',
    rarityLabel: 'Huyền Thoại ✨',
    praise: 'TRÙM CUỐI XUẤT HIỆN! Trâm Bầu đã mở được Rồng Con Huyền Thoại của Học kì 1!',
    fact: 'Rồng Con xanh ngọc có đôi cánh nhỏ, sừng vàng và chóp đuôi lửa cực ngầu!',
    svg: pxSvg([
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
    ], { k:'#065f46', g:'#10b981', l:'#a7f3d0', y:'#facc15', e:'#0f172a', o:'#f97316', r:'#ef4444', s:'#cbd5e1' })
  }
];
