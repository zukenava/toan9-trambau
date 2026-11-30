// Toàn bộ nội dung Bài 11: Tỉ số lượng giác của góc nhọn (SGK Toán 9 Tập 1 - Kết nối tri thức)
// Thiết kế siêu chi tiết, dễ hiểu cho học sinh mức 5 điểm Toán

function frac(a, b) {
  return `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
}

window.LESSON_DATA = [
  // =========================================================================
  // MỤC 1A: LÝ THUYẾT - KHÁI NIỆM SIN, COS, TAN, COT
  // =========================================================================
  {
    id: 'theory-1a',
    group: 'Mục 1 (SGK tr.67–69): Khái niệm & Góc đặc biệt',
    kind: 'theory',
    icon: '📘',
    title: 'Lý thuyết 1A: Cạnh Đối - Kề - Huyền & 4 Tỉ số Sin, Cos, Tan, Cot',
    shortTitle: '1A. Khái niệm Sin, Cos, Tan, Cot',
    desc: 'Học cách gọi tên 3 cạnh trong tam giác vuông không bao giờ nhầm và thuộc ngay 4 công thức vàng bằng câu thần chú siêu dễ nhớ!',
    analogy: {
      icon: '💡',
      title: 'Ví dụ liên tưởng dễ nhớ nhất quả đất!',
      text: 'Hãy tưởng tượng em đang đứng ngay tại góc nhọn α trong một căn phòng hình tam giác vuông: (1) Cạnh dài nhất, đối diện góc vuông giống như "cái cầu trượt dài nhất" gọi là CẠNH HUYỀN. (2) Đứng ở góc α nhìn thẳng sang bức tường đối diện gọi là CẠNH ĐỐI. (3) Bức tường ngay sát bên cạnh chân em gọi là CẠNH KỀ. Còn 4 công thức thì đọc câu thần chú: "Sin đi học (Đối/Huyền) — Cos không hư (Kề/Huyền) — Tan đoàn kết (Đối/Kề) — Cot kết đoàn (Kề/Đối)"!'
    },
    cheatTag: 'Lý thuyết Mục 1A',
    cheatSummary: `
      <strong>Thần chú 4 tỉ số:</strong><br/>
      • <b>sin α</b> = ${frac('Đối', 'Huyền')} (Sin đi học)<br/>
      • <b>cos α</b> = ${frac('Kề', 'Huyền')} (Cos không hư)<br/>
      • <b>tan α</b> = ${frac('Đối', 'Kề')} (Tan đoàn kết)<br/>
      • <b>cot α</b> = ${frac('Kề', 'Đối')} = ${frac('1', 'tan α')} (Cot kết đoàn)<br/>
      <em>Lưu ý:</em> 0 &lt; sin α &lt; 1 và 0 &lt; cos α &lt; 1.
    `,
    interactiveLab: 'triangle-lab',
    motionSteps: [
      {
        badge: 'Bước 1 / 6 • Làm quen tam giác vuông',
        heading: 'Trước hết, tìm CẠNH HUYỀN (dễ nhất!)',
        math: 'Cạnh huyền = Cạnh đối diện góc vuông (và luôn dài nhất)',
        explain: 'Trong tam giác ABC vuông tại A, góc vuông nằm ở đỉnh A. Ta chỉ cần nhìn thẳng từ góc vuông A sang cạnh đối diện: đó chính là cạnh BC! Dù em xét góc B hay góc C thì cạnh huyền BC KHÔNG BAO GIỜ thay đổi.',
        why: 'Tại sao phải tìm cạnh huyền đầu tiên? Vì cạnh huyền cố định (luôn dài nhất). Xác định xong cạnh huyền rồi, chỉ còn 2 cạnh kia thì rất dễ phân biệt Đối và Kề!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'none', oppLabel: 'AC', adjLabel: 'AB', hypLabel: 'BC (Cạnh huyền)', highlight: ['hyp', 'right'] })
      },
      {
        badge: 'Bước 2 / 6 • Tìm Cạnh ĐỐI và Cạnh KỀ',
        heading: 'Đứng tại góc α (góc B) để gọi tên Đối & Kề',
        math: 'Nhìn thẳng sang = Cạnh ĐỐI (AC)  |  Nằm sát bên = Cạnh KỀ (AB)',
        explain: 'Bây giờ em đứng ngay tại đỉnh B (góc α). Em nhìn thẳng sang phía đối diện thấy cạnh AC → AC là CẠNH ĐỐI của góc B. Cạnh góc vuông còn lại chạm ngay vào góc B là AB → AB là CẠNH KỀ của góc B.',
        why: 'Chú ý cực quan trọng cho học sinh hay nhầm: Nếu đổi sang đứng ở góc C, thì nhìn sang đối diện lại là AB (lúc đó AB thành Đối, còn AC thành Kề). Nên luôn phải hỏi: "Đề đang hỏi góc nào?"',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'α', oppLabel: 'AC (Cạnh đối)', adjLabel: 'AB (Cạnh kề)', hypLabel: 'BC (Huyền)', highlight: ['opp', 'adj', 'sight'] })
      },
      {
        badge: 'Bước 3 / 6 • Vì sao tỉ số không đổi? (SGK H.4.4)',
        heading: 'Phóng to hay thu nhỏ tam giác thì tỉ số vẫn Y HỆT!',
        math: `${frac('3', '5')} = ${frac('6', '10')} = 0,6`,
        explain: 'Nếu có hai tam giác vuông cùng chung góc nhọn α (như hình bên: tam giác nhỏ cạnh 3–5, tam giác lớn gấp đôi cạnh 6–10), chúng đồng dạng với nhau nên tỉ số Đối/Huyền luôn bằng nhau (= 0,6). Tỉ số này chỉ phụ thuộc vào độ lớn góc α!',
        why: 'Đây chính là lý do người ta đặt tên riêng cho 4 tỉ số này (sin, cos, tan, cot) gắn với góc α, chứ không phụ thuộc tam giác to hay nhỏ.',
        visual: () => MotionSVG.similarityScale(1)
      },
      {
        badge: 'Bước 4 / 6 • Công thức SIN và COS',
        heading: 'Sin đi học (Đối / Huyền) — Cos không hư (Kề / Huyền)',
        math: `sin α = ${frac('Cạnh đối', 'Cạnh huyền')} = ${frac('AC', 'BC')}  &nbsp;|&nbsp;  cos α = ${frac('Cạnh kề', 'Cạnh huyền')} = ${frac('AB', 'BC')}`,
        explain: 'Cả SIN và COS đều có mẫu số là CẠNH HUYỀN (cạnh dài nhất). Vì cạnh đối và cạnh kề luôn ngắn hơn cạnh huyền, nên khi chia cho cạnh huyền ta LUÔN được số lớn hơn 0 và NHỎ HƠN 1 (ví dụ 0,6; 0,8...).',
        why: 'Mẹo kiểm tra bài làm: Nếu em tính ra sin α = 1,5 hay cos α = 2 thì CHẮC CHẮN em đã chia ngược (lấy Huyền chia Đối/Kề)! Hãy kiểm tra lại ngay nhé!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'α', oppLabel: 'ĐỐI (AC)', adjLabel: 'KỀ (AB)', hypLabel: 'HUYỀN (BC)', highlight: ['opp', 'hyp'] })
      },
      {
        badge: 'Bước 5 / 6 • Công thức TAN và COT',
        heading: 'Tan đoàn kết (Đối / Kề) — Cot kết đoàn (Kề / Đối)',
        math: `tan α = ${frac('Cạnh đối', 'Cạnh kề')} = ${frac('AC', 'AB')}  &nbsp;|&nbsp;  cot α = ${frac('Cạnh kề', 'Cạnh đối')} = ${frac('AB', 'AC')}`,
        explain: 'TAN và COT chỉ chơi với 2 cạnh góc vuông (Đối và Kề), KHÔNG dùng cạnh huyền! Đặc biệt: cot α chính là phân số đảo ngược của tan α, tức là cot α = 1 / tan α.',
        why: 'Mẹo nhớ nhanh: Đã tính được tan α = 4/3 rồi thì lật ngược phân số lại là ra ngay cot α = 3/4, không cần nhìn lại hình nữa!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'α', oppLabel: 'ĐỐI (AC)', adjLabel: 'KỀ (AB)', hypLabel: 'BC', highlight: ['opp', 'adj'] })
      },
      {
        badge: 'Bước 6 / 6 • Tổng kết 4 tỉ số vàng',
        heading: 'Nhẩm lại 4 câu thần chú 1 lần cho thuộc làu!',
        math: 'Sin = Đối/Huyền • Cos = Kề/Huyền • Tan = Đối/Kề • Cot = Kề/Đối',
        explain: 'Tuyệt vời! Em vừa nắm trọn gốc rễ của Hình học lớp 9. Bên dưới có "Phòng thí nghiệm tam giác" để em tự kéo góc α và bấm đổi giữa góc B, góc C cho thật quen mắt nhé!',
        why: 'Chỉ cần nhớ đúng 4 câu thần chú này và không nhầm cạnh Đối/Kề, em đã chắc chắn ăn điểm phần nhận biết trong mọi đề kiểm tra!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'α', oppLabel: 'ĐỐI', adjLabel: 'KỀ', hypLabel: 'HUYỀN', highlight: ['opp', 'adj', 'hyp'] })
      }
    ]
  },

  // =========================================================================
  // MỤC 1B: LÝ THUYẾT - BẢNG GIÁ TRỊ GÓC ĐẶC BIỆT 30°, 45°, 60°
  // =========================================================================
  {
    id: 'theory-1b',
    group: 'Mục 1 (SGK tr.67–69): Khái niệm & Góc đặc biệt',
    kind: 'theory',
    icon: '📊',
    title: 'Lý thuyết 1B: Bảng tỉ số lượng giác góc đặc biệt 30°, 45°, 60°',
    shortTitle: '1B. Bảng góc 30°, 45°, 60°',
    desc: 'Hiểu vì sao sin 30° = 1/2, tan 45° = 1... và học mẹo "Đếm 1 - 2 - 3 dưới căn chia 2" để thuộc cả bảng trong 15 giây!',
    analogy: {
      icon: '🖐️',
      title: 'Mẹo nhớ cả bảng trong 15 giây: "Đếm 1 - 2 - 3 dưới căn chia 2"',
      text: 'Hàng SIN đi từ 30° → 45° → 60° em chỉ cần đếm 1, 2, 3 rồi đội mũ căn lên và chia cho 2: √1/2 (= 1/2), √2/2, √3/2. Hàng COS thì viết NGƯỢC LẠI: √3/2, √2/2, 1/2. Còn TAN chỉ cần lấy tử của SIN chia tử của COS!'
    },
    cheatTag: 'Lý thuyết Mục 1B',
    cheatSummary: `
      <strong>Bảng góc đặc biệt:</strong><br/>
      • <b>30°</b>: sin = ${frac('1','2')}, cos = ${frac('√3','2')}, tan = ${frac('√3','3')}, cot = √3<br/>
      • <b>45°</b>: sin = ${frac('√2','2')}, cos = ${frac('√2','2')}, tan = 1, cot = 1<br/>
      • <b>60°</b>: sin = ${frac('√3','2')}, cos = ${frac('1','2')}, tan = √3, cot = ${frac('√3','3')}
    `,
    showSpecialTable: true,
    motionSteps: [
      {
        badge: 'Bước 1 / 4 • Nguồn gốc góc 45° (SGK HĐ2)',
        heading: 'Cắt đôi hình vuông thành tam giác vuông cân 45°',
        math: `AB = AC = a ⇒ BC = √(a² + a²) = a√2`,
        explain: 'Cho tam giác ABC vuông cân tại A có hai cạnh góc vuông bằng nhau và bằng a. Hai góc nhọn B và C đều bằng 45°. Dùng định lý Pythagore ta tính được cạnh huyền BC = a√2.',
        why: 'Tại sao lại lấy 2 cạnh bằng a? Vì hình vuông có 2 cạnh bằng nhau, đường chéo chia góc 90° làm đôi thành 45° rất tự nhiên!',
        visual: () => MotionSVG.special45(['side', 'hyp'])
      },
      {
        badge: 'Bước 2 / 4 • Tính tỉ số của góc 45°',
        heading: 'sin 45° = cos 45° = √2/2  |  tan 45° = cot 45° = 1',
        math: `sin 45° = ${frac('a', 'a√2')} = ${frac('1', '√2')} = ${frac('√2', '2')}  &nbsp;|&nbsp;  tan 45° = ${frac('a', 'a')} = 1`,
        explain: 'Vì cạnh đối và cạnh kề đều bằng a (bằng nhau), nên khi chia Đối/Kề ta được a/a = 1 ngay lập tức! Còn a/(a√2) rút gọn a rồi trục căn thức ở mẫu được √2/2.',
        why: 'Mẹo nhớ cực nhanh cho góc 45°: Hai cạnh góc vuông bằng nhau nên sin = cos (đều là √2/2), còn tan = cot (đều bằng 1)!',
        visual: () => MotionSVG.special45(['side'])
      },
      {
        badge: 'Bước 3 / 4 • Nguồn gốc góc 30° và 60° (SGK HĐ3)',
        heading: 'Cắt đôi tam giác đều cạnh 2a theo đường cao AH',
        math: `AC = 2a, &nbsp; HC = a ⇒ AH = √((2a)² − a²) = a√3`,
        explain: 'Lấy tam giác đều ABC cạnh 2a (mỗi góc 60°). Kẻ đường cao AH chia đôi góc A (thành 30°) và chia đôi cạnh đáy BC (thành HC = a). Tam giác vuông AHC có cạnh huyền 2a, cạnh đáy a và đường cao a√3.',
        why: 'Nhờ cắt đôi tam giác đều mà 1 hình duy nhất cho ta đủ cả góc 30° lẫn góc 60°!',
        visual: () => MotionSVG.special3060(['height'])
      },
      {
        badge: 'Bước 4 / 4 • Đọc bảng bằng mẹo 1 - 2 - 3',
        heading: 'sin(30°, 45°, 60°) = √1/2, √2/2, √3/2',
        math: `sin 30° = ${frac('a', '2a')} = ${frac('1', '2')}  &nbsp;|&nbsp;  sin 60° = ${frac('a√3', '2a')} = ${frac('√3', '2')}`,
        explain: 'Nhìn vào bảng dưới đây em sẽ thấy quy luật siêu đẹp: sin tăng dần (1/2 → √2/2 → √3/2), cos giảm dần ngược lại (√3/2 → √2/2 → 1/2).',
        why: 'Khi vào phòng thi, nếu quên bảng, em chỉ cần viết nháp "1, 2, 3 → căn → chia 2" là khôi phục được toàn bộ bảng trong 10 giây!',
        visual: () => MotionSVG.special3060([])
      }
    ]
  },

  // =========================================================================
  // DẠNG 1.1: TÍNH CÁC TỈ SỐ LƯỢNG GIÁC TRONG TAM GIÁC VUÔNG
  // =========================================================================
  {
    id: 'type-1-1',
    group: 'Mục 1 (SGK tr.67–69): Khái niệm & Góc đặc biệt',
    kind: 'ex-type',
    icon: '🎯',
    title: 'Dạng 1.1: Tính tỉ số lượng giác của góc nhọn trong tam giác vuông',
    shortTitle: 'Dạng 1.1: Tính sin, cos, tan, cot',
    desc: 'Dạng bài cơ bản và hay ra thi nhất! Biết 2 cạnh của tam giác vuông → Tìm cạnh thứ 3 bằng Pythagore → Lắp vào thần chú Sin-Cos-Tan-Cot.',
    cheatTag: 'Công thức Dạng 1.1',
    cheatSummary: `
      <strong>Quy trình 3 bước:</strong><br/>
      1. Thiếu cạnh nào thì dùng <b>Pythagore</b>: Huyền² = Vuông₁² + Vuông₂².<br/>
      2. Chỉ rõ <b>Đối, Kề, Huyền</b> của góc đề hỏi.<br/>
      3. Thay số vào 4 công thức Sin, Cos, Tan, Cot rồi rút gọn phân số.
    `,
    generalFormula: [
      'Bước 1 (Đọc câu hỏi & Viết công thức trước): Đề hỏi sin, cos, tan hay cot góc nào thì viết ngay công thức chữ của tỉ số đó (vd: sin B = Đối / Huyền = AC / BC).',
      'Bước 2 (Soi xem thiếu cạnh nào): Đối chiếu đề bài xem đã biết cạnh nào, còn THIẾU cạnh nào (vd: đã biết AC, AB nhưng chưa biết cạnh huyền BC → phải đi tìm BC trước!).',
      'Bước 3 (Tìm cạnh thiếu bằng Pythagore): Do tam giác vuông đã biết 2 cạnh nên dùng định lý Pythagore (BC² = AB² + AC²), ghi rõ "Do đề cho AB = ..., AC = ..." rồi mới thay số tính ra cạnh thiếu.',
      'Bước 4 (Quay lại thay số vào công thức ở Bước 1): Đã có đủ 3 cạnh, thay đúng số đề cho và số vừa tính vào sin, cos, tan, cot rồi rút gọn.'
    ],
    motionSteps: [
      {
        badge: 'Ví dụ mẫu (SGK Ví dụ 1 tr.68) • Bước 1 / 6',
        heading: 'Đọc đề hỏi gì & Viết công thức cần tính RA TRƯỚC!',
        math: `Đề hỏi sin B, cos B... ⇒ Viết công thức: sin B = ${frac('Cạnh đối', 'Cạnh huyền')} = ${frac('AC', 'BC')}`,
        explain: 'Đề cho ΔABC vuông tại A, AB = 3 cm, AC = 4 cm và hỏi các tỉ số lượng giác của góc B. Ta viết công thức cần tính trước: đứng ở góc B nhìn sang là cạnh đối AC, đối diện góc vuông A là cạnh huyền BC ⇒ sin B = AC / BC và cos B = AB / BC.',
        why: 'Tại sao phải viết công thức của đề hỏi RA TRƯỚC? Vì viết ra rồi em mới nhìn thấy ngay mình cần những cạnh nào để tính, không bị làm mò!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'Đối: AC = 4', adjLabel: 'Kề: AB = 3', hypLabel: 'Huyền: BC = ?', highlight: ['opp', 'hyp', 'sight'] })
      },
      {
        badge: 'Bước 2 / 6 • Soi xem đã biết gì & còn THIẾU gì?',
        heading: 'Mới biết cạnh đối AC = 4 và cạnh kề AB = 3, CHƯA BIẾT cạnh huyền BC!',
        math: `sin B = ${frac('AC (đã biết = 4)', 'BC (CHƯA BIẾT!)')} ⇒ Bắt buộc phải tìm BC trước!`,
        explain: 'Nhìn vào công thức sin B = AC / BC: tử số AC đề đã cho bằng 4 cm, nhưng mẫu số BC (cạnh huyền) đề CHƯA cho! Vì thiếu BC nên ta chưa thay số tính ngay được mà phải đi tìm cạnh huyền BC trước.',
        why: 'Đây chính là lý do ta phải đi tìm BC — chứ không phải tự nhiên đùng một cái tính BC đâu nhé!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'AC = 4 cm', adjLabel: 'AB = 3 cm', hypLabel: 'BC = ? (THIẾU)', highlight: ['hyp'] })
      },
      {
        badge: 'Bước 3 / 6 • Suy ra cách tìm cạnh huyền BC',
        heading: 'Trong ΔABC vuông tại A đã biết 2 cạnh góc vuông (AB, AC) ⇒ Dùng PYTHAGORE!',
        math: 'Định lý Pythagore: BC² = AB² + AC²',
        explain: 'Làm sao tính được cạnh huyền BC? Nhìn vào ΔABC vuông tại A, ta đã biết độ dài 2 cạnh góc vuông là AB và AC. Khi tam giác vuông đã biết 2 cạnh, ta LUÔN dùng định lý Pythagore để tìm cạnh thứ 3: bình phương cạnh huyền bằng tổng bình phương 2 cạnh góc vuông!',
        why: 'Luôn viết công thức CHỮ (BC² = AB² + AC²) trước khi thay số để biết chính xác số nào thay vào chữ nào!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'AC = 4 cm', adjLabel: 'AB = 3 cm', hypLabel: 'BC² = AB² + AC²', highlight: ['opp', 'adj', 'hyp'] })
      },
      {
        badge: 'Bước 4 / 6 • Thay đúng số đề cho vào công thức Pythagore',
        heading: 'Do đề cho AB = 3 cm, AC = 4 cm ⇒ Thay vào: BC² = 3² + 4² = 25 ⇒ BC = 5 cm',
        math: 'Do AB = 3, AC = 4 ⇒ BC² = 3² + 4² = 9 + 16 = 25 ⇒ BC = √25 = 5 (cm)',
        explain: 'Từ công thức chữ BC² = AB² + AC², vì đề bài cho AB = 3 cm và AC = 4 cm nên ta thay chữ AB bằng số 3, thay chữ AC bằng số 4: 3² + 4² = 9 + 16 = 25. Bấm √25 ra BC = 5 cm!',
        why: 'Lưu ý: Tìm cạnh HUYỀN thì cộng (+); nếu đề cho sẵn cạnh huyền và tìm cạnh góc vuông thì mới dùng trừ (−)!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'AC = 4 cm', adjLabel: 'AB = 3 cm', hypLabel: 'BC = 5 cm (ĐÃ TÌM RA!)', highlight: ['hyp'] })
      },
      {
        badge: 'Bước 5 / 6 • Quay lại công thức ở Bước 1 để tính sin B, cos B',
        heading: 'Do AC = 4, AB = 3 (đề cho) và BC = 5 (vừa tính) ⇒ Thay vào sin B, cos B!',
        math: `sin B = ${frac('AC', 'BC')} = ${frac('4', '5')}  &nbsp;|&nbsp;  cos B = ${frac('AB', 'BC')} = ${frac('3', '5')}`,
        explain: 'Bây giờ đã đủ hết số liệu rồi! Quay lại công thức ở Bước 1: thay AC = 4, BC = 5 được sin B = 4/5; thay AB = 3, BC = 5 được cos B = 3/5.',
        why: 'Kiểm tra nhanh: 4/5 = 0,8 < 1 và 3/5 = 0,6 < 1 → Quá chuẩn!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'Đối = 4', adjLabel: 'Kề = 3', hypLabel: 'Huyền = 5', highlight: ['opp', 'hyp'] })
      },
      {
        badge: 'Bước 6 / 6 • Tính tan B và cot B',
        heading: 'tan B = Đối / Kề = AC / AB = 4/3  |  cot B = Kề / Đối = AB / AC = 3/4',
        math: `Do AC = 4, AB = 3 ⇒ tan B = ${frac('AC', 'AB')} = ${frac('4', '3')}  &nbsp;|&nbsp;  cot B = ${frac('AB', 'AC')} = ${frac('3', '4')}`,
        explain: 'Viết công thức tan B = AC / AB. Do đề bài cho AC = 4, AB = 3 nên thay trực tiếp vào được tan B = 4/3. Còn cot B = AB / AC = 3/4 (lật ngược của tan B)!',
        why: 'Chỉ có sin và cos bắt buộc nhỏ hơn 1, còn tan và cot lớn hơn 1 (như 4/3) là hoàn toàn bình thường nhé!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'Đối = 4', adjLabel: 'Kề = 3', hypLabel: 'Huyền = 5', highlight: ['opp', 'adj'] })
      }
    ],
    lineByLine: [
      { math: `Xét ΔABC vuông tại A: để tính sin B = ${frac('AC','BC')} và cos B = ${frac('AB','BC')}, ta thấy đề mới cho AB = 3 cm, AC = 4 cm, chưa biết cạnh huyền BC.`, why: 'Luôn xuất phát từ câu hỏi của đề để thấy rõ mình đang THIẾU cạnh huyền BC nên phải đi tìm BC trước!' },
      { math: 'Áp dụng định lý Pythagore cho ΔABC vuông tại A: BC² = AB² + AC²', why: 'Vì đã biết 2 cạnh góc vuông AB và AC nên dùng định lý Pythagore để tìm cạnh huyền BC.' },
      { math: 'Do đề bài cho AB = 3 cm và AC = 4 cm, thay vào công thức trên ta có: BC² = 3² + 4² = 9 + 16 = 25', why: 'Ghi rõ bước thay số từ giả thiết đề bài (AB = 3, AC = 4) để hiểu tại sao xuất hiện 3² + 4².' },
      { math: '⇒ BC = √25 = 5 (cm)', why: 'Độ dài cạnh luôn dương nên lấy căn bậc hai của 25 được BC = 5 cm.' },
      { math: `Do AC = 4 cm, AB = 3 cm (đề cho) và BC = 5 cm (vừa tính), thay vào công thức: sin B = ${frac('AC','BC')} = ${frac('4','5')}; &nbsp; cos B = ${frac('AB','BC')} = ${frac('3','5')}`, why: 'Quay lại công thức sin, cos đã nêu ở Dòng 1 và thay đúng số tương ứng.' },
      { math: `Tương tự: tan B = ${frac('AC','AB')} = ${frac('4','3')}; &nbsp; cot B = ${frac('AB','AC')} = ${frac('3','4')}`, why: 'Thay AC = 4, AB = 3 vào công thức Tan = Đối/Kề và Cot = Kề/Đối.' }
    ],
    exercises: [
      {
        id: 'ex-1-1-a',
        prompt: '(SGK Luyện tập 1 tr.68) Cho ΔABC vuông tại A có AB = 5 cm, AC = 12 cm. Tính sin B?',
        diagram: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'AC = 12 cm', adjLabel: 'AB = 5 cm', hypLabel: 'BC = ?', highlight: ['opp', 'hyp'] }),
        options: [
          { label: frac('12', '13'), value: '12/13' },
          { label: frac('5', '13'), value: '5/13' },
          { label: frac('12', '5'), value: '12/5' },
          { label: frac('5', '12'), value: '5/12' }
        ],
        answer: '12/13',
        hint: 'Bước 1: Tính cạnh huyền BC = √(5² + 12²) = √(25 + 144) = √169 = 13 cm. Bước 2: sin B = Cạnh đối / Cạnh huyền = AC / BC.',
        explain: 'Ta có BC = √(5² + 12²) = 13 cm. Với góc B thì AC = 12 là cạnh đối, BC = 13 là cạnh huyền ⇒ sin B = AC/BC = 12/13.'
      },
      {
        id: 'ex-1-1-b',
        prompt: '(SGK Bài 4.1a tr.73) Cho ΔABC vuông tại A có AB = 8 cm, cạnh huyền BC = 17 cm. Tính tan B?',
        diagram: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'AC = ?', adjLabel: 'AB = 8 cm', hypLabel: 'BC = 17 cm', highlight: ['opp', 'adj'] }),
        options: [
          { label: frac('8', '17'), value: '8/17' },
          { label: frac('15', '8'), value: '15/8' },
          { label: frac('8', '15'), value: '8/15' },
          { label: frac('15', '17'), value: '15/17' }
        ],
        answer: '15/8',
        hint: 'Đề đã cho cạnh huyền BC = 17! Để tìm cạnh góc vuông AC, dùng Pythagore PHÉP TRỪ: AC² = 17² − 8² = 289 − 64 = 225 ⇒ AC = 15 cm. Sau đó tan B = Đối / Kề = AC / AB.',
        explain: 'AC = √(17² − 8²) = √225 = 15 cm. Với góc B: cạnh đối là AC = 15, cạnh kề là AB = 8 ⇒ tan B = 15/8.'
      }
    ]
  },

  // =========================================================================
  // DẠNG 1.2: TÍNH CẠNH KHI BIẾT GÓC ĐẶC BIỆT 30°, 45°, 60°
  // =========================================================================
  {
    id: 'type-1-2',
    group: 'Mục 1 (SGK tr.67–69): Khái niệm & Góc đặc biệt',
    kind: 'ex-type',
    icon: '📏',
    title: 'Dạng 1.2: Tìm cạnh trong tam giác vuông khi biết góc 30°, 45°, 60°',
    shortTitle: 'Dạng 1.2: Tìm cạnh nhờ góc đặc biệt',
    desc: 'Chỉ biết 1 cạnh và 1 góc nhọn đặc biệt (30°, 45°, 60°), làm sao chọn đúng sin/cos/tan/cot để tìm cạnh kia? Xem ngay cách chọn 1 phát trúng ngay!',
    cheatTag: 'Công thức Dạng 1.2',
    cheatSummary: `
      <strong>Cách chọn đúng 1 trong 4 tỉ số:</strong><br/>
      • Đề liên quan <b>Đối &amp; Huyền</b> → chọn <b>SIN</b><br/>
      • Đề liên quan <b>Kề &amp; Huyền</b> → chọn <b>COS</b><br/>
      • Đề liên quan <b>Đối &amp; Kề</b> → chọn <b>TAN</b><br/>
      Sau đó nhân chéo để rút cạnh cần tìm, rồi tra bảng góc đặc biệt thay số!
    `,
    generalFormula: [
      'Bước 1: Đứng tại góc đặc biệt đề cho (30°, 45° hoặc 60°), xem Cạnh ĐÃ BIẾT và Cạnh CẦN TÌM là cặp nào trong 3 cặp: (Đối–Huyền), (Kề–Huyền) hay (Đối–Kề).',
      'Bước 2: Chọn đúng tỉ số chứa đúng 2 cạnh đó: Đối–Huyền dùng sin; Kề–Huyền dùng cos; Đối–Kề dùng tan.',
      'Bước 3: Rút cạnh cần tìm (dùng quy tắc nhân chéo) rồi thay giá trị từ bảng 30°–45°–60° vào tính ra kết quả.'
    ],
    motionSteps: [
      {
        badge: 'Ví dụ mẫu (SGK Bài 4.3 tr.73) • Bước 1 / 3',
        heading: 'Đề: Tam giác vuông có góc 30°, cạnh ĐỐI bằng 5 cm. Tính cạnh HUYỀN?',
        math: 'Đã biết: Góc B = 30°, Cạnh ĐỐI (AC) = 5 cm. Cần tìm: Cạnh HUYỀN (BC) = ?',
        explain: 'Ta thấy trong bài này chỉ nhắc đến 2 cái tên: Cạnh ĐỐI và Cạnh HUYỀN. Không hề nhắc đến cạnh kề!',
        why: 'Tại sao phải gọi tên 2 cạnh trước? Vì trong 4 tỉ số (sin, cos, tan, cot), chỉ có DUY NHẤT tỉ số SIN ghép đôi "Đối" và "Huyền"!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: '30°', oppLabel: 'Đối = 5 cm', adjLabel: 'AB', hypLabel: 'Huyền BC = ?', highlight: ['opp', 'hyp'] })
      },
      {
        badge: 'Bước 2 / 3 • Viết công thức SIN và rút BC',
        heading: 'sin 30° = Đối / Huyền = 5 / BC ⇒ BC = 5 / sin 30°',
        math: `sin 30° = ${frac('5', 'BC')} ⇒ BC = ${frac('5', 'sin 30°')}`,
        explain: 'Muốn tìm mẫu số BC, ta đổi chỗ BC và sin 30° cho nhau (giống như 2 = 6/3 thì 3 = 6/2 vậy!).',
        why: 'Rất nhiều bạn yếu hay nhầm giữa nhân và chia ở bước này! Mẹo chắc ăn 100%: Cứ nhớ ví dụ dễ 2 = 6/3: muốn tìm số trên (6) thì NHÂN (2×3); muốn tìm số dưới (3) thì CHIA (6/2)!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: '30°', oppLabel: '5 cm', adjLabel: '', hypLabel: 'BC = 5 / sin 30°', highlight: ['hyp'] })
      },
      {
        badge: 'Bước 3 / 3 • Thay sin 30° = 1/2 vào tính',
        heading: 'BC = 5 : (1/2) = 5 × 2 = 10 cm',
        math: `BC = ${frac('5', '1/2')} = 5 · 2 = 10 (cm)`,
        explain: 'Tra bảng góc đặc biệt ta có sin 30° = 1/2. Chia cho 1/2 chính là nhân với 2 ⇒ BC = 10 cm!',
        why: 'Kiểm tra lại: Cạnh huyền 10 cm > cạnh đối 5 cm → Hợp lý tuyệt đối!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: '30°', oppLabel: '5 cm', adjLabel: '', hypLabel: 'BC = 10 cm', highlight: ['opp', 'hyp'] })
      }
    ],
    lineByLine: [
      { math: 'Gọi tam giác vuông là ΔABC vuông tại A, có góc B = 30°, cạnh đối AC = 5 cm. Đề hỏi cạnh huyền BC.', why: 'Ghi rõ đề đã cho gì (góc B = 30°, AC = 5 cm) và hỏi gì (BC) để chọn đúng công thức.' },
      { math: `Vì bài liên quan cạnh đối (AC) và cạnh huyền (BC) nên ta viết công thức: sin B = ${frac('AC', 'BC')}`, why: 'Trong 4 tỉ số, chỉ có SIN ghép đôi Cạnh đối và Cạnh huyền.' },
      { math: `Do đề cho góc B = 30° và AC = 5 cm, thay vào công thức trên ta có: sin 30° = ${frac('5', 'BC')}`, why: 'Thay rõ ràng từng giá trị đề bài đã cho vào đúng vị trí chữ trong công thức.' },
      { math: `Suy ra: BC = ${frac('5', 'sin 30°')}`, why: 'Tìm mẫu số BC nên lấy tử số 5 chia cho sin 30°.' },
      { math: `Do bảng góc đặc biệt có sin 30° = ${frac('1', '2')}, thay vào ta được: BC = 5 : ${frac('1', '2')} = 10 (cm).`, why: 'Thay sin 30° = 1/2 vào rồi chia phân số (chia 1/2 = nhân 2) ra kết quả cuối cùng.' }
    ],
    exercises: [
      {
        id: 'ex-1-2-a',
        prompt: '(SGK Bài 4.2 tr.73) Cho tam giác vuông có một góc nhọn 60° và cạnh KỀ với góc 60° bằng 3 cm. Tính cạnh ĐỐI của góc này?',
        diagram: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: '60°', oppLabel: 'Đối = ?', adjLabel: 'Kề = 3 cm', hypLabel: '', highlight: ['opp', 'adj'] }),
        options: [
          { label: '3√3 cm', value: '3sqrt3' },
          { label: '√3 cm', value: 'sqrt3' },
          { label: '6 cm', value: '6' },
          { label: '1,5 cm', value: '1.5' }
        ],
        answer: '3sqrt3',
        hint: 'Đề liên quan cạnh KỀ (3 cm) và cạnh ĐỐI (cần tìm) → Chọn TAN! Ta có tan 60° = Đối / 3 ⇒ Đối = 3 × tan 60°. Mà tan 60° = √3!',
        explain: 'Vì tan 60° = Cạnh đối / Cạnh kề = Đối / 3 ⇒ Cạnh đối = 3 · tan 60° = 3√3 (cm).'
      },
      {
        id: 'ex-1-2-b',
        prompt: '(SGK Ví dụ 2 tr.69) Cho ΔABC vuông tại A có góc C = 30° và cạnh huyền BC = 8 cm. Tính độ dài cạnh đối AB?',
        diagram: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'C', vTop: 'B', angleAt: 'left', angleLabel: '30°', oppLabel: 'AB = ?', adjLabel: 'AC', hypLabel: 'BC = 8 cm', highlight: ['opp', 'hyp'] }),
        options: [
          { label: '4 cm', value: '4' },
          { label: '4√3 cm', value: '4sqrt3' },
          { label: '16 cm', value: '16' },
          { label: '4√2 cm', value: '4sqrt2' }
        ],
        answer: '4',
        hint: 'Với góc C = 30°: AB là cạnh ĐỐI, BC = 8 là cạnh HUYỀN → Dùng sin 30° = AB / 8 ⇒ AB = 8 × sin 30° = 8 × (1/2).',
        explain: 'Ta có sin C = AB / BC ⇒ AB = BC · sin 30° = 8 · (1/2) = 4 (cm).'
      }
    ]
  },

  // =========================================================================
  // DẠNG 1.3: TÍNH GIÁ TRỊ BIỂU THỨC GÓC ĐẶC BIỆT
  // =========================================================================
  {
    id: 'type-1-3',
    group: 'Mục 1 (SGK tr.67–69): Khái niệm & Góc đặc biệt',
    kind: 'ex-type',
    icon: '🧮',
    title: 'Dạng 1.3: Tính giá trị biểu thức chứa các góc đặc biệt 30°, 45°, 60°',
    shortTitle: 'Dạng 1.3: Tính biểu thức góc đặc biệt',
    desc: 'Cách thay số từ bảng 30°–45°–60° vào biểu thức có bình phương, nhân chia phân số sao cho không bao giờ tính nhầm!',
    cheatTag: 'Công thức Dạng 1.3',
    cheatSummary: `
      <strong>Lưu ý ký hiệu bình phương:</strong><br/>
      • <b>sin² 45°</b> nghĩa là <b>(sin 45°)²</b> = (${frac('√2','2')})² = ${frac('2','4')} = ${frac('1','2')}<br/>
      • Bước 1: Tra bảng từng tỉ số.<br/>
      • Bước 2: Thay số (nhớ đóng ngoặc khi có mũ 2).<br/>
      • Bước 3: Tính lũy thừa → nhân chia → cộng trừ.
    `,
    generalFormula: [
      'Bước 1: Đừng làm vội! Nháp ra ngoài giá trị của từng tỉ số có mặt trong biểu thức (tra bảng 30°, 45°, 60°).',
      'Bước 2: Chú ý ký hiệu sin² α chính là (sin α)². Khi thay phân số vào nhớ đóng ngoặc tròn rồi mới bình phương cả tử lẫn mẫu!',
      'Bước 3: Thực hiện đúng thứ tự: Lũy thừa trước → Nhân/Chia → Cộng/Trừ rồi rút gọn.'
    ],
    motionSteps: [
      {
        badge: 'Ví dụ mẫu (Tài liệu Chương IV) • Bước 1 / 3',
        heading: 'Tính giá trị biểu thức: A = sin² 45° + cos² 45° + 2 · sin 30°',
        math: `sin 45° = ${frac('√2','2')}, &nbsp; cos 45° = ${frac('√2','2')}, &nbsp; sin 30° = ${frac('1','2')}`,
        explain: 'Bước đầu tiên luôn là liệt kê giá trị từ bảng 30°–45°–60°. Nếu quên, em mở ngay tab "Tra cứu nhanh" ở Sổ Tay bên trái!',
        why: 'Liệt kê ra trước giúp não không phải vừa nhớ bảng vừa tính cộng trừ cùng lúc, giảm 90% lỗi sai vặt!',
        visual: () => MotionSVG.special45(['side', 'hyp'])
      },
      {
        badge: 'Bước 2 / 3 • Thay số và tính bình phương cẩn thận',
        heading: `(√2/2)² = 2/4 = 1/2`,
        math: `A = (${frac('√2','2')})² + (${frac('√2','2')})² + 2 · ${frac('1','2')}`,
        explain: 'Nhớ mẹo bình phương căn: (√2)² = 2, còn mẫu số 2² = 4. Vậy (√2/2)² = 2/4 = 1/2. Tương tự 2 · (1/2) = 1.',
        why: 'Lỗi hay gặp nhất của học sinh 5 điểm: quên bình phương mẫu số (viết (√2/2)² = 2/2 là sai!). Nhớ bình phương CẢ TỬ VÀ MẪU nhé!',
        visual: () => MotionSVG.casioVisual({ expr: '(√2/2)² + (√2/2)² + 2×(1/2)', res: '2', glowKeys: ['='] })
      },
      {
        badge: 'Bước 3 / 3 • Cộng các số lại ra kết quả',
        heading: 'A = 1/2 + 1/2 + 1 = 1 + 1 = 2',
        math: `A = ${frac('1','2')} + ${frac('1','2')} + 1 = 2`,
        explain: 'Hai nửa cộng lại bằng 1, cộng thêm 1 nữa bằng 2! Quá gọn gàng!',
        why: 'Mẹo bật mí: Với mọi góc nhọn α, ta luôn có sin² α + cos² α = 1. Ở đây sin² 45° + cos² 45° = 1/2 + 1/2 = 1 rất khớp!',
        visual: () => MotionSVG.casioVisual({ expr: '1/2 + 1/2 + 1', res: '2', glowKeys: ['='] })
      }
    ],
    lineByLine: [
      { math: `A = sin² 45° + cos² 45° + 2 · sin 30°`, why: 'Chép lại đề bài để đối chiếu khi thay số.' },
      { math: `A = (${frac('√2','2')})² + (${frac('√2','2')})² + 2 · ${frac('1','2')}`, why: 'Thay sin 45° = cos 45° = √2/2 và sin 30° = 1/2 từ bảng góc đặc biệt.' },
      { math: `A = ${frac('2','4')} + ${frac('2','4')} + 1 = ${frac('1','2')} + ${frac('1','2')} + 1`, why: 'Tính bình phương: (√2)² = 2 và 2² = 4; rút gọn 2/4 = 1/2.' },
      { math: `A = 1 + 1 = 2`, why: 'Cộng hai phân số cùng mẫu rồi cộng 1 ra kết quả cuối cùng.' }
    ],
    exercises: [
      {
        id: 'ex-1-3-a',
        prompt: '(Hệ thống bài tập) Tính giá trị biểu thức: B = tan 30° · cot 30° + tan 45°',
        options: [
          { label: '2', value: '2' },
          { label: '1', value: '1' },
          { label: '√3', value: 'sqrt3' },
          { label: '0', value: '0' }
        ],
        answer: '2',
        hint: 'Nhớ mẹo: tan α · cot α luôn bằng 1! (hoặc thay tan 30° = √3/3 và cot 30° = √3 nhân lại bằng 1). Còn tan 45° = 1.',
        explain: 'Ta có tan 30° · cot 30° = (√3/3) · √3 = 3/3 = 1. Mà tan 45° = 1 ⇒ B = 1 + 1 = 2.'
      },
      {
        id: 'ex-1-3-b',
        prompt: '(Hệ thống bài tập) Tính giá trị biểu thức: C = sin 60° − cos 60° · tan 60°',
        options: [
          { label: '0', value: '0' },
          { label: '1', value: '1' },
          { label: frac('√3', '2'), value: 'sqrt3/2' },
          { label: '√3', value: 'sqrt3' }
        ],
        answer: '0',
        hint: 'Tra bảng góc 60°: sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3. Nhân trước trừ sau: (1/2) · √3 = √3/2.',
        explain: 'C = √3/2 − (1/2) · √3 = √3/2 − √3/2 = 0.'
      }
    ]
  },

  // =========================================================================
  // MỤC 2: LÝ THUYẾT - TỈ SỐ LƯỢNG GIÁC CỦA HAI GÓC PHỤ NHAU
  // =========================================================================
  {
    id: 'theory-2',
    group: 'Mục 2 (SGK tr.70): Hai góc phụ nhau',
    kind: 'theory',
    icon: '🔄',
    title: 'Lý thuyết 2: Tỉ số lượng giác của hai góc phụ nhau ("Phụ Chéo")',
    shortTitle: '2. Hai góc phụ nhau (Phụ chéo)',
    desc: 'Bí kíp siêu ngắn chỉ 2 chữ "PHỤ CHÉO": Hai góc cộng lại bằng 90° thì Sin góc này bằng Cos góc kia, Tan góc này bằng Cot góc kia!',
    analogy: {
      icon: '👯',
      title: 'Liên tưởng: "Chiếc bánh 90° & Đổi vai trò Đối – Kề"',
      text: 'Trong tam giác vuông, góc vuông chiếm mất 90° rồi nên hai góc nhọn α và β phải chia nhau 90° còn lại (α + β = 90° — gọi là hai góc PHỤ NHAU). Cạnh nằm ĐỐI diện góc α thì lại nằm ngay KỀ bên góc β! Vì Đối của bạn này là Kề của bạn kia nên sinh ra quy tắc PHỤ CHÉO: Sin ↔ Cos, Tan ↔ Cot!'
    },
    cheatTag: 'Lý thuyết Mục 2',
    cheatSummary: `
      <strong>Quy tắc "PHỤ CHÉO" (khi α + β = 90°):</strong><br/>
      • <b>sin α = cos β</b> &nbsp;(sin α = cos(90° − α))<br/>
      • <b>cos α = sin β</b><br/>
      • <b>tan α = cot β</b> &nbsp;(tan α = cot(90° − α))<br/>
      • <b>cot α = tan β</b><br/>
      <em>Mẹo đổi độ–phút:</em> <b>90° = 89°60'</b> (vì 1° = 60').
    `,
    motionSteps: [
      {
        badge: 'Bước 1 / 4 • Hai góc phụ nhau là gì?',
        heading: 'Hai góc cộng lại bằng 90° gọi là hai góc PHỤ NHAU',
        math: 'α + β = 90°  (Ví dụ: 30° và 60°; 25° và 65°; 35° và 55°)',
        explain: 'Tổng 3 góc trong một tam giác là 180°. Trong tam giác vuông, góc vuông đã là 90°, nên hai góc nhọn α và β luôn cộng lại vừa tròn 90°!',
        why: 'Cách tìm nhanh góc phụ của một góc: Cứ lấy 90° TRỪ đi góc đó! Ví dụ góc phụ của 25° là 90° − 25° = 65°.',
        visual: () => MotionSVG.complementaryFlip()
      },
      {
        badge: 'Bước 2 / 4 • Điều kỳ diệu xảy ra ở cạnh màu đỏ!',
        heading: 'Cạnh ĐỐI của góc α chính là Cạnh KỀ của góc β!',
        math: `sin α = ${frac('BC', 'AB')} &nbsp;và&nbsp; cos β = ${frac('BC', 'AB')} ⇒ sin α = cos β`,
        explain: 'Nhìn cạnh màu đỏ BC trên hình: Nếu đứng ở góc α nhìn sang thì BC là Cạnh ĐỐI. Nhưng nếu trèo lên đứng ở góc β thì BC nằm ngay sát bên nên là Cạnh KỀ! Cả hai đều chia cho cùng cạnh huyền AB nên sin α = cos β!',
        why: 'Hiểu điều này em sẽ không cần học vẹt! Sin (Đối/Huyền) của góc này y hệt Cos (Kề/Huyền) của góc kia.',
        visual: () => MotionSVG.complementaryFlip()
      },
      {
        badge: 'Bước 3 / 4 • Quy tắc "PHỤ CHÉO" cho cả 4 tỉ số',
        heading: 'Sin ↔ Cos  &nbsp;|&nbsp;  Tan ↔ Cot',
        math: 'sin 35° = cos 55° &nbsp;|&nbsp; tan 35° = cot 55° (vì 35° + 55° = 90°)',
        explain: 'Chữ "Chéo" nghĩa là: Sin đổi thành Cos (và ngược lại), Tan đổi thành Cot (và ngược lại). Đồng thời đổi góc α thành góc (90° − α).',
        why: 'Ví dụ SGK Luyện tập 3 tr.70: Giải thích tại sao sin 35° = cos 55°? Chỉ cần trả lời: "Vì 35° + 55° = 90° (hai góc phụ nhau) nên sin 35° = cos 55°" — ăn trọn điểm!',
        visual: () => MotionSVG.complementaryFlip()
      },
      {
        badge: 'Bước 4 / 4 • Mẹo trừ góc có PHÚT không bao giờ sai!',
        heading: 'Muốn tính 90° − 52°30\', hãy mượn 1° đổi thành 60\'!',
        math: "90° = 89°60'  ⇒  89°60' − 52°30' = 37°30'",
        explain: 'Nhiều bạn thấy phút (\') là sợ! Cực dễ: 1 giờ có 60 phút, thì 1 độ cũng có 60 phút (1° = 60\'). Nên thay vì viết 90°, ta tách ra thành 89°60\'. Lấy độ trừ độ (89 − 52 = 37), phút trừ phút (60 − 30 = 30) → xong ngay 37°30\'!',
        why: 'Mẹo này giúp em không bao giờ bị trừ nhầm thành 38°30\'!',
        visual: () => MotionSVG.casioVisual({ expr: "89°60' - 52°30'", res: "37°30'", glowKeys: ['dms', '='] })
      }
    ]
  },

  // =========================================================================
  // DẠNG 2.1: ĐỔI VỀ GÓC NHỎ HƠN 45°
  // =========================================================================
  {
    id: 'type-2-1',
    group: 'Mục 2 (SGK tr.70): Hai góc phụ nhau',
    kind: 'ex-type',
    icon: '🔀',
    title: 'Dạng 2.1: Đổi tỉ số lượng giác về góc nhỏ hơn 45°',
    shortTitle: 'Dạng 2.1: Đổi về góc < 45°',
    desc: 'Gặp góc to hơn 45° (như 60°, 75°, 52°30\'...), chỉ cần làm đúng 2 thao tác: Đổi tên (Phụ chéo) + Lấy 90° trừ góc đó!',
    cheatTag: 'Công thức Dạng 2.1',
    cheatSummary: `
      <strong>2 thao tác "Phụ chéo":</strong><br/>
      1. Đổi tên: <b>sin ↔ cos</b>, <b>tan ↔ cot</b>.<br/>
      2. Đổi góc: lấy <b>90° − góc ban đầu</b> (nếu có phút thì viết <b>89°60' − góc ban đầu</b>).
    `,
    generalFormula: [
      'Bước 1 (Đổi tên): Nếu là sin thì đổi thành cos (và cos → sin); nếu là tan thì đổi thành cot (và cot → tan).',
      'Bước 2 (Đổi góc): Lấy 90° trừ đi số đo góc ban đầu. Nếu góc có phút (\'), đổi 90° = 89°60\' rồi trừ độ theo độ, phút theo phút.',
      'Bước 3 (Kiểm tra): Xem góc mới đã nhỏ hơn 45° chưa và cộng thử với góc cũ xem có đúng bằng 90° không!'
    ],
    motionSteps: [
      {
        badge: 'Ví dụ mẫu (SGK Ví dụ 3 tr.70) • Bước 1 / 3',
        heading: 'Đổi cos 75° về tỉ số lượng giác của góc nhỏ hơn 45°',
        math: 'cos 75° = sin (90° − 75°) = sin 15°',
        explain: 'Góc 75° đang lớn hơn 45°. Ta đổi tên cos → sin, và lấy 90° − 75° = 15°. Kết quả là sin 15° (15° < 45°, chuẩn!).',
        why: 'Kiểm tra lại: 75° + 15° = 90°, và cos đã đổi chéo thành sin → Chắc chắn đúng!',
        visual: () => MotionSVG.complementaryFlip()
      },
      {
        badge: 'Bước 2 / 3 • Xử lý góc có phút: sin 52°30\'',
        heading: 'Tách 90° thành 89°60\' trước khi trừ!',
        math: "sin 52°30' = cos (89°60' − 52°30') = cos 37°30'",
        explain: 'Đổi tên sin → cos. Lấy 89° − 52° = 37°, và 60\' − 30\' = 30\'. Vậy ta được cos 37°30\'!',
        why: 'Tại sao không lấy 90 − 52 = 38? Vì còn dư 30\' phải trừ tiếp nên 90° phải cho mượn 1° xuống phút thành 89°60\'.',
        visual: () => MotionSVG.casioVisual({ expr: "90° - 52°30'", res: "37°30'", glowKeys: ['dms', '='] })
      },
      {
        badge: 'Bước 3 / 3 • Tương tự với tan và cot',
        heading: 'tan 80° = cot 10°  &nbsp;|&nbsp;  cot 82° = tan 8°',
        math: 'tan 80° = cot (90° − 80°) = cot 10°',
        explain: 'Tan đổi chéo sang Cot, 90° − 80° = 10°. Cot 82° đổi chéo sang Tan, 90° − 82° = 8°.',
        why: 'Cực kỳ nhẹ nhàng! Chỉ cần nhớ cặp đôi Sin–Cos và Tan–Cot không bao giờ đổi nhầm sang nhau.',
        visual: () => MotionSVG.complementaryFlip()
      }
    ],
    lineByLine: [
      { math: 'cos 75° = sin (90° − 75°) = sin 15°', why: 'Áp dụng tính chất hai góc phụ nhau: cos α = sin(90° − α).' },
      { math: "sin 52°30' = cos (90° − 52°30') = cos (89°60' − 52°30') = cos 37°30'", why: 'Đổi 90° = 89°60\' để trừ phần phút chính xác.' },
      { math: 'tan 80° = cot (90° − 80°) = cot 10°', why: 'Áp dụng tan α = cot(90° − α).' }
    ],
    exercises: [
      {
        id: 'ex-2-1-a',
        prompt: '(SGK Bài 4.5a tr.73) Viết cos 62° thành tỉ số lượng giác của góc nhỏ hơn 45°:',
        options: [
          { label: 'sin 28°', value: 'sin28' },
          { label: 'sin 38°', value: 'sin38' },
          { label: 'cos 28°', value: 'cos28' },
          { label: 'tan 28°', value: 'tan28' }
        ],
        answer: 'sin28',
        hint: 'Đổi tên cos → sin, rồi tính 90° − 62° = 28°.',
        explain: 'cos 62° = sin (90° − 62°) = sin 28° (vì 62° + 28° = 90°).'
      },
      {
        id: 'ex-2-1-b',
        prompt: '(Hệ thống bài tập) Viết cos 80°15\' thành tỉ số lượng giác của góc nhỏ hơn 45°:',
        options: [
          { label: "sin 9°45'", value: 'sin945' },
          { label: "sin 10°45'", value: 'sin1045' },
          { label: "sin 9°15'", value: 'sin915' },
          { label: "cot 9°45'", value: 'cot945' }
        ],
        answer: 'sin945',
        hint: 'Tách 90° = 89°60\'. Lấy 89° − 80° = 9° và 60\' − 15\' = 45\'. Nhớ đổi cos → sin!',
        explain: "cos 80°15' = sin (89°60' − 80°15') = sin 9°45'."
      }
    ]
  },

  // =========================================================================
  // DẠNG 2.2: SO SÁNH VÀ SẮP XẾP TỈ SỐ LƯỢNG GIÁC
  // =========================================================================
  {
    id: 'type-2-2',
    group: 'Mục 2 (SGK tr.70): Hai góc phụ nhau',
    kind: 'ex-type',
    icon: '⚖️',
    title: 'Dạng 2.2: So sánh, sắp xếp các tỉ số lượng giác (không dùng máy tính)',
    shortTitle: 'Dạng 2.2: So sánh & sắp xếp',
    desc: 'Làm sao biết cos 85° hay sin 10° lớn hơn mà không cần bấm máy? Chỉ cần quy về cùng một tên (Sin hoặc Tan) rồi so sánh độ lớn góc!',
    cheatTag: 'Công thức Dạng 2.2',
    cheatSummary: `
      <strong>Quy tắc so sánh (góc nhọn 0° &lt; α &lt; β &lt; 90°):</strong><br/>
      • <b>SIN và TAN cùng chiều (tăng)</b>: Góc lớn hơn ⇒ sin, tan LỚN HƠN.<br/>
      • <b>COS và COT ngược chiều (giảm)</b>: Góc lớn hơn ⇒ cos, cot NHỎ HƠN.<br/>
      • <em>Mẹo vàng:</em> Gặp 2 tên khác nhau (vd cos và sin) → Đổi hết về <b>SIN</b> (hoặc <b>TAN</b>) rồi so sánh góc cho khỏi nhầm!
    `,
    generalFormula: [
      'Bước 1: Nhìn xem các tỉ số đã CÙNG TÊN chưa (ví dụ toàn sin, hoặc toàn tan).',
      'Bước 2: Nếu khác tên (ví dụ có cả cos lẫn sin), dùng "Phụ chéo" đổi hết về SIN (hoặc đổi hết về TAN) — vì SIN và TAN góc càng to thì giá trị càng to, cực kỳ thuận chiều!',
      'Bước 3: So sánh các góc nhọn với nhau rồi suy ra thứ tự tỉ số lượng giác ban đầu.'
    ],
    motionSteps: [
      {
        badge: 'Ví dụ mẫu (Hệ thống bài tập) • Bước 1 / 3',
        heading: 'So sánh: cos 85° và sin 10°',
        math: 'Đang khác tên: 1 bên là COS, 1 bên là SIN → Không so sánh ngay được!',
        explain: 'Muốn so sánh công bằng hai bạn thì phải đưa hai bạn về cùng một tên (cùng là SIN). Ta sẽ giữ nguyên sin 10° và đổi cos 85° sang sin!',
        why: 'Tại sao nên ưu tiên đổi sang SIN (thay vì đổi sang COS)? Vì với SIN, góc to hơn thì giá trị to hơn — thuận với tự nhiên nên học sinh không bị ngược dấu!',
        visual: () => MotionSVG.complementaryFlip()
      },
      {
        badge: 'Bước 2 / 3 • Đổi cos 85° sang sin bằng "Phụ chéo"',
        heading: 'cos 85° = sin (90° − 85°) = sin 5°',
        math: 'cos 85° = sin 5°',
        explain: 'Áp dụng quy tắc Phụ chéo vừa học ở Dạng 2.1: đổi cos → sin, lấy 90° − 85° = 5°.',
        why: 'Bây giờ bài toán trở thành so sánh sin 5° và sin 10° — siêu đơn giản!',
        visual: () => MotionSVG.complementaryFlip()
      },
      {
        badge: 'Bước 3 / 3 • So sánh góc và kết luận',
        heading: 'Vì 5° < 10° ⇒ sin 5° < sin 10° ⇒ cos 85° < sin 10°',
        math: '5° < 10° ⇒ sin 5° < sin 10° ⇒ cos 85° < sin 10°',
        explain: 'Với góc nhọn, góc nhỏ hơn thì sin nhỏ hơn. Sau khi có sin 5° < sin 10°, ta thay trả lại sin 5° thành tên gốc cos 85° để kết luận theo đề bài.',
        why: 'Nhớ bước "trả lại tên gốc" ở dòng cuối cùng để bài làm trọn vẹn 10/10 điểm!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: '5° < 10°', oppLabel: 'Góc tăng → Sin tăng', adjLabel: '', hypLabel: '', highlight: ['opp'] })
      }
    ],
    lineByLine: [
      { math: 'Ta có: cos 85° = sin (90° − 85°) = sin 5°', why: 'Đổi cos 85° sang sin để cùng tên với sin 10°.' },
      { math: 'Vì 5° < 10° nên sin 5° < sin 10°', why: 'Với góc nhọn, góc tăng thì sin tăng (thuận chiều).' },
      { math: 'Vậy cos 85° < sin 10°.', why: 'Thay sin 5° bằng cos 85° để trả lời đúng câu hỏi của đề.' }
    ],
    exercises: [
      {
        id: 'ex-2-2-a',
        prompt: '(Hệ thống bài tập) So sánh tan 65° và cot 35°:',
        options: [
          { label: 'tan 65° > cot 35°', value: 'gt' },
          { label: 'tan 65° < cot 35°', value: 'lt' },
          { label: 'tan 65° = cot 35°', value: 'eq' },
          { label: 'Không so sánh được', value: 'na' }
        ],
        answer: 'gt',
        hint: 'Đổi cot 35° về tan: cot 35° = tan(90° − 35°) = tan 55°. Bây giờ so sánh tan 65° và tan 55°! (Góc lớn hơn ⇒ tan lớn hơn).',
        explain: 'Ta có cot 35° = tan(90° − 35°) = tan 55°. Vì 65° > 55° nên tan 65° > tan 55°, suy ra tan 65° > cot 35°.'
      },
      {
        id: 'ex-2-2-b',
        prompt: '(Hệ thống bài tập) So sánh sin 1° và cos 89°:',
        options: [
          { label: 'sin 1° = cos 89°', value: 'eq' },
          { label: 'sin 1° < cos 89°', value: 'lt' },
          { label: 'sin 1° > cos 89°', value: 'gt' },
          { label: 'sin 1° = 89 · cos 89°', value: 'other' }
        ],
        answer: 'eq',
        hint: 'Thử cộng hai góc lại xem: 1° + 89° = bao nhiêu độ nhỉ?',
        explain: 'Vì 1° + 89° = 90° (hai góc phụ nhau) nên sin 1° = cos 89°!'
      }
    ]
  },

  // =========================================================================
  // DẠNG 2.3: TÍNH BIỂU THỨC BẰNG CẶP GÓC PHỤ NHAU
  // =========================================================================
  {
    id: 'type-2-3',
    group: 'Mục 2 (SGK tr.70): Hai góc phụ nhau',
    kind: 'ex-type',
    icon: '✨',
    title: 'Dạng 2.3: Tính nhanh biểu thức bằng mẹo ghép cặp góc phụ nhau',
    shortTitle: 'Dạng 2.3: Rút gọn bằng góc phụ nhau',
    desc: 'Gặp các góc lẻ như 25°, 65°, 34°, 56° không có trong bảng đặc biệt? Đừng lo! Chúng luôn có cặp cộng lại bằng 90° để triệt tiêu ra ngay 0 hoặc 1!',
    cheatTag: 'Công thức Dạng 2.3',
    cheatSummary: `
      <strong>Mẹo "Tìm đôi cộng bằng 90° → Triệt tiêu":</strong><br/>
      Nếu α + β = 90° thì:<br/>
      • <b>sin α − cos β = 0</b> &nbsp;|&nbsp; <b>tan α − cot β = 0</b><br/>
      • ${frac('sin α', 'cos β')} = <b>1</b> &nbsp;|&nbsp; ${frac('tan α', 'cot β')} = <b>1</b><br/>
      • Chỉ đổi <b>1 bạn</b> trong cặp, giữ nguyên bạn kia!
    `,
    generalFormula: [
      'Bước 1: Quét mắt tìm 2 góc cộng lại bằng 90° (ví dụ 25° + 65° = 90°, hoặc 34° + 56° = 90°).',
      'Bước 2: Trong cặp đôi đó, GIỮ NGUYÊN 1 bạn, chỉ dùng "Phụ chéo" đổi 1 bạn kia cho giống hệt nhau!',
      'Bước 3: Hai số giống hệt nhau trừ nhau bằng 0, chia nhau bằng 1 → Xong trong nháy mắt!'
    ],
    motionSteps: [
      {
        badge: 'Ví dụ mẫu (SGK Bài 4.5b tr.73) • Bước 1 / 3',
        heading: `Tính: P = ${frac('tan 25°', 'cot 65°')} + (tan 34° − cot 56°)`,
        math: 'Nhìn cặp góc: 25° + 65° = 90°  &nbsp;|&nbsp;  34° + 56° = 90°',
        explain: 'Cả 4 góc 25°, 65°, 34°, 56° đều là góc lẻ không có trong bảng 30°–45°–60°. Đó là dấu hiệu 100% phải dùng HAI GÓC PHỤ NHAU!',
        why: 'Cứ thấy góc lẻ không đặc biệt mà cộng đôi lại vừa tròn 90° thì chắc chắn chúng sinh ra để triệt tiêu nhau!',
        visual: () => MotionSVG.complementaryFlip()
      },
      {
        badge: 'Bước 2 / 3 • Chỉ đổi 1 bạn trong mỗi cặp!',
        heading: 'cot 65° = tan 25°  &nbsp;|&nbsp;  cot 56° = tan 34°',
        math: 'cot 65° = tan(90° − 65°) = tan 25°  &nbsp;|&nbsp;  cot 56° = tan(90° − 56°) = tan 34°',
        explain: 'Ở phân số đầu: ta giữ nguyên tan 25° ở tử, đổi cot 65° ở mẫu thành tan 25°. Ở ngoặc sau: giữ nguyên tan 34°, đổi cot 56° thành tan 34°.',
        why: 'Cảnh báo lỗi hay gặp: Đừng đổi cả hai bạn cùng lúc nhé (đổi cả 2 thì chúng lại khác tên nhau tiếp!). Chỉ đổi 1 bạn thôi!',
        visual: () => MotionSVG.complementaryFlip()
      },
      {
        badge: 'Bước 3 / 3 • Triệt tiêu ra ngay kết quả đẹp!',
        heading: 'P = 1 + 0 = 1',
        math: `P = ${frac('tan 25°', 'tan 25°')} + (tan 34° − tan 34°) = 1 + 0 = 1`,
        explain: 'Hai số giống hệt nhau chia nhau bằng 1; hai số giống hệt nhau trừ nhau bằng 0. Vậy P = 1 + 0 = 1!',
        why: 'Nhìn đề bài tưởng khó nhưng áp dụng đúng mẹo thì giải chỉ mất 3 dòng!',
        visual: () => MotionSVG.casioVisual({ expr: '1 + 0', res: '1', glowKeys: ['='] })
      }
    ],
    lineByLine: [
      { math: 'Vì 25° + 65° = 90° nên cot 65° = tan 25°.', why: 'Chứng minh rõ vì sao đổi được cot 65° thành tan 25°.' },
      { math: 'Vì 34° + 56° = 90° nên cot 56° = tan 34°.', why: 'Tương tự cho cặp góc 34° và 56°.' },
      { math: `Thay vào P: P = ${frac('tan 25°', 'tan 25°')} + (tan 34° − tan 34°) = 1 + 0 = 1.`, why: 'Tử bằng mẫu thì phân số bằng 1; hai số bằng nhau trừ nhau bằng 0.' }
    ],
    exercises: [
      {
        id: 'ex-2-3-a',
        prompt: '(Hệ thống bài tập) Tính giá trị biểu thức: M = sin 25° + cos 25° − sin 65° − cos 65°',
        options: [
          { label: '0', value: '0' },
          { label: '1', value: '1' },
          { label: '2', value: '2' },
          { label: '-1', value: '-1' }
        ],
        answer: '0',
        hint: 'Vì 25° + 65° = 90° nên sin 65° = cos 25° và cos 65° = sin 25°. Thay vào M xem chúng có triệt tiêu hết không nhé!',
        explain: 'Ta có sin 65° = cos 25° và cos 65° = sin 25°. Vậy M = sin 25° + cos 25° − cos 25° − sin 25° = 0.'
      },
      {
        id: 'ex-2-3-b',
        prompt: '(Hệ thống bài tập) Tính nhanh: N = sin 15° + sin 75° − cos 15° − cos 75° + sin 30°',
        options: [
          { label: frac('1', '2'), value: '1/2' },
          { label: '0', value: '0' },
          { label: '1', value: '1' },
          { label: frac('√3', '2'), value: 'sqrt3/2' }
        ],
        answer: '1/2',
        hint: 'Cặp 15° + 75° = 90° nên sin 15° = cos 75° và sin 75° = cos 15° → 4 số đầu triệt tiêu hết bằng 0! Chỉ còn lại sin 30°.',
        explain: 'Vì 15° + 75° = 90° ⇒ sin 15° − cos 75° = 0 và sin 75° − cos 15° = 0. Còn lại N = 0 + 0 + sin 30° = 1/2.'
      }
    ]
  },

  // =========================================================================
  // MỤC 3: LÝ THUYẾT - SỬ DỤNG MÁY TÍNH CẦM TAY (MTCT)
  // =========================================================================
  {
    id: 'theory-3',
    group: 'Mục 3 (SGK tr.71–73): Máy tính cầm tay & Thực tế',
    kind: 'theory',
    icon: '📱',
    title: 'Lý thuyết 3: Bí kíp bấm Máy tính cầm tay (Casio) & Làm tròn chuẩn',
    shortTitle: '3. Dùng máy tính cầm tay (MTCT)',
    desc: 'Hướng dẫn từng phím bấm một trên máy tính Casio cho cả chiều xuôi (tính sin/cos/tan/cot) và chiều ngược (tìm góc bằng SHIFT), cộng mẹo làm tròn không bị mất điểm!',
    analogy: {
      icon: '🎮',
      title: 'Liên tưởng: "Nút SHIFT là nút ĐI NGƯỢC THỜI GIAN!"',
      text: 'Chiều xuôi (biết góc → tìm tỉ số): Bấm thẳng sin, cos, tan. Chiều ngược (biết tỉ số → tìm góc): Bấm SHIFT trước rồi mới bấm sin, cos, tan (trên màn hình hiện sin⁻¹, cos⁻¹, tan⁻¹). Còn bạn COT bị "trốn" không có nút trên máy tính, nên muốn tính cot thì bấm 1 chia cho tan (hoặc bấm tan rồi bấm nút x⁻¹)!'
    },
    cheatTag: 'Lý thuyết Mục 3',
    cheatSummary: `
      <strong>Phím bấm Casio (nhớ để chữ D trên màn hình):</strong><br/>
      • <b>Chiều xuôi</b> (tính tỉ số): <code>sin</code> / <code>cos</code> / <code>tan</code> → nhập góc (dùng nút <code>° ' "</code>) → <code>=</code><br/>
      • <b>Tính cot α</b>: bấm <code>1 ÷ tan(α) =</code><br/>
      • <b>Chiều ngược</b> (tìm góc): <code>SHIFT</code> + <code>sin/cos/tan</code> → nhập số → <code>=</code> → bấm <code>° ' "</code><br/>
      • <b>Làm tròn phút</b>: phần giây <b>≥ 30"</b> thì cộng thêm 1 phút!
    `,
    interactiveLab: 'casio-lab',
    motionSteps: [
      {
        badge: 'Bước 1 / 4 • Kiểm tra chữ D trên màn hình!',
        heading: 'BẮT BUỘC trên góc trên màn hình Casio phải có chữ "D" (Degree)',
        math: 'Chữ D = Độ (Đúng)  |  Chữ R hoặc G = Sai kết quả!',
        explain: 'Trước khi bấm bất kỳ bài lượng giác nào, liếc mắt lên mép trên màn hình máy tính. Nếu thấy chữ R (Radian), bấm SHIFT → MENU → Đơn vị góc → Chọn Độ (D).',
        why: 'Rất nhiều bạn bấm đúng công thức nhưng máy đang ở chế độ R nên ra số âm hoặc sai hoàn toàn!',
        visual: () => MotionSVG.casioVisual({ expr: 'Kiểm tra chữ D ở góc trên!', res: 'DEG (D) OK', glowKeys: ['SHIFT'] })
      },
      {
        badge: 'Bước 2 / 4 • Chiều xuôi: Tính sin, cos, tan và cot',
        heading: 'Dùng nút [° \' "] sau MỖI số độ và số phút!',
        math: "cos 32°15' → bấm: [cos] [3][2] [° ' \"] [1][5] [° ' \"] [=]",
        explain: 'Để bấm cos 32°15\', sau số 32 bấm nút độ, sau số 15 bấm nút độ thêm một lần nữa (máy tự hiểu số sau là phút). Riêng cot không có phím, ta bấm 1 ÷ tan(góc) =.',
        why: 'Mẹo cực dễ cho học sinh yếu: Để tính cot 35°23\', bấm phân số 1 phần tan(35°23\') dễ nhớ hơn bấm x⁻¹!',
        visual: () => MotionSVG.casioVisual({ expr: "cos(32°15')", res: '0.8457278217', glowKeys: ['cos', 'dms', '='] })
      },
      {
        badge: 'Bước 3 / 4 • Chiều ngược: Tìm góc bằng phím SHIFT',
        heading: 'Biết sin α = 0,3214 → Bấm SHIFT + sin → Bấm nút [° \' "]',
        math: "SHIFT → sin → 0.3214 → = → [° ' \"] → 18°44'51,4\"",
        explain: 'Khi bấm SHIFT + sin, máy ra số thập phân 18,7476... (đây là độ). Muốn đổi sang độ và phút như đề yêu cầu, em bấm thêm nút [° \' "] một cái là hiện ngay 18°44\'51,4"!',
        why: 'Còn nếu đề cho cot α = 1,5384? Nhớ tan α = 1 / cot α, nên bấm SHIFT + tan rồi nhập 1 ÷ 1,5384 là ra ngay góc α!',
        visual: () => MotionSVG.casioVisual({ expr: 'sin⁻¹(0.3214)', res: "18°44'51.4\"", glowKeys: ['SHIFT', 'sin', 'dms'] })
      },
      {
        badge: 'Bước 4 / 4 • Quy tắc làm tròn KHÔNG BAO GIỜ MẤT ĐIỂM',
        heading: 'Thập phân: ≥ 5 tăng 1  |  Phút: giây ≥ 30" tăng 1\'',
        math: "0,8457... ≈ 0,846  &nbsp;|&nbsp;  18°44'51,4\" ≈ 18°45'",
        explain: '• Làm tròn chữ số thập phân thứ ba: nhìn chữ số thứ 4 (ở 0,8457 là số 7 ≥ 5 → tăng 5 lên 6 thành 0,846).\n• Làm tròn đến phút: vì 1 phút = 60 giây nên mốc là 30 giây! Ở 18°44\'51,4", vì 51,4" ≥ 30" nên cộng 1 phút thành 18°45\'.',
        why: 'Mốc làm tròn số thập phân là 5 (một nửa của 10), còn mốc làm tròn phút là 30 giây (một nửa của 60)!',
        visual: () => MotionSVG.casioVisual({ expr: "51.4\" ≥ 30\" ⇒ +1'", res: "≈ 18°45'", glowKeys: ['dms'] })
      }
    ]
  },

  // =========================================================================
  // DẠNG 3.1: DÙNG MTCT TÍNH TỈ SỐ LƯỢNG GIÁC
  // =========================================================================
  {
    id: 'type-3-1',
    group: 'Mục 3 (SGK tr.71–73): Máy tính cầm tay & Thực tế',
    kind: 'ex-type',
    icon: '🔢',
    title: 'Dạng 3.1: Dùng máy tính cầm tay tính sin, cos, tan, cot',
    shortTitle: 'Dạng 3.1: Bấm máy tính tỉ số',
    desc: 'Thực hành bấm máy chính xác các góc có độ và phút, đặc biệt là cot, và làm tròn chuẩn đến chữ số thập phân thứ ba.',
    cheatTag: 'Công thức Dạng 3.1',
    cheatSummary: `
      • <b>sin/cos/tan</b>: bấm trực tiếp + nút <code>° ' "</code>.<br/>
      • <b>cot α</b> = ${frac('1', 'tan α')} → bấm <code>1 ÷ tan(α) =</code>.<br/>
      • Làm tròn chữ số thập phân thứ 3: nhìn chữ số thứ 4 (<b>≥ 5</b> cộng 1, <b>&lt; 5</b> bỏ đi).
    `,
    generalFormula: [
      'Bước 1: Kiểm tra màn hình có chữ D.',
      'Bước 2: Bấm sin/cos/tan rồi nhập độ [° \' "] phút [° \' "] rồi bấm =. Nếu là cot thì bấm 1 ÷ tan(góc) =.',
      'Bước 3: Đếm 3 chữ số sau dấu phẩy, nhìn chữ số thứ 4: nếu từ 5 trở lên thì cộng 1 vào chữ số thứ 3; nếu nhỏ hơn 5 thì giữ nguyên.'
    ],
    motionSteps: [
      {
        badge: 'Ví dụ mẫu (SGK Ví dụ 4 tr.71) • Bước 1 / 2',
        heading: 'Tính cot 35°23\' (làm tròn đến chữ số thập phân thứ ba)',
        math: `cot 35°23' = ${frac('1', "tan 35°23'")}`,
        explain: 'Trên máy tính không có nút cot. Ta chuyển cot 35°23\' thành 1 chia tan 35°23\'. Bấm: 1 ÷ tan 35 [° \' "] 23 [° \' "] =.',
        why: 'Tại sao đổi được như vậy? Vì theo lý thuyết Mục 1A, cot α = 1 / tan α!',
        visual: () => MotionSVG.casioVisual({ expr: "1 ÷ tan(35°23')", res: '1.408003909', glowKeys: ['tan', 'dms', '='] })
      },
      {
        badge: 'Bước 2 / 2 • Làm tròn đến chữ số thập phân thứ ba',
        heading: '1,408003909 → chữ số thứ 4 là 0 (< 5) ⇒ ≈ 1,408',
        math: "cot 35°23' ≈ 1,408",
        explain: 'Ba chữ số sau dấu phẩy là 408. Chữ số thứ 4 ngay sau số 8 là số 0 (nhỏ hơn 5), nên ta giữ nguyên 1,408. Nhớ dùng dấu xấp xỉ (≈) thay vì dấu bằng (=)!',
        why: 'Dùng dấu ≈ (xấp xỉ) khi đã làm tròn là thói quen cực tốt giúp không bị trừ điểm trình bày.',
        visual: () => MotionSVG.casioVisual({ expr: "Làm tròn 3 chữ số", res: '≈ 1.408', glowKeys: ['='] })
      }
    ],
    lineByLine: [
      { math: `cot 35°23' = ${frac('1', "tan 35°23'")}`, why: 'Đổi cot sang 1/tan để bấm được trên máy tính Casio.' },
      { math: "Bấm máy tính ta được: 1,408003909", why: 'Ghi kết quả máy hiển thị ra nháp để nhìn chữ số thứ 4.' },
      { math: "Làm tròn đến chữ số thập phân thứ ba: cot 35°23' ≈ 1,408.", why: 'Chữ số thứ 4 là 0 < 5 nên giữ nguyên chữ số thứ 3 là 8.' }
    ],
    exercises: [
      {
        id: 'ex-3-1-a',
        prompt: '(SGK Bài 4.6a tr.73) Dùng máy tính (hoặc máy tính ảo ở Mục 3), tính sin 40°12\' (làm tròn đến chữ số thập phân thứ ba):',
        options: [
          { label: '0,645', value: '0.645' },
          { label: '0,646', value: '0.646' },
          { label: '0,764', value: '0.764' },
          { label: '0,845', value: '0.845' }
        ],
        answer: '0.645',
        hint: "sin 40°12' = sin(40,2°) ≈ 0,645457... Chữ số thứ 4 là 4 (< 5) nên giữ nguyên!",
        explain: "sin 40°12' = 0,645457... Vì chữ số thập phân thứ 4 là 4 < 5 nên làm tròn là 0,645."
      },
      {
        id: 'ex-3-1-b',
        prompt: '(SGK Bài 4.6d tr.73) Tính cot 35°20\' (làm tròn đến chữ số thập phân thứ ba):',
        options: [
          { label: '1,411', value: '1.411' },
          { label: '1,410', value: '1.410' },
          { label: '0,709', value: '0.709' },
          { label: '1,408', value: '1.408' }
        ],
        answer: '1.411',
        hint: "Bấm 1 ÷ tan(35°20') = 1,410609... Chữ số thứ 4 là 6 (≥ 5) nên cộng 1 vào chữ số thứ 3 (0 → 1)!",
        explain: "cot 35°20' = 1 / tan 35°20' ≈ 1,410609... Vì chữ số thứ 4 là 6 ≥ 5 nên làm tròn thành 1,411."
      }
    ]
  },

  // =========================================================================
  // DẠNG 3.2: DÙNG MTCT TÌM SỐ ĐO GÓC NHỌN
  // =========================================================================
  {
    id: 'type-3-2',
    group: 'Mục 3 (SGK tr.71–73): Máy tính cầm tay & Thực tế',
    kind: 'ex-type',
    icon: '📐',
    title: 'Dạng 3.2: Dùng máy tính cầm tay tìm số đo góc nhọn x',
    shortTitle: 'Dạng 3.2: Tìm góc bằng SHIFT',
    desc: 'Biết sin x, cos x, tan x hoặc cot x, tìm ngược lại số đo góc x (làm tròn đến độ hoặc phút) chỉ bằng 3 nút bấm!',
    cheatTag: 'Công thức Dạng 3.2',
    cheatSummary: `
      • Biết <b>sin x = m</b> → bấm <code>SHIFT</code> <code>sin</code> <code>m</code> <code>=</code> <code>° ' "</code><br/>
      • Biết <b>cos x = m</b> → bấm <code>SHIFT</code> <code>cos</code> <code>m</code> <code>=</code> <code>° ' "</code><br/>
      • Biết <b>tan x = m</b> → bấm <code>SHIFT</code> <code>tan</code> <code>m</code> <code>=</code> <code>° ' "</code><br/>
      • Biết <b>cot x = m</b> → bấm <code>SHIFT</code> <code>tan</code> <code>(1 ÷ m)</code> <code>=</code> <code>° ' "</code>
    `,
    generalFormula: [
      'Bước 1: Nếu đề cho sin/cos/tan → bấm SHIFT + tên hàm đó + nhập số + bấm =.',
      'Bước 2: Nếu đề cho cot x = m → nhớ tan x = 1/m, nên bấm SHIFT + tan + (1 ÷ m) + bấm =.',
      'Bước 3: Bấm nút [° \' "] để đổi sang độ - phút - giây. Làm tròn đến phút: nếu giây ≥ 30" thì cộng thêm 1 phút!'
    ],
    motionSteps: [
      {
        badge: 'Ví dụ mẫu (SGK Ví dụ 5 tr.71–72) • Bước 1 / 2',
        heading: 'Tìm góc nhọn α (làm tròn đến phút) biết cos α = 0,4321',
        math: 'Bấm: [SHIFT] → [cos] → 0.4321 → [=] → 64,39909...',
        explain: 'Vì đề bắt tìm GÓC (chiều ngược), ta phải bấm phím SHIFT trước khi bấm cos. Màn hình hiện cos⁻¹(0,4321) = 64,399...',
        why: 'Nếu quên bấm SHIFT mà bấm thẳng cos(0,4321) thì máy sẽ tưởng 0,4321 là góc → sai hoàn toàn!',
        visual: () => MotionSVG.casioVisual({ expr: 'cos⁻¹(0.4321)', res: '64.39909458', glowKeys: ['SHIFT', 'cos', '='] })
      },
      {
        badge: 'Bước 2 / 2 • Đổi sang độ-phút và làm tròn',
        heading: 'Bấm nút [° \' "] → 64°23\'56,74" ⇒ Làm tròn: α ≈ 64°24\'',
        math: "64°23'56,74\" → vì 56,74\" ≥ 30\" ⇒ α ≈ 64°24'",
        explain: 'Nhìn phần giây là 56,74 giây. Vì 56,74 ≥ 30 nên ta cộng thêm 1 vào 23 phút, thành 24 phút! Kết quả: α ≈ 64°24\'.',
        why: 'Luôn nhớ mốc làm tròn phút là 30 giây (không phải 50 giây nhé)!',
        visual: () => MotionSVG.casioVisual({ expr: "Bấm nút [° ' \"]", res: "64°23'56.74\"", glowKeys: ['dms'] })
      }
    ],
    lineByLine: [
      { math: 'Ta có: cos α = 0,4321', why: 'Ghi lại giả thiết đề bài.' },
      { math: "Dùng MTCT (SHIFT → cos → 0,4321 → = → ° ' \"): α ≈ 64°23'56,74\"", why: 'Đổi kết quả từ độ thập phân sang độ, phút, giây.' },
      { math: "Làm tròn đến phút ta được: α ≈ 64°24'.", why: 'Vì phần giây 56,74" ≥ 30" nên cộng thêm 1 phút (23\' + 1\' = 24\').' }
    ],
    exercises: [
      {
        id: 'ex-3-2-a',
        prompt: '(SGK Bài 4.7a tr.73) Tìm số đo góc nhọn x (làm tròn đến phút) biết sin x = 0,2368:',
        options: [
          { label: "13°42'", value: '13d42' },
          { label: "13°41'", value: '13d41' },
          { label: "76°18'", value: '76d18' },
          { label: "14°42'", value: '14d42' }
        ],
        answer: '13d42',
        hint: "Bấm SHIFT → sin → 0,2368 → = → [° ' \"] được 13°41'52\". Vì 52\" ≥ 30\" nên cộng thêm 1 phút!",
        explain: "sin⁻¹(0,2368) ≈ 13°41'52\". Vì 52\" ≥ 30\" nên làm tròn đến phút là 13°42'."
      },
      {
        id: 'ex-3-2-b',
        prompt: '(SGK Bài 4.7d tr.73) Tìm số đo góc nhọn x (làm tròn đến phút) biết cot x = 2,154:',
        options: [
          { label: "24°54'", value: '24d54' },
          { label: "65°6'", value: '65d6' },
          { label: "24°53'", value: '24d53' },
          { label: "25°54'", value: '25d54' }
        ],
        answer: '24d54',
        hint: "Vì cot x = 2,154 nên tan x = 1 / 2,154. Bấm SHIFT → tan → (1 ÷ 2,154) → = → [° ' \"] được 24°54'10\". Vì 10\" < 30\" nên giữ nguyên 54'!",
        explain: "tan⁻¹(1 / 2,154) ≈ 24°54'10\". Vì 10\" < 30\" nên làm tròn đến phút là 24°54'."
      }
    ]
  },

  // =========================================================================
  // DẠNG 3.3: BÀI TOÁN THỰC TẾ (DỐC XE LĂN, THANG, CỘT CỜ)
  // =========================================================================
  {
    id: 'type-3-3',
    group: 'Mục 3 (SGK tr.71–73): Máy tính cầm tay & Thực tế',
    kind: 'ex-type',
    icon: '🏙️',
    title: 'Dạng 3.3: Bài toán thực tế (Dốc xe lăn, Cái thang, Bóng cột cờ)',
    shortTitle: 'Dạng 3.3: Bài toán thực tế',
    desc: 'Chuyển đề bài lời văn thực tế thành 1 tam giác vuông siêu đơn giản! Làm ngon lành bài Vận dụng SGK trang 72 về dốc xe lăn chung cư!',
    cheatTag: 'Công thức Dạng 3.3',
    cheatSummary: `
      <strong>Mẹo dịch lời văn → Tam giác vuông:</strong><br/>
      • <b>Chiều cao</b> (tường, cột cờ, đỉnh dốc) = <b>Cạnh ĐỐI</b> (đứng thẳng)<br/>
      • <b>Mặt đất / Bóng nắng</b> = <b>Cạnh KỀ</b> (nằm ngang)<br/>
      • <b>Cái thang / Đoạn dốc / Tia nắng</b> = <b>Cạnh HUYỀN</b> (nghiêng)<br/>
      ⇒ Biết 2 cạnh nào thì chọn sin/cos/tan tương ứng rồi bấm SHIFT tìm góc!
    `,
    generalFormula: [
      'Bước 1 (Dịch hình): Vẽ phác 1 tam giác vuông. Cái gì đứng thẳng (tường, cột, chiều cao) là CẠNH ĐỐI; cái gì nằm ngang (mặt đất, bóng) là CẠNH KỀ; cái gì nghiêng (thang, đường dốc, tia nắng) là CẠNH HUYỀN.',
      'Bước 2 (Chọn tỉ số): Xem đề cho 2 cạnh nào → chọn đúng sin (Đối/Huyền), cos (Kề/Huyền) hay tan (Đối/Kề).',
      'Bước 3 (Tính & Kết luận): Bấm máy tính (SHIFT nếu tìm góc), làm tròn theo yêu cầu và trả lời bằng câu văn hoàn chỉnh.'
    ],
    motionSteps: [
      {
        badge: 'Ví dụ mẫu (SGK Vận dụng tr.72) • Bước 1 / 3',
        heading: 'Dốc xe lăn chung cư dài 4 m, cao 0,4 m. Tính góc dốc α và kiểm tra chuẩn (< 6°)?',
        math: 'Đoạn dốc nghiêng = Cạnh HUYỀN (4 m)  |  Độ cao = Cạnh ĐỐI (0,4 m)',
        explain: 'Nhìn hình vẽ dốc xe lăn: Mặt dốc nghiêng dài 4 m chính là Cạnh HUYỀN. Độ cao từ mặt đất lên đỉnh dốc là 0,4 m chính là Cạnh ĐỐI của góc dốc α.',
        why: 'Cứ nhớ: Đứng thẳng = Đối, Nằm ngang = Kề, Nghiêng = Huyền! Dịch xong là bài toán thực tế biến thành bài tập dễ ợt!',
        visual: () => MotionSVG.realWorldScene('ramp', { hyp: '4 m', opp: '0,4 m', angle: 'α = ?' })
      },
      {
        badge: 'Bước 2 / 3 • Chọn SIN và tính sin α',
        heading: 'Biết ĐỐI (0,4) và HUYỀN (4) → Chọn SIN!',
        math: `sin α = ${frac('Đối', 'Huyền')} = ${frac('0,4', '4')} = 0,1`,
        explain: 'Thay số vào công thức sin α = 0,4 / 4 = 0,1. Quá gọn đẹp!',
        why: 'Tại sao không dùng tan? Vì đề KHÔNG cho chiều dài nằm ngang dưới đất (cạnh kề), mà cho độ dài mặt dốc (cạnh huyền)!',
        visual: () => MotionSVG.realWorldScene('ramp', { hyp: '4 m', opp: '0,4 m', angle: 'sin α = 0,1' })
      },
      {
        badge: 'Bước 3 / 3 • Bấm SHIFT + sin tìm góc α và so sánh với 6°',
        heading: 'α ≈ 5°44\' < 6° ⇒ ĐẠT TIÊU CHUẨN cho người đi xe lăn!',
        math: "SHIFT → sin → 0,1 → = → [° ' \"] → α ≈ 5°44' < 6°",
        explain: 'Bấm máy tính ra α ≈ 5,739° ≈ 5°44\'. Vì 5°44\' nhỏ hơn 6° nên đoạn dốc này an toàn và đúng tiêu chuẩn thiết kế cho người đi xe lăn!',
        why: 'Đừng quên trả lời câu b (kết luận có đúng tiêu chuẩn hay không) để lấy trọn điểm nhé!',
        visual: () => MotionSVG.casioVisual({ expr: 'sin⁻¹(0.1)', res: "5°44'21\"", glowKeys: ['SHIFT', 'sin', 'dms'] })
      }
    ],
    lineByLine: [
      { math: 'Gọi α là góc dốc tạo bởi đoạn dốc và đường nằm ngang.', why: 'Đặt tên đại lượng cần tìm cho bài giải chặt chẽ.' },
      { math: `Ta có: sin α = ${frac('0,4', '4')} = 0,1`, why: 'Độ cao (0,4 m) là cạnh đối, chiều dài đoạn dốc (4 m) là cạnh huyền nên dùng sin = Đối/Huyền.' },
      { math: "Suy ra: α ≈ 5°44' (dùng MTCT bấm SHIFT sin 0,1).", why: 'Tìm ngược góc nhọn khi biết sin α.' },
      { math: "Vì 5°44' < 6° nên góc dốc này đúng tiêu chuẩn cho người đi xe lăn.", why: 'So sánh với mốc 6° ở đầu bài (SGK tr.66) để trả lời câu b.' }
    ],
    exercises: [
      {
        id: 'ex-3-3-a',
        prompt: '(Hệ thống bài tập) Một cái thang dài 4,1 m dựa lên bức tường cao 3,5 m. Tính góc α tạo bởi cái thang và mặt đất (làm tròn đến độ)?',
        diagram: () => MotionSVG.realWorldScene('ladder', { hyp: '4,1 m', opp: '3,5 m', angle: 'α = ?' }),
        options: [
          { label: '59°', value: '59' },
          { label: '58°', value: '58' },
          { label: '31°', value: '31' },
          { label: '41°', value: '41' }
        ],
        answer: '59',
        hint: 'Tường cao 3,5 m là Cạnh ĐỐI; Thang nghiêng 4,1 m là Cạnh HUYỀN → Dùng sin α = 3,5 / 4,1 ≈ 0,85366. Bấm SHIFT + sin được 58,61° ≈ 59°!',
        explain: 'sin α = 3,5 / 4,1 ⇒ α = sin⁻¹(3,5 / 4,1) ≈ 58,61° ≈ 59°.'
      },
      {
        id: 'ex-3-3-b',
        prompt: '(Hệ thống bài tập) Chiếc cột cờ cao 10 m có bóng đổ trên mặt đất dài 3,3 m. Tính góc α tạo bởi tia nắng mặt trời và mặt đất (làm tròn đến độ)?',
        diagram: () => MotionSVG.realWorldScene('flagpole', { opp: '10 m', adj: '3,3 m', angle: 'α = ?' }),
        options: [
          { label: '72°', value: '72' },
          { label: '18°', value: '18' },
          { label: '71°', value: '71' },
          { label: '19°', value: '19' }
        ],
        answer: '72',
        hint: 'Cột cờ cao 10 m (đứng thẳng) = Cạnh ĐỐI; Bóng trên mặt đất 3,3 m (nằm ngang) = Cạnh KỀ → Dùng TAN! tan α = 10 / 3,3. Bấm SHIFT + tan!',
        explain: 'tan α = 10 / 3,3 ⇒ α = tan⁻¹(10 / 3,3) ≈ 71,74° ≈ 72°.'
      }
    ]
  }
];
