// CHƯƠNG V: ĐƯỜNG TRÒN — BÀI 16 & BÀI 17 (SGK Toán 9 Tập 1 tr.99–107)

// =========================================================================
// BÀI 16: VỊ TRÍ TƯƠNG ĐỐI CỦA ĐƯỜNG THẲNG VÀ ĐƯỜNG TRÒN
// =========================================================================
window.LESSON_16 = {
  id: 'bai-16',
  chapter: 'Chương V',
  chapterCode: 'c5',
  shortName: 'Bài 16',
  fullName: 'Bài 16: Vị trí tương đối của đường thẳng và đường tròn',
  items: [
    {
      id: 'b16-theory',
      group: 'Bài 16 (SGK tr.99–103): Đường thẳng & Đường tròn',
      kind: 'theory',
      icon: '🌅',
      title: 'Lý thuyết Bài 16: 3 Vị trí tương đối, Tiếp tuyến & 2 Tiếp tuyến cắt nhau',
      shortTitle: 'Lý thuyết: Tiếp tuyến & 3 vị trí',
      desc: 'Nhìn hình ảnh Mặt trời mọc lên khỏi đường chân trời là nhớ ngay 3 vị trí tương đối, cộng thêm định lý "2 Tiếp tuyến cắt nhau" siêu hay ra thi!',
      analogy: {
        icon: '🌅',
        title: 'Liên tưởng: "Mặt trời (Đường tròn) mọc lên từ Đường chân trời (Đường thẳng)!"',
        text: '• Khi mặt trời còn lặn sâu một nửa (d < R): Mặt trời CẮT đường chân trời tại 2 điểm.\n• Đúng khoảnh khắc mặt trời vừa chạm nhẹ chân trời (d = R): TIẾP XÚC tại đúng 1 điểm (đường chân trời lúc này là TIẾP TUYẾN, luôn vuông góc với bán kính đi qua tiếp điểm!).\n• Khi mặt trời bay cao hẳn lên trời (d > R): KHÔNG GIAO NHAU (0 điểm chung)!'
      },
      cheatTag: 'Lý thuyết Bài 16',
      cheatSummary: `
        • <b>So sánh khoảng cách d với bán kính R</b>:<br/>
        &nbsp;&nbsp;– <b>d &lt; R</b>: Cắt nhau (2 điểm chung).<br/>
        &nbsp;&nbsp;– <b>d = R</b>: Tiếp xúc (1 điểm chung → <b>Tiếp tuyến</b>, luôn <b>vuông góc bán kính</b> tại tiếp điểm!).<br/>
        &nbsp;&nbsp;– <b>d &gt; R</b>: Không giao nhau (0 điểm chung).<br/>
        • <b>2 tiếp tuyến MA, MB cắt nhau tại M</b>:<br/>
        &nbsp;&nbsp;1. <b>MA = MB</b> &nbsp;&nbsp; 2. <b>OM là phân giác ∠AMB và ∠AOB</b> &nbsp;&nbsp; 3. <b>OA ⊥ MA, OB ⊥ MB</b>.
      `,
      interactiveLab: 'line-circle-lab',
      motionSteps: [
        {
          badge: 'Bước 1 / 4 • Vị trí 1: Cắt nhau (d < R)',
          heading: 'Khoảng cách d nhỏ hơn bán kính R ⇒ Cắt nhau tại 2 điểm!',
          math: 'd < R  ⇔  Cắt nhau (2 điểm chung)',
          explain: 'Đường thẳng a tiến sát vào trong đường tròn (khoảng cách d từ tâm O đến a nhỏ hơn R) nên cắt đường tròn tại 2 điểm phân biệt.',
          why: 'Càng gần tâm (d càng nhỏ) thì đường thẳng càng chui sâu vào trong đường tròn!',
          visual: () => MotionSVG.lineCirclePos('cut')
        },
        {
          badge: 'Bước 2 / 4 • Vị trí 2: Tiếp xúc — TIẾP TUYẾN (d = R)',
          heading: 'd = R ⇒ Tiếp xúc tại 1 điểm (Tiếp tuyến VUÔNG GÓC với bán kính!)',
          math: 'd = R  ⇔  Tiếp xúc (1 điểm chung)  &  Tiếp tuyến ⊥ Bán kính',
          explain: 'Đây là vị trí QUAN TRỌNG NHẤT! Khi đường thẳng a chạm nhẹ đường tròn tại 1 điểm H, ta gọi a là TIẾP TUYẾN. Tính chất vàng: Tiếp tuyến LUÔN vuông góc với bán kính OH tại tiếp điểm H!',
          why: 'Cứ thấy đề bài cho "MA là tiếp tuyến tại A" → Em lập tức đánh dấu góc vuông 90° tại A (OA ⊥ MA) để dùng Pythagore và lượng giác!',
          visual: () => MotionSVG.lineCirclePos('tangent')
        },
        {
          badge: 'Bước 3 / 4 • Vị trí 3: Không giao nhau (d > R)',
          heading: 'd > R ⇒ Đường thẳng nằm ngoài, không cắt đường tròn (0 điểm chung)',
          math: 'd > R  ⇔  Không giao nhau (0 điểm chung)',
          explain: 'Khi khoảng cách từ tâm O đến đường thẳng a lớn hơn hẳn bán kính R thì đường thẳng không chạm vào đường tròn ở điểm nào cả.',
          why: 'Quá trực quan: So sánh d với R y hệt so sánh OM với R ở Bài 13!',
          visual: () => MotionSVG.lineCirclePos('outside')
        },
        {
          badge: 'Bước 4 / 4 • Định lý vàng: Hai tiếp tuyến cắt nhau MA, MB',
          heading: '1) MA = MB   |   2) MO chia đôi góc M và góc O   |   3) ∠OAM = ∠OBM = 90°',
          math: 'MA = MB  &nbsp;|&nbsp;  ∠AMO = ∠BMO  &nbsp;|&nbsp;  ∠AOM = ∠BOM',
          explain: 'Từ 1 điểm M ngoài đường tròn vẽ 2 tiếp tuyến MA, MB (như chiếc nón chụp lên quả bóng!). Hình vẽ hoàn toàn đối xứng qua trục OM nên: hai đoạn tiếp tuyến bằng nhau (MA = MB) và tia MO là tia phân giác của cả góc M lẫn góc O!',
          why: 'Đây là định lý 100% xuất hiện trong đề thi Học kì 1 và thi vào lớp 10! Nhớ kỹ 3 tính chất này nhé!',
          visual: () => MotionSVG.twoTangents({ rLabel: 'R', moLabel: 'OM', maLabel: 'MA = MB' })
        }
      ]
    },
    {
      id: 'b16-type-1',
      group: 'Bài 16 (SGK tr.99–103): Đường thẳng & Đường tròn',
      kind: 'ex-type',
      icon: '🔍',
      title: 'Dạng 16.1: Xác định vị trí tương đối của đường thẳng và đường tròn',
      shortTitle: 'Dạng 16.1: So sánh d và R',
      desc: 'Chỉ cần xác định đúng 2 con số: bán kính R và khoảng cách d từ tâm O đến đường thẳng, rồi so sánh là ra ngay!',
      cheatTag: 'Công thức Dạng 16.1',
      cheatSummary: `
        1. Tìm bán kính <b>R</b> (nếu cho đường kính thì chia 2).<br/>
        2. Tìm khoảng cách <b>d</b> từ tâm O đến đường thẳng a.<br/>
        3. So sánh: <b>d &lt; R</b> (Cắt nhau) | <b>d = R</b> (Tiếp xúc) | <b>d &gt; R</b> (Không giao nhau).
      `,
      generalFormula: [
        'Bước 1: Đọc kỹ xem đề cho bán kính R hay đường kính (nếu đường kính thì chia 2 ra R).',
        'Bước 2: Xác định khoảng cách d từ tâm O đến đường thẳng a (đôi khi trên hệ trục Oxy: khoảng cách từ A(x; y) đến trục Ox là |y|, đến trục Oy là |x|!).',
        'Bước 3: So sánh d với R để kết luận vị trí tương đối và số điểm chung.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu (Hệ thống BT) • Bước 1 / 2',
          heading: 'Cho đường tròn (O; 5 cm) và đường thẳng a cách O một khoảng d = 3 cm. Hỏi a và (O) có vị trí tương đối gì?',
          math: 'R = 5 cm,  d = 3 cm  ⇒  d < R (vì 3 < 5)',
          explain: 'Vì khoảng cách d = 3 cm nhỏ hơn bán kính R = 5 cm nên đường thẳng a CẮT đường tròn (O) tại 2 điểm phân biệt!',
          why: 'Rất đơn giản: chỉ cần không nhầm chiều dấu < và >!',
          visual: () => MotionSVG.lineCirclePos('cut')
        },
        {
          badge: 'Bước 2 / 2 • Mẹo làm bài tọa độ Oxy (hay ra trắc nghiệm!)',
          heading: 'Đường tròn tâm A(−2; 3), bán kính R = 3 có vị trí thế nào với trục Ox?',
          math: 'Khoảng cách từ A(−2; 3) đến trục Ox là d = |y| = |3| = 3 = R ⇒ TIẾP XÚC trục Ox!',
          explain: 'Mẹo nhớ siêu tốc trên trục Oxy: Khoảng cách từ điểm A(x; y) đến trục Ox bằng |y| (tung độ), còn đến trục Oy bằng |x| (hoành độ). Vì d = 3 = R nên đường tròn tiếp xúc với trục Ox!',
          why: 'Thuộc mẹo "đến Ox lấy |y|, đến Oy lấy |x|" giúp giải bài tọa độ trong 5 giây!',
          visual: () => MotionSVG.lineCirclePos('tangent')
        }
      ],
      lineByLine: [
        { math: 'Ta có bán kính đường tròn là R = 5 cm; khoảng cách từ O đến a là d = 3 cm.', why: 'Ghi rõ hai đại lượng cần so sánh.' },
        { math: 'Vì d < R (3 cm < 5 cm) nên đường thẳng a và đường tròn (O; 5 cm) cắt nhau tại 2 điểm.', why: 'Áp dụng bảng vị trí tương đối.' }
      ],
      exercises: [
        {
          id: 'ex-16-1-a',
          prompt: 'Cho đường tròn (O; 6 cm). Đường thẳng d là TIẾP TUYẾN của (O) khi khoảng cách từ tâm O đến đường thẳng d bằng:',
          options: [
            { label: '6 cm', value: '6' },
            { label: '3 cm', value: '3' },
            { label: '12 cm', value: '12' },
            { label: 'nhỏ hơn 6 cm', value: 'lt6' }
          ],
          answer: '6',
          hint: 'Tiếp tuyến là đường thẳng tiếp xúc đường tròn, tức là khoảng cách d = R!',
          explain: 'Đường thẳng là tiếp tuyến của (O; 6 cm) khi và chỉ khi khoảng cách từ O đến đường thẳng bằng đúng bán kính R = 6 cm.'
        },
        {
          id: 'ex-16-1-b',
          prompt: '(Hệ thống bài tập) Trên mặt phẳng tọa độ Oxy, đường tròn tâm A(−2; 3) bán kính R = 2 có vị trí tương đối thế nào với trục tung Oy?',
          options: [
            { label: 'Tiếp xúc với trục Oy', value: 'tan' },
            { label: 'Cắt trục Oy tại 2 điểm', value: 'cut' },
            { label: 'Không giao với trục Oy', value: 'out' },
            { label: 'Đi qua gốc tọa độ O', value: 'orig' }
          ],
          answer: 'tan',
          hint: 'Khoảng cách từ A(−2; 3) đến trục Oy là |x| = |−2| = 2. So sánh d = 2 với R = 2 xem nào!',
          explain: 'Khoảng cách từ A(−2; 3) đến trục Oy là d = |−2| = 2. Vì d = R = 2 nên đường tròn tiếp xúc với trục Oy.'
        }
      ]
    },
    {
      id: 'b16-type-2',
      group: 'Bài 16 (SGK tr.99–103): Đường thẳng & Đường tròn',
      kind: 'ex-type',
      icon: '✂️',
      title: 'Dạng 16.2: Tính độ dài tiếp tuyến & Áp dụng 2 tiếp tuyến cắt nhau',
      shortTitle: 'Dạng 16.2: Bài toán Tiếp tuyến & MA = MB',
      desc: 'Đánh dấu góc vuông tại tiếp điểm → Dùng Pythagore (OA² + MA² = OM²) để tính độ dài tiếp tuyến MA và tính góc cực dễ!',
      cheatTag: 'Công thức Dạng 16.2',
      cheatSummary: `
        • Vì <b>MA là tiếp tuyến tại A</b> ⇒ <b>ΔOAM vuông tại A</b> (cạnh huyền là <b>OM</b>!):<br/>
        &nbsp;&nbsp;<code>MA = √(OM² − R²)</code><br/>
        • Nếu có 2 tiếp tuyến MA, MB: <b>MA = MB</b> và <b>∠AOB + ∠AMB = 180°</b> (tổng 2 góc đối tứ giác OAMB bằng 180°!).
      `,
      generalFormula: [
        'Bước 1: Ghi ngay: "Vì MA là tiếp tuyến của (O) tại A nên OA ⊥ MA ⇒ ΔOAM vuông tại A" (Cạnh huyền là OM!).',
        'Bước 2: Áp dụng Pythagore (MA² = OM² − OA²) hoặc tỉ số lượng giác (sin, cos, tan) trong ΔOAM vuông tại A.',
        'Bước 3: Nếu có 2 tiếp tuyến MA, MB cắt nhau: dùng ngay MA = MB, OM là phân giác góc M và góc O, và ∠AOB + ∠AMB = 180°!'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu • Bước 1 / 2',
          heading: 'Từ điểm M cách tâm O của đường tròn (O; 3 cm) một khoảng OM = 5 cm, kẻ hai tiếp tuyến MA, MB. Tính MA, MB.',
          math: 'MA là tiếp tuyến tại A ⇒ OA ⊥ MA ⇒ ΔOAM vuông tại A (huyền OM = 5)',
          explain: 'Bước đầu tiên luôn là chỉ ra tam giác vuông OAM (vuông tại tiếp điểm A). Cạnh huyền là OM = 5 cm, bán kính OA = 3 cm.',
          why: 'Rất nhiều bạn nhầm MA là cạnh huyền! Nhớ: Góc vuông nằm ở tiếp điểm A, nên cạnh đối diện góc A là OM mới là cạnh huyền!',
          visual: () => MotionSVG.twoTangents({ rLabel: 'OA = 3', moLabel: 'OM = 5', maLabel: 'MA = ?' })
        },
        {
          badge: 'Bước 2 / 2 • Dùng Pythagore tính MA ⇒ Suy ra MB',
          heading: 'MA = √(5² − 3²) = √16 = 4 cm ⇒ MB = MA = 4 cm',
          math: 'MA = √(OM² − OA²) = √(25 − 9) = 4 (cm) ⇒ MB = 4 (cm)',
          explain: 'Tính được MA = 4 cm bằng Pythagore. Nhờ tính chất 2 tiếp tuyến cắt nhau, ta suy ra ngay MB = MA = 4 cm không cần tính lại!',
          why: 'Bộ số Pythagore 3–4–5 xuất hiện liên tục trong đề thi! Quá dễ kiểm tra lại!',
          visual: () => MotionSVG.twoTangents({ rLabel: 'OA = 3', moLabel: 'OM = 5', maLabel: 'MA = MB = 4' })
        }
      ],
      lineByLine: [
        { math: 'Đề hỏi độ dài MA, MB. Vì MA là tiếp tuyến của đường tròn (O; 3 cm) tại A nên OA ⊥ MA ⇒ ΔOAM vuông tại A (cạnh huyền là OM).', why: 'Chỉ rõ góc vuông tại A để thấy OM là cạnh huyền, OA và MA là 2 cạnh góc vuông.' },
        { math: 'Trong ΔOAM vuông tại A, đề đã cho OA = R = 3 cm và OM = 5 cm, chưa biết MA ⇒ Áp dụng định lý Pythagore: OM² = OA² + MA² ⇒ MA² = OM² − OA².', why: 'Đã biết 2 cạnh (OM, OA), thiếu MA nên dùng Pythagore phép trừ.' },
        { math: 'Do đề cho OM = 5 cm và OA = 3 cm, thay vào công thức trên ta có: MA² = 5² − 3² = 25 − 9 = 16 ⇒ MA = √16 = 4 (cm).', why: 'Ghi rõ bước thay số từ đề bài vào công thức chữ trước khi tính.' },
        { math: 'Vì MA, MB là hai tiếp tuyến cắt nhau tại M nên MB = MA. Do vừa tính MA = 4 cm ⇒ MB = 4 (cm).', why: 'Áp dụng tính chất hai tiếp tuyến cắt nhau để suy ra MB.' }
      ],
      exercises: [
        {
          id: 'ex-16-2-a',
          prompt: 'Cho đường tròn (O; 6 cm) và điểm M cách O một khoảng OM = 10 cm. Kẻ tiếp tuyến MA tới (O). Độ dài đoạn tiếp tuyến MA bằng:',
          diagram: () => MotionSVG.twoTangents({ rLabel: 'R = 6', moLabel: 'OM = 10', maLabel: 'MA = ?' }),
          options: [
            { label: '8 cm', value: '8' },
            { label: '4 cm', value: '4' },
            { label: '16 cm', value: '16' },
            { label: '√136 cm', value: 'sqrt136' }
          ],
          answer: '8',
          hint: 'ΔOAM vuông tại A có cạnh huyền OM = 10, OA = 6 ⇒ MA = √(10² − 6²) = √(100 − 36) = √64!',
          explain: 'MA = √(OM² − OA²) = √(10² − 6²) = √64 = 8 (cm).'
        },
        {
          id: 'ex-16-2-b',
          prompt: '(Hệ thống bài tập) Từ điểm M ngoài (O) kẻ hai tiếp tuyến MA, MB biết góc ∠AMB = 60°. Tính số đo góc ở tâm ∠AOB?',
          diagram: () => MotionSVG.twoTangents({ rLabel: 'R', moLabel: 'OM', maLabel: '∠AMB = 60°' }),
          options: [
            { label: '120°', value: '120' },
            { label: '60°', value: '60' },
            { label: '30°', value: '30' },
            { label: '90°', value: '90' }
          ],
          answer: '120',
          hint: 'Trong tứ giác OAMB có ∠A = 90° và ∠B = 90° nên tổng 2 góc còn lại: ∠AOB + ∠AMB = 180° ⇒ ∠AOB = 180° − 60°!',
          explain: 'Vì ∠OAM = ∠OBM = 90° nên trong tứ giác OAMB: ∠AOB = 180° − ∠AMB = 180° − 60° = 120°.'
        }
      ]
    }
  ]
};

// =========================================================================
// BÀI 17: VỊ TRÍ TƯƠNG ĐỐI CỦA HAI ĐƯỜNG TRÒN
// =========================================================================
window.LESSON_17 = {
  id: 'bai-17',
  chapter: 'Chương V',
  chapterCode: 'c5',
  shortName: 'Bài 17',
  fullName: 'Bài 17: Vị trí tương đối của hai đường tròn',
  items: [
    {
      id: 'b17-theory',
      group: 'Bài 17 (SGK tr.104–107): Hai đường tròn',
      kind: 'theory',
      icon: '🫧',
      title: 'Lý thuyết Bài 17: 5 Vị trí của hai đường tròn (Bí kíp Trục số R−r và R+r)',
      shortTitle: 'Lý thuyết: 5 vị trí hai đường tròn',
      desc: 'Quên chuyện học vẹt bảng dài ngoằng đi! Chỉ cần vẽ 2 cột mốc (R − r) và (R + r) là em nhớ trọn 5 trường hợp cả đời không bao giờ lẫn!',
      analogy: {
        icon: '🫧',
        title: 'Bí kíp "2 Quả Bong Bóng Xà Phòng tiến lại gần nhau!"',
        text: 'Tính sẵn 2 con số: TỔNG (R + r) và HIỆU (R − r) (với R ≥ r), rồi xem khoảng cách hai tâm d = OO\' rơi vào đâu:\n1. d > R + r: Ở xa nhau → NGOÀI NHAU (0 điểm chung).\n2. d = R + r: Vừa chạm vỏ ngoài → TIẾP XÚC NGOÀI (1 điểm chung).\n3. R − r < d < R + r: Lồng vào nhau → CẮT NHAU (2 điểm chung).\n4. d = R − r: Quả nhỏ chạm thành trong quả lớn → TIẾP XÚC TRONG (1 điểm chung).\n5. d < R − r: Chui tọt hẳn vào trong → ĐỰNG NHAU (0 điểm chung; nếu d = 0 gọi là ĐỒNG TÂM)!'
      },
      cheatTag: 'Lý thuyết Bài 17',
      cheatSummary: `
        Đặt <b>d = OO'</b>, với bán kính <b>R ≥ r</b>. Tính ngay <b>R − r</b> và <b>R + r</b>:<br/>
        • <b>d &gt; R + r</b>: Ngoài nhau (0 điểm chung)<br/>
        • <b>d = R + r</b>: Tiếp xúc ngoài (1 điểm chung)<br/>
        • <b>R − r &lt; d &lt; R + r</b>: Cắt nhau (2 điểm chung)<br/>
        • <b>d = R − r</b>: Tiếp xúc trong (1 điểm chung)<br/>
        • <b>d &lt; R − r</b>: Đựng nhau (0 điểm chung; d = 0 là đồng tâm)
      `,
      interactiveLab: 'two-circles-lab',
      motionSteps: [
        {
          badge: 'Bước 1 / 5 • Ngoài nhau (d > R + r)',
          heading: 'Hai tâm cách nhau XA hơn tổng 2 bán kính ⇒ Ngoài nhau!',
          math: "OO' > R + r  (0 điểm chung)",
          explain: 'Ví dụ R = 5, r = 3 ⇒ Tổng R + r = 8. Nếu OO\' = 10 (> 8) thì hai đường tròn nằm tách biệt hẳn ngoài nhau!',
          why: 'Thử kéo thanh trượt ở Phòng thí nghiệm bên dưới để nhìn 2 đường tròn di chuyển mượt mà nhé!',
          visual: () => MotionSVG.twoCircles('outside')
        },
        {
          badge: 'Bước 2 / 5 • Tiếp xúc ngoài (d = R + r)',
          heading: 'Khoảng cách 2 tâm bằng ĐÚNG TỔNG 2 bán kính ⇒ Tiếp xúc ngoài!',
          math: "OO' = R + r  (1 điểm chung — Tiếp điểm nằm GIỮA O và O')",
          explain: 'Ví dụ R = 5, r = 3 và OO\' = 8 (= 5 + 3). Hai đường tròn chạm nhau bên ngoài tại đúng 1 tiếp điểm thẳng hàng với O và O\'!',
          why: 'Cực kỳ dễ nhớ: Tiếp xúc NGOÀI thì CỘNG (+), Tiếp xúc TRONG thì TRỪ (−)!',
          visual: () => MotionSVG.twoCircles('tangent-out')
        },
        {
          badge: 'Bước 3 / 5 • Cắt nhau (R − r < d < R + r)',
          heading: 'OO\' kẹp ở GIỮA Hiệu (R − r) và Tổng (R + r) ⇒ Cắt nhau tại 2 điểm!',
          math: "R − r < OO' < R + r  (2 điểm chung A, B)",
          explain: 'Ví dụ R = 5, r = 3 ⇒ Hiệu = 2, Tổng = 8. Bất kỳ OO\' nào nằm giữa 2 và 8 (như 4, 5, 6, 7) thì hai đường tròn CẮT NHAU! Đặc biệt: đường nối tâm OO\' là đường trung trực của dây chung AB (vuông góc tại trung điểm AB).',
          why: 'Tính chất OO\' ⊥ AB tại trung điểm H của AB dùng để tính dây chung AB bằng Pythagore siêu dễ!',
          visual: () => MotionSVG.twoCircles('intersect')
        },
        {
          badge: 'Bước 4 / 5 • Tiếp xúc trong (d = R − r)',
          heading: 'Khoảng cách 2 tâm bằng ĐÚNG HIỆU 2 bán kính ⇒ Tiếp xúc trong!',
          math: "OO' = R − r  (1 điểm chung, R > r)",
          explain: 'Ví dụ R = 5, r = 3 và OO\' = 2 (= 5 − 3). Đường tròn nhỏ nằm bên trong và chạm nhẹ thành trong đường tròn lớn tại 1 điểm!',
          why: 'Nhớ: Tiếp xúc NGOÀI = R + r; Tiếp xúc TRONG = R − r!',
          visual: () => MotionSVG.twoCircles('tangent-in')
        },
        {
          badge: 'Bước 5 / 5 • Đựng nhau (d < R − r)',
          heading: 'OO\' nhỏ hơn cả Hiệu (R − r) ⇒ Đường tròn lớn ĐỰNG đường tròn nhỏ!',
          math: "OO' < R − r  (0 điểm chung; nếu OO' = 0 thì gọi là Đồng tâm)",
          explain: 'Ví dụ R = 5, r = 3 (Hiệu = 2) mà OO\' = 1 (< 2) thì đường tròn nhỏ nằm lọt thỏm bên trong đường tròn lớn, không chạm vào nhau!',
          why: 'Chỉ cần tính 2 số R − r và R + r rồi so sánh OO\' với 2 số đó là xong MỌI bài Bài 17!',
          visual: () => MotionSVG.twoCircles('inside')
        }
      ]
    },
    {
      id: 'b17-type-1',
      group: 'Bài 17 (SGK tr.104–107): Hai đường tròn',
      kind: 'ex-type',
      icon: '🎯',
      title: 'Dạng 17.1: Xác định vị trí tương đối của hai đường tròn khi biết R, r, OO\'',
      shortTitle: 'Dạng 17.1: Nhận biết vị trí 2 đường tròn',
      desc: 'Dạng bài 100% có trong đề kiểm tra Học kì 1! Tính R + r và R − r rồi so sánh với OO\' trong 5 giây ăn trọn điểm!',
      cheatTag: 'Công thức Dạng 17.1',
      cheatSummary: `
        1. Chọn <b>R</b> là bán kính LỚN, <b>r</b> là bán kính NHỎ.<br/>
        2. Tính nháp 2 số: <b>Tổng = R + r</b> và <b>Hiệu = R − r</b>.<br/>
        3. So sánh <b>OO'</b> với 2 số đó để kết luận ngay 1 trong 5 vị trí!
      `,
      generalFormula: [
        'Bước 1: Đọc đề, gọi R là bán kính lớn hơn và r là bán kính nhỏ hơn (không quan trọng (O) hay (O\') lớn hơn!).',
        'Bước 2: Tính ngay 2 con số mốc: Hiệu (R − r) và Tổng (R + r).',
        'Bước 3: Đặt OO\' lên so sánh với 2 mốc đó → kết luận đúng tên vị trí tương đối!'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu (Hệ thống BT) • Bước 1 / 2',
          heading: 'Cho (O; 3 cm) và (O\'; 7 cm), biết OO\' = 4 cm. Xác định vị trí tương đối của hai đường tròn.',
          math: 'Bán kính lớn R = 7, nhỏ r = 3 ⇒ Hiệu: R − r = 4 | Tổng: R + r = 10',
          explain: 'Đề cố tình viết bán kính nhỏ (3 cm) đứng trước bán kính lớn (7 cm)! Em cứ lấy số lớn trừ số nhỏ: 7 − 3 = 4, và cộng lại: 7 + 3 = 10.',
          why: 'Luôn lấy số LỚN trừ số NHỎ để Hiệu không bị ra số âm!',
          visual: () => MotionSVG.twoCircles('tangent-in')
        },
        {
          badge: 'Bước 2 / 2 • So sánh OO\' = 4 với hai mốc 4 và 10',
          heading: 'Ta thấy OO\' = 4 = R − r ⇒ Hai đường tròn TIẾP XÚC TRONG!',
          math: "OO' = 4 cm = 7 − 3 = R − r  ⇒  Tiếp xúc trong!",
          explain: 'Vì OO\' bằng đúng Hiệu (R − r) nên kết luận ngay hai đường tròn TIẾP XÚC TRONG tại 1 điểm!',
          why: 'Nếu đề cho OO\' = 10 thì Tiếp xúc ngoài; nếu OO\' = 6 (giữa 4 và 10) thì Cắt nhau!',
          visual: () => MotionSVG.twoCircles('tangent-in')
        }
      ],
      lineByLine: [
        { math: 'Ta có bán kính lớn R = 7 cm, bán kính nhỏ r = 3 cm.', why: 'Sắp xếp R > r để tính hiệu R − r dương.' },
        { math: 'Tính R − r = 7 − 3 = 4 (cm).', why: 'Tìm mốc tiếp xúc trong.' },
        { math: "Vì OO' = 4 cm = R − r nên hai đường tròn (O) và (O') tiếp xúc trong.", why: 'So sánh OO\' với R − r và kết luận.' }
      ],
      exercises: [
        {
          id: 'ex-17-1-a',
          prompt: '(Hệ thống bài tập) Cho hai đường tròn (O; 7 cm) và (O\'; 2 cm) biết OO\' = 9 cm. Hai đường tròn này có vị trí tương đối là:',
          options: [
            { label: 'Tiếp xúc ngoài', value: 'tan-out' },
            { label: 'Tiếp xúc trong', value: 'tan-in' },
            { label: 'Cắt nhau', value: 'cut' },
            { label: 'Ngoài nhau', value: 'out' }
          ],
          answer: 'tan-out',
          hint: 'Tính Tổng R + r = 7 + 2 = 9 cm! Ta thấy OO\' = 9 = R + r!',
          explain: "Vì OO' = 9 cm = 7 + 2 = R + r nên hai đường tròn tiếp xúc ngoài."
        },
        {
          id: 'ex-17-1-b',
          prompt: '(Hệ thống bài tập) Cho (O; 4 cm) và (O\'; 7 cm), biết OO\' = 2 cm. Vị trí tương đối của hai đường tròn là:',
          options: [
            { label: 'Đựng nhau (không giao nhau)', value: 'in' },
            { label: 'Tiếp xúc trong', value: 'tan-in' },
            { label: 'Cắt nhau', value: 'cut' },
            { label: 'Ngoài nhau', value: 'out' }
          ],
          answer: 'in',
          hint: 'Lấy lớn trừ nhỏ: R − r = 7 − 4 = 3 cm. Mà OO\' = 2 cm < 3 cm (= R − r)!',
          explain: "Hiệu hai bán kính là R − r = 7 − 4 = 3 cm. Vì OO' = 2 cm < 3 cm nên đường tròn (O') đựng đường tròn (O)."
        }
      ]
    },
    {
      id: 'b17-type-2',
      group: 'Bài 17 (SGK tr.104–107): Hai đường tròn',
      kind: 'ex-type',
      icon: '🧮',
      title: 'Dạng 17.2: Tìm điều kiện của OO\' & Tính độ dài dây chung AB',
      shortTitle: 'Dạng 17.2: Điều kiện OO\' & Dây chung AB',
      desc: 'Giải bài toán ngược: Tìm điều kiện để 2 đường tròn cắt nhau, và tính độ dài đoạn nối tâm OO\' khi biết dây chung AB!',
      cheatTag: 'Công thức Dạng 17.2',
      cheatSummary: `
        • Để 2 đường tròn <b>cắt nhau</b>: <code>R − r &lt; OO' &lt; R + r</code>.<br/>
        • Hai đường tròn cắt nhau tại A, B có dây chung AB: Đường nối tâm <b>OO' ⊥ AB tại trung điểm H của AB</b> (<code>HA = AB/2</code>) ⇒ Dùng Pythagore trong 2 tam giác vuông <b>ΔOHA</b> và <b>ΔO'HA</b>!
      `,
      generalFormula: [
        'Bước 1 (Bài tìm điều kiện): Viết đúng hệ thức tương ứng (vd cắt nhau: R − r < OO\' < R + r) rồi thay số R, r vào.',
        'Bước 2 (Bài dây chung AB): Gọi H là giao điểm của OO\' và AB ⇒ OO\' ⊥ AB tại trung điểm H (HA = AB / 2).',
        'Bước 3: Dùng Pythagore tính OH trong ΔOHA và O\'H trong ΔO\'HA ⇒ OO\' = OH + O\'H (nếu O, O\' nằm khác phía đối với AB).'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu (Hệ thống BT) • Bước 1 / 2',
          heading: 'Cho (O; 5 cm) và (O\'; 5 cm) cắt nhau tại A, B có dây chung AB = 6 cm (O, O\' nằm khác phía đối với AB). Tính OO\'.',
          math: "Gọi H = OO' ∩ AB ⇒ OO' ⊥ AB và HA = AB / 2 = 3 cm",
          explain: 'Vì đường nối tâm OO\' luôn là đường trung trực của dây chung AB nên OO\' vuông góc AB tại trung điểm H ⇒ HA = 6 / 2 = 3 cm!',
          why: 'Lại là bí kíp cũ từ Bài 14: Chia đôi dây AB rồi đưa vào tam giác vuông OHA!',
          visual: () => MotionSVG.twoCircles('intersect')
        },
        {
          badge: 'Bước 2 / 2 • Dùng Pythagore tìm OH, O\'H rồi cộng lại',
          heading: 'OH = √(5² − 3²) = 4 cm; O\'H = 4 cm ⇒ OO\' = 4 + 4 = 8 cm',
          math: "OH = O'H = √(5² − 3²) = 4 (cm)  ⇒  OO' = 4 + 4 = 8 (cm)",
          explain: 'Trong ΔOHA vuông tại H: OH = √(5² − 3²) = 4 cm. Tương tự O\'H = 4 cm. Vì O và O\' ở hai bên dây AB nên OO\' = OH + O\'H = 4 + 4 = 8 cm!',
          why: 'Kiểm tra lại: 0 < 8 < 10 (5−5 < 8 < 5+5) → Khớp hoàn hảo điều kiện cắt nhau!',
          visual: () => MotionSVG.twoCircles('intersect')
        }
      ],
      lineByLine: [
        { math: "Gọi H là giao điểm của OO' và dây chung AB ⇒ OO' ⊥ AB tại H và HA = AB / 2 = 3 (cm).", why: 'Đường nối tâm là đường trung trực của dây chung.' },
        { math: 'Xét ΔOHA vuông tại H: OH = √(OA² − HA²) = √(5² − 3²) = 4 (cm).', why: 'Dùng Pythagore tính OH.' },
        { math: "Tương tự O'H = 4 (cm) ⇒ OO' = OH + O'H = 4 + 4 = 8 (cm).", why: 'Vì O và O\' nằm khác phía với AB nên cộng hai đoạn lại.' }
      ],
      exercises: [
        {
          id: 'ex-17-2-a',
          prompt: '(Hệ thống bài tập) Cho hai đường tròn (O; 6 cm) và (O\'; 5 cm). Điều kiện của khoảng cách d = OO\' để hai đường tròn CẮT NHAU là:',
          options: [
            { label: '1 cm < d < 11 cm', value: '1-11' },
            { label: 'd = 11 cm', value: '11' },
            { label: 'd > 11 cm', value: 'gt11' },
            { label: 'd = 1 cm', value: '1' }
          ],
          answer: '1-11',
          hint: 'Cắt nhau khi Hiệu < d < Tổng! Tính Hiệu = 6 − 5 = 1 và Tổng = 6 + 5 = 11!',
          explain: 'Hai đường tròn cắt nhau ⇔ R − r < d < R + r ⇔ 6 − 5 < d < 6 + 5 ⇔ 1 < d < 11 (cm).'
        },
        {
          id: 'ex-17-2-b',
          prompt: '(Hệ thống bài tập) Hai đường tròn (O; 10 cm) và (O\'; 10 cm) cắt nhau tại A, B (O, O\' khác phía với AB) có dây chung AB = 12 cm. Tính độ dài đoạn nối tâm OO\'?',
          options: [
            { label: '16 cm', value: '16' },
            { label: '8 cm', value: '8' },
            { label: '12 cm', value: '12' },
            { label: '20 cm', value: '20' }
          ],
          answer: '16',
          hint: 'Chia đôi dây chung: HA = 12 / 2 = 6 cm. Tính OH = √(10² − 6²) = 8 cm. Tương tự O\'H = 8 cm ⇒ OO\' = 8 + 8!',
          explain: "HA = 12/2 = 6 cm ⇒ OH = O'H = √(10² − 6²) = 8 cm ⇒ OO' = 8 + 8 = 16 (cm)."
        }
      ]
    }
  ]
};
