// BÀI TẬP MỞ RỘNG & NÂNG CAO THEO VỞ GHI TRÊN LỚP CỦA TRÂM BẦU — CHƯƠNG V (BÀI 13 → BÀI 17)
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
  // BỔ SUNG LÝ THUYẾT CHƯƠNG V THEO VỞ GHI (BÀI 14, BÀI 16, BÀI 17)
  // =========================================================================
  addTheorySlides(
    window.LESSON_14.items,
    'b14-theory',
    [
      {
        badge: 'Bước 4 • Định lí Dây & Đường kính (Vở ghi)',
        heading: 'Đường kính là dây LỚN NHẤT (AB ≤ 2R) & Đường kính ⊥ dây chia đôi cả dây lẫn cung!',
        math: 'Với mọi dây AB của (O; R):  AB ≤ 2R   &nbsp;|&nbsp;   OH ⊥ AB ⇒ HA = HB và C là điểm chính giữa cung AB',
        explain: '• Trong một đường tròn, đường kính luôn là dây có độ dài lớn nhất (AB ≤ 2R; dấu "=" xảy ra khi AB đi qua tâm O).\n• Nếu đường kính vuông góc với một dây thì không chỉ đi qua trung điểm của dây ấy mà còn đi qua điểm chính giữa của cung căng dây.\n• Hệ quả hay thi (Luyện tập 1): Tam giác ABC nội tiếp đường tròn đường kính BC luôn thỏa mãn BC < AB + AC < 2BC!',
        why: 'Nắm chắc ý "đường kính là dây lớn nhất" giúp giải nhanh các câu trắc nghiệm và bài chứng minh bất đẳng thức hình học.',
        visual: () => MotionSVG.chordDistance({ R: 'R', OH: 'OH ⊥ AB', half: 'HA = HB' })
      },
      {
        badge: 'Bước 5 • Hai cung bằng nhau & Cộng số đo cung (Vở ghi)',
        heading: 'Cùng số đo ⇒ Hai cung bằng nhau  |  C thuộc cung AB ⇒ sđ AB = sđ AC + sđ CB',
        math: 'sđ cung AB = sđ cung CD ⇒ cung AB = cung CD   &nbsp;|&nbsp;   C ∈ cung AB ⇒ sđ AB = sđ AC + sđ CB',
        explain: '• Trong một đường tròn (hoặc hai đường tròn bằng nhau), hai cung được gọi là bằng nhau nếu chúng có cùng số đo (vd: cùng bằng 35°).\n• Nếu điểm C nằm trên cung AB thì số đo cung lớn tổng bằng tổng số đo hai cung nhỏ tạo thành: sđ AB = sđ AC + sđ CB.',
        why: 'Quy tắc cộng số đo cung giống hệt cộng hai đoạn thẳng hay cộng hai góc — cực dễ dùng để tính số đo cung còn lại!',
        visual: () => MotionSVG.centralArc({ deg: 115, label: 'sđ AB = sđ AC + sđ CB' })
      }
    ],
    '<br/>• <b>Đường kính là dây lớn nhất:</b> <code>AB ≤ 2R</code>. Điểm C ∈ cung AB ⇒ <code>sđ AB = sđ AC + sđ CB</code>.'
  );

  addTheorySlides(
    window.LESSON_16.items,
    'b16-theory',
    [
      {
        badge: 'Bước 5 • Mô hình kinh điển hay thi nhất (Vở ghi Bài 5.30 & Bài 8)',
        heading: 'Nửa đường tròn đường kính AB, 2 tiếp tuyến Ax, By & Tiếp tuyến thứ ba tại M cắt tại C, D',
        math: '1) CD = AC + BD   &nbsp;|&nbsp;   2) OC ⊥ OD (∠COD = 90°)   &nbsp;|&nbsp;   3) AC · BD = OM² = R²',
        explain: 'Đây là dạng bài TỰ LUẬN ĐIỂM CAO xuất hiện cực nhiều trong đề kiểm tra HK1:\n1) Theo tính chất 2 tiếp tuyến cắt nhau: CM = CA và DM = DB ⇒ CD = CM + MD = CA + DB.\n2) OC là phân giác ∠AOM, OD là phân giác ∠MOB (2 góc kề bù) ⇒ OC ⊥ OD (ΔCOD vuông tại O).\n3) ΔCOD vuông tại O có đường cao OM = R ⇒ CM · MD = OM² ⇒ AC · BD = R² (không đổi khi M di chuyển!).',
        why: 'Chỉ cần thuộc bộ 3 kết quả này, Trâm Bầu sẽ làm trơn tru gần như toàn bộ các câu khó phần tiếp tuyến!',
        visual: () => MotionSVG.twoTangents({ title: 'CD = AC + BD  |  OC ⊥ OD  |  AC·BD = R²' })
      }
    ],
    '<br/>• <b>Mô hình nửa đường tròn (Bài 5.30):</b> <code>CD = AC + BD</code>; <code>OC ⊥ OD</code>; <code>AC · BD = R²</code>.'
  );

  addTheorySlides(
    window.LESSON_17.items,
    'b17-theory',
    [
      {
        badge: 'Bước 6 • Trường hợp đặc biệt trong vở ghi (Bài 5.29a)',
        heading: 'Hai đường tròn ĐỒNG TÂM: OO\' = 0 (Trùng tâm, khác bán kính R ≠ r)',
        math: 'OO\' = 0   (R > r)   ⇒   0 điểm chung (tạo thành hình vành khuyên!)',
        explain: 'Khi hai tâm O và O\' trùng khít lên nhau (OO\' = 0) nhưng bán kính khác nhau (R > r), ta gọi đó là hai đường tròn ĐỒNG TÂM — đây là trường hợp đặc biệt của "Đựng nhau" (vì 0 < R − r). Phần nằm giữa 2 đường tròn đồng tâm chính là hình vành khuyên ở Bài 15!',
        why: 'Trong bảng tổng kết trên lớp cô giáo ghi đủ 6 dòng (gồm cả Đồng tâm), nhớ thêm dòng này là tròn 100% không sót trường hợp nào!',
        visual: () => MotionSVG.sectorAndRing('ring', { R: 'R', r: 'r' })
      },
      {
        badge: 'Bước 7 • Công thức vàng giải nhanh (Vở ghi Bài 1 BTVN)',
        heading: 'Tiếp tuyến chung ngoài của 2 đường tròn tiếp xúc ngoài & Tính chất dây chung AB',
        math: 'Tiếp xúc ngoài ⇒ BC = 2√(R · r)   &nbsp;|&nbsp;   Cắt nhau tại A, B ⇒ OO\' là đường trung trực của AB',
        explain: '• Khi (O; R) và (O\'; r) tiếp xúc ngoài nhau (OO\' = R + r), độ dài đoạn tiếp tuyến chung ngoài BC được tính cực nhanh bằng Pythagore: BC = √((R+r)² − (R−r)²) = 2√(R·r)!\n• Khi 2 đường tròn cắt nhau tại A và B, đường nối tâm OO\' luôn vuông góc với dây chung AB tại trung điểm H của AB.',
        why: 'Công thức BC = 2√(R·r) giúp kiểm tra đáp án trong 3 giây (vd R = 6, r = 2 ⇒ BC = 2√12 = 4√3 cm)!',
        visual: () => MotionSVG.twoCircles('tangent-out')
      }
    ],
    '<br/>• <b>Đồng tâm:</b> <code>OO\' = 0</code> (0 điểm chung). <b>Tiếp tuyến chung ngoài (tiếp xúc ngoài):</b> <code>BC = 2√(R·r)</code>.'
  );

  // =========================================================================
  // BÀI 13 — MỞ RỘNG TỪ 6 → 11 TỰ LUẬN & TỪ 4 → 11 TRẮC NGHIỆM
  // =========================================================================
  addEssays('b13-type-1', [
    {
      id: 'es-13-1-vd51',
      level: 2,
      title: 'Bài Tự luận 4 (Mức 2 • Vở ghi Ví dụ 5.1): Xét điểm P(2; −1) và M(0; 2) với (O; √5)',
      prompt: 'Trên hệ trục tọa độ Oxy, cho đường tròn (O; √5) và hai điểm M(0; 2), P(2; −1). Tính OP và xác định vị trí của P và M so với (O; √5):',
      steps: [
        {
          label: 'Dòng 1: Tính OP = √(2² + (−1)²) (giữ nguyên dấu căn)',
          scaffold: '💡 Nhắc nhẹ: 2² + (−1)² = 4 + 1 = 5 ⇒ OP = ?',
          prefix: 'OP =',
          suffix: '',
          accepts: ['√5', 'can5'],
          hint: 'OP = √(4 + 1) = √5.'
        },
        {
          label: 'Dòng 2: Vì OP = √5 = R nên điểm P nằm "trong", "trên" hay "ngoài" đường tròn?',
          scaffold: '',
          prefix: 'Điểm P nằm',
          suffix: 'đường tròn (O; √5)',
          accepts: ['trên', 'tren'],
          hint: 'OP = R ⇒ P nằm TRÊN đường tròn.'
        },
        {
          label: 'Dòng 3: Tính OM = 2 và so sánh với √5 (≈ 2,24) ⇒ điểm M nằm "trong", "trên" hay "ngoài"?',
          scaffold: '',
          prefix: 'Điểm M nằm',
          suffix: 'đường tròn (O; √5)',
          accepts: ['trong'],
          hint: 'Vì 2 = √4 < √5 nên OM < R ⇒ M nằm TRONG đường tròn.'
        }
      ]
    },
    {
      id: 'es-13-1-xy',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Tự lực): Tìm bán kính R tối thiểu để đường tròn (O; R) chứa điểm Q(−5; 12)',
      prompt: 'Trên mặt phẳng tọa độ Oxy, cho điểm Q(−5; 12). Tính khoảng cách OQ và cho biết nếu đường tròn (O; R) đi qua Q thì đường kính d của đường tròn bằng bao nhiêu?',
      steps: [
        {
          label: 'Dòng 1: Tính OQ = √((−5)² + 12²)',
          scaffold: '',
          prefix: 'OQ =',
          suffix: '',
          accepts: ['13'],
          hint: 'OQ = √(25 + 144) = √169 = 13.',
          casio: cGuide(['√', '(', '-', '5', ')', 'x²', '+', '12', 'x²', '='], 'Ra 13!')
        },
        {
          label: 'Dòng 2: Nếu Q ∈ (O; R) thì R = OQ = 13 ⇒ Tính đường kính d = 2R',
          scaffold: '',
          prefix: 'd = 2R =',
          suffix: '',
          accepts: ['26'],
          hint: 'Đường kính d = 2 × 13 = 26.'
        }
      ]
    }
  ]);

  addEssays('b13-type-2', [
    {
      id: 'es-13-2-hcn',
      level: 2,
      title: 'Bài Tự luận 4 (Mức 2 • Vở ghi Hình chữ nhật): 4 đỉnh hình chữ nhật AB = 6, BC = 8',
      prompt: 'Cho hình chữ nhật ABCD có AB = 6 cm, BC = 8 cm. Gọi O là giao điểm hai đường chéo AC và BD. Tính độ dài đường chéo AC và bán kính R của đường tròn đi qua 4 đỉnh A, B, C, D:',
      steps: [
        {
          label: 'Dòng 1: Xét ΔABC vuông tại B, dùng Pythagore tính đường chéo AC',
          scaffold: '💡 Nhắc nhẹ: AC = √(AB² + BC²) = √(6² + 8²).',
          prefix: 'AC =',
          suffix: 'cm',
          accepts: ['10'],
          hint: 'AC = √(36 + 64) = √100 = 10 cm.'
        },
        {
          label: 'Dòng 2: Tâm đường tròn đi qua A, B, C, D là O (trung điểm AC) ⇒ Tính bán kính R = AC / 2',
          scaffold: '',
          prefix: 'R = AC / 2 =',
          suffix: 'cm',
          accepts: ['5'],
          hint: 'R = 10 / 2 = 5 cm.'
        }
      ]
    },
    {
      id: 'es-13-2-v515',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Vở ghi Bài 5.15): 4 điểm B, C, H, K cùng thuộc một đường tròn',
      prompt: 'Cho ΔABC nhọn có hai đường cao BH (H ∈ AC) và CK (K ∈ AB). Biết cạnh BC = 15 cm. Gọi O là trung điểm BC. Tính bán kính đường tròn đi qua 4 điểm B, C, H, K và độ dài OH + OK:',
      steps: [
        {
          label: 'Dòng 1: ΔBHC vuông tại H và ΔCKB vuông tại K cùng có cạnh huyền BC ⇒ 4 điểm B, C, H, K thuộc đường tròn đường kính BC. Tính bán kính R = BC / 2',
          scaffold: '',
          prefix: 'R = BC / 2 =',
          suffix: 'cm',
          accepts: ['7.5', '7,5', '15/2'],
          hint: 'R = 15 / 2 = 7,5 cm.'
        },
        {
          label: 'Dòng 2: Vì OH = OK = R (trung tuyến ứng với cạnh huyền), tính tổng OH + OK',
          scaffold: '',
          prefix: 'OH + OK =',
          suffix: 'cm',
          accepts: ['15'],
          hint: 'OH = 7,5 cm và OK = 7,5 cm ⇒ OH + OK = 15 cm (= BC).'
        }
      ]
    },
    {
      id: 'es-13-2-hv',
      level: 3,
      title: 'Bài Tự luận 6 (Mức 3 • Tự lực): Đường tròn đi qua 4 đỉnh hình vuông cạnh a = 4 cm',
      prompt: 'Cho hình vuông MNPQ có cạnh bằng 4 cm. Tính độ dài đường chéo MP và bán kính R của đường tròn ngoại tiếp hình vuông MNPQ (giữ dạng căn):',
      steps: [
        {
          label: 'Dòng 1: Tính đường chéo MP = √(4² + 4²)',
          scaffold: '',
          prefix: 'MP =',
          suffix: 'cm',
          accepts: ['4√2', '√32'],
          hint: 'MP = √(16 + 16) = √32 = 4√2 cm.'
        },
        {
          label: 'Dòng 2: Tính bán kính R = MP / 2',
          scaffold: '',
          prefix: 'R =',
          suffix: 'cm',
          accepts: ['2√2', '√8'],
          hint: 'R = 4√2 / 2 = 2√2 cm.'
        }
      ]
    }
  ]);

  addMcqs(window.LESSON_13.items, 'b13-type-1', [
    {
      id: 'ex-13-vd51n',
      prompt: '(Vở ghi Ví dụ 5.1) Trên hệ trục Oxy, cho đường tròn (O; √5) và điểm N(−3; 0). Vị trí của điểm N so với (O; √5) là:',
      options: [
        { value: 'a', label: 'Nằm trong đường tròn' },
        { value: 'b', label: 'Nằm trên đường tròn' },
        { value: 'c', label: 'Nằm ngoài đường tròn' },
        { value: 'd', label: 'Trùng với tâm O' }
      ],
      answer: 'c',
      hint: 'Tính ON = |−3| = 3 = √9, so sánh với R = √5.',
      explain: 'Vì ON = 3 = √9 > √5 = R nên điểm N nằm NGOÀI đường tròn!'
    },
    {
      id: 'ex-13-dx',
      prompt: '(Vở ghi Bài 5.14) Đường tròn (O; R) có bao nhiêu tâm đối xứng và bao nhiêu trục đối xứng?',
      options: [
        { value: 'a', label: '1 tâm đối xứng và 1 trục đối xứng' },
        { value: 'b', label: '1 tâm đối xứng và 2 trục đối xứng' },
        { value: 'c', label: '1 tâm đối xứng và vô số trục đối xứng' },
        { value: 'd', label: 'Vô số tâm đối xứng và vô số trục đối xứng' }
      ],
      answer: 'c',
      hint: 'Mọi đường thẳng đi qua tâm O đều là trục đối xứng của đường tròn!',
      explain: 'Đường tròn có đúng 1 tâm đối xứng (tâm O) và vô số trục đối xứng (mọi đường thẳng đi qua O).'
    },
    {
      id: 'ex-13-toado',
      prompt: 'Cho đường tròn tâm O(0; 0) bán kính R = 5. Điểm nào sau đây nằm TRÊN đường tròn (O; 5)?',
      options: [
        { value: 'a', label: 'A(3; 3)' },
        { value: 'b', label: 'B(−3; 4)' },
        { value: 'c', label: 'C(4; 4)' },
        { value: 'd', label: 'D(0; −6)' }
      ],
      answer: 'b',
      hint: 'Tính khoảng cách từ O đến từng điểm: √(x² + y²) phải bằng đúng 5.',
      explain: 'OB = √((−3)² + 4²) = √(9 + 16) = √25 = 5 = R ⇒ B(−3; 4) nằm trên (O; 5)!'
    },
    {
      id: 'ex-13-dk',
      prompt: 'Cho đường tròn (O; R) và điểm A sao cho OA = 4 cm. Để điểm A nằm NGOÀI đường tròn (O; R) thì điều kiện của R là:',
      options: [
        { value: 'a', label: '0 < R < 4 cm' },
        { value: 'b', label: 'R > 4 cm' },
        { value: 'c', label: 'R = 4 cm' },
        { value: 'd', label: 'R ≥ 4 cm' }
      ],
      answer: 'a',
      hint: 'A nằm ngoài (O; R) ⇔ OA > R ⇔ 4 > R.',
      explain: 'OA > R ⇔ 4 > R (và R > 0) ⇒ 0 < R < 4 cm.'
    }
  ]);

  addMcqs(window.LESSON_13.items, 'b13-type-2', [
    {
      id: 'ex-13-515',
      prompt: '(Vở ghi Bài 5.15) Cho ΔABC nhọn có hai đường cao BH và CK. Bốn điểm B, C, H, K cùng thuộc đường tròn đường kính nào?',
      options: [
        { value: 'a', label: 'Đường kính AB' },
        { value: 'b', label: 'Đường kính AC' },
        { value: 'c', label: 'Đường kính BC' },
        { value: 'd', label: 'Đường kính HK' }
      ],
      answer: 'c',
      hint: 'Cả hai tam giác vuông ΔBHC (vuông tại H) và ΔCKB (vuông tại K) có chung cạnh huyền nào?',
      explain: 'ΔBHC vuông tại H và ΔCKB vuông tại K cùng có cạnh huyền BC ⇒ 4 điểm B, C, H, K cùng thuộc đường tròn đường kính BC!'
    },
    {
      id: 'ex-13-lt1',
      prompt: '(Vở ghi Luyện tập 1) Cho ΔABC nội tiếp đường tròn đường kính BC (A khác B, C). Bất đẳng thức nào sau đây luôn ĐÚNG?',
      options: [
        { value: 'a', label: 'AB + AC < BC' },
        { value: 'b', label: 'BC < AB + AC < 2BC' },
        { value: 'c', label: 'AB + AC > 2BC' },
        { value: 'd', label: 'AB + AC = 2BC' }
      ],
      answer: 'b',
      hint: 'Theo BĐT tam giác: BC < AB + AC; mặt khác đường kính BC là dây lớn nhất nên AB < BC và AC < BC.',
      explain: 'Vì AB < BC và AC < BC nên AB + AC < 2BC. Kết hợp BĐT tam giác ta có BC < AB + AC < 2BC!'
    },
    {
      id: 'ex-13-hcn2',
      prompt: 'Cho hình chữ nhật ABCD có AB = 9 cm, BC = 12 cm. Bán kính đường tròn đi qua 4 đỉnh A, B, C, D là:',
      options: [
        { value: 'a', label: '15 cm' },
        { value: 'b', label: '7,5 cm' },
        { value: 'c', label: '10,5 cm' },
        { value: 'd', label: '6 cm' }
      ],
      answer: 'b',
      hint: 'Tính đường chéo AC = √(9² + 12²) = 15 cm, rồi chia đôi lấy bán kính R = AC / 2.',
      explain: 'AC = √(81 + 144) = 15 cm ⇒ R = 15 / 2 = 7,5 cm.'
    }
  ]);

  // =========================================================================
  // BÀI 14 — MỞ RỘNG TỪ 6 → 11 TỰ LUẬN & TỪ 4 → 11 TRẮC NGHIỆM
  // =========================================================================
  addEssays('b14-type-1', [
    {
      id: 'es-14-1-v516',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Vở ghi Bài 5.16): Lập phương trình Pythagore tìm R',
      prompt: 'Cho dây AB = 4 cm của đường tròn (O; R). Kẻ bán kính vuông góc với AB tại H và cắt cung nhỏ AB tại C sao cho HC = 0,5 cm (tức OH = R − 0,5). Tính bán kính R:',
      steps: [
        {
          label: 'Dòng 1: Vì OH ⊥ AB nên H là trung điểm AB ⇒ Tính AH = AB / 2',
          scaffold: '💡 Nhắc nhẹ: Đường kính vuông góc với dây thì đi qua trung điểm của dây ấy!',
          prefix: 'AH = AB / 2 =',
          suffix: 'cm',
          accepts: ['2'],
          hint: 'AH = 4 / 2 = 2 cm.'
        },
        {
          label: 'Dòng 2: Xét ΔAOH vuông tại H: R² = (R − 0,5)² + 2² ⇔ R² = R² − R + 0,25 + 4 ⇒ Rút gọn tìm R',
          scaffold: '',
          prefix: '⇒ R =',
          suffix: 'cm',
          accepts: ['4.25', '4,25', '17/4'],
          hint: 'R² − R² + R = 0,25 + 4 = 4,25 (= 17/4) cm!'
        }
      ]
    },
    {
      id: 'es-14-1-c18',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Đề luyện tập Câu 18): Dây AB = 16, đoạn IH = 4 ⇒ Tìm R',
      prompt: 'Cho đường tròn (O; R) có dây AB = 16 cm. Bán kính OH vuông góc với AB tại I biết IH = 4 cm (tức OI = R − 4). Tính IB và bán kính R:',
      steps: [
        {
          label: 'Dòng 1: Tính IB = AB / 2',
          scaffold: '',
          prefix: 'IB =',
          suffix: 'cm',
          accepts: ['8'],
          hint: 'Vì OI ⊥ AB nên I là trung điểm AB ⇒ IB = 16 / 2 = 8 cm.'
        },
        {
          label: 'Dòng 2: Áp dụng Pythagore trong ΔOIB vuông tại I: R² = (R − 4)² + 8² ⇔ 8R = 80 ⇒ Tìm R',
          scaffold: '',
          prefix: '⇒ R =',
          suffix: 'cm',
          accepts: ['10'],
          hint: 'R² = R² − 8R + 16 + 64 ⇔ 8R = 80 ⇒ R = 10 cm!'
        }
      ]
    },
    {
      id: 'es-14-1-b5c',
      level: 3,
      title: 'Bài Tự luận 6 (Mức 3 • Vở ghi Bài 5c): Tính OH và sin(∠AOB / 2)',
      prompt: 'Cho đường tròn (O; 10 cm) có dây AB = 16 cm. Kẻ OH ⊥ AB tại H. Tính khoảng cách OH và giá trị sin(∠AOH) (= sin(∠AOB / 2)):',
      steps: [
        {
          label: 'Dòng 1: Biết AH = AB / 2 = 8 cm, OA = 10 cm. Dùng Pythagore tính OH',
          scaffold: '',
          prefix: 'OH = √(10² − 8²) =',
          suffix: 'cm',
          accepts: ['6'],
          hint: 'OH = √(100 − 64) = √36 = 6 cm.'
        },
        {
          label: 'Dòng 2: Xét ΔAOH vuông tại H, tính sin(∠AOH) = AH / OA',
          scaffold: '',
          prefix: 'sin(∠AOH) = 8 / 10 =',
          suffix: '',
          accepts: ['0.8', '0,8', '4/5'],
          hint: 'sin(∠AOH) = 8 / 10 = 4/5 = 0,8.'
        }
      ]
    }
  ]);

  addEssays('b14-type-2', [
    {
      id: 'es-14-2-r3',
      level: 2,
      title: 'Bài Tự luận 4 (Mức 2 • Dây = R√3): Tìm góc ở tâm và số đo cung lớn',
      prompt: 'Cho đường tròn (O; R) và dây AB = R√3. Kẻ OH ⊥ AB tại H ⇒ AH = (R√3)/2. Tính góc ở tâm ∠AOB và số đo cung lớn AB:',
      steps: [
        {
          label: 'Dòng 1: Xét ΔAOH vuông tại H có sin(∠AOH) = AH / OA = √3 / 2 ⇒ Tính góc ∠AOH',
          scaffold: '💡 Nhắc nhẹ: Trong bảng góc đặc biệt, sin góc nào bằng √3 / 2?',
          prefix: '∠AOH =',
          suffix: '°',
          accepts: ['60', '60°'],
          hint: 'sin 60° = √3 / 2 ⇒ ∠AOH = 60°.'
        },
        {
          label: 'Dòng 2: Suy ra góc ở tâm ∠AOB = 2 · ∠AOH',
          scaffold: '',
          prefix: '∠AOB =',
          suffix: '°',
          accepts: ['120', '120°'],
          hint: '∠AOB = 2 × 60° = 120°.'
        },
        {
          label: 'Dòng 3: Tính số đo cung lớn AB = 360° − sđ cung nhỏ AB',
          scaffold: '',
          prefix: 'sđ cung lớn AB = 360° − 120° =',
          suffix: '°',
          accepts: ['240', '240°'],
          hint: '360° − 120° = 240°.'
        }
      ]
    },
    {
      id: 'es-14-2-cong',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Cộng số đo cung): Cho 3 điểm A, B, C trên (O)',
      prompt: 'Trên đường tròn (O), lấy ba điểm A, C, B sao cho C nằm trên cung nhỏ AB. Biết ∠AOC = 48° và số đo cung lớn AB bằng 245°. Tính số đo cung nhỏ AB và số đo cung nhỏ CB:',
      steps: [
        {
          label: 'Dòng 1: Tính số đo cung nhỏ AB = 360° − sđ cung lớn AB',
          scaffold: '',
          prefix: 'sđ cung nhỏ AB = 360° − 245° =',
          suffix: '°',
          accepts: ['115', '115°'],
          hint: '360° − 245° = 115°.'
        },
        {
          label: 'Dòng 2: Vì C nằm trên cung nhỏ AB nên sđ AB = sđ AC + sđ CB. Biết sđ AC = ∠AOC = 48°, tính sđ CB:',
          scaffold: '',
          prefix: 'sđ cung nhỏ CB = 115° − 48° =',
          suffix: '°',
          accepts: ['67', '67°'],
          hint: '115° − 48° = 67°.'
        }
      ]
    }
  ]);

  addMcqs(window.LESSON_14.items, 'b14-type-1', [
    {
      id: 'ex-14-daymax',
      prompt: 'Cho đường tròn (O; 7 cm). Độ dài dây lớn nhất của đường tròn đó bằng:',
      options: [
        { value: 'a', label: '7 cm' },
        { value: 'b', label: '14 cm' },
        { value: 'c', label: '3,5 cm' },
        { value: 'd', label: '7√2 cm' }
      ],
      answer: 'b',
      hint: 'Trong một đường tròn, đường kính là dây lớn nhất (d = 2R).',
      explain: 'Đường kính d = 2R = 2 × 7 = 14 cm là dây lớn nhất!'
    },
    {
      id: 'ex-14-c18m',
      prompt: '(Đề luyện tập Câu 18) Cho (O; R) có dây AB = 16 cm. Bán kính OH ⊥ AB tại I, biết IH = 4 cm. Bán kính R bằng:',
      options: [
        { value: 'a', label: '8 cm' },
        { value: 'b', label: '9 cm' },
        { value: 'c', label: '10 cm' },
        { value: 'd', label: '12 cm' }
      ],
      answer: 'c',
      hint: 'IB = 8 cm, OI = R − 4 ⇒ R² = (R − 4)² + 8².',
      explain: '8R = 80 ⇒ R = 10 cm!'
    },
    {
      id: 'ex-14-516m',
      prompt: '(Vở ghi Bài 5.16) Cho (O; R) có dây AB = 4 cm. Kẻ OH ⊥ AB tại H biết OH = R − 0,5 cm. Bán kính R bằng:',
      options: [
        { value: 'a', label: '4 cm' },
        { value: 'b', label: '4,25 cm' },
        { value: 'c', label: '4,5 cm' },
        { value: 'd', label: '3,75 cm' }
      ],
      answer: 'b',
      hint: 'R² = (R − 0,5)² + 2² ⇒ R = 0,25 + 4.',
      explain: 'R = 4,25 cm (= 17/4 cm)!'
    },
    {
      id: 'ex-14-oh',
      prompt: 'Cho (O; 13 cm) có dây AB cách tâm O một khoảng OH = 5 cm. Độ dài dây AB bằng:',
      options: [
        { value: 'a', label: '12 cm' },
        { value: 'b', label: '24 cm' },
        { value: 'c', label: '18 cm' },
        { value: 'd', label: '26 cm' }
      ],
      answer: 'b',
      hint: 'Tính nửa dây AH = √(13² − 5²) = 12 cm, rồi nhân đôi ra cả dây AB!',
      explain: 'AH = √(169 − 25) = 12 cm ⇒ AB = 2·AH = 24 cm!'
    }
  ]);

  addMcqs(window.LESSON_14.items, 'b14-type-2', [
    {
      id: 'ex-14-dayR',
      prompt: 'Cho đường tròn (O; R) có dây AB = R. Số đo cung NHỎ AB và cung LỚN AB lần lượt là:',
      options: [
        { value: 'a', label: '60° và 300°' },
        { value: 'b', label: '90° và 270°' },
        { value: 'c', label: '120° và 240°' },
        { value: 'd', label: '45° và 315°' }
      ],
      answer: 'a',
      hint: 'OA = OB = AB = R ⇒ ΔOAB là tam giác đều ⇒ góc ở tâm ∠AOB = 60°.',
      explain: 'ΔOAB đều nên ∠AOB = 60° ⇒ cung nhỏ = 60°, cung lớn = 360° − 60° = 300°!'
    },
    {
      id: 'ex-14-dayR2',
      prompt: 'Cho đường tròn (O; R) có dây AB = R√2. Góc ở tâm ∠AOB bằng:',
      options: [
        { value: 'a', label: '60°' },
        { value: 'b', label: '90°' },
        { value: 'c', label: '120°' },
        { value: 'd', label: '135°' }
      ],
      answer: 'b',
      hint: 'Kiểm tra Pythagore đảo: OA² + OB² = R² + R² = 2R² = (R√2)² = AB²!',
      explain: 'Vì OA² + OB² = AB² nên ΔOAB vuông cân tại O ⇒ ∠AOB = 90°!'
    },
    {
      id: 'ex-14-kim',
      prompt: 'Lúc 4 giờ đúng (16 giờ), góc ở tâm tạo bởi kim giờ và kim phút của đồng hồ là:',
      options: [
        { value: 'a', label: '90°' },
        { value: 'b', label: '100°' },
        { value: 'c', label: '120°' },
        { value: 'd', label: '150°' }
      ],
      answer: 'c',
      hint: 'Cả vòng đồng hồ là 360° chia đều 12 giờ ⇒ mỗi khoảng 1 giờ ứng với 30°.',
      explain: '4 khoảng giờ × 30° = 120°!'
    }
  ]);

  // =========================================================================
  // BÀI 15 — MỞ RỘNG TỪ 9 → 13 TỰ LUẬN & TỪ 6 → 12 TRẮC NGHIỆM
  // =========================================================================
  addEssays('b15-type-1', [
    {
      id: 'es-15-1-vd2',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Vở ghi Vận dụng 2): Quãng đường bánh xe quay 3,3 vòng',
      prompt: 'Một bánh xe đạp có đường kính d = 650 mm (nên chu vi C = 650π mm). Khi bàn đạp quay 1 vòng thì bánh xe quay 3,3 vòng. Tính độ dài quãng đường đi được theo π và làm tròn đến mm (lấy π ≈ 3,1416):',
      steps: [
        {
          label: 'Dòng 1: Tính quãng đường theo π: S = 3,3 × 650π = ? π (mm)',
          scaffold: '💡 Nhắc nhẹ: Chỉ cần bấm 3,3 × 650 rồi giữ chữ π!',
          prefix: 'Quãng đường =',
          suffix: 'π (mm)',
          accepts: ['2145'],
          hint: '3,3 × 650 = 2145 ⇒ 2145π mm.',
          casio: cGuide(['3.3', '×', '650', '='], 'Ra 2145!')
        },
        {
          label: 'Dòng 2: Đổi ra số thập phân làm tròn hàng đơn vị mm (2145 × 3,14 ≈ 6735 mm)',
          scaffold: '',
          prefix: 'S ≈',
          suffix: 'mm',
          accepts: ['6735', '6739', '6738'],
          hint: '2145 × 3,14 = 6735,3 ≈ 6735 mm (hoặc bấm 2145π ≈ 6739 mm, cả hai đều được chấp nhận!).'
        }
      ]
    },
    {
      id: 'es-15-1-nguoc',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Bài toán ngược): Biết độ dài cung l = 5π cm, n = 75° ⇒ Tìm bán kính R',
      prompt: 'Một cung tròn có số đo n = 75° và độ dài cung l = 5π cm. Tính bán kính R của đường tròn đó:',
      steps: [
        {
          label: 'Dòng 1: Từ công thức l = (n · π · R) / 180 ⇒ R = (180 · l) / (n · π). Thay l = 5π, n = 75 tính R:',
          scaffold: '',
          prefix: 'R = (180 · 5) / 75 =',
          suffix: 'cm',
          accepts: ['12'],
          hint: 'R = 900 / 75 = 12 cm!',
          casio: cGuide(['180', '×', '5', '÷', '75', '='], 'Ra ngay 12!')
        }
      ]
    }
  ]);

  addEssays('b15-type-2', [
    {
      id: 'es-15-2-c13',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Đề luyện tập Câu 13): Diện tích hình chữ nhật trừ hình quạt 90°',
      prompt: 'Một mảnh vườn hình chữ nhật MNPQ có MN = 15 m, MQ = 8 m. Người ta xây một bồn hoa hình quạt tròn góc 90°, bán kính R = 6 m ở góc vườn. Tính diện tích hình quạt và diện tích phần vườn còn lại (lấy π ≈ 3,14, làm tròn 1 chữ số thập phân):',
      steps: [
        {
          label: 'Dòng 1: Tính diện tích hình chữ nhật MNPQ = MN · MQ',
          scaffold: '',
          prefix: 'S_hcn = 15 · 8 =',
          suffix: 'm²',
          accepts: ['120'],
          hint: '15 × 8 = 120 m².'
        },
        {
          label: 'Dòng 2: Tính diện tích hình quạt tròn góc 90°, R = 6 m theo π: Sq = (π · 6² · 90) / 360',
          scaffold: '',
          prefix: 'Sq =',
          suffix: 'm²',
          accepts: ['9π', '9pi'],
          hint: '(36 × 90) / 360 = 9 ⇒ Sq = 9π m².'
        },
        {
          label: 'Dòng 3: Tính diện tích phần còn lại S = 120 − 9π (làm tròn 1 chữ số thập phân)',
          scaffold: '',
          prefix: 'S = 120 − 9π ≈',
          suffix: 'm²',
          accepts: ['91.7', '91,7'],
          hint: '120 − 9 × 3,1416 ≈ 91,7 m².',
          casio: cGuide(['120', '-', '9', 'SHIFT', '×10ˣ', '='], 'Ra 91,725... ≈ 91,7!')
        }
      ]
    }
  ]);

  addEssays('b15-type-3', [
    {
      id: 'es-15-3-btvn1',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Vở ghi Bài 1 BTVN): Diện tích phần tô màu hình thang trừ 2 quạt tròn',
      prompt: 'Cho hình thang vuông OBCO\' có hai đáy OB = 2 cm, O\'C = 6 cm và chiều cao BC = 4√3 cm. Bên trong có hai hình quạt: quạt tâm O bán kính r = 2 cm góc 120° và quạt tâm O\' bán kính R = 6 cm góc 60°. Tính diện tích hình thang và tổng diện tích 2 hình quạt:',
      steps: [
        {
          label: 'Dòng 1: Tính diện tích hình thang S_thang = (OB + O\'C) · BC / 2 (giữ dạng a√3)',
          scaffold: '💡 Nhắc nhẹ: (2 + 6) · 4√3 / 2 = ?',
          prefix: 'S_thang =',
          suffix: 'cm²',
          accepts: ['16√3', '16can3'],
          hint: '(8 × 4√3) / 2 = 16√3 cm².'
        },
        {
          label: 'Dòng 2: Tính diện tích quạt lớn tâm O\' (R = 6, n = 60°): S1 = (π · 6² · 60) / 360',
          scaffold: '',
          prefix: 'S1 =',
          suffix: 'cm²',
          accepts: ['6π', '6pi'],
          hint: '(36 × 60) / 360 = 6 ⇒ 6π cm².'
        },
        {
          label: 'Dòng 3: Biết quạt nhỏ S2 = (π · 2² · 120)/360 = 4π/3 cm². Tính tổng S1 + S2 (dạng phân số nhân π):',
          scaffold: '',
          prefix: 'S1 + S2 = 6π + 4π/3 =',
          suffix: 'cm²',
          accepts: ['22π/3', '22/3π', '22pi/3'],
          hint: '6 + 4/3 = 18/3 + 4/3 = 22/3 ⇒ 22π/3 cm² (vậy S_tô_màu = 16√3 − 22π/3 cm²!).'
        }
      ]
    }
  ]);

  addMcqs(window.LESSON_15.items, 'b15-type-1', [
    {
      id: 'ex-15-vd1m',
      prompt: '(Vở ghi Ví dụ 1) Cho (O; R) có ∠AOB = 120°. Độ dài cung NHỎ AB và cung LỚN AB lần lượt là:',
      options: [
        { value: 'a', label: '2πR/3 và 4πR/3' },
        { value: 'b', label: 'πR/3 và 5πR/3' },
        { value: 'c', label: 'πR/2 và 3πR/2' },
        { value: 'd', label: '4πR/3 và 2πR/3' }
      ],
      answer: 'a',
      hint: 'l_nhỏ = 120·πR/180 = 2πR/3; l_lớn = 2πR − 2πR/3.',
      explain: 'Cung nhỏ = 2πR/3; cung lớn = 2πR − 2πR/3 = 4πR/3!'
    },
    {
      id: 'ex-15-vdd1',
      prompt: '(Vở ghi Vận dụng 1) Độ dài cung tròn số đo 40° của đường tròn bán kính R = 9 cm là:',
      options: [
        { value: 'a', label: 'π cm' },
        { value: 'b', label: '2π cm' },
        { value: 'c', label: '3π cm' },
        { value: 'd', label: '4π cm' }
      ],
      answer: 'b',
      hint: 'l = (n · π · R) / 180 = (40 · π · 9) / 180.',
      explain: '(40 × 9) / 180 = 360 / 180 = 2 ⇒ l = 2π cm!'
    }
  ]);

  addMcqs(window.LESSON_15.items, 'b15-type-2', [
    {
      id: 'ex-15-lr2',
      prompt: 'Một hình quạt tròn có bán kính R = 8 cm và độ dài cung l = 5 cm. Diện tích hình quạt tròn đó bằng:',
      options: [
        { value: 'a', label: '40 cm²' },
        { value: 'b', label: '20 cm²' },
        { value: 'c', label: '13 cm²' },
        { value: 'd', label: '20π cm²' }
      ],
      answer: 'b',
      hint: 'Dùng công thức siêu nhanh: Sq = (l · R) / 2!',
      explain: 'Sq = (l · R) / 2 = (5 × 8) / 2 = 20 cm²!'
    },
    {
      id: 'ex-15-timn',
      prompt: 'Một hình quạt tròn bán kính R = 6 cm có diện tích Sq = 6π cm². Số đo góc ở tâm n° của hình quạt là:',
      options: [
        { value: 'a', label: '30°' },
        { value: 'b', label: '45°' },
        { value: 'c', label: '60°' },
        { value: 'd', label: '90°' }
      ],
      answer: 'c',
      hint: 'Sq = (πR²n)/360 ⇒ 6π = (36π·n)/360 = π·n/10 ⇒ n = 60°.',
      explain: 'n = (360 × 6π) / (36π) = 60°!'
    }
  ]);

  addMcqs(window.LESSON_15.items, 'b15-type-3', [
    {
      id: 'ex-15-vkvd',
      prompt: '(Vở ghi Ví dụ vành khuyên) Diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm (O; 6 cm) và (O; 3 cm) là:',
      options: [
        { value: 'a', label: '9π cm²' },
        { value: 'b', label: '27π cm²' },
        { value: 'c', label: '36π cm²' },
        { value: 'd', label: '45π cm²' }
      ],
      answer: 'b',
      hint: 'Svk = π(R² − r²) = π(6² − 3²).',
      explain: 'Svk = π(36 − 9) = 27π cm² (≈ 84,8 cm²)!'
    },
    {
      id: 'ex-15-vktimr',
      prompt: 'Một hình vành khuyên có diện tích 16π cm² và bán kính đường tròn lớn R = 5 cm. Bán kính đường tròn nhỏ r bằng:',
      options: [
        { value: 'a', label: '2 cm' },
        { value: 'b', label: '3 cm' },
        { value: 'c', label: '4 cm' },
        { value: 'd', label: '1 cm' }
      ],
      answer: 'b',
      hint: 'π(5² − r²) = 16π ⇒ 25 − r² = 16 ⇒ r² = 9.',
      explain: 'r² = 25 − 16 = 9 ⇒ r = 3 cm!'
    }
  ]);

  // =========================================================================
  // BÀI 16 — MỞ RỘNG TỪ 6 → 11 TỰ LUẬN & TỪ 4 → 11 TRẮC NGHIỆM
  // =========================================================================
  addEssays('b16-type-1', [
    {
      id: 'es-16-1-v528',
      level: 2,
      title: 'Bài Tự luận 4 (Mức 2 • Vở ghi Bài 5.28): Đường tròn (O; R) với 2 đường thẳng a, b',
      prompt: 'Cho hai đường thẳng song song a và b. Điểm O cách đường thẳng a một khoảng d1 = 2 cm và cách đường thẳng b một khoảng d2 = 3 cm. Xét đường tròn (O; R):',
      steps: [
        {
          label: 'Dòng 1: Nếu (O; R) tiếp xúc với đường thẳng a thì bán kính R bằng bao nhiêu?',
          scaffold: '💡 Nhắc nhẹ: Tiếp xúc thì R = d1.',
          prefix: 'R =',
          suffix: 'cm',
          accepts: ['2'],
          hint: 'Tiếp xúc với a ⇒ R = d1 = 2 cm.'
        },
        {
          label: 'Dòng 2: Khi R = 2 cm, so sánh R với d2 = 3 cm ⇒ (O; 2) và đường thẳng b có bao nhiêu điểm chung?',
          scaffold: '',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['0'],
          hint: 'Vì d2 = 3 > R = 2 nên (O) và b không giao nhau (0 điểm chung).'
        }
      ]
    },
    {
      id: 'es-16-1-cat',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Tính dây cắt): Đường thẳng cắt (O; 10) với d = 6 cm',
      prompt: 'Cho đường tròn (O; 10 cm) và đường thẳng a cách tâm O một khoảng d = OH = 6 cm. Đường thẳng a cắt (O) tại hai điểm A và B. Tính độ dài đoạn AB:',
      steps: [
        {
          label: 'Dòng 1: Xét ΔOAH vuông tại H (OA = 10, OH = 6), tính AH',
          scaffold: '',
          prefix: 'AH = √(10² − 6²) =',
          suffix: 'cm',
          accepts: ['8'],
          hint: 'AH = √(100 − 36) = √64 = 8 cm.'
        },
        {
          label: 'Dòng 2: Suy ra độ dài dây cung AB = 2 · AH',
          scaffold: '',
          prefix: 'AB =',
          suffix: 'cm',
          accepts: ['16'],
          hint: 'AB = 2 × 8 = 16 cm.'
        }
      ]
    }
  ]);

  addEssays('b16-type-2', [
    {
      id: 'es-16-2-v530',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Vở ghi Bài 5.30 & Bài 8): Nửa đường tròn & 2 tiếp tuyến Ax, By',
      prompt: 'Cho nửa đường tròn (O; R) đường kính AB, hai tiếp tuyến Ax, By. Tiếp tuyến tại M cắt Ax tại C, cắt By tại D. Biết AC = 4 cm, BD = 9 cm. Tính CD và bán kính R (nhớ hệ thức AC · BD = R²):',
      steps: [
        {
          label: 'Dòng 1: Theo tính chất 2 tiếp tuyến cắt nhau: CM = AC, DM = BD ⇒ Tính CD = AC + BD',
          scaffold: '💡 Nhắc nhẹ: CD = CM + MD = AC + BD.',
          prefix: 'CD = 4 + 9 =',
          suffix: 'cm',
          accepts: ['13'],
          hint: 'CD = 4 + 9 = 13 cm.'
        },
        {
          label: 'Dòng 2: Vì OC ⊥ OD (phân giác 2 góc kề bù) và OM ⊥ CD nên OM² = CM · MD ⇔ R² = AC · BD. Tính R:',
          scaffold: '',
          prefix: 'R = √(4 · 9) =',
          suffix: 'cm',
          accepts: ['6'],
          hint: 'R² = 4 × 9 = 36 ⇒ R = 6 cm!'
        }
      ]
    },
    {
      id: 'es-16-2-b5d',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Vở ghi Bài 5d): Hai tiếp tuyến MA, MB & Hệ thức OA² = OH · OM',
      prompt: 'Từ điểm M nằm ngoài (O; 10 cm), kẻ hai tiếp tuyến MA, MB. Gọi H là giao điểm của OM và AB, biết OH = 6 cm. Áp dụng hệ thức lượng trong ΔOAM vuông tại A (OA² = OH · OM) tính OM và bán kính đường tròn ngoại tiếp tứ giác OAMB:',
      steps: [
        {
          label: 'Dòng 1: Tính OM = OA² / OH = 10² / 6 (dạng phân số tối giản)',
          scaffold: '',
          prefix: 'OM = 100 / 6 =',
          suffix: 'cm',
          accepts: ['50/3', '16.67', '16,67'],
          hint: '100 / 6 rút gọn chia 2 thành 50/3 cm.'
        },
        {
          label: 'Dòng 2: Bốn điểm O, A, M, B cùng thuộc đường tròn đường kính OM ⇒ Tính bán kính R_ngoại = OM / 2 (phân số tối giản)',
          scaffold: '',
          prefix: 'R_ngoại =',
          suffix: 'cm',
          accepts: ['25/3', '8.33', '8,33'],
          hint: '(50/3) / 2 = 25/3 cm!'
        }
      ]
    },
    {
      id: 'es-16-2-g60',
      level: 3,
      title: 'Bài Tự luận 6 (Mức 3 • Tự lực): Hai tiếp tuyến tạo góc ∠AMB = 60°',
      prompt: 'Từ điểm M ngoài đường tròn (O; 6 cm), kẻ hai tiếp tuyến MA, MB sao cho ∠AMB = 60°. Tính độ dài đoạn OM và độ dài tiếp tuyến MA:',
      steps: [
        {
          label: 'Dòng 1: MO là phân giác ∠AMB nên ∠AMO = 30°. Xét ΔOAM vuông tại A, tính OM = OA / sin 30°',
          scaffold: '',
          prefix: 'OM = 6 / sin 30° =',
          suffix: 'cm',
          accepts: ['12'],
          hint: 'sin 30° = 0,5 ⇒ OM = 6 / 0,5 = 12 cm.'
        },
        {
          label: 'Dòng 2: Tính tiếp tuyến MA = OA · cot 30° (hoặc √(OM² − OA²), giữ căn)',
          scaffold: '',
          prefix: 'MA =',
          suffix: 'cm',
          accepts: ['6√3', '√108'],
          hint: 'MA = √(12² − 6²) = √108 = 6√3 cm.'
        }
      ]
    }
  ]);

  addMcqs(window.LESSON_16.items, 'b16-type-1', [
    {
      id: 'ex-16-528m',
      prompt: '(Vở ghi Bài 5.28) Cho tâm O cách đường thẳng a là 2 cm và cách đường thẳng b là 3 cm. Nếu (O; R) cắt CẢ HAI đường thẳng a và b thì điều kiện của R là:',
      options: [
        { value: 'a', label: 'R > 2 cm' },
        { value: 'b', label: 'R > 3 cm' },
        { value: 'c', label: '2 < R < 3 cm' },
        { value: 'd', label: 'R < 2 cm' }
      ],
      answer: 'b',
      hint: 'Để cắt cả a và b thì R phải lớn hơn cả 2 cm và 3 cm ⇒ R > 3 cm.',
      explain: 'R > 3 cm thì R > d1 và R > d2 nên (O; R) cắt cả a và b!'
    },
    {
      id: 'ex-16-ttdk',
      prompt: 'Đường thẳng a là tiếp tuyến của đường tròn (O; R) tại điểm H khi và chỉ khi:',
      options: [
        { value: 'a', label: 'OH = R và OH ⊥ a' },
        { value: 'b', label: 'OH < R' },
        { value: 'c', label: 'OH > R' },
        { value: 'd', label: 'OH // a' }
      ],
      answer: 'a',
      hint: 'Tiếp tuyến luôn vuông góc với bán kính đi qua tiếp điểm!',
      explain: 'Tiếp tuyến tại H ⇔ H ∈ (O; R) (tức OH = R) và a ⊥ OH tại H.'
    },
    {
      id: 'ex-16-d4r5',
      prompt: 'Cho (O; 5 cm) và đường thẳng d có khoảng cách từ O đến d bằng 3 cm. Độ dài dây cung bị chắn bởi đường thẳng d trên (O) là:',
      options: [
        { value: 'a', label: '4 cm' },
        { value: 'b', label: '6 cm' },
        { value: 'c', label: '8 cm' },
        { value: 'd', label: '10 cm' }
      ],
      answer: 'c',
      hint: 'Nửa dây = √(5² − 3²) = 4 cm ⇒ cả dây = 2 × 4.',
      explain: 'Nửa dây là 4 cm ⇒ cả dây AB = 8 cm!'
    }
  ]);

  addMcqs(window.LESSON_16.items, 'b16-type-2', [
    {
      id: 'ex-16-530m',
      prompt: '(Vở ghi Bài 5.30 & Bài 8) Nửa đường tròn (O; R) đường kính AB, hai tiếp tuyến Ax, By, tiếp tuyến tại M cắt Ax, By tại C, D. Khẳng định nào sau đây SAI?',
      options: [
        { value: 'a', label: 'CD = AC + BD' },
        { value: 'b', label: '∠COD = 90°' },
        { value: 'c', label: 'AC · BD = R²' },
        { value: 'd', label: 'AC · BD = 2R²' }
      ],
      answer: 'd',
      hint: 'Trong ΔCOD vuông tại O có đường cao OM = R: OM² = CM · MD = AC · BD = R²!',
      explain: 'AC · BD = R² (không phải 2R²), nên câu D là khẳng định SAI!'
    },
    {
      id: 'ex-16-b7m',
      prompt: '(Vở ghi Bài 7a) Từ điểm K ngoài (O), kẻ hai tiếp tuyến KB, KC tới (O). Bốn điểm B, K, C, O cùng thuộc đường tròn đường kính nào?',
      options: [
        { value: 'a', label: 'Đường kính BC' },
        { value: 'b', label: 'Đường kính OK' },
        { value: 'c', label: 'Đường kính KB' },
        { value: 'd', label: 'Đường kính OB' }
      ],
      answer: 'b',
      hint: 'KB ⊥ OB và KC ⊥ OC ⇒ ΔKBO vuông tại B và ΔKCO vuông tại C chung cạnh huyền OK!',
      explain: 'Hai tam giác vuông ΔKBO và ΔKCO cùng có cạnh huyền OK ⇒ 4 điểm B, K, C, O thuộc đường tròn đường kính OK!'
    },
    {
      id: 'ex-16-g120',
      prompt: 'Từ M ngoài (O), kẻ hai tiếp tuyến MA, MB sao cho góc ở tâm ∠AOB = 110°. Số đo góc ∠AMB bằng:',
      options: [
        { value: 'a', label: '55°' },
        { value: 'b', label: '70°' },
        { value: 'c', label: '110°' },
        { value: 'd', label: '80°' }
      ],
      answer: 'b',
      hint: 'Trong tứ giác OAMB có ∠A = ∠B = 90° ⇒ ∠AOB + ∠AMB = 180°.',
      explain: '∠AMB = 180° − 110° = 70°!'
    },
    {
      id: 'ex-16-om13',
      prompt: 'Từ điểm M cách tâm O của đường tròn (O; 5 cm) một khoảng OM = 13 cm, kẻ tiếp tuyến MA. Độ dài MA bằng:',
      options: [
        { value: 'a', label: '8 cm' },
        { value: 'b', label: '10 cm' },
        { value: 'c', label: '12 cm' },
        { value: 'd', label: '14 cm' }
      ],
      answer: 'c',
      hint: 'ΔOAM vuông tại A ⇒ MA = √(OM² − OA²) = √(13² − 5²).',
      explain: 'MA = √(169 − 25) = √144 = 12 cm!'
    }
  ]);

  // =========================================================================
  // BÀI 17 — MỞ RỘNG TỪ 6 → 11 TỰ LUẬN & TỪ 4 → 11 TRẮC NGHIỆM
  // =========================================================================
  addEssays('b17-type-1', [
    {
      id: 'es-17-1-v525',
      level: 2,
      title: 'Bài Tự luận 4 (Mức 2 • Vở ghi Bài 5.25): Xét 3 trường hợp OO\' = 5, R = 3 với R\' = 3; 1; 8',
      prompt: 'Cho hai đường tròn (O; 3 cm) và (O\'; R\') có đoạn nối tâm OO\' = 5 cm. Xác định số điểm chung trong các trường hợp sau:',
      steps: [
        {
          label: 'Dòng 1: Khi R\' = 3 cm: Ta có R − R\' = 0 < OO\' = 5 < R + R\' = 6 ⇒ Hai đường tròn có mấy điểm chung?',
          scaffold: '💡 Nhắc nhẹ: 0 < 5 < 6 là trường hợp CẮT NHAU.',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['2'],
          hint: 'Cắt nhau ⇒ có 2 điểm chung.'
        },
        {
          label: 'Dòng 2: Khi R\' = 1 cm: So sánh OO\' = 5 với R + R\' = 4 ⇒ Hai đường tròn có mấy điểm chung?',
          scaffold: '',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['0'],
          hint: '5 > 4 ⇒ Ở ngoài nhau ⇒ 0 điểm chung.'
        },
        {
          label: 'Dòng 3: Khi R\' = 8 cm: Ta có R\' − R = 8 − 3 = 5 = OO\' ⇒ Hai đường tròn tiếp xúc trong, có mấy điểm chung?',
          scaffold: '',
          prefix: 'Số điểm chung =',
          suffix: '',
          accepts: ['1'],
          hint: 'Tiếp xúc trong ⇒ có đúng 1 điểm chung!'
        }
      ]
    },
    {
      id: 'es-17-1-thamso',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Tìm bán kính r): Biết OO\' = 9 cm, R = 6 cm',
      prompt: 'Cho hai đường tròn (O; 6 cm) và (O\'; r) có OO\' = 9 cm (với r < 6). Tìm r trong hai trường hợp tiếp xúc ngoài và tìm giá trị nguyên nhỏ nhất của r để 2 đường tròn cắt nhau:',
      steps: [
        {
          label: 'Dòng 1: Để hai đường tròn tiếp xúc ngoài thì OO\' = R + r ⇔ 9 = 6 + r ⇒ Tìm r',
          scaffold: '',
          prefix: 'r =',
          suffix: 'cm',
          accepts: ['3'],
          hint: 'r = 9 − 6 = 3 cm.'
        },
        {
          label: 'Dòng 2: Để hai đường tròn cắt nhau thì R − r < 9 < R + r ⇔ 6 + r > 9 ⇔ r > 3. Giá trị nguyên nhỏ nhất của r là:',
          scaffold: '',
          prefix: 'r_min =',
          suffix: 'cm',
          accepts: ['4'],
          hint: 'Số nguyên nhỏ nhất lớn hơn 3 là 4 cm!'
        }
      ]
    }
  ]);

  addEssays('b17-type-2', [
    {
      id: 'es-17-2-btvn1',
      level: 3,
      title: 'Bài Tự luận 4 (Mức 3 • Vở ghi Bài 1 BTVN): Hai đường tròn tiếp xúc ngoài R = 6, r = 2',
      prompt: 'Cho hai đường tròn (O; 2 cm) và (O\'; 6 cm) tiếp xúc ngoài nhau tại A. Kẻ tiếp tuyến chung ngoài BC (B ∈ (O), C ∈ (O\')). Tính OO\' và độ dài đoạn tiếp tuyến chung BC:',
      steps: [
        {
          label: 'Dòng 1: Vì hai đường tròn tiếp xúc ngoài nên OO\' = R + r',
          scaffold: '',
          prefix: 'OO\' = 6 + 2 =',
          suffix: 'cm',
          accepts: ['8'],
          hint: 'OO\' = 6 + 2 = 8 cm.'
        },
        {
          label: 'Dòng 2: Kẻ OH ⊥ O\'C ⇒ O\'H = O\'C − OB = 6 − 2 = 4 cm. Dùng Pythagore trong ΔOHO\' vuông tại H tính BC = OH = √(OO\'² − O\'H²) (giữ dạng a√3):',
          scaffold: '',
          prefix: 'BC = √(8² − 4²) =',
          suffix: 'cm',
          accepts: ['4√3', '√48'],
          hint: 'BC = √(64 − 16) = √48 = 4√3 cm (hoặc nhớ công thức nhanh tiếp tuyến chung ngoài của 2 đường tròn tiếp xúc ngoài: BC = 2√(R·r) = 2√12 = 4√3 cm!).'
        }
      ]
    },
    {
      id: 'es-17-2-ttc',
      level: 3,
      title: 'Bài Tự luận 5 (Mức 3 • Công thức vàng): Tiếp tuyến chung ngoài của (O; 9) và (O\'; 4) tiếp xúc ngoài',
      prompt: 'Cho (O; 9 cm) và (O\'; 4 cm) tiếp xúc ngoài nhau. Kẻ tiếp tuyến chung ngoài AB (A ∈ (O), B ∈ (O\')). Tính OO\' và độ dài đoạn AB:',
      steps: [
        {
          label: 'Dòng 1: Tính đoạn nối tâm OO\' = R + r',
          scaffold: '',
          prefix: 'OO\' =',
          suffix: 'cm',
          accepts: ['13'],
          hint: 'OO\' = 9 + 4 = 13 cm.'
        },
        {
          label: 'Dòng 2: Tính AB = √(OO\'² − (R − r)²) = √(13² − 5²) (hoặc 2√(R·r))',
          scaffold: '',
          prefix: 'AB =',
          suffix: 'cm',
          accepts: ['12'],
          hint: 'AB = √(169 − 25) = √144 = 12 cm (hoặc 2√(9×4) = 2×6 = 12 cm)!'
        }
      ]
    },
    {
      id: 'es-17-2-dc',
      level: 3,
      title: 'Bài Tự luận 6 (Mức 3 • Dây chung nâng cao): R = 10, r = 10, OO\' = 12 ⇒ Tính dây chung AB',
      prompt: 'Cho hai đường tròn (O; 10 cm) và (O\'; 10 cm) cắt nhau tại A và B, biết OO\' = 12 cm. Gọi H là giao điểm của OO\' và AB (OO\' là đường trung trực của AB và H là trung điểm OO\'). Tính OH, AH và dây chung AB:',
      steps: [
        {
          label: 'Dòng 1: Vì hai đường tròn có cùng bán kính R = 10 nên H là trung điểm OO\' ⇒ Tính OH = OO\' / 2',
          scaffold: '',
          prefix: 'OH =',
          suffix: 'cm',
          accepts: ['6'],
          hint: 'OH = 12 / 2 = 6 cm.'
        },
        {
          label: 'Dòng 2: Xét ΔOAH vuông tại H (OA = 10, OH = 6), tính AH',
          scaffold: '',
          prefix: 'AH = √(10² − 6²) =',
          suffix: 'cm',
          accepts: ['8'],
          hint: 'AH = √(100 − 36) = 8 cm.'
        },
        {
          label: 'Dòng 3: Tính dây chung AB = 2 · AH',
          scaffold: '',
          prefix: 'AB =',
          suffix: 'cm',
          accepts: ['16'],
          hint: 'AB = 2 × 8 = 16 cm!'
        }
      ]
    }
  ]);

  addMcqs(window.LESSON_17.items, 'b17-type-1', [
    {
      id: 'ex-17-525c',
      prompt: '(Vở ghi Bài 5.25c) Cho hai đường tròn (O; 3 cm) và (O\'; 8 cm) có OO\' = 5 cm. Vị trí tương đối của hai đường tròn là:',
      options: [
        { value: 'a', label: 'Cắt nhau' },
        { value: 'b', label: 'Tiếp xúc ngoài' },
        { value: 'c', label: 'Tiếp xúc trong' },
        { value: 'd', label: 'Ở ngoài nhau' }
      ],
      answer: 'c',
      hint: 'Kiểm tra R\' − R = 8 − 3 = 5 = OO\'!',
      explain: 'Vì OO\' = 8 − 3 = 5 cm (bằng hiệu 2 bán kính) nên hai đường tròn TIẾP XÚC TRONG!'
    },
    {
      id: 'ex-17-dt',
      prompt: '(Vở ghi Bài 5.29a) Hai đường tròn có cùng tâm (OO\' = 0) và bán kính khác nhau (R ≠ r) được gọi là:',
      options: [
        { value: 'a', label: 'Hai đường tròn tiếp xúc trong' },
        { value: 'b', label: 'Hai đường tròn đồng tâm' },
        { value: 'c', label: 'Hai đường tròn cắt nhau' },
        { value: 'd', label: 'Hai đường tròn ngoài nhau' }
      ],
      answer: 'b',
      hint: 'OO\' = 0 nghĩa là tâm O trùng tâm O\'!',
      explain: 'Hai đường tròn có OO\' = 0, R ≠ r là hai đường tròn ĐỒNG TÂM (không có điểm chung nào).'
    },
    {
      id: 'ex-17-cat',
      prompt: 'Cho hai đường tròn (O; 7 cm) và (O\'; 4 cm). Để hai đường tròn CẮT NHAU thì đoạn nối tâm OO\' phải thỏa mãn:',
      options: [
        { value: 'a', label: 'OO\' = 11 cm' },
        { value: 'b', label: 'OO\' = 3 cm' },
        { value: 'c', label: '3 cm < OO\' < 11 cm' },
        { value: 'd', label: 'OO\' > 11 cm' }
      ],
      answer: 'c',
      hint: 'Cắt nhau ⇔ R − r < OO\' < R + r.',
      explain: '7 − 4 < OO\' < 7 + 4 ⇔ 3 cm < OO\' < 11 cm!'
    },
    {
      id: 'ex-17-dung',
      prompt: 'Cho (O; 10 cm) và (O\'; 4 cm) với OO\' = 5 cm. Vị trí tương đối của hai đường tròn là:',
      options: [
        { value: 'a', label: '(O) đựng (O\')' },
        { value: 'b', label: 'Tiếp xúc trong' },
        { value: 'c', label: 'Cắt nhau' },
        { value: 'd', label: 'Ở ngoài nhau' }
      ],
      answer: 'a',
      hint: 'So sánh OO\' = 5 với hiệu R − r = 10 − 4 = 6.',
      explain: 'Vì OO\' = 5 < 6 = R − r nên đường tròn (O) ĐỰNG đường tròn (O\')!'
    }
  ]);

  addMcqs(window.LESSON_17.items, 'b17-type-2', [
    {
      id: 'ex-17-527m',
      prompt: '(Vở ghi Bài 5.27) Hai đường tròn (O) và (O\') tiếp xúc ngoài tại A. Một đường thẳng qua A cắt (O) tại B và cắt (O\') tại C. Mối quan hệ giữa hai bán kính OB và O\'C là:',
      options: [
        { value: 'a', label: 'OB ⊥ O\'C' },
        { value: 'b', label: 'OB // O\'C' },
        { value: 'c', label: 'OB = O\'C' },
        { value: 'd', label: 'OB cắt O\'C tại trung điểm' }
      ],
      answer: 'b',
      hint: 'ΔOAB cân tại O (∠B = ∠OAB) và ΔO\'AC cân tại O\' (∠C = ∠O\'AC), mà ∠OAB = ∠O\'AC (đối đỉnh) ⇒ ∠B = ∠C (so le trong)!',
      explain: 'Vì ∠OBA = ∠O\'CA ở vị trí so le trong nên OB // O\'C!'
    },
    {
      id: 'ex-17-ttc2',
      prompt: 'Hai đường tròn (O; 16 cm) và (O\'; 9 cm) tiếp xúc ngoài nhau. Độ dài đoạn tiếp tuyến chung ngoài AB bằng:',
      options: [
        { value: 'a', label: '12 cm' },
        { value: 'b', label: '24 cm' },
        { value: 'c', label: '25 cm' },
        { value: 'd', label: '20 cm' }
      ],
      answer: 'b',
      hint: 'Dùng công thức siêu nhanh AB = 2√(R · r) = 2√(16 · 9)!',
      explain: 'AB = 2√(16 × 9) = 2 × 4 × 3 = 24 cm!'
    },
    {
      id: 'ex-17-tttr',
      prompt: 'Cho hai đường tròn (O; 5 cm) và (O\'; 3 cm) cắt nhau tại A và B. Đường nối tâm OO\' có tính chất nào đối với dây chung AB?',
      options: [
        { value: 'a', label: 'OO\' song song với AB' },
        { value: 'b', label: 'OO\' bằng AB' },
        { value: 'c', label: 'OO\' là đường trung trực của AB' },
        { value: 'd', label: 'OO\' không cắt AB' }
      ],
      answer: 'c',
      hint: 'OA = OB và O\'A = O\'B ⇒ cả O và O\' đều cách đều hai đầu mút A, B!',
      explain: 'OO\' luôn là đường trung trực của dây chung AB (vuông góc tại trung điểm AB)!'
    }
  ]);
})();
