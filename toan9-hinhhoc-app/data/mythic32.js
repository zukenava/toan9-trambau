// 6 KỲ TÁC PIXEL ART 32×32 ĐỘC BẢN DÀNH RIÊNG CHO 6 THÚ THẦN THOẠI (MYTHIC)

window.MYTHIC_ART_32 = (() => {
  function build32(rows, pal, extraBg = '', extraFg = '') {
    let rects = '';
    for (let y = 0; y < rows.length; y++) {
      const r = rows[y];
      for (let x = 0; x < r.length; x++) {
        const ch = r[x];
        if (ch !== '.' && pal[ch]) {
          rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${pal[ch]}"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 32 32" shape-rendering="crispEdges" class="pixel-pet-svg pet-r-mythic">${extraBg}${rects}${extraFg}</svg>`;
  }

  const auroraBg = (id, c1, c2, c3) => `
    <defs>
      <radialGradient id="${id}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${c1}" stop-opacity="0.92"/>
        <stop offset="55%" stop-color="${c2}" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="${c3}" stop-opacity="0.18"/>
      </radialGradient>
    </defs>
    <circle cx="16" cy="16" r="15.5" fill="url(#${id})"/>
  `;

  const star = (x, y, c) => `
    <rect x="${x}" y="${y-2}" width="1" height="5" fill="${c}"/>
    <rect x="${x-2}" y="${y}" width="5" height="1" fill="${c}"/>
    <rect x="${x}" y="${y}" width="1" height="1" fill="#ffffff"/>
  `;

  return {
    // 1. Rồng Thần Vũ Trụ Ánh Kim (32x32: sừng vàng cong, cánh thiên hà mở rộng, ôm ngọc cầu vũ trụ!)
    'myt-01': build32([
      '...........yyyyyyyyyy...........',
      '.....yy...y..........y...yy.....',
      '....yYy....kkkkkkkkkk....yYy....',
      '....yYk...kppPPPPPPppk...kYy....',
      '.....kk..kpPPccccccPPpk..kk.....',
      '....kck..kPPcPPPPPPcPPk..kck....',
      '...kcck.kPPPeWPPPPWepPPk.kcck...',
      '..kccck.kPPPeePPPPeePPPk.kccck..',
      '.kcccck.kPPbPPPPPPPPbPPk.kcccck.',
      'kbbccck..kPPPPyyyyPPPPk..kcccbbk',
      'kbbbcck...kkPPPPPPPPkk...kccbbbk',
      'kbbbbck..kPPkYYYYYYkPPk..kcbbbbk',
      '.kbbbbk.kPPkYYYYYYYYkPPk.kbbbbk.',
      '.kpppbbkkPPkYYccccYYkPPkkbbpppk.',
      '..kpppppkPPkYcWWWWcYkPPkpppppk..',
      '...kppppkPPkYcWccWcYkPPkppppk...',
      '....kkkkkPPkYYccccYYkPPkkkkk....',
      '........kPPkYYYYYYYYkPPk........',
      '........kPPPkYYYYYYkPPPk..kkk...',
      '.........kPPPkYYYYkPPPk..kYYyk..',
      '.........kPPPPkkkkPPPPk.kYyyYyk.',
      '.........kPPPPPPPPPPPPkkYyyyYyk.',
      '.........kPPPPPPPPPPPPkYyyyYyk..',
      '.........kPPPkk..kkPPPk.kYYyk...',
      '.........kPPk......kPPk..kkk....',
      '.........kYYk......kYYk.........',
      '.........kkkk......kkkk.........',
      '.......ssssssssssssssssss.......',
      '................................',
      '................................',
      '................................',
      '................................'
    ], {
      k:'#3b0764', p:'#f472b6', P:'#ec4899', y:'#fde047', Y:'#facc15',
      c:'#38bdf8', b:'#8b5cf6', e:'#0f172a', W:'#ffffff', s:'#e9d5ff'
    }, auroraBg('m1', '#fef08a', '#ec4899', '#6366f1'), star(3,3,'#fde047') + star(28,3,'#38bdf8') + star(4,25,'#ec4899') + star(27,27,'#fde047')),

    // 2. Kỳ Lân Tinh Tú Bất Tử (32x32: sừng xoắn pha lê, bờm cầu vồng dài, cánh thiên thần trắng-xanh!)
    'myt-02': build32([
      '...............yy...............',
      '..............yWWy..............',
      '..............yYYy..............',
      '.............yWWWWy.............',
      '...........kkyYYYYykk...........',
      '..........kppkppppkwwk..........',
      '.........kppkkcccckwwwk.........',
      '........kppkccWWWWwwwwwk........',
      '........kppkWWWeWWWWWewk........',
      '....kkk.kppkWWWeWWWWWewk.kkk....',
      '...kWWwk.kpkWWbWWWWWWbwk.kwWk...',
      '..kWccWwk.kkWWWWWWWWWWkkkwccWk..',
      '.kWcccWWwk..kWWWWWWWWk.kwWcccWk.',
      'kWWccccWWwk.kWWpWWWWWk.kwWWcccWk',
      'kWWWcccWWWwk.kWppWWWWk.kwWWcccWk',
      '.kWWWWccWWWWkkWWcWWWWkkwWWccWWk.',
      '..kWWWWWWWWWkkWWccWWWkkWWWWWWk..',
      '...kWWWWWWWWkkWWWWWyykkWWWWWk...',
      '....kkkkkkkkkWWWWWWyWkkkkkkkk...',
      '...........kWWWWWWWWWWk..kppk...',
      '...........kWWWWWWWWWWk.kccppk..',
      '...........kWWWWWWWWWWkkyyccpk..',
      '...........kWWWWWWWWWWkkkyycck..',
      '...........kWWWkkkkWWWk..kkyyk..',
      '...........kWWk....kWWk.........',
      '...........kWWk....kWWk.........',
      '...........kYYk....kYYk.........',
      '...........kkkk....kkkk.........',
      '........ssssssssssssssss........',
      '................................',
      '................................',
      '................................'
    ], {
      k:'#4c1d95', W:'#ffffff', w:'#e0f2fe', y:'#fde047', Y:'#f59e0b',
      p:'#ec4899', c:'#38bdf8', e:'#1e1b4b', b:'#f472b6', s:'#ddd6fe'
    }, auroraBg('m2', '#e0f2fe', '#a855f7', '#ec4899'), star(3,4,'#38bdf8') + star(28,4,'#facc15') + star(5,26,'#ec4899') + star(27,26,'#38bdf8')),

    // 3. Hồ Ly Thần Bạch Kim 9 Đuôi (32x32: 5 đuôi xòe quạt lộng lẫy phía sau, ấn ký đỏ trên trán, lửa linh!)
    'myt-03': build32([
      '....kkk..................kkk....',
      '...kccWk......kkkk......kWcck...',
      '..kcccWWk....kWWWWk....kWWccck..',
      '..kccWWWWk..kWWrrWWk..kWWWWcck..',
      '.kccWWWWWWkkWWppppWWkkWWWWWWcck.',
      '.kcWWWWWWWWWWWWWWWWWWWWWWWWWWck.',
      '.kWWcWWWWkWppkWWWWkppWkWWWWcWWk.',
      '.kWWccWWkWppWkWWWWkWppWkWWccWWk.',
      '..kWWccWkWWWWWWWWWWWWWWkWccWWk..',
      '..kWWWWWkWWWeWWWWWWWeWWkWWWWWk..',
      '.kccWWWWkWWcWWWWWWWWcWWkWWWWcck.',
      'kcccWWWWkWWbWWWkkWWWbWWkWWWWccck',
      'kccWWWWWWkWWWWWWWWWWWWkWWWWWWcck',
      'kccWWWWWWWkkWWWWWWWWkkWWWWWWWcck',
      '.kcWWWWWWWWkrrrrrrrrkWWWWWWWWck.',
      '.kWWcWWWWWWkrrrYYrrrkWWWWWWcWWk.',
      '..kWWccWWWWkWWrrrrWWkWWWWccWWk..',
      '...kWWccWWkWWWWWWWWWWkWWccWWk...',
      '....kWWWWWkWWWWWWWWWWkWWWWWk....',
      '.....kkkkkkWWWWWWWWWWkkkkkk.....',
      '..........kWWWWWWWWWWk..........',
      '..........kWWWWWWWWWWk..........',
      '..........kWWWWWcWWWWk..........',
      '..........kWWWWcccWWWk..........',
      '..........kWWWkk.kkWWk..........',
      '..........kWWk.....kWWk.........',
      '..........kcck.....kcck.........',
      '..........kkkk.....kkkk.........',
      '........ssssssssssssssss........',
      '................................',
      '................................',
      '................................'
    ], {
      k:'#1e293b', W:'#ffffff', c:'#38bdf8', p:'#f472b6', r:'#ef4444',
      e:'#f59e0b', b:'#fda4af', Y:'#fde047', s:'#bae6fd'
    }, auroraBg('m3', '#ffffff', '#38bdf8', '#8b5cf6'), star(3,23,'#38bdf8') + star(28,23,'#f472b6') + star(16,2,'#fde047')),

    // 4. Mèo Thần Tài Thiên Hà (32x32: đội vương miện, giơ tay vẫy, ôm đồng tiền vàng sao điểm 10, áo choàng ngân hà!)
    'myt-04': build32([
      '...........yy..yy..yy...........',
      '..........yYYyyPPyyYYy..........',
      '....kkk...yYYYYYYYYYYy...kkk....',
      '...kppk....kkkkkkkkkk....kppk...',
      '...kppk..kYYYYYYYYYYYYk..kppk...',
      '...kYYkkkYYYYYYYYYYYYYYkkkYYk...',
      '...kYYYYYYYYWWYYYYWWYYYYYYYYk...',
      '...kYYYYYYYWWWWYYWWWWYYYYYYYk...',
      '...kYYYYYYWkkkkWWkkkkWYYYYYYk...',
      '...kYYYYbbWWWWppppWWWWbbYYYYk...',
      '....kYYYYYWWWWWWWWWWWWYYYYYk....',
      '.....kkYYYYYYYYYYYYYYYYYYkk.....',
      '..kkk..krrrrrrrrrrrrrrrrk..kkk..',
      '.kYYYk.krrrrrYYYYYYrrrrrk.kYYYk.',
      '.kYYYk.krrrrYYccccYYrrrrk.kYYYk.',
      '.kYYYk.kbbbrYYcWWcYYrbbbk.kYYYk.',
      '..kkkk.kbbbbrYYYYYYrbbbbk..kkk..',
      '......kbbbbbbkYYYYkbbbbbbk......',
      '.....kbbYbbbbkYYYYkbbbbYbbk.....',
      '.....kbbbbbbkYYYYYYkbbbbbbk.....',
      '.....kbbbPbbkYYWWYYkbbPbbbk.....',
      '.....kbbbbbbkYYWWYYkbbbbbbk.....',
      '.....kbbbbbbkYYYYYYkbbbbbbk.....',
      '......kbbbbbbkYYYYkbbbbbbk......',
      '.......kkkkkkkYYYYkkkkkkk.......',
      '..........kYYk....kYYk..........',
      '..........kWWk....kWWk..........',
      '..........kkkk....kkkk..........',
      '........ssssssssssssssss........',
      '................................',
      '................................',
      '................................'
    ], {
      k:'#701a75', Y:'#fde047', y:'#f59e0b', W:'#ffffff', p:'#f472b6',
      P:'#ec4899', b:'#4338ca', r:'#ef4444', c:'#38bdf8', s:'#e9d5ff'
    }, auroraBg('m4', '#fef08a', '#ec4899', '#312e81'), star(3,6,'#fde047') + star(28,6,'#38bdf8') + star(3,25,'#ec4899') + star(28,25,'#fde047')),

    // 5. Phượng Hoàng Lửa Bất Diệt (32x32: mào lửa 3 chóp, đôi cánh lửa rực rỡ phủ kín 32px, đuôi dài óng ánh!)
    'myt-05': build32([
      '.............yy..yy.............',
      '............yYYyyYYy............',
      '...........yroYYYYory...........',
      '............krrYYrrk............',
      '...........krrYYYYrrk...........',
      '..kk......krrroYYorrrk......kk..',
      '.kYYk....krrroYYYYorrrk....kYYk.',
      'kYyyYk...krrWeYYYYeWrrk...kYyyYk',
      'kYoooYk..krrbeYYYYebrrk..kYoooYk',
      'kYoorrYk..krrrYYYYrrrk..kYoorrYk',
      'kYorrrrYk..krrrYYrrrk..kYorrrrYk',
      '.kYorrrrYkkrrrYYYYrrrkkYorrrrYk.',
      '.kYoorrrrYkrroYYYYorrkYrrrrooYk.',
      '..kYoorrrrkrroYYYYorrkrrrrooYk..',
      '...kYoorrrkrooYYYYoorkrrrooYk...',
      '....kYoorrkrroYYYYorrkrrooYk....',
      '.....kkoorrkroYYYYorkrrookk.....',
      '.......kkkkrroYYYYorrkkkk.......',
      '..........krrroYYorrrk..........',
      '..........krrrYYYYrrrk..........',
      '..........krrrroorrrrk..........',
      '...........kkrr..rrkk...........',
      '..........kYYkk..kkYYk..........',
      '.........kYYy.kYYk.yYYk.........',
      '........kYoy..kYoy..yoYk........',
      '........kory..kory..yrok........',
      '.........krr..krrk..rrk.........',
      '..........kk...kk...kk..........',
      '........ssssssssssssssss........',
      '................................',
      '................................',
      '................................'
    ], {
      k:'#7f1d1d', y:'#fef08a', Y:'#facc15', o:'#f97316', r:'#ef4444',
      e:'#0f172a', W:'#ffffff', b:'#ec4899', s:'#fecaca'
    }, auroraBg('m5', '#fef08a', '#f97316', '#dc2626'), star(4,3,'#fde047') + star(27,3,'#fb923c') + star(4,24,'#facc15') + star(27,24,'#ef4444')),

    // 6. Capybara Thần Thánh Vô Cực (32x32: tháp 2 quả quýt vàng + hào quang, áo choàng hoàng gia, ngồi đài hoa sen hồng!)
    'myt-06': build32([
      '..........yyyyyyyyyyyy..........',
      '.........y............y.........',
      '..............gggg..............',
      '.............kYYYYk.............',
      '............kYYooYYk............',
      '.............kYYYYk.............',
      '............kYYYYYYk............',
      '...........kYYooooYYk...........',
      '.....kkk...kYYYYYYYYk...kkk.....',
      '....kpppk...kkkkkkkk...kpppk....',
      '....kppppkkppppppppppkkppppk....',
      '....kppppppppppppppppppppppk....',
      '....kppppkkppppppppppkkppppk....',
      '....kpppppBBBBBBBBBBBBpppppk....',
      '....kppppBBkkBBBBBBkkBBppppk....',
      '....kppppBBBBBBBBBBBBBBppppk....',
      '.....kkpppBBBBkkkkBBBBpppkk.....',
      '.......kpppppBBBBBBpppppk.......',
      '......kYYYYYYYYYYYYYYYYYYk......',
      '.....kYccccYppppppppYccccYk.....',
      '....kYcccccYppppppppYcccccYk....',
      '....kYcccccYppppppppYcccccYk....',
      '....kYcccccYppppppppYcccccYk....',
      '.....kYYYYYYppppppppYYYYYYk.....',
      '..kkk..kppppppppppppppppk..kkk..',
      '.kRRRk.kppppppppppppppppk.kRRRk.',
      'kRRRRRk.kkkkkkkkkkkkkkkk.kRRRRRk',
      'kRRRRRRkkRRRRRRRRRRRRRRkkRRRRRRk',
      '.kRRRRRRRRRRRRRRRRRRRRRRRRRRRRk.',
      '..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..',
      '......ssssssssssssssssssss......',
      '................................'
    ], {
      k:'#4c1d95', y:'#fde047', Y:'#facc15', o:'#fb923c', g:'#2dd4bf',
      p:'#a855f7', B:'#e9d5ff', c:'#38bdf8', R:'#f472b6', s:'#f5d0fe'
    }, auroraBg('m6', '#fef08a', '#c084fc', '#ec4899'), star(3,5,'#fde047') + star(28,5,'#2dd4bf') + star(3,18,'#f472b6') + star(28,18,'#fde047'))
  };
})();
