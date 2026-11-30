// BÀI TẬP TỰ LUẬN TỪNG DÒNG TUẦN TỰ (SCAFFOLDING GIẢM DẦN: NHIỀU → ÍT → KHÔNG) — CHƯƠNG V (BÀI 13 → BÀI 17)

window.SCAFFOLD_ESSAYS = window.SCAFFOLD_ESSAYS || {};

Object.assign(window.SCAFFOLD_ESSAYS, {
  // =========================================================================
  // BÀI 13 — DẠNG 13.1: VỊ TRÍ ĐIỂM SO VỚI ĐƯỜNG TRÒN
  // =========================================================================
  'b13-type-1': [
    {
      id: 'es-13-1-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Xét vị trí điểm A(3; 4) với (O; 6)',
      prompt: 'Trên hệ trục Oxy, cho đường tròn tâm O(0; 0) bán kính R = 6 và điểm A(3; 4). Xác định vị trí điểm A:',
      steps: [
        {
          label: 'Dòng 1: Tính khoảng cách OA = √(x² + y²) = √(3² + 4²)',
          scaffold: '💡 Gợi ý nhiều: Dùng Pythagore tính OA = √(3² + 4²). Bấm máy tính theo hướng dẫn dưới đây!',
          prefix: 'OA =',
          suffix: '',
          accepts: ['5'],
          hint: 'OA = √(9 + 16) = √25 = 5.',
          casio: cGuide(['√', '3', 'x²', '+', '4', 'x²', '='], 'Bấm √(3² + 4²) = ra ngay 5!')
        },
        {
          label: 'Dòng 2: So sánh OA với R = 6 (điền dấu <, > hoặc =)',
          scaffold: '💡 Gợi ý nhiều: OA = 5 còn R = 6. Vậy 5 ... 6?',
          prefix: 'OA',
          suffix: 'R',
          accepts: ['<'],
          hint: '5 < 6 nên OA < R.'
        },
        {
          label: 'Dòng 3: Kết luận điểm A nằm "trong", "trên" hay "ngoài" đường tròn?',
          scaffold: '💡 Gợi ý nhiều: Vì OA < R (gần tâm hơn bán kính) ⇒ nằm BÊN TRONG!',
          prefix: 'Điểm A nằm bên',
          suffix: 'đường tròn',
          accepts: ['trong'],
          hint: 'Gõ chữ: trong'
        }
      ]
    },
    {
      id: 'es-13-1-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Đề cho ĐƯỜNG KÍNH d = 12 cm, OM = 6 cm',
      prompt: 'Cho đường tròn (O) có ĐƯỜNG KÍNH bằng 12 cm và điểm M có OM = 6 cm. Xác định vị trí điểm M:',
      steps: [
        {
          label: 'Dòng 1: Tính bán kính R từ đường kính d = 12 cm',
          scaffold: '💡 Nhắc nhẹ: R = đường kính / 2.',
          prefix: 'R =',
          suffix: 'cm',
          accepts: ['6'],
          hint: 'R = 12 / 2 = 6 cm.',
          casio: cGuide(['12', '÷', '2', '='], 'Ra 6.')
        },
        {
          label: 'Dòng 2: Kết luận điểm M nằm "trong", "trên" hay "ngoài" đường tròn?',
          scaffold: '💡 Nhắc nhẹ: So sánh OM = 6 cm với R = 6 cm.',
          prefix: 'Điểm M nằm',
          suffix: 'đường tròn',
          accepts: ['trên', 'tren'],
          hint: 'Vì OM = R (= 6 cm) nên M nằm TRÊN đường tròn.'
        }
      ]
    },
    {
      id: 'es-13-1-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Xét điểm B(6; 8) với (O; 9)',
      prompt: 'Cho đường tròn (O(0; 0); R = 9) và điểm B(6; 8). Tự tính OB và kết luận vị trí điểm B:',
      steps: [
        {
          label: 'Dòng 1: Tính độ dài OB',
          scaffold: '',
          prefix: 'OB =',
          suffix: '',
          accepts: ['10'],
          hint: 'OB = √(6² + 8²) = √100 = 10.',
          casio: cGuide(['√', '6', 'x²', '+', '8', 'x²', '='], 'Ra 10.')
        },
        {
          label: 'Dòng 2: Kết luận điểm B nằm "trong", "trên" hay "ngoài"?',
          scaffold: '',
          prefix: 'Điểm B nằm',
          suffix: 'đường tròn',
          accepts: ['ngoài', 'ngoai'],
          hint: 'Vì OB = 10 > 9 (= R) nên B nằm NGOÀI đường tròn.'
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 13 — DẠNG 13.2: 3–4 ĐIỂM CÙNG THUỘC ĐƯỜNG TRÒN & TÌM BÁN KÍNH
  // =========================================================================
  'b13-type-2': [
    {
      id: 'es-13-2-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tìm bán kính đường tròn đi qua 3 đỉnh Δ vuông',
      prompt: 'Cho ΔABC vuông tại A có AB = 5 cm, AC = 12 cm. Tính bán kính R của đường tròn đi qua A, B, C:',
      steps: [
        {
          label: 'Dòng 1: Đề hỏi bán kính R = BC / 2 → Chưa biết cạnh huyền BC ⇒ Dùng Pythagore tìm BC',
          scaffold: '💡 Gợi ý nhiều: Ta có R = BC / 2 mà đề chưa cho BC! Do ΔABC vuông tại A đã biết 2 cạnh góc vuông (AB, AC) nên dùng Pythagore: BC² = AB² + AC². Do đề cho AB = 5 cm và AC = 12 cm, thay vào ta có: BC = √(5² + 12²):',
          prefix: 'Do AB = 5, AC = 12 ⇒ BC = √(5² + 12²) =',
          suffix: 'cm',
          accepts: ['13'],
          hint: 'BC = √(25 + 144) = √169 = 13 cm.',
          casio: cGuide(['√', '5', 'x²', '+', '12', 'x²', '='], 'Ra ngay 13!')
        },
        {
          label: 'Dòng 2: Quay lại công thức R = BC / 2 và thay BC = 13 vừa tính',
          scaffold: '💡 Gợi ý nhiều: Do ở Dòng 1 vừa tính BC = 13 cm, thay vào R = BC / 2 = 13 / 2:',
          prefix: 'Do BC = 13 ⇒ R = 13 / 2 =',
          suffix: 'cm',
          accepts: ['6.5', '6,5', '13/2'],
          hint: '13 / 2 = 6,5 cm.',
          casio: cGuide(['13', '÷', '2', '=', 'S⇔D'], 'Bấm S⇔D để đổi 13/2 sang 6.5!')
        }
      ]
    },
    {
      id: 'es-13-2-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tìm bán kính đường tròn đi qua 4 đỉnh hình chữ nhật',
      prompt: 'Cho hình chữ nhật ABCD có AB = 8 cm, BC = 15 cm. Tính đường chéo AC và bán kính R:',
      steps: [
        {
          label: 'Dòng 1: Tính đường chéo AC (Pythagore trong ΔABC vuông tại B)',
          scaffold: '💡 Nhắc nhẹ: AC = √(AB² + BC²).',
          prefix: 'AC =',
          suffix: 'cm',
          accepts: ['17'],
          hint: 'AC = √(8² + 15²) = √289 = 17 cm.',
          casio: cGuide(['√', '8', 'x²', '+', '15', 'x²', '='], 'Ra 17.')
        },
        {
          label: 'Dòng 2: Suy ra bán kính R = AC / 2',
          scaffold: '💡 Nhắc nhẹ: Chia đôi đường chéo AC.',
          prefix: 'R =',
          suffix: 'cm',
          accepts: ['8.5', '8,5', '17/2'],
          hint: '17 / 2 = 8,5 cm.',
          casio: cGuide(['17', '÷', '2', '=', 'S⇔D'], 'Ra 8.5.')
        }
      ]
    },
    {
      id: 'es-13-2-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Đường tròn qua 4 đỉnh hình vuông cạnh 4 cm',
      prompt: 'Cho hình vuông ABCD cạnh 4 cm. Tự tính đường chéo AC và bán kính R đường tròn đi qua 4 đỉnh:',
      steps: [
        {
          label: 'Dòng 1: Tính đường chéo AC (dạng căn)',
          scaffold: '',
          prefix: 'AC =',
          suffix: 'cm',
          accepts: ['4√2'],
          hint: 'AC = √(4² + 4²) = √32 = 4√2 cm.',
          casio: cGuide(['√', '4', 'x²', '+', '4', 'x²', '='], 'Casio tự rút gọn thành 4√2!')
        },
        {
          label: 'Dòng 2: Tính bán kính R',
          scaffold: '',
          prefix: 'R =',
          suffix: 'cm',
          accepts: ['2√2'],
          hint: 'R = 4√2 / 2 = 2√2 cm.',
          casio: cGuide(['4', '√', '2', '÷', '2', '='], 'Ra ngay 2√2!')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 14 — DẠNG 14.1: DÂY CUNG & KHOẢNG CÁCH OH
  // =========================================================================
  'b14-type-1': [
    {
      id: 'es-14-1-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính khoảng cách từ tâm O đến dây AB',
      prompt: 'Cho đường tròn (O; 10 cm) và dây AB = 12 cm. Kẻ OH ⊥ AB tại H. Tính khoảng cách OH theo từng bước suy luận:',
      steps: [
        {
          label: 'Dòng 1: Đề hỏi OH → Xét ΔOHA vuông tại H có OA = R = 10 (đề cho), CHƯA BIẾT cạnh HA ⇒ Tính HA = AB / 2',
          scaffold: '💡 Gợi ý nhiều: Muốn tính OH bằng Pythagore trong ΔOHA vuông tại H, ta cần biết OA và HA. Đề đã cho OA = R = 10 cm, chưa cho HA. Do OH ⊥ AB nên H là trung điểm AB ⇒ HA = AB / 2. Do đề bài cho AB = 12 cm, thay vào ta có:',
          prefix: 'Do AB = 12 ⇒ HA = AB / 2 = 12 / 2 =',
          suffix: 'cm',
          accepts: ['6'],
          hint: '12 chia 2 bằng 6 cm.'
        },
        {
          label: 'Dòng 2: Đã biết 2 cạnh của ΔOHA vuông tại H (OA = 10, HA = 6) → Dùng Pythagore tìm OH',
          scaffold: '💡 Gợi ý nhiều: Công thức Pythagore: OA² = OH² + HA² ⇒ OH² = OA² − HA². Do đề cho OA = 10 cm và ở Dòng 1 vừa tính HA = 6 cm, thay vào ta có: OH = √(10² − 6²):',
          prefix: 'Do OA = 10, HA = 6 ⇒ OH = √(10² − 6²) =',
          suffix: 'cm',
          accepts: ['8'],
          hint: 'OH = √(100 − 36) = √64 = 8 cm.',
          casio: cGuide(['√', '10', 'x²', '−', '6', 'x²', '='], 'Ra ngay 8 cm!')
        }
      ]
    },
    {
      id: 'es-14-1-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Biết R và OH, tính ĐỘ DÀI CẢ DÂY CD',
      prompt: 'Cho (O; 13 cm), khoảng cách từ tâm O đến dây CD là OH = 5 cm. Tính HC và cả dây CD:',
      steps: [
        {
          label: 'Dòng 1: Tính nửa dây HC bằng Pythagore',
          scaffold: '💡 Nhắc nhẹ: HC = √(R² − OH²).',
          prefix: 'HC =',
          suffix: 'cm',
          accepts: ['12'],
          hint: 'HC = √(13² − 5²) = √144 = 12 cm.',
          casio: cGuide(['√', '13', 'x²', '−', '5', 'x²', '='], 'Ra 12.')
        },
        {
          label: 'Dòng 2: Nhân đôi để ra cả dây CD = 2 · HC',
          scaffold: '💡 Nhắc nhẹ: Nhớ nhân 2 vì H là trung điểm CD!',
          prefix: 'CD =',
          suffix: 'cm',
          accepts: ['24'],
          hint: 'CD = 2 × 12 = 24 cm.'
        }
      ]
    },
    {
      id: 'es-14-1-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Biết dây AB và OH, tìm bán kính R',
      prompt: 'Cho đường tròn (O), dây AB = 16 cm, khoảng cách từ tâm O đến AB là OH = 6 cm. Tự tìm HA và R:',
      steps: [
        {
          label: 'Dòng 1: Tính nửa dây HA',
          scaffold: '',
          prefix: 'HA =',
          suffix: 'cm',
          accepts: ['8'],
          hint: 'HA = 16 / 2 = 8 cm.'
        },
        {
          label: 'Dòng 2: Tính bán kính R = OA',
          scaffold: '',
          prefix: 'R =',
          suffix: 'cm',
          accepts: ['10'],
          hint: 'R là cạnh huyền ΔOHA nên R = √(OH² + HA²) = √(6² + 8²) = 10 cm!',
          casio: cGuide(['√', '6', 'x²', '+', '8', 'x²', '='], 'Tìm cạnh huyền R nên dùng dấu CỘNG (+) → ra 10!')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 14 — DẠNG 14.2: GÓC Ở TÂM & SỐ ĐO CUNG
  // =========================================================================
  'b14-type-2': [
    {
      id: 'es-14-2-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính cung nhỏ & cung lớn khi biết góc ở tâm',
      prompt: 'Cho đường tròn (O) có góc ở tâm ∠AOB = 80°. Tính số đo cung nhỏ AB và cung lớn AB:',
      steps: [
        {
          label: 'Dòng 1: Số đo cung nhỏ AB bằng góc ở tâm ∠AOB',
          scaffold: '💡 Gợi ý nhiều: sđ cung nhỏ AB = ∠AOB = 80°.',
          prefix: 'sđ cung nhỏ AB =',
          suffix: '°',
          accepts: ['80', '80°'],
          hint: 'Bằng đúng góc ở tâm 80°.'
        },
        {
          label: 'Dòng 2: Tính số đo cung lớn AB = 360° − cung nhỏ',
          scaffold: '💡 Gợi ý nhiều: Lấy 360° − 80° = ?',
          prefix: 'sđ cung lớn AB =',
          suffix: '°',
          accepts: ['280', '280°'],
          hint: '360 − 80 = 280°.',
          casio: cGuide(['360', '−', '80', '='], 'Ra 280°.')
        }
      ]
    },
    {
      id: 'es-14-2-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Biết cung lớn, tìm ngược góc ở tâm',
      prompt: 'Cho đường tròn (O) có sđ cung lớn MN = 250°. Tính sđ cung nhỏ MN và góc ở tâm ∠MON:',
      steps: [
        {
          label: 'Dòng 1: Tính sđ cung nhỏ MN = 360° − cung lớn',
          scaffold: '💡 Nhắc nhẹ: 360° − 250°.',
          prefix: 'sđ cung nhỏ MN =',
          suffix: '°',
          accepts: ['110', '110°'],
          hint: '360 − 250 = 110°.',
          casio: cGuide(['360', '−', '250', '='], 'Ra 110°.')
        },
        {
          label: 'Dòng 2: Suy ra góc ở tâm ∠MON',
          scaffold: '💡 Nhắc nhẹ: Góc ở tâm bằng số đo cung nhỏ chắn nó.',
          prefix: '∠MON =',
          suffix: '°',
          accepts: ['110', '110°'],
          hint: '∠MON = 110°.'
        }
      ]
    },
    {
      id: 'es-14-2-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Dây AB = R',
      prompt: 'Cho đường tròn (O; R) có dây AB = R. Tự tính ∠AOB và sđ cung lớn AB:',
      steps: [
        {
          label: 'Dòng 1: Tính góc ở tâm ∠AOB',
          scaffold: '',
          prefix: '∠AOB =',
          suffix: '°',
          accepts: ['60', '60°'],
          hint: 'OA = OB = AB = R ⇒ ΔOAB đều ⇒ ∠AOB = 60°.'
        },
        {
          label: 'Dòng 2: Tính sđ cung lớn AB',
          scaffold: '',
          prefix: 'sđ cung lớn AB =',
          suffix: '°',
          accepts: ['300', '300°'],
          hint: '360° − 60° = 300°.'
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 15 — DẠNG 15.1: CHU VI & ĐỘ DÀI CUNG TRÒN
  // =========================================================================
  'b15-type-1': [
    {
      id: 'es-15-1-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính độ dài cung 120° của (O; 3 cm)',
      prompt: 'Tính độ dài cung tròn n = 120° của đường tròn bán kính R = 3 cm (giữ nguyên chữ π):',
      steps: [
        {
          label: 'Dòng 1: Rút gọn phân số n / 180 = 120 / 180',
          scaffold: '💡 Gợi ý nhiều: Chia cả tử và mẫu của 120/180 cho 60 (hoặc bấm Casio)!',
          prefix: '120 / 180 =',
          suffix: '',
          accepts: ['2/3'],
          hint: '120 / 180 = 2/3.',
          casio: cGuide(['120', 'a/b', '180', '='], 'Máy tự rút gọn 120/180 thành 2/3!')
        },
        {
          label: 'Dòng 2: Nhân với π · R = π · 3 để ra độ dài cung l',
          scaffold: '💡 Gợi ý nhiều: l = (2/3) · π · 3. Số 3 trên và 3 dưới triệt tiêu nhau!',
          prefix: 'l =',
          suffix: 'cm (bấm nút π bên dưới)',
          accepts: ['2π', '2pi'],
          hint: '(2/3) · 3π = 2π cm.',
          casio: cGuide(['120', 'a/b', '180', '×', 'SHIFT', '×10ˣ', '×', '3', '='], 'Phím [SHIFT] + [×10ˣ] gõ chữ π trên Casio → hiện ngay 2π!')
        }
      ]
    },
    {
      id: 'es-15-1-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tính độ dài cung 60° của (O; 9 cm)',
      prompt: 'Tính độ dài cung 60° của đường tròn bán kính R = 9 cm (giữ nguyên π):',
      steps: [
        {
          label: 'Dòng 1: Tính độ dài cung l = (n/180)·πR',
          scaffold: '💡 Nhắc nhẹ: 60/180 = 1/3, nhân với 9π.',
          prefix: 'l =',
          suffix: 'cm',
          accepts: ['3π', '3pi'],
          hint: '(60/180) · 9π = (1/3) · 9π = 3π cm.',
          casio: cGuide(['60', 'a/b', '180', '×', '9', '×', 'SHIFT', '×10ˣ', '='], 'Ra ngay 3π!')
        }
      ]
    },
    {
      id: 'es-15-1-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tính chu vi & nửa cung tròn bán kính 5 cm',
      prompt: 'Cho đường tròn bán kính R = 5 cm. Tự tính chu vi C và độ dài cung 180° (giữ nguyên π):',
      steps: [
        {
          label: 'Dòng 1: Tính chu vi C = 2πR',
          scaffold: '',
          prefix: 'C =',
          suffix: 'cm',
          accepts: ['10π', '10pi'],
          hint: 'C = 2 · π · 5 = 10π cm.'
        },
        {
          label: 'Dòng 2: Tính độ dài cung 180°',
          scaffold: '',
          prefix: 'l =',
          suffix: 'cm',
          accepts: ['5π', '5pi'],
          hint: 'l = (180/180) · π · 5 = 5π cm (đúng bằng nửa chu vi!).'
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 15 — DẠNG 15.2: DIỆN TÍCH HÌNH QUẠT TRÒN
  // =========================================================================
  'b15-type-2': [
    {
      id: 'es-15-2-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính diện tích quạt 90°, R = 4 cm',
      prompt: 'Tính diện tích hình quạt tròn góc n = 90°, bán kính R = 4 cm (giữ nguyên π):',
      steps: [
        {
          label: 'Dòng 1: Tính bình phương bán kính R²',
          scaffold: '💡 Gợi ý nhiều: Công thức diện tích quạt là S = (n/360)·πR². Tính R² = 4² trước!',
          prefix: 'R² = 4² =',
          suffix: '',
          accepts: ['16'],
          hint: '4 × 4 = 16.'
        },
        {
          label: 'Dòng 2: Thay vào S = (90 / 360) · π · 16',
          scaffold: '💡 Gợi ý nhiều: 90/360 rút gọn bằng 1/4. Lấy 1/4 nhân 16π!',
          prefix: 'S =',
          suffix: 'cm²',
          accepts: ['4π', '4pi'],
          hint: '(1/4) · 16π = 4π cm².',
          casio: cGuide(['90', 'a/b', '360', '×', 'SHIFT', '×10ˣ', '×', '4', 'x²', '='], 'Casio hiển thị ngay 4π!')
        }
      ]
    },
    {
      id: 'es-15-2-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tính diện tích quạt 120°, R = 6 cm',
      prompt: 'Tính diện tích hình quạt tròn góc 120°, bán kính R = 6 cm (giữ nguyên π):',
      steps: [
        {
          label: 'Dòng 1: Tính S = (120 / 360) · π · 6²',
          scaffold: '💡 Nhắc nhẹ: 120/360 = 1/3 và 6² = 36.',
          prefix: 'S =',
          suffix: 'cm²',
          accepts: ['12π', '12pi'],
          hint: '(1/3) · 36π = 12π cm².',
          casio: cGuide(['120', 'a/b', '360', '×', '6', 'x²', '×', 'SHIFT', '×10ˣ', '='], 'Ra ngay 12π!')
        }
      ]
    },
    {
      id: 'es-15-2-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tính diện tích quạt biết cung l = 8 cm, R = 5 cm',
      prompt: 'Một hình quạt tròn có bán kính R = 5 cm và độ dài cung l = 8 cm. Tự tính diện tích S:',
      steps: [
        {
          label: 'Dòng 1: Tính diện tích hình quạt S',
          scaffold: '',
          prefix: 'S =',
          suffix: 'cm²',
          accepts: ['20'],
          hint: 'Áp dụng công thức S = (l · R) / 2 = (8 · 5) / 2 = 20 cm².',
          casio: cGuide(['8', '×', '5', '÷', '2', '='], 'Ra 20 cm².')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 15 — DẠNG 15.3: DIỆN TÍCH HÌNH VÀNH KHUYÊN
  // =========================================================================
  'b15-type-3': [
    {
      id: 'es-15-3-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Hình vành khuyên R = 5 cm, r = 2 cm',
      prompt: 'Tính diện tích hình vành khuyên giới hạn bởi (O; 5 cm) và (O; 2 cm) theo từng bước:',
      steps: [
        {
          label: 'Dòng 1: Tính hiệu hai bình phương R² − r² = 5² − 2²',
          scaffold: '💡 Gợi ý nhiều: Tính 5² = 25 và 2² = 4 riêng rồi trừ nhau (KHÔNG tính (5 − 2)² nhé!).',
          prefix: 'R² − r² =',
          suffix: '',
          accepts: ['21'],
          hint: '25 − 4 = 21.',
          casio: cGuide(['5', 'x²', '−', '2', 'x²', '='], 'Ra ngay 21!')
        },
        {
          label: 'Dòng 2: Nhân thêm π để ra diện tích hình vành khuyên S = π(R² − r²)',
          scaffold: '💡 Gợi ý nhiều: Ghép số 21 vừa tìm với π!',
          prefix: 'S =',
          suffix: 'cm²',
          accepts: ['21π', '21pi'],
          hint: 'S = 21π cm².'
        }
      ]
    },
    {
      id: 'es-15-3-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Hình vành khuyên R = 8 cm, r = 6 cm',
      prompt: 'Tính diện tích hình vành khuyên với R = 8 cm, r = 6 cm (giữ nguyên π):',
      steps: [
        {
          label: 'Dòng 1: Tính R² − r²',
          scaffold: '💡 Nhắc nhẹ: 8² − 6².',
          prefix: 'R² − r² =',
          suffix: '',
          accepts: ['28'],
          hint: '64 − 36 = 28.',
          casio: cGuide(['8', 'x²', '−', '6', 'x²', '='], 'Ra 28.')
        },
        {
          label: 'Dòng 2: Kết luận diện tích S',
          scaffold: '💡 Nhắc nhẹ: Nhân với π.',
          prefix: 'S =',
          suffix: 'cm²',
          accepts: ['28π', '28pi'],
          hint: 'S = 28π cm².'
        }
      ]
    },
    {
      id: 'es-15-3-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Đường đi tròn quanh bồn hoa',
      prompt: 'Bồn hoa hình tròn bán kính r = 3 m, bao quanh là lối đi tạo thành hình tròn lớn bán kính R = 4 m. Tính diện tích lối đi (giữ nguyên π):',
      steps: [
        {
          label: 'Dòng 1: Tính diện tích lối đi hình vành khuyên',
          scaffold: '',
          prefix: 'S =',
          suffix: 'm²',
          accepts: ['7π', '7pi'],
          hint: 'S = π(4² − 3²) = π(16 − 9) = 7π m².',
          casio: cGuide(['(', '4', 'x²', '−', '3', 'x²', ')', '×', 'SHIFT', '×10ˣ', '='], 'Ra ngay 7π!')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 16 — DẠNG 16.1: VỊ TRÍ TƯƠNG ĐỐI ĐƯỜNG THẲNG & ĐƯỜNG TRÒN
  // =========================================================================
  'b16-type-1': [
    {
      id: 'es-16-1-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): So sánh d = 4 cm và R = 7 cm',
      prompt: 'Cho (O; 7 cm) và đường thẳng a cách O một khoảng d = 4 cm. Xác định số điểm chung:',
      steps: [
        {
          label: 'Dòng 1: Điền dấu so sánh (<, > hoặc =) giữa d và R',
          scaffold: '💡 Gợi ý nhiều: d = 4, R = 7 ⇒ 4 ... 7?',
          prefix: 'd',
          suffix: 'R',
          accepts: ['<'],
          hint: '4 < 7 nên d < R.'
        },
        {
          label: 'Dòng 2: Suy ra đường thẳng a và (O) có mấy điểm chung? (nhập số 0, 1 hoặc 2)',
          scaffold: '💡 Gợi ý nhiều: d < R là CẮT NHAU → có mấy điểm chung nhỉ?',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['2'],
          hint: 'Cắt nhau luôn có 2 điểm chung.'
        }
      ]
    },
    {
      id: 'es-16-1-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Đề cho ĐƯỜNG KÍNH = 10 cm, d = 5 cm',
      prompt: 'Cho (O) có đường kính 10 cm và đường thẳng a cách O là d = 5 cm. Tìm R và số điểm chung:',
      steps: [
        {
          label: 'Dòng 1: Tính bán kính R',
          scaffold: '💡 Nhắc nhẹ: Chia đôi đường kính.',
          prefix: 'R =',
          suffix: 'cm',
          accepts: ['5'],
          hint: 'R = 10 / 2 = 5 cm.'
        },
        {
          label: 'Dòng 2: Số điểm chung giữa a và (O)? (0, 1 hay 2)',
          scaffold: '💡 Nhắc nhẹ: d = 5 = R (Tiếp xúc!).',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['1'],
          hint: 'Tiếp xúc có đúng 1 điểm chung (tiếp điểm).'
        }
      ]
    },
    {
      id: 'es-16-1-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tọa độ A(3; −4) với trục Ox',
      prompt: 'Cho đường tròn tâm A(3; −4) bán kính R = 3. Tìm khoảng cách d từ A đến trục Ox và số điểm chung với Ox:',
      steps: [
        {
          label: 'Dòng 1: Tính khoảng cách d từ A(3; −4) đến trục Ox',
          scaffold: '',
          prefix: 'd =',
          suffix: '',
          accepts: ['4'],
          hint: 'Khoảng cách đến trục Ox là |y| = |−4| = 4!'
        },
        {
          label: 'Dòng 2: Số điểm chung với trục Ox? (0, 1 hay 2)',
          scaffold: '',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['0'],
          hint: 'Vì d = 4 > 3 (= R) nên không giao nhau → 0 điểm chung.'
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 16 — DẠNG 16.2: TIẾP TUYẾN & 2 TIẾP TUYẾN CẮT NHAU
  // =========================================================================
  'b16-type-2': [
    {
      id: 'es-16-2-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính 2 tiếp tuyến MA, MB',
      prompt: 'Cho (O; 5 cm), từ M có OM = 13 cm kẻ 2 tiếp tuyến MA, MB tới (O). Tính MA và MB theo từng dòng:',
      steps: [
        {
          label: 'Dòng 1: Đề hỏi MA → Do MA là tiếp tuyến tại A nên ΔOAM vuông tại A, đã biết 2 cạnh (OM, OA) → Dùng Pythagore',
          scaffold: '💡 Gợi ý nhiều: Viết công thức Pythagore (cạnh huyền là OM): OM² = OA² + MA² ⇒ MA² = OM² − OA². Do đề bài cho OM = 13 cm và bán kính OA = R = 5 cm, thay vào công thức ta có: MA = √(13² − 5²):',
          prefix: 'Do OM = 13, OA = 5 ⇒ MA = √(13² − 5²) =',
          suffix: 'cm',
          accepts: ['12'],
          hint: 'MA = √(169 − 25) = √144 = 12 cm.',
          casio: cGuide(['√', '13', 'x²', '−', '5', 'x²', '='], 'Ra ngay 12 cm!')
        },
        {
          label: 'Dòng 2: Suy ra độ dài tiếp tuyến MB nhờ tính chất 2 tiếp tuyến cắt nhau',
          scaffold: '💡 Gợi ý nhiều: Vì MA, MB là 2 tiếp tuyến cắt nhau tại M nên MB = MA. Do ở Dòng 1 vừa tính MA = 12 cm ⇒ MB = ?',
          prefix: 'Do MB = MA mà MA = 12 ⇒ MB =',
          suffix: 'cm',
          accepts: ['12'],
          hint: 'MB = MA = 12 cm.'
        }
      ]
    },
    {
      id: 'es-16-2-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tính góc ở tâm ∠AOB và góc ∠AOM',
      prompt: 'Hai tiếp tuyến MA, MB của (O) tạo nhau góc ∠AMB = 70°. Tính ∠AMO và ∠AOB:',
      steps: [
        {
          label: 'Dòng 1: Tính ∠AMO (MO là tia phân giác ∠AMB)',
          scaffold: '💡 Nhắc nhẹ: Chia đôi góc 70°.',
          prefix: '∠AMO =',
          suffix: '°',
          accepts: ['35', '35°'],
          hint: '70° / 2 = 35°.'
        },
        {
          label: 'Dòng 2: Tính góc ở tâm ∠AOB',
          scaffold: '💡 Nhắc nhẹ: ∠AOB + ∠AMB = 180°.',
          prefix: '∠AOB =',
          suffix: '°',
          accepts: ['110', '110°'],
          hint: '180° − 70° = 110°.'
        }
      ]
    },
    {
      id: 'es-16-2-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tìm OM khi biết R = 8 cm, MA = 15 cm',
      prompt: 'Từ M ngoài (O; 8 cm) kẻ tiếp tuyến MA = 15 cm. Tự tính khoảng cách OM:',
      steps: [
        {
          label: 'Dòng 1: Tính OM (cạnh huyền ΔOAM vuông tại A)',
          scaffold: '',
          prefix: 'OM =',
          suffix: 'cm',
          accepts: ['17'],
          hint: 'OM là cạnh huyền nên OM = √(8² + 15²) = √289 = 17 cm!',
          casio: cGuide(['√', '8', 'x²', '+', '15', 'x²', '='], 'Tìm cạnh huyền OM dùng dấu CỘNG (+) → ra 17!')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 17 — DẠNG 17.1: NHẬN BIẾT VỊ TRÍ 2 ĐƯỜNG TRÒN
  // =========================================================================
  'b17-type-1': [
    {
      id: 'es-17-1-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Xét (O; 8 cm) và (O\'; 5 cm) có OO\' = 10 cm',
      prompt: 'Tìm 2 mốc Hiệu, Tổng và kết luận số điểm chung của (O; 8 cm) và (O\'; 5 cm) khi OO\' = 10 cm:',
      steps: [
        {
          label: 'Dòng 1: Tính mốc Hiệu R − r',
          scaffold: '💡 Gợi ý nhiều: Lấy bán kính lớn trừ bán kính nhỏ: 8 − 5.',
          prefix: 'R − r =',
          suffix: 'cm',
          accepts: ['3'],
          hint: '8 − 5 = 3 cm.'
        },
        {
          label: 'Dòng 2: Tính mốc Tổng R + r',
          scaffold: '💡 Gợi ý nhiều: Cộng hai bán kính: 8 + 5.',
          prefix: 'R + r =',
          suffix: 'cm',
          accepts: ['13'],
          hint: '8 + 5 = 13 cm.'
        },
        {
          label: 'Dòng 3: Vì 3 < 10 < 13 nên hai đường tròn cắt nhau, có mấy điểm chung? (0, 1 hay 2)',
          scaffold: '💡 Gợi ý nhiều: OO\' nằm GIỮA Hiệu và Tổng ⇒ CẮT NHAU!',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['2'],
          hint: 'Cắt nhau có 2 điểm chung.'
        }
      ]
    },
    {
      id: 'es-17-1-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Xét (O; 4 cm) và (O\'; 9 cm) khi OO\' = 5 cm',
      prompt: 'Tính mốc Hiệu R − r và số điểm chung của (O; 4 cm) và (O\'; 9 cm) khi OO\' = 5 cm:',
      steps: [
        {
          label: 'Dòng 1: Tính R − r (nhớ lấy số LỚN trừ số NHỎ!)',
          scaffold: '💡 Nhắc nhẹ: R = 9, r = 4.',
          prefix: 'R − r =',
          suffix: 'cm',
          accepts: ['5'],
          hint: '9 − 4 = 5 cm.'
        },
        {
          label: 'Dòng 2: Vì OO\' = 5 = R − r (Tiếp xúc trong), số điểm chung là?',
          scaffold: '💡 Nhắc nhẹ: Tiếp xúc luôn có 1 điểm chung.',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['1'],
          hint: 'Tiếp xúc trong có 1 điểm chung.'
        }
      ]
    },
    {
      id: 'es-17-1-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Xét (O; 6 cm) và (O\'; 3 cm) khi OO\' = 12 cm',
      prompt: 'Tự tính Tổng R + r và số điểm chung của (O; 6 cm) và (O\'; 3 cm) biết OO\' = 12 cm:',
      steps: [
        {
          label: 'Dòng 1: Tính R + r',
          scaffold: '',
          prefix: 'R + r =',
          suffix: 'cm',
          accepts: ['9'],
          hint: '6 + 3 = 9 cm.'
        },
        {
          label: 'Dòng 2: Số điểm chung của hai đường tròn?',
          scaffold: '',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['0'],
          hint: 'Vì OO\' = 12 > 9 (= R + r) nên ngoài nhau → 0 điểm chung.'
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 17 — DẠNG 17.2: ĐIỀU KIỆN OO' & DÂY CHUNG AB
  // =========================================================================
  'b17-type-2': [
    {
      id: 'es-17-2-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính OO\' khi biết dây chung AB = 8 cm',
      prompt: 'Hai đường tròn (O; 5 cm) và (O\'; 5 cm) cắt nhau tại A, B (O, O\' khác phía với AB) có dây chung AB = 8 cm. Tính OO\':',
      steps: [
        {
          label: 'Dòng 1: Đề hỏi OO\' = OH + O\'H → Muốn tính OH cần biết HA ⇒ Tính HA = AB / 2',
          scaffold: '💡 Gợi ý nhiều: Đường nối tâm OO\' ⊥ AB tại trung điểm H ⇒ HA = AB / 2. Do đề bài cho AB = 8 cm, thay vào ta có:',
          prefix: 'Do AB = 8 ⇒ HA = 8 / 2 =',
          suffix: 'cm',
          accepts: ['4'],
          hint: '8 / 2 = 4 cm.'
        },
        {
          label: 'Dòng 2: Trong ΔOHA vuông tại H đã biết OA = 5 (đề cho) và HA = 4 (vừa tính) → Dùng Pythagore tìm OH',
          scaffold: '💡 Gợi ý nhiều: Công thức Pythagore: OH² = OA² − HA². Do đề cho OA = 5 cm và Dòng 1 vừa tính HA = 4 cm, thay vào: OH = √(5² − 4²):',
          prefix: 'Do OA = 5, HA = 4 ⇒ OH = √(5² − 4²) =',
          suffix: 'cm',
          accepts: ['3'],
          hint: 'OH = √(25 − 16) = 3 cm.',
          casio: cGuide(['√', '5', 'x²', '−', '4', 'x²', '='], 'Ra ngay 3 cm!')
        },
        {
          label: 'Dòng 3: Tương tự O\'H = 3 cm ⇒ Quay lại công thức OO\' = OH + O\'H',
          scaffold: '💡 Gợi ý nhiều: Do OH = 3 cm và O\'H = 3 cm, thay vào OO\' = 3 + 3:',
          prefix: "Do OH = 3, O'H = 3 ⇒ OO' =",
          suffix: 'cm',
          accepts: ['6'],
          hint: 'OO\' = 3 + 3 = 6 cm.'
        }
      ]
    },
    {
      id: 'es-17-2-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Hai đường tròn bán kính khác nhau (5 cm & 10 cm)',
      prompt: '(O; 5 cm) và (O\'; 10 cm) cắt nhau tại A, B (khác phía AB) có dây chung AB = 8 cm. Tính OH, O\'H và OO\':',
      steps: [
        {
          label: 'Dòng 1: Chia đôi AB ⇒ HA = 4 cm. Tính OH = √(5² − 4²)',
          scaffold: '💡 Nhắc nhẹ: Tam giác vuông OHA có huyền OA = 5, cạnh HA = 4.',
          prefix: 'OH =',
          suffix: 'cm',
          accepts: ['3'],
          hint: 'OH = √(25 − 16) = 3 cm.',
          casio: cGuide(['√', '5', 'x²', '−', '4', 'x²', '='], 'Ra 3.')
        },
        {
          label: 'Dòng 2: Tính O\'H = √(10² − 4²) (làm tròn 1 chữ số thập phân)',
          scaffold: '💡 Nhắc nhẹ: Bấm √(10² − 4²) rồi bấm S⇔D!',
          prefix: "O'H ≈",
          suffix: 'cm',
          accepts: ['9.2', '9,2'],
          hint: '√(100 − 16) = √84 ≈ 9,165 ≈ 9,2 cm.',
          casio: cGuide(['√', '10', 'x²', '−', '4', 'x²', '=', 'S⇔D'], 'Ra 9.165... làm tròn 1 chữ số thập phân là 9,2!')
        },
        {
          label: 'Dòng 3: Cộng OH + O\'H ra OO\'',
          scaffold: '💡 Nhắc nhẹ: 3 + 9,2.',
          prefix: "OO' ≈",
          suffix: 'cm',
          accepts: ['12.2', '12,2'],
          hint: '3 + 9,2 = 12,2 cm.'
        }
      ]
    },
    {
      id: 'es-17-2-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Hai đường tròn (O; 13) và (O\'; 13), dây chung AB = 10',
      prompt: 'Hai đường tròn (O; 13 cm) và (O\'; 13 cm) cắt nhau tại A, B (khác phía AB) có dây chung AB = 10 cm. Tự tính OH và OO\':',
      steps: [
        {
          label: 'Dòng 1: Tính OH',
          scaffold: '',
          prefix: 'OH =',
          suffix: 'cm',
          accepts: ['12'],
          hint: 'HA = 10/2 = 5 cm ⇒ OH = √(13² − 5²) = 12 cm.',
          casio: cGuide(['√', '13', 'x²', '−', '5', 'x²', '='], 'Ra 12.')
        },
        {
          label: 'Dòng 2: Tính đoạn nối tâm OO\'',
          scaffold: '',
          prefix: "OO' =",
          suffix: 'cm',
          accepts: ['24'],
          hint: 'O\'H = 12 cm ⇒ OO\' = 12 + 12 = 24 cm.'
        }
      ]
    }
  ]
});
