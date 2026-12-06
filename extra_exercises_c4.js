// BÀI TẬP MỞ RỘNG & NÂNG CAO THEO VỞ GHI TRÊN LỚP CỦA TRÂM BẦU — CHƯƠNG IV (BÀI 11 & BÀI 12)
// Bổ sung Tự luận nâng cao + Trắc nghiệm chuẩn đề kiểm tra (đảm bảo mỗi bài >= 10 tự luận & >= 10 trắc nghiệm)

(() => {
  window.SCAFFOLD_ESSAYS = window.SCAFFOLD_ESSAYS || {};

  function addEssays(itemId, list) {
    window.SCAFFOLD_ESSAYS[itemId] = window.SCAFFOLD_ESSAYS[itemId] || [];
    window.SCAFFOLD_ESSAYS[itemId].push(...list);
  }

  function addMcqs(itemsArr, itemId, list) {
    const it = (itemsArr || []).find(x => x.id === itemId);
    if (it) {
      it.exercises = it.exercises || [];
      it.exercises.push(...list);
    }
  }

  function addTheorySlides(itemsArr, itemId, slides, extraCheatHtml = '') {
    const it = (itemsArr || []).find(x => x.id === itemId);
    if (it) {
      it.motionSteps = it.motionSteps || [];
      it.motionSteps.push(...slides);
      if (extraCheatHtml) {
        it.cheatSummary = (it.cheatSummary || '') + extraCheatHtml;
      }
    }
  }

  const cGuide = (keys, note) => ({ keys, note });

  // =========================================================================
  // BỔ SUNG LÝ THUYẾT CHƯƠNG IV THEO VỞ GHI (BÀI 11 & BÀI 12)
  // =========================================================================
  addTheorySlides(
    window.LESSON_DATA,
    'theory-1a',
    [
      {
        badge: 'Mở rộng theo vở ghi • Chú ý & Hệ thức lượng giác cơ bản',
        heading: 'Bộ 3 hệ thức vàng của góc nhọn α: 0 < sin α, cos α < 1 | tan·cot = 1 | sin² + cos² = 1',
        math: '0 < sin α < 1 ;  0 < cos α < 1  |  tan α · cot α = 1  |  sin²α + cos²α = 1',
        explain: '• Vì cạnh góc vuông luôn NHỎ HƠN cạnh huyền nên sin α và cos α luôn nằm giữa 0 và 1.\n• Vì tan α = Đối/Kề và cot α = Kề/Đối là hai phân số nghịch đảo nên nhân nhau luôn bằng 1 (cot α = 1 / tan α).\n• Từ định lí Pythagore (AC² + AB² = BC²), chia cả 2 vế cho BC² ta chứng minh được ngay: sin²α + cos²α = 1 (Bài 4.29)!',
        why: 'Cực hay ra trong đề trắc nghiệm rút gọn biểu thức và kiểm tra kết quả (nếu tính ra sin α > 1 là biết ngay mình chia nhầm!).',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'left', angleLabel: 'α', oppLabel: 'AC (Đối)', adjLabel: 'AB (Kề)', hypLabel: 'BC (Huyền)', highlight: ['opp', 'adj', 'hyp'] })
      }
    ],
    '<br/>• <b>Chú ý (Vở ghi):</b> <code>0 < sin α < 1</code>, <code>0 < cos α < 1</code>, <code>tan α · cot α = 1</code>, <code>sin²α + cos²α = 1</code>.'
  );

  addTheorySlides(
    window.LESSON_12.items,
    'b12-theory',
    [
      {
        badge: 'Bước 5 • Tổng hợp 4 trường hợp Giải tam giác vuông (Vở ghi)',
        heading: 'Nắm trọn 4 trường hợp giải ΔABC vuông tại A (BC = a, AC = b, AB = c)',
        math: 'a) Biết b, c → tan B = b/c   |   b) Biết c, a → cos B = c/a   |   c) Biết c, α → b = c·tan α   |   d) Biết a, α → b = a·sin α',
        explain: 'a) Biết 2 cạnh vuông b, c: tan B = b/c ⇒ góc B ⇒ C = 90° − B; a = √(b² + c²).\nb) Biết cạnh vuông c và huyền a: cos B = c/a ⇒ góc B ⇒ C = 90° − B; b = a·sin B.\nc) Biết cạnh vuông c và góc B = α: b = c·tan α; a = c/cos α; C = 90° − α.\nd) Biết cạnh huyền a và góc B = α: b = a·sin α; c = a·cos α; C = 90° − α.',
        why: 'Nhìn vào 4 dòng này em sẽ nhận diện ngay lập tức đề bài rơi vào trường hợp nào mà không bị lúng túng!',
        visual: () => MotionSVG.rightTriangle({ vRight: 'A', vLeft: 'B', vTop: 'C', angleAt: 'both', angleLabel: 'B = α', angleTopLabel: 'C = 90°−α', oppLabel: 'b = AC', adjLabel: 'c = AB', hypLabel: 'a = BC', highlight: ['opp', 'adj', 'hyp'] })
      },
      {
        badge: 'Bước 6 • Mở rộng theo vở ghi (Câu 20): Định lí Cosin cho tam giác thường',
        heading: 'Định lí Cosin & Chú ý góc tù: a² = b² + c² − 2bc · cos A',
        math: 'a² = b² + c² − 2·b·c·cos A   &nbsp;|&nbsp;   Nếu α + β = 180° thì cos α = −cos β',
        explain: 'Khi gặp tam giác KHÔNG vuông mà biết 2 cạnh b, c và góc xen giữa A (ví dụ bài đồng hồ lúc 16h có góc 120°), ta áp dụng ngay Định lí Cosin: a² = b² + c² − 2bc·cos A.\nChú ý: Với góc tù 120° bù với 60° (120° + 60° = 180°), ta có cos 120° = −cos 60° = −1/2!',
        why: 'Công thức này giúp giải nhanh các bài toán thực tế góc tù (như khoảng cách 2 đầu kim đồng hồ lúc 4h/8h) chỉ trong 2 dòng!',
        visual: () => MotionSVG.acuteSplit({ sideLeft: 'c = 4', sideRight: 'b = 6', base: 'a = ?', angleLeft: '120°', height: 'Cosin' })
      }
    ],
    '<br/>• <b>Định lí Cosin (Mở rộng):</b> <code>a² = b² + c² − 2bc·cos A</code>; hai góc bù nhau: <code>cos(180° − α) = −cos α</code>.'
  );

  // =========================================================================
  // BÀI 11 — BỔ SUNG BÀI TẬP KHÁ / GIỎI THEO VỞ GHI (Bài 4.1, 4.4, 4.29, Câu 12, 22)
  // =========================================================================
  addEssays('type-1-1', [
    {
      id: 'es-11-1-v41b',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Vở ghi Bài 4.1b): Tam giác vuông cạnh thập phân AB = 1,2 ; AC = 0,9',
      prompt: 'Cho ΔABC vuông tại A có AB = 1,2 cm và AC = 0,9 cm. Tính BC và các tỉ số lượng giác sin B, tan B (dạng phân số tối giản):',
      steps: [
        {
          label: 'Dòng 1: Áp dụng Pythagore tính cạnh huyền BC',
          scaffold: '',
          prefix: 'BC = √(1,2² + 0,9²) =',
          suffix: 'cm',
          accepts: ['1.5', '1,5', '3/2'],
          hint: 'BC² = 1,44 + 0,81 = 2,25 ⇒ BC = √2,25 = 1,5 cm.',
          casio: cGuide(['√', '1.2', 'x²', '+', '0.9', 'x²', '='], 'Ra ngay 3/2 = 1,5!')
        },
        {
          label: 'Dòng 2: Tính sin B = AC / BC (rút gọn phân số tối giản)',
          scaffold: '',
          prefix: 'sin B = 0,9 / 1,5 =',
          suffix: '',
          accepts: ['3/5', '0.6', '0,6'],
          hint: '0,9 / 1,5 = 9 / 15 = 3/5 (hoặc 0,6).'
        },
        {
          label: 'Dòng 3: Tính tan B = AC / AB (rút gọn phân số tối giản)',
          scaffold: '',
          prefix: 'tan B = 0,9 / 1,2 =',
          suffix: '',
          accepts: ['3/4', '0.75', '0,75'],
          hint: '0,9 / 1,2 = 9 / 12 = 3/4 (hoặc 0,75).'
        }
      ]
    }
  ]);

  addEssays('type-1-2', [
    {
      id: 'es-11-2-v44',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Vở ghi Bài 4.4): Góc tạo bởi đường chéo hình chữ nhật',
      prompt: 'Cho hình chữ nhật ABCD có AD = √3 cm, CD = 3 cm. Gọi α là góc tạo bởi đường chéo AC và cạnh AD (tức α = ∠CAD). Tính tan α và suy ra số đo góc α:',
      steps: [
        {
          label: 'Dòng 1: Xét ΔADC vuông tại D, tính tan α = CD / AD = 3 / √3 (trục căn thức)',
          scaffold: '',
          prefix: 'tan α = 3 / √3 =',
          suffix: '',
          accepts: ['√3', 'can3'],
          hint: 'Nhân cả tử và mẫu với √3: 3 / √3 = 3√3 / 3 = √3.'
        },
        {
          label: 'Dòng 2: Từ tan α = √3, suy ra số đo góc nhọn α',
          scaffold: '',
          prefix: '⇒ α =',
          suffix: '°',
          accepts: ['60', '60°'],
          hint: 'Trong bảng góc đặc biệt: tan 60° = √3 ⇒ α = 60°.'
        }
      ]
    }
  ]);

  addEssays('type-3-3', [
    {
      id: 'es-11-3-c12',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Đề luyện tập Câu 12): Tính đường cao AH của Δ vuông',
      prompt: 'Cho ΔABC vuông tại A có AB = 2 cm, AC = 4 cm, đường cao AH. Tính cạnh huyền BC và độ dài đường cao AH (làm tròn 2 chữ số thập phân hoặc giữ căn):',
      steps: [
        {
          label: 'Dòng 1: Dùng Pythagore tính cạnh huyền BC (dạng a√b)',
          scaffold: '',
          prefix: 'BC = √(2² + 4²) =',
          suffix: 'cm',
          accepts: ['2√5', '√20', '4.47', '4,47'],
          hint: 'BC = √(4 + 16) = √20 = 2√5 cm.'
        },
        {
          label: 'Dòng 2: Tính AH theo công thức diện tích AH = (AB · AC) / BC',
          scaffold: '',
          prefix: 'AH = (2 · 4) / (2√5) =',
          suffix: 'cm',
          accepts: ['4√5/5', '4/√5', '1.79', '1,79'],
          hint: 'AH = 8 / (2√5) = 4 / √5 = 4√5 / 5 ≈ 1,79 cm.',
          casio: cGuide(['8', '÷', '(', '2', '√', '5', ')', '='], 'Ra 4√5/5 ≈ 1,79!')
        }
      ]
    }
  ]);

  addMcqs(window.LESSON_DATA, 'type-2-2', [
    {
      id: 'ex-11-c22',
      prompt: '(Đề ôn tập Câu 22) Sắp xếp các tỉ số lượng giác sau theo thứ tự TĂNG DẦN: sin 51°, cos 27°, sin 66°, cos 80°:',
      options: [
        { value: 'a', label: 'sin 51° < cos 27° < sin 66° < cos 80°' },
        { value: 'b', label: 'cos 80° < cos 27° < sin 51° < sin 66°' },
        { value: 'c', label: 'sin 66° < cos 27° < sin 51° < cos 80°' },
        { value: 'd', label: 'cos 80° < sin 51° < cos 27° < sin 66°' }
      ],
      answer: 'd',
      hint: 'Đổi hết về sin: cos 27° = sin(90° − 27°) = sin 63°; cos 80° = sin(90° − 80°) = sin 10°. Góc tăng thì sin tăng!',
      explain: 'Ta có cos 80° = sin 10°, cos 27° = sin 63°. Vì 10° < 51° < 63° < 66° nên sin 10° < sin 51° < sin 63° < sin 66° ⇒ cos 80° < sin 51° < cos 27° < sin 66°!'
    },
    {
      id: 'ex-11-c24',
      prompt: '(Đề ôn tập Câu 24) Trong các khẳng định sau, khẳng định nào ĐÚNG?',
      options: [
        { value: 'a', label: 'sin 60° = sin 30°' },
        { value: 'b', label: 'tan 60° = tan 30°' },
        { value: 'c', label: 'cos 60° = sin 30°' },
        { value: 'd', label: 'cos 60° = cos 30°' }
      ],
      answer: 'c',
      hint: '60° + 30° = 90° (hai góc phụ nhau) nên sin góc này bằng cos góc kia!',
      explain: 'Vì 60° + 30° = 90° nên cos 60° = sin 30° = 1/2.'
    }
  ]);

  addMcqs(window.LESSON_DATA, 'type-2-3', [
    {
      id: 'ex-11-429',
      prompt: '(Vở ghi Bài 4.29) Với mọi góc nhọn α, giá trị của biểu thức M = sin²α + cos²α + tan α · cot α bằng:',
      options: [
        { value: 'a', label: '1' },
        { value: 'b', label: '2' },
        { value: 'c', label: '0' },
        { value: 'd', label: '3' }
      ],
      answer: 'b',
      hint: 'Nhớ 2 hằng đẳng thức lượng giác cực quan trọng: sin²α + cos²α = 1 và tan α · cot α = 1.',
      explain: 'Ta có sin²α + cos²α = 1 và tan α · cot α = 1 ⇒ M = 1 + 1 = 2!'
    },
    {
      id: 'ex-11-c8',
      prompt: '(Đề ôn tập Câu 8) Cho ΔABC vuông tại A có BC = 6 cm và cos B = 1/5. Độ dài cạnh AB bằng:',
      options: [
        { value: 'a', label: '6/5 cm' },
        { value: 'b', label: '5/6 cm' },
        { value: 'c', label: '30 cm' },
        { value: 'd', label: '1,5 cm' }
      ],
      answer: 'a',
      hint: 'cos B = kề / huyền = AB / BC ⇒ AB = BC · cos B.',
      explain: 'cos B = AB / BC ⇒ AB = 6 · (1/5) = 6/5 cm = 1,2 cm.'
    }
  ]);

  // =========================================================================
  // BÀI 12 — MỞ RỘNG TỪ 9 → 14 TỰ LUẬN & TỪ 6 → 12 TRẮC NGHIỆM (THEO VỞ GHI)
  // =========================================================================
  addEssays('b12-type-1', [
    {
      id: 'es-12-1-v411',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Vở ghi Bài 4.11): Tìm các góc của hình thoi ABCD',
      prompt: 'Cho hình thoi ABCD có hai đường chéo AC = 2√3 cm và BD = 2 cm cắt nhau tại O. Tính góc ABO và hai góc của hình thoi:',
      steps: [
        {
          label: 'Dòng 1: Hai đường chéo hình thoi cắt nhau tại trung điểm mỗi đường ⇒ Tính OA = AC/2 và OB = BD/2',
          scaffold: '💡 Nhắc nhẹ: OA = 2√3 / 2 = √3; OB = 2 / 2 = 1. Xét ΔAOB vuông tại O, tính tan(∠ABO) = OA / OB:',
          prefix: 'tan(∠ABO) = OA / OB =',
          suffix: '',
          accepts: ['√3', 'can3'],
          hint: 'OA = √3, OB = 1 ⇒ tan(∠ABO) = √3 / 1 = √3.'
        },
        {
          label: 'Dòng 2: Từ tan(∠ABO) = √3, suy ra số đo góc ABO',
          scaffold: '',
          prefix: '⇒ ∠ABO =',
          suffix: '°',
          accepts: ['60', '60°'],
          hint: 'tan 60° = √3 ⇒ ∠ABO = 60°.'
        },
        {
          label: 'Dòng 3: Vì BD là phân giác góc B của hình thoi nên ∠ABC = 2 · ∠ABO. Tính góc lớn ∠ABC:',
          scaffold: '',
          prefix: '∠ABC = 2 · 60° =',
          suffix: '°',
          accepts: ['120', '120°'],
          hint: '∠ABC = 120° (và góc nhọn ∠BAD = 180° − 120° = 60°).'
        }
      ]
    },
    {
      id: 'es-12-1-v48a',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Vở ghi Bài 4.8a): Giải ΔABC vuông tại A biết a = 21, b = 18',
      prompt: 'Giải ΔABC vuông tại A biết cạnh huyền BC = a = 21 cm và cạnh AC = b = 18 cm (làm tròn cạnh đến 1 chữ số thập phân, góc đến độ):',
      steps: [
        {
          label: 'Dòng 1: Dùng Pythagore tính cạnh AB = c = √(21² − 18²) (làm tròn 1 chữ số thập phân)',
          scaffold: '',
          prefix: 'c = √(441 − 324) = √117 ≈',
          suffix: 'cm',
          accepts: ['10.8', '10,8'],
          hint: '√117 ≈ 10,8166 → làm tròn 1 chữ số thập phân là 10,8.',
          casio: cGuide(['√', '21', 'x²', '-', '18', 'x²', '='], 'Bấm S⇔D ra 10,816... ≈ 10,8!')
        },
        {
          label: 'Dòng 2: Tính góc B bằng sin B = b / a = 18 / 21 (làm tròn đến độ)',
          scaffold: '',
          prefix: '∠B ≈',
          suffix: '°',
          accepts: ['59', '59°'],
          hint: 'SHIFT sin(18/21) ≈ 58,997° → làm tròn đến độ là 59°.',
          casio: cGuide(['SHIFT', 'sin', '18', 'a/b', '21', ')', '='], 'Ra 58,997° ≈ 59°!')
        },
        {
          label: 'Dòng 3: Suy ra góc C = 90° − ∠B',
          scaffold: '',
          prefix: '∠C = 90° − 59° =',
          suffix: '°',
          accepts: ['31', '31°'],
          hint: '90° − 59° = 31°.'
        }
      ]
    }
  ]);

  addEssays('b12-type-2', [
    {
      id: 'es-12-2-v418',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Vở ghi Bài 4.18): Tam giác tù kẻ đường cao ra ngoài',
      prompt: 'Cho ΔABC có ∠ACB = 120°, BC = 150 m, AC = 90 m. Kẻ đường cao AH xuống đường thẳng BC (H nằm ngoài đoạn BC, ∠ACH = 60°). Tính AH, CH và cạnh AB:',
      steps: [
        {
          label: 'Dòng 1: Xét ΔAHC vuông tại H có ∠ACH = 60°, AC = 90 m. Tính CH = AC · cos 60°',
          scaffold: '💡 Nhắc nhẹ: ∠ACH kề bù với ∠ACB = 120° nên ∠ACH = 60°. Tính CH = 90 · cos 60°:',
          prefix: 'CH = 90 · cos 60° =',
          suffix: 'm',
          accepts: ['45'],
          hint: 'cos 60° = 1/2 ⇒ CH = 90 · 0,5 = 45 m.'
        },
        {
          label: 'Dòng 2: Tính BH = BC + CH',
          scaffold: '',
          prefix: 'BH = 150 + 45 =',
          suffix: 'm',
          accepts: ['195'],
          hint: '150 + 45 = 195 m.'
        },
        {
          label: 'Dòng 3: Biết AH = 90 · sin 60° = 45√3 m. Dùng Pythagore trong ΔAHB vuông tại H tính AB = √(AH² + BH²)',
          scaffold: '',
          prefix: 'AB = √((45√3)² + 195²) =',
          suffix: 'm',
          accepts: ['210'],
          hint: '(45√3)² = 6075; 195² = 38025; 6075 + 38025 = 44100 ⇒ AB = √44100 = 210 m!',
          casio: cGuide(['√', '(', '45', '√', '3', ')', 'x²', '+', '195', 'x²', '='], 'Ra tròn đẹp 210!')
        }
      ]
    }
  ]);

  addEssays('b12-type-3', [
    {
      id: 'es-12-3-v1',
      level: 2,
      title: 'Bài Tự luận 4 (Mức 2 • Vở ghi Ví dụ 1): Máy bay cất cánh 500 km/h sau 1,2 phút',
      prompt: 'Một máy bay cất cánh theo phương hợp với mặt đất góc 30° với vận tốc 500 km/h. Hỏi sau 1,2 phút máy bay lên cao được bao nhiêu km?',
      steps: [
        {
          label: 'Dòng 1: Đổi 1,2 phút ra giờ (chia 60) rồi tính quãng đường bay AB = v · t',
          scaffold: '💡 Nhắc nhẹ: 1,2 phút = 1,2 / 60 = 0,02 giờ. Quãng đường AB = 500 · 0,02:',
          prefix: 'AB = 500 · 0,02 =',
          suffix: 'km',
          accepts: ['10'],
          hint: '500 × 0,02 = 10 km.'
        },
        {
          label: 'Dòng 2: Xét ΔABH vuông tại H có ∠A = 30°, tính độ cao BH = AB · sin 30°',
          scaffold: '',
          prefix: 'BH = 10 · sin 30° =',
          suffix: 'km',
          accepts: ['5'],
          hint: 'sin 30° = 0,5 ⇒ BH = 10 × 0,5 = 5 km.'
        }
      ]
    },
    {
      id: 'es-12-3-v413',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Vở ghi Bài 4.13): Đo chiều cao cây bằng gương phản xạ',
      prompt: 'Đặt gương phẳng tại B trên mặt đất. Người đứng tại A có tầm mắt AD = 1,65 m cách gương AB = 1,2 m nhìn thấy đỉnh cây E trong gương. Biết khoảng cách từ gương đến gốc cây là BC = 4,8 m (góc tới ∠ABD = góc phản xạ ∠EBC). Tính chiều cao cây EC:',
      steps: [
        {
          label: 'Dòng 1: Xét ΔABD vuông tại A, tính tan(∠ABD) = AD / AB = 1,65 / 1,2 (phân số tối giản hoặc thập phân)',
          scaffold: '',
          prefix: 'tan(∠ABD) = 1,65 / 1,2 =',
          suffix: '',
          accepts: ['11/8', '1.375', '1,375'],
          hint: '1,65 / 1,2 = 165 / 120 = 11/8 = 1,375.',
          casio: cGuide(['1.65', '÷', '1.2', '='], 'Ra 11/8 = 1,375!')
        },
        {
          label: 'Dòng 2: Vì ∠EBC = ∠ABD nên tan(∠EBC) = EC / BC = 11/8. Suy ra chiều cao cây EC = (11/8) · 4,8',
          scaffold: '',
          prefix: 'EC = (11/8) · 4,8 =',
          suffix: 'm',
          accepts: ['6.6', '6,6', '33/5'],
          hint: '(11/8) × 4,8 = 6,6 m.'
        }
      ]
    }
  ]);

  addMcqs(window.LESSON_12.items, 'b12-type-1', [
    {
      id: 'ex-12-426',
      prompt: '(Vở ghi Bài 4.26) Cho ΔABC vuông tại A có ∠C = 2·∠B. Số đo của ∠B và ∠C lần lượt là:',
      options: [
        { value: 'a', label: '30° và 60°' },
        { value: 'b', label: '45° và 45°' },
        { value: 'c', label: '20° và 70°' },
        { value: 'd', label: '40° và 50°' }
      ],
      answer: 'a',
      hint: 'Trong Δ vuông tại A: ∠B + ∠C = 90°. Thay ∠C = 2·∠B vào ta được 3·∠B = 90°.',
      explain: '3·∠B = 90° ⇒ ∠B = 30° và ∠C = 60°!'
    },
    {
      id: 'ex-12-414',
      prompt: '(Vở ghi Bài 4.14) Cho hình chữ nhật ABCD có AD = 17, CD = 24. Góc α = ∠CAD làm tròn đến độ bằng:',
      options: [
        { value: 'a', label: '35°' },
        { value: 'b', label: '45°' },
        { value: 'c', label: '55°' },
        { value: 'd', label: '60°' }
      ],
      answer: 'c',
      hint: 'Xét ΔACD vuông tại D: tan α = CD / AD = 24 / 17 ⇒ bấm SHIFT tan(24/17).',
      explain: 'tan α = 24/17 ≈ 1,4118 ⇒ α ≈ 54,69° ≈ 55°.'
    }
  ]);

  addMcqs(window.LESSON_12.items, 'b12-type-2', [
    {
      id: 'ex-12-c9',
      prompt: '(Đề luyện tập Câu 9) Cho ΔABC vuông tại A, đường cao AH, biết AB / AC = 3 / 4. Tỉ số hai hình chiếu BH / CH bằng:',
      options: [
        { value: 'a', label: '3 / 4' },
        { value: 'b', label: '9 / 16' },
        { value: 'c', label: '4 / 3' },
        { value: 'd', label: '16 / 9' }
      ],
      answer: 'b',
      hint: 'Nhớ hệ thức lượng: AB² = BH·BC và AC² = CH·BC ⇒ BH/CH = (AB/AC)².',
      explain: 'BH / CH = AB² / AC² = (3/4)² = 9/16!'
    },
    {
      id: 'ex-12-c20',
      prompt: '(Đề luyện tập Câu 20 • Định lí Cosin) Đồng hồ có kim giờ dài 4 cm, kim phút dài 6 cm. Lúc 16 giờ (góc giữa hai kim là 120°), khoảng cách giữa hai đầu kim bằng:',
      options: [
        { value: 'a', label: '2√7 cm' },
        { value: 'b', label: '2√13 cm' },
        { value: 'c', label: '2√19 cm' },
        { value: 'd', label: '10 cm' }
      ],
      answer: 'c',
      hint: 'Áp dụng định lí Cosin: AB² = 6² + 4² − 2·6·4·cos 120° (với cos 120° = −1/2).',
      explain: 'AB² = 36 + 16 − 48·(−1/2) = 52 + 24 = 76 ⇒ AB = √76 = 2√19 cm!'
    }
  ]);

  addMcqs(window.LESSON_12.items, 'b12-type-3', [
    {
      id: 'ex-12-420',
      prompt: '(Vở ghi Bài 4.20) Một tàu ngầm lặn xuống theo phương tạo với mặt nước góc 21°. Khi tàu đi được 200 m, độ sâu của tàu (làm tròn đến mét) là:',
      options: [
        { value: 'a', label: '72 m' },
        { value: 'b', label: '187 m' },
        { value: 'c', label: '77 m' },
        { value: 'd', label: '558 m' }
      ],
      answer: 'a',
      hint: 'Độ sâu BH là cạnh đối góc 21°, quãng đường 200 m là cạnh huyền ⇒ BH = 200 · sin 21°.',
      explain: 'BH = 200 · sin 21° ≈ 200 · 0,3584 ≈ 71,7 ≈ 72 m.'
    },
    {
      id: 'ex-12-428',
      prompt: '(Vở ghi Bài 4.28) Một cây bị gãy ngang thân, ngọn cây chạm đất cách gốc 5 m và tạo với mặt đất góc 20°. Chiều cao ban đầu của cây (AC + BC, làm tròn 1 chữ số thập phân) xấp xỉ:',
      options: [
        { value: 'a', label: '5,3 m' },
        { value: 'b', label: '6,8 m' },
        { value: 'c', label: '7,1 m' },
        { value: 'd', label: '8,4 m' }
      ],
      answer: 'c',
      hint: 'Chiều cao ban đầu = phần thân đứng AC + phần gãy BC = 5·tan 20° + 5/cos 20°.',
      explain: 'AC = 5·tan 20° ≈ 1,82 m; BC = 5/cos 20° ≈ 5,32 m ⇒ Chiều cao ban đầu ≈ 1,8 + 5,3 = 7,1 m!'
    }
  ]);
})();
