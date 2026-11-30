// BÀI 12: MỘT SỐ HỆ THỨC GIỮA CẠNH, GÓC TRONG TAM GIÁC VUÔNG VÀ ỨNG DỤNG (SGK tr.74–78)

window.LESSON_12 = {
  id: 'bai-12',
  chapter: 'Chương IV',
  chapterCode: 'c4',
  shortName: 'Bài 12',
  fullName: 'Bài 12: Hệ thức giữa cạnh & góc trong tam giác vuông',
  items: [
    // ==================== LÝ THUYẾT BÀI 12 ====================
    {
      id: 'b12-theory',
      group: 'Bài 12 (SGK tr.74–78): Hệ thức cạnh & góc',
      kind: 'theory',
      icon: '📘',
      title: 'Lý thuyết Bài 12: 2 Định lý vàng liên hệ Cạnh & Góc trong tam giác vuông',
      shortTitle: 'Lý thuyết: Hệ thức Cạnh & Góc',
      desc: 'Từ Bài 11 chỉ cần nhân chéo lên là ra ngay 2 công thức siêu nhanh để tính cạnh góc vuông mà không cần rút ẩn lằng nhằng!',
      analogy: {
        icon: '🔑',
        title: 'Thần chú nhớ suốt đời (không bao giờ nhân nhầm sin với cos!):',
        text: 'Muốn tính 1 CẠNH GÓC VUÔNG: (1) Nếu có CẠNH HUYỀN → lấy Huyền × SIN góc đối (hoặc × COS góc kề). (2) Nếu có CẠNH GÓC VUÔNG KIA → lấy Cạnh vuông kia × TAN góc đối (hoặc × COT góc kề). Ngắn gọn: "Góc ĐỐI thì đi với SIN / TAN — Góc KỀ thì đi với COS / COT"!'
      },
      cheatTag: 'Lý thuyết Bài 12',
      cheatSummary: `
        <strong>Trong ΔABC vuông tại A (huyền a, cạnh vuông b, c):</strong><br/>
        • <b>Cạnh vuông = Huyền × sin(góc đối) = Huyền × cos(góc kề)</b><br/>
        &nbsp;&nbsp;<code>b = a · sin B = a · cos C</code><br/>
        • <b>Cạnh vuông = Vuông kia × tan(góc đối) = Vuông kia × cot(góc kề)</b><br/>
        &nbsp;&nbsp;<code>b = c · tan B = c · cot C</code><br/>
        • <b>Giải tam giác vuông</b> = Tìm TẤT CẢ các cạnh và góc chưa biết!
      `,
      motionSteps: [
        {
          badge: 'Bước 1 / 4 • Định lý 1: Tính cạnh góc vuông theo Cạnh Huyền',
          heading: 'Cạnh góc vuông = Cạnh huyền × SIN(góc đối) = Cạnh huyền × COS(góc kề)',
          math: 'AC = BC · sin B = BC · cos C  &nbsp;|&nbsp;  AB = BC · sin C = BC · cos B',
          explain: 'Ở Bài 11 ta đã biết sin B = AC / BC. Bây giờ nhân chéo BC lên ta được ngay AC = BC · sin B! Đứng nhìn cạnh AC: góc B nằm ĐỐI diện AC nên nhân với SIN B; góc C nằm KỀ bên AC nên nhân với COS C.',
          why: 'Tại sao phải học định lý này? Vì nhớ trực tiếp giúp em tính cạnh góc vuông trong ĐÚNG 1 DÒNG, không bị nhầm giữa nhân và chia!',
          visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'both', angleLabel: 'B (đối AC)', angleTopLabel: 'C (kề AC)', oppLabel: 'AC = BC·sin B', adjLabel: 'AB', hypLabel: 'BC (Huyền)', highlight: ['opp', 'hyp'] })
        },
        {
          badge: 'Bước 2 / 4 • Định lý 2: Tính cạnh góc vuông theo Cạnh Góc Vuông kia',
          heading: 'Cạnh góc vuông = Vuông kia × TAN(góc đối) = Vuông kia × COT(góc kề)',
          math: 'AC = AB · tan B = AB · cot C  &nbsp;|&nbsp;  AB = AC · tan C = AC · cot B',
          explain: 'Từ Bài 11 có tan B = AC / AB ⇒ nhân chéo AB lên được AC = AB · tan B! Tương tự: có cạnh vuông kia thì dùng TAN (nếu góc đối diện cạnh cần tìm) hoặc COT (nếu góc kề cạnh cần tìm).',
          why: 'Nhớ cặp đôi cực dễ: Có HUYỀN → dùng SIN/COS. Không có Huyền (chỉ có 2 cạnh vuông) → dùng TAN/COT!',
          visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'AC = AB·tan B', adjLabel: 'AB (Vuông kia)', hypLabel: 'BC', highlight: ['opp', 'adj'] })
        },
        {
          badge: 'Bước 3 / 4 • "Giải tam giác vuông" nghĩa là làm gì?',
          heading: 'Tìm cho ĐỦ tất cả các cạnh và góc nhọn còn thiếu!',
          math: 'Tam giác vuông có 3 cạnh + 2 góc nhọn (5 món). Đề cho 2 món → Tìm 3 món còn lại!',
          explain: 'Khi đề nói "Giải tam giác vuông ABC", em đếm xem đề đã cho mấy cạnh, mấy góc (trừ góc vuông 90°). Nhiệm vụ của em là tính nốt TẤT CẢ các cạnh và góc nhọn chưa biết!',
          why: 'Đừng quên tìm góc nhọn còn lại nhé! Chỉ cần lấy 90° trừ góc nhọn đã biết là có ngay điểm dễ nhất bài!',
          visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'both', angleLabel: 'B', angleTopLabel: '90° − B', oppLabel: 'AC', adjLabel: 'AB', hypLabel: 'BC', highlight: ['opp', 'adj', 'hyp'] })
        },
        {
          badge: 'Bước 4 / 4 • Mẹo làm bài không bao giờ sót ý',
          heading: 'Luôn lập danh sách "Cần tìm: 1) ... 2) ... 3) ..." trước khi giải!',
          math: 'Ưu tiên 1: Tìm góc còn lại (90° − góc biết) → Ưu tiên 2: Tính 2 cạnh thiếu!',
          explain: 'Làm góc trước vì chỉ cần 1 phép trừ 90° là xong ngay. Sau đó áp dụng Định lý 1 hoặc Định lý 2 (hoặc Pythagore nếu biết 2 cạnh) để tìm các cạnh còn lại.',
          why: 'Cách trình bày có thứ tự này giúp học sinh yếu không bao giờ bị rối hay quên tính 1 cạnh!',
          visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'B', oppLabel: 'AC', adjLabel: 'AB', hypLabel: 'BC', highlight: ['right'] })
        }
      ]
    },

    // ==================== DẠNG 12.1: GIẢI TAM GIÁC VUÔNG ====================
    {
      id: 'b12-type-1',
      group: 'Bài 12 (SGK tr.74–78): Hệ thức cạnh & góc',
      kind: 'ex-type',
      icon: '📐',
      title: 'Dạng 12.1: Giải tam giác vuông (biết 1 cạnh + 1 góc, hoặc biết 2 cạnh)',
      shortTitle: 'Dạng 12.1: Giải tam giác vuông',
      desc: 'Hướng dẫn từng dòng cách giải trọn vẹn 1 tam giác vuông mà không bao giờ thiếu cạnh hay thiếu góc!',
      cheatTag: 'Công thức Dạng 12.1',
      cheatSummary: `
        • <b>TH1 (Biết 1 cạnh + 1 góc nhọn B)</b>:<br/>
        &nbsp;&nbsp;1. Tìm góc C = 90° − B.<br/>
        &nbsp;&nbsp;2. Dùng Định lý 1 hoặc 2 tìm 2 cạnh còn lại.<br/>
        • <b>TH2 (Biết 2 cạnh)</b>:<br/>
        &nbsp;&nbsp;1. Dùng <b>Pythagore</b> tìm cạnh thứ 3.<br/>
        &nbsp;&nbsp;2. Dùng <b>SHIFT sin/cos/tan</b> tìm góc B → góc C = 90° − B.
      `,
      generalFormula: [
        'Bước 1: Đọc đề xem rơi vào Trường hợp 1 (biết 1 cạnh + 1 góc) hay Trường hợp 2 (biết 2 cạnh).',
        'Bước 2 (TH1): Tính ngay góc nhọn còn lại = 90° − góc đã biết. Sau đó dùng Định lý 1 (có huyền) hoặc Định lý 2 (không có huyền) để tính 2 cạnh thiếu.',
        'Bước 3 (TH2): Dùng Pythagore tính cạnh thứ 3. Sau đó viết 1 tỉ số lượng giác (vd tan B = AC/AB) rồi bấm SHIFT tìm góc B, cuối cùng C = 90° − B.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu • Bước 1 / 3',
          heading: 'Giải ΔABC vuông tại A biết cạnh huyền BC = 10 cm và góc B = 30°',
          math: 'Đã biết: BC = 10 cm, góc B = 30°. Cần tìm: góc C, cạnh AB, cạnh AC.',
          explain: 'Đầu tiên tính góc nhọn C siêu dễ: vì hai góc nhọn phụ nhau nên góc C = 90° − 30° = 60°.',
          why: 'Tính góc trước giúp giải quyết ngay 1 trong 3 món cần tìm chỉ bằng phép trừ lớp 2!',
          visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'both', angleLabel: '30°', angleTopLabel: 'C = 60°', oppLabel: 'AC = ?', adjLabel: 'AB = ?', hypLabel: 'BC = 10 cm', highlight: ['hyp'] })
        },
        {
          badge: 'Bước 2 / 3 • Tính cạnh đối AC bằng Định lý 1',
          heading: 'AC = BC · sin B = 10 · sin 30° = 10 · (1/2) = 5 cm',
          math: 'AC = BC · sin 30° = 10 · 0,5 = 5 (cm)',
          explain: 'Vì đã biết cạnh huyền BC = 10 cm và AC là cạnh ĐỐI của góc B = 30° → Lấy Huyền × SIN góc đối!',
          why: 'Dùng trực tiếp Định lý 1 cho ra kết quả ngay lập tức mà không cần biến đổi trung gian.',
          visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: '30°', oppLabel: 'AC = 5 cm', adjLabel: 'AB = ?', hypLabel: 'BC = 10 cm', highlight: ['opp', 'hyp'] })
        },
        {
          badge: 'Bước 3 / 3 • Tính cạnh kề AB bằng Định lý 1',
          heading: 'AB = BC · cos B = 10 · cos 30° = 10 · (√3/2) = 5√3 ≈ 8,66 cm',
          math: 'AB = BC · cos 30° = 5√3 ≈ 8,66 (cm)',
          explain: 'AB là cạnh KỀ của góc B = 30° → Lấy Huyền × COS góc kề! (Hoặc em dùng Pythagore AB = √(10² − 5²) = √75 = 5√3 cũng ra y hệt!).',
          why: 'Kiểm tra đủ 3 món chưa: góc C = 60°, AC = 5 cm, AB = 5√3 cm → Hoàn hảo!',
          visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: '30°', oppLabel: 'AC = 5 cm', adjLabel: 'AB = 5√3 cm', hypLabel: 'BC = 10 cm', highlight: ['adj', 'hyp'] })
        }
      ],
      lineByLine: [
        { math: 'Xét ΔABC vuông tại A. Đề đã cho BC = 10 cm, góc B = 30°; cần tìm: góc C, cạnh AC, cạnh AB.', why: 'Liệt kê rõ đề cho gì và hỏi gì để không bỏ sót cạnh hay góc nào.' },
        { math: 'Tìm góc C: Do hai góc nhọn phụ nhau nên góc C = 90° − góc B. Do đề cho góc B = 30° ⇒ góc C = 90° − 30° = 60°.', why: 'Viết công thức chữ trước, rồi thay góc B = 30° từ đề bài vào tính.' },
        { math: 'Tìm cạnh đối AC: Viết công thức Định lý 1: AC = BC · sin B.', why: 'Vì đã biết cạnh huyền BC và góc đối B nên chọn công thức Huyền × sin(góc đối).' },
        { math: 'Do đề cho BC = 10 cm, góc B = 30° (mà sin 30° = 0,5), thay vào ta có: AC = 10 · 0,5 = 5 (cm).', why: 'Ghi rõ bước thay số đề cho (BC = 10, sin 30° = 0,5) vào công thức chữ.' },
        { math: 'Tìm cạnh kề AB: Viết công thức AB = BC · cos B. Do đề cho BC = 10 cm, góc B = 30° (cos 30° = √3/2), thay vào: AB = 10 · (√3/2) = 5√3 ≈ 8,66 (cm).', why: 'Áp dụng công thức Huyền × cos(góc kề) rồi thay đúng số đề cho.' }
      ],
      exercises: [
        {
          id: 'ex-12-1-a',
          prompt: '(Hệ thống bài tập) Cho ΔABC vuông tại A có AC = 10 cm, góc C = 30°. Tính độ dài cạnh góc vuông AB?',
          diagram: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'C', vTop: 'B', angleAt: 'left', angleLabel: '30°', oppLabel: 'AB = ?', adjLabel: 'AC = 10 cm', hypLabel: 'BC', highlight: ['opp', 'adj'] }),
          options: [
            { label: `${frac('10√3', '3')} cm`, value: '10sqrt3/3' },
            { label: '10√3 cm', value: '10sqrt3' },
            { label: '5 cm', value: '5' },
            { label: '20 cm', value: '20' }
          ],
          answer: '10sqrt3/3',
          hint: 'Biết cạnh góc vuông AC = 10 cm (kề góc C), tìm cạnh góc vuông AB (đối góc C) → Dùng Định lý 2: AB = AC · tan 30° = 10 · (√3/3)!',
          explain: 'AB = AC · tan C = 10 · tan 30° = 10 · (√3/3) = 10√3/3 (cm).'
        },
        {
          id: 'ex-12-1-b',
          prompt: '(Hệ thống bài tập) Cho ΔABC vuông tại A có AC = 8 cm và góc B = 60°. Tính độ dài cạnh huyền BC?',
          diagram: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: '60°', oppLabel: 'AC = 8 cm', adjLabel: 'AB', hypLabel: 'BC = ?', highlight: ['opp', 'hyp'] }),
          options: [
            { label: `${frac('16√3', '3')} cm`, value: '16sqrt3/3' },
            { label: '4√3 cm', value: '4sqrt3' },
            { label: '16 cm', value: '16' },
            { label: '8√3 cm', value: '8sqrt3' }
          ],
          answer: '16sqrt3/3',
          hint: 'Ta có AC = BC · sin B ⇒ BC = AC / sin 60° = 8 : (√3/2) = 16 / √3 = 16√3 / 3!',
          explain: 'Từ AC = BC · sin 60° ⇒ BC = 8 / (√3/2) = 16/√3 = 16√3/3 (cm).'
        }
      ]
    },

    // ==================== DẠNG 12.2: GIẢI TAM GIÁC NHỌN (KẺ THÊM ĐƯỜNG CAO) ====================
    {
      id: 'b12-type-2',
      group: 'Bài 12 (SGK tr.74–78): Hệ thức cạnh & góc',
      kind: 'ex-type',
      icon: '✂️',
      title: 'Dạng 12.2: Giải tam giác thường / nhọn (Bí kíp: Kẻ thêm đường cao!)',
      shortTitle: 'Dạng 12.2: Tam giác nhọn (Kẻ đường cao)',
      desc: 'Tam giác KHÔNG vuông thì dùng sin, cos kiểu gì? Cực dễ: Chỉ cần kẻ thêm 1 đường cao AH là tách ngay thành 2 tam giác vuông liền kề!',
      cheatTag: 'Công thức Dạng 12.2',
      cheatSummary: `
        <strong>Bí kíp "Chia để trị":</strong><br/>
        1. Kẻ đường cao <b>AH ⊥ BC</b> → Tạo ra 2 tam giác vuông <b>ΔABH</b> và <b>ΔACH</b>.<br/>
        2. Giải tam giác vuông biết nhiều thông tin trước để tìm <b>đường cao AH</b> (cây cầu nối!).<br/>
        3. Dùng AH để giải nốt tam giác vuông còn lại!
      `,
      generalFormula: [
        'Bước 1: Kẻ đường cao AH vuông góc xuống cạnh BC (sao cho không cắt đôi góc đã biết, tức là kẻ từ đỉnh CHƯA biết góc!).',
        'Bước 2: Xét tam giác vuông thứ nhất (đã biết 1 cạnh + 1 góc) để tính đường cao AH — AH chính là "cây cầu" nối sang tam giác vuông thứ hai!',
        'Bước 3: Xét tam giác vuông thứ hai có sẵn đường cao AH để tính các cạnh còn lại.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu • Bước 1 / 3',
          heading: 'Cho ΔABC có góc B = 60°, góc C = 45°, AB = 4 cm. Tính đường cao AH và cạnh AC.',
          math: 'Kẻ đường cao AH ⊥ BC ⇒ Chia ΔABC thành 2 tam giác vuông ΔABH và ΔACH',
          explain: 'Vì đề cho góc B = 60° và góc C = 45°, ta kẻ đường cao từ đỉnh A xuống BC để giữ nguyên vẹn cả hai góc B và C!',
          why: 'Nếu kẻ từ B hoặc C thì ta sẽ làm nát mất góc 60° hoặc 45° đã biết. Luôn kẻ đường cao từ đỉnh CÒN LẠI!',
          visual: () => MotionSVG.acuteSplit({ bAngle: '60°', cAngle: '45°', ab: 'AB = 4', ah: 'AH = ?', ac: 'AC = ?', highlight: ['ah', 'left'] })
        },
        {
          badge: 'Bước 2 / 3 • Tìm cây cầu AH từ ΔABH vuông tại H',
          heading: 'AH = AB · sin 60° = 4 · (√3/2) = 2√3 cm',
          math: 'Xét ΔABH vuông tại H: AH = AB · sin B = 4 · (√3/2) = 2√3 (cm)',
          explain: 'Trong ΔABH vuông tại H, AB = 4 là cạnh huyền, AH là cạnh ĐỐI góc B = 60° ⇒ dùng Định lý 1: AH = AB · sin 60° = 2√3 cm!',
          why: 'Có được đường cao AH rồi thì ta đã bắc cầu thành công sang tam giác vuông bên phải ΔACH!',
          visual: () => MotionSVG.acuteSplit({ bAngle: '60°', cAngle: '45°', ab: 'AB = 4', ah: 'AH = 2√3', ac: 'AC = ?', highlight: ['ah', 'right'] })
        },
        {
          badge: 'Bước 3 / 3 • Tính AC từ ΔACH vuông tại H',
          heading: 'AC = AH / sin 45° = 2√3 : (√2/2) = 2√6 ≈ 4,90 cm',
          math: `Xét ΔACH vuông tại H: AC = ${frac('AH', 'sin 45°')} = ${frac('2√3', '√2/2')} = 2√6 (cm)`,
          explain: 'Trong ΔACH vuông tại H, AC là cạnh huyền, AH là cạnh đối góc C = 45° ⇒ AC = AH / sin 45° = 2√6 cm!',
          why: 'Chỉ với 1 nét kẻ đường cao, tam giác thường đã hóa thành 2 bài toán Dạng 12.1 cực quen thuộc!',
          visual: () => MotionSVG.acuteSplit({ bAngle: '60°', cAngle: '45°', ab: 'AB = 4', ah: 'AH = 2√3', ac: 'AC = 2√6', highlight: ['right'] })
        }
      ],
      lineByLine: [
        { math: 'Kẻ đường cao AH ⊥ BC (H ∈ BC).', why: 'Tạo ra hai tam giác vuông ΔABH và ΔACH để áp dụng được hệ thức lượng.' },
        { math: 'Xét ΔABH vuông tại H: AH = AB · sin B = 4 · sin 60° = 2√3 (cm).', why: 'Tính đường cao AH trước vì ΔABH đã biết cạnh huyền AB và góc B.' },
        { math: `Xét ΔACH vuông tại H: AC = ${frac('AH', 'sin C')} = ${frac('2√3', 'sin 45°')} = 2√6 ≈ 4,90 (cm).`, why: 'Dùng cây cầu AH vừa tính và góc C = 45° để tìm cạnh huyền AC.' }
      ],
      exercises: [
        {
          id: 'ex-12-2-a',
          prompt: '(Hệ thống bài tập) Cho ΔDEF có DE = 8 cm, góc D = 30°, kẻ đường cao EI ⊥ DF. Tính độ dài đường cao EI?',
          diagram: () => MotionSVG.acuteSplit({ bAngle: '30°', cAngle: '58°', ab: 'DE = 8', ah: 'EI = ?', ac: 'EF', highlight: ['ah', 'left'] }),
          options: [
            { label: '4 cm', value: '4' },
            { label: '4√3 cm', value: '4sqrt3' },
            { label: '16 cm', value: '16' },
            { label: '8√3 cm', value: '8sqrt3' }
          ],
          answer: '4',
          hint: 'Xét ΔDEI vuông tại I có cạnh huyền DE = 8 cm và góc D = 30°. Đường cao EI là cạnh ĐỐI góc D ⇒ EI = DE · sin 30°!',
          explain: 'Trong ΔDEI vuông tại I: EI = DE · sin D = 8 · sin 30° = 8 · 0,5 = 4 (cm).'
        },
        {
          id: 'ex-12-2-b',
          prompt: 'Cho ΔABC cân tại A có đường cao AH = 6 cm và góc B = 45°. Tính độ dài cạnh đáy BC?',
          diagram: () => MotionSVG.acuteSplit({ bAngle: '45°', cAngle: '45°', ab: 'AB', ah: 'AH = 6', ac: 'AC', highlight: ['ah'] }),
          options: [
            { label: '12 cm', value: '12' },
            { label: '6 cm', value: '6' },
            { label: '6√2 cm', value: '6sqrt2' },
            { label: '12√2 cm', value: '12sqrt2' }
          ],
          answer: '12',
          hint: 'Trong ΔABH vuông tại H có góc B = 45° ⇒ tam giác vuông cân nên BH = AH = 6 cm! Vì ΔABC cân tại A nên H là trung điểm BC ⇒ BC = 2 · BH.',
          explain: 'BH = AH · cot 45° = 6 · 1 = 6 cm. Vì ΔABC cân tại A nên đường cao AH cũng là trung tuyến ⇒ BC = 2 · BH = 12 cm.'
        }
      ]
    },

    // ==================== DẠNG 12.3: ỨNG DỤNG THỰC TẾ ====================
    {
      id: 'b12-type-3',
      group: 'Bài 12 (SGK tr.74–78): Hệ thức cạnh & góc',
      kind: 'ex-type',
      icon: '🚣',
      title: 'Dạng 12.3: Ứng dụng thực tế (Thuyền qua sông, Cánh diều, Tháp cao)',
      shortTitle: 'Dạng 12.3: Thực tế (Sông, Diều, Tháp)',
      desc: 'Các bài toán thực tế siêu hay ra trong đề thi Học kì 1 và thi vào lớp 10! Dịch lời văn sang tam giác vuông và áp dụng Định lý 1, 2 trong 3 dòng.',
      cheatTag: 'Công thức Dạng 12.3',
      cheatSummary: `
        • <b>Con đò qua sông</b>: Bề rộng sông = <b>Cạnh kề</b>, Quãng đường đi lệch = <b>Cạnh huyền</b> ⇒ <code>Huyền = Rộng / cos α</code>.<br/>
        • <b>Thả diều / Máy bay cất cánh</b>: Dây diều / đường bay = <b>Cạnh huyền</b>, Độ cao = <b>Cạnh đối</b> ⇒ <code>Cao = Huyền × sin α</code>.
      `,
      generalFormula: [
        'Bước 1: Đọc đề và nhận diện 2 cạnh trong tam giác vuông: Chiều cao (đứng) = Đối; Bề rộng/Khoảng cách ngang = Kề; Quãng đường nghiêng/Dây diều/Thang = Huyền.',
        'Bước 2: Chọn công thức Định lý 1 hoặc 2 liên hệ đúng cạnh đã biết và cạnh cần hỏi.',
        'Bước 3: Bấm máy tính (nhớ chữ D) và làm tròn theo đúng yêu cầu đề bài.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu (SGK / Hệ thống BT) • Bước 1 / 2',
          heading: 'Khúc sông rộng 250 m. Con đò chèo qua sông bị nước đẩy lệch góc 20°. Hỏi con đò phải đi quãng đường dài bao nhiêu mét?',
          math: 'Bề rộng sông AB = 250 m (Kề góc 20°) | Quãng đường AC = ? (Huyền)',
          explain: 'Nếu không bị nước đẩy, đò đi thẳng theo cạnh AB = 250 m. Vì bị nước đẩy lệch 20° nên đò đi theo đường chéo AC (cạnh huyền của ΔABC vuông tại B)!',
          why: 'AB chạm sát góc 20° nên AB là Cạnh KỀ, còn AC đối diện góc vuông B nên AC là Cạnh HUYỀN!',
          visual: () => MotionSVG.boatRiver({ width: '250 m', angle: '20°', path: 'AC = ?' })
        },
        {
          badge: 'Bước 2 / 2 • Tính cạnh huyền AC',
          heading: 'AB = AC · cos 20° ⇒ AC = 250 / cos 20° ≈ 266 m',
          math: `AC = ${frac('250', 'cos 20°')} ≈ 266,04 ≈ 266 (m)`,
          explain: 'Biết KỀ (250) và hỏi HUYỀN (AC) → Dùng COS! Lấy 250 chia cho cos 20° trên máy tính được khoảng 266 mét.',
          why: 'Kiểm tra thực tế: Quãng đường đi chéo 266 m dài hơn bề rộng sông 250 m một chút → Rất hợp lý!',
          visual: () => MotionSVG.boatRiver({ width: '250 m', angle: '20°', path: 'AC ≈ 266 m' })
        }
      ],
      lineByLine: [
        { math: 'Gọi AB = 250 m là bề rộng khúc sông, AC là quãng đường con đò đi được (ΔABC vuông tại B, góc BAC = 20°).', why: 'Mô hình hóa bài toán thực tế thành tam giác vuông ABC.' },
        { math: 'Ta có: AB = AC · cos 20°', why: 'Áp dụng Định lý 1: cạnh góc vuông kề = cạnh huyền × cos góc kề.' },
        { math: `⇒ AC = ${frac('250', 'cos 20°')} ≈ 266 (m).`, why: 'Rút AC bằng phép chia và bấm máy tính làm tròn.' }
      ],
      exercises: [
        {
          id: 'ex-12-3-a',
          prompt: '(Hệ thống bài tập) Một cánh diều được thả với dây dài 150 m, dây tạo với mặt đất góc 30°. Tính độ cao của cánh diều so với mặt đất (bỏ qua chiều cao tay cầm)?',
          diagram: () => MotionSVG.rightTriangle({ vRight: 'H', vLeft: 'A', vTop: 'D', angleAt: 'left', angleLabel: '30°', oppLabel: 'Cao DH = ?', adjLabel: 'Mặt đất', hypLabel: 'Dây AD = 150 m', highlight: ['opp', 'hyp'] }),
          options: [
            { label: '75 m', value: '75' },
            { label: '75√3 m', value: '75sqrt3' },
            { label: '300 m', value: '300' },
            { label: '100 m', value: '100' }
          ],
          answer: '75',
          hint: 'Dây diều 150 m là Cạnh HUYỀN, Độ cao là Cạnh ĐỐI góc 30° → Cao = Huyền × sin 30° = 150 × 0,5!',
          explain: 'Độ cao cánh diều là: DH = AD · sin 30° = 150 · (1/2) = 75 (m).'
        },
        {
          id: 'ex-12-3-b',
          prompt: '(SGK Tranh luận tr.72) Đo khoảng cách AB qua sông: biết ΔABC vuông tại B, BC = 70 m, góc ACB = 55°. Tính chiều rộng sông AB (làm tròn đến mét)?',
          diagram: () => MotionSVG.rightTriangle({ vRight: 'B', vLeft: 'C', vTop: 'A', angleAt: 'left', angleLabel: '55°', oppLabel: 'AB = ?', adjLabel: 'BC = 70 m', hypLabel: 'AC', highlight: ['opp', 'adj'] }),
          options: [
            { label: '100 m', value: '100' },
            { label: '49 m', value: '49' },
            { label: '122 m', value: '122' },
            { label: '85 m', value: '85' }
          ],
          answer: '100',
          hint: 'Với góc C = 55°: BC = 70 m là Cạnh KỀ, AB là Cạnh ĐỐI → Dùng Định lý 2: AB = BC · tan 55° = 70 × 1,4281... ≈ 100 m!',
          explain: 'AB = BC · tan 55° = 70 · 1,428148... ≈ 99,97 ≈ 100 (m).'
        }
      ]
    }
  ]
};
