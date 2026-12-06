// CHƯƠNG V: ĐƯỜNG TRÒN — BÀI 13, BÀI 14, BÀI 15 (SGK Toán 9 Tập 1 tr.83–95)

// =========================================================================
// BÀI 13: MỞ ĐẦU VỀ ĐƯỜNG TRÒN
// =========================================================================
window.LESSON_13 = {
  id: 'bai-13',
  chapter: 'Chương V',
  chapterCode: 'c5',
  shortName: 'Bài 13',
  fullName: 'Bài 13: Mở đầu về đường tròn',
  items: [
    {
      id: 'b13-theory',
      group: 'Bài 13 (SGK tr.83–86): Mở đầu về đường tròn',
      kind: 'theory',
      icon: '⭕',
      title: 'Lý thuyết Bài 13: Đường tròn, Vị trí điểm & Tính đối xứng',
      shortTitle: 'Lý thuyết: Đường tròn & Đối xứng',
      desc: 'Hiểu bản chất đường tròn (O; R), cách nhận biết điểm trong–trên–ngoài chỉ bằng 1 phép so sánh và tính đối xứng tuyệt đẹp của đường tròn!',
      analogy: {
        icon: '📡',
        title: 'Liên tưởng: "Cục phát Wi-Fi ở tâm O!"',
        text: 'Tưởng tượng tâm O là cục phát Wi-Fi phát sóng xa đúng bằng bán kính R (ví dụ 5 mét): (1) Em đứng cách O nhỏ hơn 5m (OM < R) → Em ở BÊN TRONG vùng sóng! (2) Đứng đúng 5m (OA = R) → Em ở NGAY TRÊN viền đường tròn! (3) Đứng xa hơn 5m (ON > R) → Em ở BÊN NGOÀI mất sóng!'
      },
      cheatTag: 'Lý thuyết Bài 13',
      cheatSummary: `
        • <b>Vị trí điểm M với đường tròn (O; R)</b>:<br/>
        &nbsp;&nbsp;– <b>OM &lt; R</b> ⇒ M nằm <b>trong</b> đường tròn.<br/>
        &nbsp;&nbsp;– <b>OM = R</b> ⇒ M nằm <b>trên</b> đường tròn.<br/>
        &nbsp;&nbsp;– <b>OM &gt; R</b> ⇒ M nằm <b>ngoài</b> đường tròn.<br/>
        • <b>Tính đối xứng</b>: Có <b>1 tâm đối xứng</b> (là tâm O) và <b>vô số trục đối xứng</b> (mọi đường thẳng đi qua tâm O).
      `,
      motionSteps: [
        {
          badge: 'Bước 1 / 3 • Định nghĩa & 3 vị trí của điểm',
          heading: 'So sánh khoảng cách từ tâm O đến điểm đó với bán kính R!',
          math: 'OM < R (Trong)  |  OA = R (Trên)  |  ON > R (Ngoài)',
          explain: 'Đường tròn tâm O bán kính R, ký hiệu (O; R), là tập hợp tất cả các điểm cách đều tâm O một khoảng đúng bằng R. Muốn biết điểm bất kỳ nằm ở đâu, chỉ cần so sánh khoảng cách tới O với R!',
          why: 'Kiến thức siêu dễ ăn điểm trắc nghiệm! Chỉ cần so sánh 2 con số là ra đáp án ngay!',
          visual: () => MotionSVG.circlePoints('positions')
        },
        {
          badge: 'Bước 2 / 3 • Tính đối xứng của đường tròn',
          heading: '1 Tâm đối xứng (tâm O) — Vô số Trục đối xứng (đường đi qua O)',
          math: 'Tâm đối xứng = O  |  Trục đối xứng = Mọi đường thẳng đi qua tâm O',
          explain: 'Nếu gập tờ giấy hình tròn theo BẤT KỲ đường thẳng nào đi qua tâm O, hai nửa hình tròn sẽ chồng khít lên nhau 100%! Nên đường tròn có VÔ SỐ trục đối xứng.',
          why: 'Đề trắc nghiệm rất hay bẫy hỏi: "Đường tròn có mấy trục đối xứng? A. 1  B. 2  C. 4  D. Vô số" → Chọn ngay VÔ SỐ nhé!',
          visual: () => MotionSVG.circlePoints('symmetry')
        },
        {
          badge: 'Bước 3 / 3 • Mẹo vàng: Khi nào nhiều điểm cùng nằm trên 1 đường tròn?',
          heading: 'Chỉ cần tìm 1 điểm O cách đều TẤT CẢ các điểm đó!',
          math: 'OA = OB = OC = OD (= R) ⇒ A, B, C, D cùng thuộc đường tròn (O; R)',
          explain: '• Với Tam giác vuông ABC (vuông tại A): Trung điểm O của cạnh huyền BC cách đều 3 đỉnh (OA = OB = OC = BC/2)!\n• Với Hình chữ nhật ABCD: Giao điểm O của hai đường chéo cách đều 4 đỉnh (OA = OB = OC = OD)!',
          why: 'Đây là dạng toán chứng minh kinh điển nhất của Bài 13 — nhớ 2 hình mẫu này là làm được ngay!',
          visual: () => MotionSVG.circleRect('rect')
        }
      ]
    },
    {
      id: 'b13-type-1',
      group: 'Bài 13 (SGK tr.83–86): Mở đầu về đường tròn',
      kind: 'ex-type',
      icon: '📍',
      title: 'Dạng 13.1: Xác định vị trí của điểm so với đường tròn',
      shortTitle: 'Dạng 13.1: Vị trí điểm (Trong/Trên/Ngoài)',
      desc: 'So sánh độ dài OM với bán kính R (hoặc tính OM bằng Pythagore rồi so sánh với R).',
      cheatTag: 'Công thức Dạng 13.1',
      cheatSummary: `
        1. Tính khoảng cách <b>OM</b> từ tâm O đến điểm M (nếu có tọa độ M(x; y) với tâm O(0; 0) thì <code>OM = √(x² + y²)</code>).<br/>
        2. So sánh OM với bán kính R:<br/>
        &nbsp;&nbsp;<code>OM &lt; R</code> (trong) | <code>OM = R</code> (trên) | <code>OM &gt; R</code> (ngoài).
      `,
      generalFormula: [
        'Bước 1: Xác định rõ bán kính R của đường tròn (chú ý: nếu đề cho ĐƯỜNG KÍNH d thì phải chia đôi: R = d / 2!).',
        'Bước 2: Tính khoảng cách OM từ tâm O đến điểm M.',
        'Bước 3: So sánh OM với R để kết luận điểm M nằm trong, trên hay ngoài đường tròn.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu • Bước 1 / 2',
          heading: 'Cho đường tròn (O; 3 cm) và điểm M cách O một khoảng 3 cm, điểm N cách O là 5 cm.',
          math: 'R = 3 cm  |  OM = 3 cm  |  ON = 5 cm',
          explain: 'Ta thấy OM = 3 cm = R nên điểm M nằm TRÊN đường tròn. Còn ON = 5 cm > 3 cm (= R) nên điểm N nằm NGOÀI đường tròn!',
          why: 'Chú ý cái bẫy duy nhất của dạng này: Đề hay cho "đường kính 6 cm" thay vì "bán kính 3 cm". Luôn kiểm tra kỹ chữ BÁN KÍNH hay ĐƯỜNG KÍNH!',
          visual: () => MotionSVG.circlePoints('positions')
        },
        {
          badge: 'Bước 2 / 2 • Trường hợp có tọa độ điểm trên Oxy',
          heading: 'Cho tâm O(0; 0), R = 5 và điểm A(3; 4). Điểm A nằm ở đâu?',
          math: 'OA = √(3² + 4²) = √25 = 5 = R ⇒ Điểm A nằm TRÊN đường tròn!',
          explain: 'Với gốc tọa độ O(0; 0) và điểm A(x; y), dùng Pythagore tính ngay OA = √(x² + y²). So sánh kết quả 5 với R = 5 → bằng nhau nên nằm TRÊN!',
          why: 'Công thức OA = √(x² + y²) chính là định lý Pythagore quen thuộc!',
          visual: () => MotionSVG.circlePoints('positions')
        }
      ],
      lineByLine: [
        { math: 'Ta có bán kính đường tròn là R = 5.', why: 'Ghi rõ R để đối chiếu.' },
        { math: 'Khoảng cách từ O(0; 0) đến A(3; 4) là: OA = √(3² + 4²) = √25 = 5.', why: 'Dùng định lý Pythagore tính độ dài đoạn OA.' },
        { math: 'Vì OA = R (= 5) nên điểm A nằm trên đường tròn (O; 5).', why: 'So sánh OA với R rồi kết luận.' }
      ],
      exercises: [
        {
          id: 'ex-13-1-a',
          prompt: '(Hệ thống bài tập) Cho đường tròn (O; 4 cm). Điểm M nằm BÊN TRONG đường tròn khi nào?',
          options: [
            { label: 'OM < 4 cm', value: 'lt4' },
            { label: 'OM = 4 cm', value: 'eq4' },
            { label: 'OM > 4 cm', value: 'gt4' },
            { label: 'OM = 8 cm', value: 'eq8' }
          ],
          answer: 'lt4',
          hint: 'Nhớ ví dụ cục Wi-Fi bán kính 4 cm: muốn ở BÊN TRONG thì phải đứng gần hơn 4 cm!',
          explain: 'Điểm M nằm bên trong đường tròn (O; R) khi và chỉ khi OM < R, tức là OM < 4 cm.'
        },
        {
          id: 'ex-13-1-b',
          prompt: 'Đường tròn (O) có ĐƯỜNG KÍNH bằng 10 cm. Điểm P cách O một khoảng 6 cm. Vị trí của điểm P là:',
          options: [
            { label: 'Nằm ngoài đường tròn', value: 'out' },
            { label: 'Nằm trong đường tròn', value: 'in' },
            { label: 'Nằm trên đường tròn', value: 'on' },
            { label: 'Trùng với tâm O', value: 'center' }
          ],
          answer: 'out',
          hint: 'Cẩn thận bẫy! Đường kính = 10 cm ⇒ Bán kính R = 10 / 2 = 5 cm! Bây giờ so sánh OP = 6 cm với R = 5 cm nhé!',
          explain: 'Bán kính R = 10 : 2 = 5 cm. Vì OP = 6 cm > 5 cm (= R) nên điểm P nằm ngoài đường tròn.'
        }
      ]
    },
    {
      id: 'b13-type-2',
      group: 'Bài 13 (SGK tr.83–86): Mở đầu về đường tròn',
      kind: 'ex-type',
      icon: '🔷',
      title: 'Dạng 13.2: Chứng minh nhiều điểm cùng thuộc 1 đường tròn & Tìm bán kính',
      shortTitle: 'Dạng 13.2: 3–4 điểm cùng thuộc đường tròn',
      desc: 'Cách tìm tâm và bán kính đường tròn đi qua 3 đỉnh tam giác vuông hoặc 4 đỉnh hình chữ nhật cực nhanh!',
      cheatTag: 'Công thức Dạng 13.2',
      cheatSummary: `
        • <b>ΔABC vuông tại A</b>: 3 đỉnh A, B, C cùng thuộc đường tròn tâm <b>O là trung điểm cạnh huyền BC</b>, bán kính <b>R = BC / 2</b>.<br/>
        • <b>Hình chữ nhật ABCD</b>: 4 đỉnh cùng thuộc đường tròn tâm <b>O là giao điểm 2 đường chéo</b>, bán kính <b>R = AC / 2 = √(AB² + BC²) / 2</b>.
      `,
      generalFormula: [
        'Bước 1: Chọn điểm O làm tâm (với tam giác vuông: trung điểm cạnh huyền; với hình chữ nhật: giao điểm hai đường chéo).',
        'Bước 2: Chứng minh các khoảng cách từ O đến tất cả các đỉnh đều bằng nhau (nhờ tính chất đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền!).',
        'Bước 3: Kết luận các điểm cùng thuộc đường tròn (O; R) và tính R bằng Pythagore (nhớ chia đôi đường kính!).'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu (Hệ thống BT) • Bước 1 / 2',
          heading: 'Cho ΔABC vuông tại A có AB = 6 cm, AC = 8 cm. Tìm tâm và bán kính đường tròn đi qua 3 đỉnh A, B, C.',
          math: 'Gọi O là trung điểm BC ⇒ OA = OB = OC = BC / 2',
          explain: 'Trong tam giác vuông, đường trung tuyến OA ứng với cạnh huyền BC luôn bằng một nửa cạnh huyền: OA = OB = OC = BC / 2. Vậy O cách đều cả 3 đỉnh A, B, C!',
          why: 'Chỉ cần nhớ tính chất lớp 8 "Trung tuyến ứng với cạnh huyền = 1/2 cạnh huyền" là xong ngay phần chứng minh!',
          visual: () => MotionSVG.circleRect('tri')
        },
        {
          badge: 'Bước 2 / 2 • Tính bán kính R = BC / 2',
          heading: 'BC = √(6² + 8²) = 10 cm ⇒ Bán kính R = 10 / 2 = 5 cm',
          math: 'BC² = 6² + 8² = 100 ⇒ BC = 10 cm ⇒ R = BC / 2 = 5 cm',
          explain: 'Dùng Pythagore tính cạnh huyền BC = 10 cm. Vì BC là ĐƯỜNG KÍNH nên bán kính R = 10 : 2 = 5 cm!',
          why: 'Nhớ bước chia 2 ở cuối cùng để lấy BÁN KÍNH (rất nhiều bạn quên chia 2 rồi khoanh nhầm 10 cm!).',
          visual: () => MotionSVG.circleRect('tri')
        }
      ],
      lineByLine: [
        { math: 'Gọi O là trung điểm của cạnh huyền BC.', why: 'Chọn tâm đường tròn đi qua 3 đỉnh tam giác vuông.' },
        { math: 'Vì ΔABC vuông tại A có OA là đường trung tuyến nên OA = OB = OC = BC / 2.', why: 'Chứng minh 3 điểm A, B, C cách đều O.' },
        { math: 'Áp dụng Pythagore: BC = √(6² + 8²) = 10 (cm) ⇒ R = BC / 2 = 5 (cm).', why: 'Tính bán kính đường tròn ngoại tiếp tam giác vuông.' }
      ],
      exercises: [
        {
          id: 'ex-13-2-a',
          prompt: '(Hệ thống bài tập) Tâm của đường tròn đi qua 3 đỉnh của tam giác vuông MNP (vuông tại M) là:',
          options: [
            { label: 'Trung điểm cạnh huyền NP', value: 'np' },
            { label: 'Đỉnh góc vuông M', value: 'm' },
            { label: 'Trung điểm cạnh MN', value: 'mn' },
            { label: 'Trọng tâm tam giác MNP', value: 'g' }
          ],
          answer: 'np',
          hint: 'Tam giác vuông tại M thì cạnh huyền là cạnh đối diện M, tức là NP. Tâm luôn là trung điểm cạnh huyền!',
          explain: 'Đường tròn ngoại tiếp tam giác vuông luôn có tâm là trung điểm cạnh huyền (NP) và bán kính bằng nửa cạnh huyền.'
        },
        {
          id: 'ex-13-2-b',
          prompt: 'Cho hình chữ nhật ABCD có AB = 6 cm, BC = 8 cm. Bán kính đường tròn đi qua 4 đỉnh A, B, C, D bằng:',
          diagram: () => MotionSVG.circleRect('rect'),
          options: [
            { label: '5 cm', value: '5' },
            { label: '10 cm', value: '10' },
            { label: '7 cm', value: '7' },
            { label: '14 cm', value: '14' }
          ],
          answer: '5',
          hint: 'Đường chéo AC = √(6² + 8²) = 10 cm chính là đường kính. Bán kính R = AC / 2 = 5 cm!',
          explain: 'Giao điểm O của 2 đường chéo cách đều 4 đỉnh nên R = AC/2 = √(6² + 8²)/2 = 10/2 = 5 (cm).'
        }
      ]
    }
  ]
};

// =========================================================================
// BÀI 14: CUNG VÀ DÂY CỦA MỘT ĐƯỜNG TRÒN
// =========================================================================
window.LESSON_14 = {
  id: 'bai-14',
  chapter: 'Chương V',
  chapterCode: 'c5',
  shortName: 'Bài 14',
  fullName: 'Bài 14: Cung và dây của một đường tròn',
  items: [
    {
      id: 'b14-theory',
      group: 'Bài 14 (SGK tr.87–90): Cung và dây',
      kind: 'theory',
      icon: '🏹',
      title: 'Lý thuyết Bài 14: Dây cung, Đường kính, Góc ở tâm & Số đo cung',
      shortTitle: 'Lý thuyết: Dây, Góc ở tâm & Cung',
      desc: 'Phân biệt dây cung và cung tròn như chiếc cung tên, hiểu quan hệ vuông góc OH ⊥ AB để dùng Pythagore, và biết tính số đo cung nhỏ – cung lớn trong 3 giây!',
      analogy: {
        icon: '🏹',
        title: 'Liên tưởng: "Chiếc CUNG TÊN của người thợ săn!"',
        text: 'Nhìn chiếc cung tên: Phần sợi dây thẳng căng ngang gọi là DÂY CUNG (AB). Phần thân gỗ cong cong ở trên gọi là CUNG TRÒN! Dây nào đi qua tâm O là DÂY DÀI NHẤT (gọi là Đường kính = 2R). Còn khi bắn mũi tên thẳng từ tâm O vuông góc với dây (OH ⊥ AB), mũi tên luôn chẻ ĐÔI sợi dây làm 2 nửa bằng nhau (HA = HB = AB/2)!'
      },
      cheatTag: 'Lý thuyết Bài 14',
      cheatSummary: `
        • <b>Đường kính là dây lớn nhất</b>: Mọi dây AB luôn thỏa <b>AB ≤ 2R</b>.<br/>
        • <b>Đường kính vuông góc với dây</b>: Nếu <code>OH ⊥ AB</code> thì <b>H là trung điểm AB</b> (<code>HA = HB = AB/2</code>) ⇒ Pythagore: <code>R² = OH² + (AB/2)²</code>.<br/>
        • <b>Số đo cung</b>:<br/>
        &nbsp;&nbsp;– <b>sđ cung nhỏ AB = góc ở tâm ∠AOB</b>.<br/>
        &nbsp;&nbsp;– <b>sđ cung lớn AB = 360° − sđ cung nhỏ AB</b>.
      `,
      motionSteps: [
        {
          badge: 'Bước 1 / 3 • Dây cung & Đường kính vuông góc với dây',
          heading: 'Kẻ OH ⊥ AB ⇒ H là trung điểm AB & Tạo ra ΔOHA vuông tại H!',
          math: 'HA = HB = AB / 2  &nbsp;|&nbsp;  R² = OH² + HA²',
          explain: 'Khi hạ đường vuông góc OH từ tâm O xuống dây cung AB, ta lập tức có: (1) H chia đôi dây AB (HA = AB/2); (2) Tam giác OHA vuông tại H có cạnh huyền là bán kính R = OA! Dùng Pythagore là tính được mọi thứ!',
          why: 'Đây là "chìa khóa vạn năng" của Chương Đường tròn: Cứ thấy dây cung + bán kính → Kẻ OH ⊥ AB → Dùng Pythagore!',
          visual: () => MotionSVG.chordDistance({ rLabel: 'R = OA', dLabel: 'OH', halfLabel: 'HA = AB/2', chordLabel: 'AB = 2·HA' })
        },
        {
          badge: 'Bước 2 / 3 • Góc ở tâm & Cung nhỏ',
          heading: 'Góc có đỉnh tại tâm O là GÓC Ở TÂM — Số đo cung nhỏ = Góc ở tâm!',
          math: 'sđ cung nhỏ AB = ∠AOB (ví dụ: ∠AOB = 100° ⇒ sđ cung nhỏ = 100°)',
          explain: 'Hai bán kính OA, OB tạo ra góc ở tâm ∠AOB. Phần đường tròn màu đỏ nằm bên trong góc đó là CUNG NHỎ AB, có số đo bằng ĐÚNG góc ở tâm ∠AOB!',
          why: 'Quá dễ nhớ: Góc ở tâm mở rộng bao nhiêu độ thì cung nhỏ chắn nó có số đo bấy nhiêu độ!',
          visual: () => MotionSVG.centralArc({ deg: 100 })
        },
        {
          badge: 'Bước 3 / 3 • Tính số đo Cung lớn',
          heading: 'Cả vòng tròn là 360° ⇒ Cung lớn = 360° − Cung nhỏ!',
          math: 'sđ cung lớn AB = 360° − 100° = 260°',
          explain: 'Cung nhỏ (màu đỏ) và cung lớn (màu xanh) ghép lại thành trọn vẹn cả đường tròn 360°. Nên muốn tìm cung lớn, chỉ việc lấy 360° trừ đi cung nhỏ!',
          why: 'Nửa đường tròn có số đo 180°, cả đường tròn là 360°.',
          visual: () => MotionSVG.centralArc({ deg: 100 })
        }
      ]
    },
    {
      id: 'b14-type-1',
      group: 'Bài 14 (SGK tr.87–90): Cung và dây',
      kind: 'ex-type',
      icon: '📏',
      title: 'Dạng 14.1: Tính độ dài dây cung hoặc khoảng cách từ tâm O đến dây',
      shortTitle: 'Dạng 14.1: Dây cung & Khoảng cách OH',
      desc: 'Áp dụng công thức Pythagore trong tam giác vuông OHA để tính OH, dây AB hoặc bán kính R cực chuẩn!',
      cheatTag: 'Công thức Dạng 14.1',
      cheatSummary: `
        Kẻ <code>OH ⊥ AB</code> ⇒ <code>HA = AB / 2</code>.<br/>
        Áp dụng Pythagore trong ΔOHA vuông tại H:<br/>
        • Tìm khoảng cách: <code>OH = √(R² − HA²)</code><br/>
        • Tìm nửa dây: <code>HA = √(R² − OH²)</code> ⇒ <b>AB = 2 · HA</b> (nhớ nhân 2!)
      `,
      generalFormula: [
        'Bước 1: Kẻ OH ⊥ AB tại H ⇒ H là trung điểm dây AB (HA = HB = AB/2).',
        'Bước 2: Xét ΔOHA vuông tại H có cạnh huyền OA = R. Dùng định lý Pythagore: OA² = OH² + HA².',
        'Bước 3: Nếu đề hỏi độ dài dây AB, sau khi tìm được HA nhớ NHÂN 2 (AB = 2 · HA)!'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu (Hệ thống BT) • Bước 1 / 2',
          heading: 'Cho đường tròn (O; 5 cm) và dây AB = 8 cm. Tính khoảng cách OH từ tâm O đến dây AB.',
          math: 'OA = R = 5 cm  |  AB = 8 cm ⇒ HA = 8 / 2 = 4 cm',
          explain: 'Kẻ OH ⊥ AB tại H. Vì bán kính vuông góc với dây thì đi qua trung điểm dây, ta chia đôi dây AB ngay: HA = 8 : 2 = 4 cm!',
          why: 'Lỗi hay gặp nhất của học sinh 5 điểm: lấy nguyên dây AB = 8 đưa vào Pythagore (5² − 8² ra số âm!). Nhớ CHIA ĐÔI dây AB trước nhé!',
          visual: () => MotionSVG.chordDistance({ rLabel: 'R = 5', dLabel: 'OH = ?', halfLabel: 'HA = 4', chordLabel: 'AB = 8' })
        },
        {
          badge: 'Bước 2 / 2 • Dùng Pythagore tính OH',
          heading: 'OH = √(OA² − HA²) = √(5² − 4²) = √9 = 3 cm',
          math: 'OH² = 5² − 4² = 25 − 16 = 9 ⇒ OH = 3 (cm)',
          explain: 'Trong ΔOHA vuông tại H, OA = 5 là cạnh huyền nên tìm cạnh góc vuông OH phải dùng phép TRỪ: 5² − 4² = 9 ⇒ OH = 3 cm.',
          why: 'Kiểm tra lại: 3 < 5 (khoảng cách từ tâm đến dây luôn nhỏ hơn bán kính R) → Chuẩn 100%!',
          visual: () => MotionSVG.chordDistance({ rLabel: 'R = 5', dLabel: 'OH = 3', halfLabel: 'HA = 4', chordLabel: 'AB = 8' })
        }
      ],
      lineByLine: [
        { math: 'Đề hỏi khoảng cách OH từ tâm O đến dây AB ⇒ Kẻ OH ⊥ AB tại H. Do đường kính vuông góc với dây thì đi qua trung điểm dây nên H là trung điểm AB.', why: 'Giải thích rõ vì sao kẻ OH ⊥ AB và vì sao suy ra được H là trung điểm AB.' },
        { math: 'Do H là trung điểm AB nên HA = AB / 2. Do đề bài cho AB = 8 cm, thay vào ta có: HA = 8 / 2 = 4 (cm).', why: 'Viết công thức chữ HA = AB/2 trước, rồi ghi rõ thay AB = 8 từ đề bài vào.' },
        { math: 'Xét ΔOHA vuông tại H, ta đã biết 2 cạnh là OA = R = 5 cm (đề cho) và HA = 4 cm (vừa tính), thiếu OH ⇒ Áp dụng định lý Pythagore: OA² = OH² + HA² ⇒ OH² = OA² − HA².', why: 'Nêu rõ đã biết 2 cạnh nào và thiếu OH nên mới dùng Pythagore.' },
        { math: 'Do OA = 5 cm và HA = 4 cm, thay vào công thức trên ta có: OH² = 5² − 4² = 25 − 16 = 9 ⇒ OH = √9 = 3 (cm).', why: 'Ghi rõ bước thay số OA = 5, HA = 4 để hiểu tại sao ra 5² − 4².' }
      ],
      exercises: [
        {
          id: 'ex-14-1-a',
          prompt: '(Hệ thống bài tập) Cho đường tròn (O; 5 cm) và dây AB = 6 cm. Tính khoảng cách OH từ tâm O đến dây AB?',
          diagram: () => MotionSVG.chordDistance({ rLabel: 'R = 5', dLabel: 'OH = ?', halfLabel: 'HA = 3', chordLabel: 'AB = 6' }),
          options: [
            { label: '4 cm', value: '4' },
            { label: '3 cm', value: '3' },
            { label: '2 cm', value: '2' },
            { label: '√11 cm', value: 'sqrt11' }
          ],
          answer: '4',
          hint: 'Chia đôi dây AB: HA = 6 / 2 = 3 cm. Sau đó dùng Pythagore: OH = √(5² − 3²) = √(25 − 9) = √16!',
          explain: 'HA = 6/2 = 3 cm. Trong ΔOHA vuông tại H: OH = √(5² − 3²) = √16 = 4 (cm).'
        },
        {
          id: 'ex-14-1-b',
          prompt: 'Cho đường tròn (O; 10 cm), khoảng cách từ tâm O đến dây MN là OH = 6 cm. Tính độ dài CẢ DÂY MN?',
          diagram: () => MotionSVG.chordDistance({ rLabel: 'R = 10', dLabel: 'OH = 6', halfLabel: 'HM = ?', chordLabel: 'MN = ?' }),
          options: [
            { label: '16 cm', value: '16' },
            { label: '8 cm', value: '8' },
            { label: '12 cm', value: '12' },
            { label: '20 cm', value: '20' }
          ],
          answer: '16',
          hint: 'Bước 1: Tìm nửa dây HM = √(10² − 6²) = √64 = 8 cm. Bước 2: Đừng quên NHÂN ĐÔI để ra cả dây MN = 2 × 8!',
          explain: 'HM = √(10² − 6²) = 8 cm ⇒ Độ dài cả dây MN = 2 · HM = 16 (cm).'
        }
      ]
    },
    {
      id: 'b14-type-2',
      group: 'Bài 14 (SGK tr.87–90): Cung và dây',
      kind: 'ex-type',
      icon: '🧭',
      title: 'Dạng 14.2: Tính góc ở tâm, số đo cung nhỏ & cung lớn',
      shortTitle: 'Dạng 14.2: Góc ở tâm & Số đo cung',
      desc: 'Tính số đo cung nhỏ, cung lớn khi biết góc ở tâm hoặc khi biết tam giác OAB đều / vuông cân!',
      cheatTag: 'Công thức Dạng 14.2',
      cheatSummary: `
        • <b>sđ cung nhỏ AB = ∠AOB</b>.<br/>
        • <b>sđ cung lớn AB = 360° − sđ cung nhỏ AB</b>.<br/>
        • <em>Mẹo hay gặp:</em> Nếu dây <code>AB = R</code> ⇒ ΔOAB là <b>tam giác đều</b> (OA = OB = AB = R) ⇒ <b>∠AOB = 60°</b>!
      `,
      generalFormula: [
        'Bước 1: Tìm góc ở tâm ∠AOB (nếu đề cho trực tiếp thì lấy luôn; nếu đề cho AB = R thì ΔOAB đều nên ∠AOB = 60°; nếu OA ⊥ OB thì ∠AOB = 90°).',
        'Bước 2: Kết luận sđ cung nhỏ AB = ∠AOB.',
        'Bước 3: Tính sđ cung lớn AB = 360° − sđ cung nhỏ AB.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu • Bước 1 / 2',
          heading: 'Cho đường tròn (O; R) có dây AB = R. Tính số đo cung nhỏ AB và cung lớn AB.',
          math: 'OA = OB = R và AB = R ⇒ ΔOAB đều ⇒ ∠AOB = 60°',
          explain: 'Vì A và B nằm trên đường tròn nên OA = OB = R. Đề lại cho thêm AB = R ⇒ Ba cạnh tam giác OAB bằng nhau! Đó là tam giác ĐỀU nên mọi góc đều bằng 60°!',
          why: 'Đây là mẹo cực kỳ hay ra thi: Thấy dây = R → nghĩ ngay đến Tam giác đều → Góc ở tâm 60°!',
          visual: () => MotionSVG.centralArc({ deg: 60 })
        },
        {
          badge: 'Bước 2 / 2 • Suy ra số đo cung nhỏ và cung lớn',
          heading: 'Cung nhỏ = 60°  |  Cung lớn = 360° − 60° = 300°',
          math: 'sđ cung nhỏ AB = 60°  &nbsp;|&nbsp;  sđ cung lớn AB = 360° − 60° = 300°',
          explain: 'Số đo cung nhỏ bằng đúng góc ở tâm 60°. Lấy cả vòng tròn 360° trừ 60° được cung lớn 300°!',
          why: 'Thử cộng lại: 60° + 300° = 360° → Chính xác tuyệt đối!',
          visual: () => MotionSVG.centralArc({ deg: 60 })
        }
      ],
      lineByLine: [
        { math: 'Xét ΔOAB có OA = OB = AB (= R) nên ΔOAB là tam giác đều.', why: 'Tam giác có 3 cạnh bằng nhau là tam giác đều.' },
        { math: '⇒ ∠AOB = 60° ⇒ sđ cung nhỏ AB = 60°.', why: 'Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó.' },
        { math: '⇒ sđ cung lớn AB = 360° − 60° = 300°.', why: 'Tổng số đo cung nhỏ và cung lớn bằng 360°.' }
      ],
      exercises: [
        {
          id: 'ex-14-2-a',
          prompt: 'Cho đường tròn (O) có góc ở tâm ∠AOB = 120°. Số đo CUNG LỚN AB bằng bao nhiêu?',
          diagram: () => MotionSVG.centralArc({ deg: 120 }),
          options: [
            { label: '240°', value: '240' },
            { label: '120°', value: '120' },
            { label: '60°', value: '60' },
            { label: '180°', value: '180' }
          ],
          answer: '240',
          hint: 'Cung nhỏ AB = 120°. Vậy cung lớn AB = 360° − 120°!',
          explain: 'sđ cung lớn AB = 360° − sđ cung nhỏ AB = 360° − 120° = 240°.'
        },
        {
          id: 'ex-14-2-b',
          prompt: 'Trên đồng hồ lúc 3 giờ đúng, kim giờ và kim phút tạo góc ở tâm 90°. Số đo cung nhỏ chắn giữa hai kim là:',
          diagram: () => MotionSVG.centralArc({ deg: 90 }),
          options: [
            { label: '90°', value: '90' },
            { label: '270°', value: '270' },
            { label: '180°', value: '180' },
            { label: '45°', value: '45' }
          ],
          answer: '90',
          hint: 'Số đo cung nhỏ bằng ĐÚNG số đo góc ở tâm chắn nó!',
          explain: 'Vì góc ở tâm bằng 90° nên số đo cung nhỏ bằng 90° (còn cung lớn bằng 270°).'
        }
      ]
    }
  ]
};

// =========================================================================
// BÀI 15: ĐỘ DÀI CUNG TRÒN. DIỆN TÍCH HÌNH QUẠT TRÒN VÀ HÌNH VÀNH KHUYÊN
// =========================================================================
window.LESSON_15 = {
  id: 'bai-15',
  chapter: 'Chương V',
  chapterCode: 'c5',
  shortName: 'Bài 15',
  fullName: 'Bài 15: Độ dài cung tròn, Hình quạt & Hình vành khuyên',
  items: [
    {
      id: 'b15-theory',
      group: 'Bài 15 (SGK tr.91–95): Độ dài cung, Quạt & Vành khuyên',
      kind: 'theory',
      icon: '🍕',
      title: 'Lý thuyết Bài 15: 4 Công thức vàng (Chiếc bánh Pizza & Đĩa CD)',
      shortTitle: 'Lý thuyết: Cung, Quạt & Vành khuyên',
      desc: 'Nhớ trọn bộ 4 công thức chỉ bằng 1 hình ảnh cực dễ thương: Cả cái bánh Pizza (360°), 1 miếng Pizza (hình quạt n°), viền vỏ bánh (cung tròn l), và chiếc bánh Donut (hình vành khuyên)!',
      analogy: {
        icon: '🍕',
        title: 'Liên tưởng: "Cắt bánh Pizza (Hình quạt) & Khoét lỗ bánh Donut (Vành khuyên)"!',
        text: '• Cả cái bánh tròn là 360° có viền dài C = 2πR và diện tích S = πR².\n• Em cắt 1 miếng Pizza góc n° (tức là chiếm tỉ lệ n/360 của cả bánh) ⇒ Độ dài viền vỏ bánh (cung tròn) là l = (n/360)·2πR = (n/180)·πR, và diện tích miếng bánh (hình quạt) là S_quạt = (n/360)·πR²!\n• Còn Hình vành khuyên giống chiếc đĩa CD / bánh Donut: Lấy diện tích hình tròn LỚN trừ đi lỗ tròn NHỎ: S_vành = πR² − πr² = π(R² − r²)!'
      },
      cheatTag: 'Lý thuyết Bài 15',
      cheatSummary: `
        • <b>Chu vi đường tròn</b>: <code>C = 2πR = πd</code><br/>
        • <b>Độ dài cung tròn n°</b>: <code>l = ${frac('n', '180')} · πR</code><br/>
        • <b>Diện tích hình tròn</b>: <code>S = πR²</code><br/>
        • <b>Diện tích hình quạt n°</b>: <code>S_q = ${frac('n', '360')} · πR² = ${frac('l · R', '2')}</code><br/>
        • <b>Diện tích hình vành khuyên</b>: <code>S_v = π(R² − r²)</code> (R &gt; r)
      `,
      interactiveLab: 'sector-lab',
      motionSteps: [
        {
          badge: 'Bước 1 / 3 • Chu vi đường tròn & Độ dài cung tròn l',
          heading: `Cả vòng: C = 2πR  ⇒  Cung n°: l = ${frac('n', '180')} · πR`,
          math: `l = ${frac('n', '360')} · 2πR = ${frac('n', '180')} · πR`,
          explain: 'Vì 2 chia 360 rút gọn còn 180 ở mẫu, ta được công thức siêu gọn l = (n/180)·πR! (Chú ý: đề không bảo lấy π ≈ 3,14 thì cứ để nguyên chữ π cho đẹp và chính xác!).',
          why: 'Hiểu bản chất tỉ lệ n/360 giúp em không bao giờ nhầm mẫu 180 (của độ dài cung) với mẫu 360 (của diện tích quạt)!',
          visual: () => MotionSVG.sectorAndRing('sector', { deg: 60, R: '10 cm' })
        },
        {
          badge: 'Bước 2 / 3 • Diện tích hình quạt tròn (Miếng bánh Pizza)',
          heading: `S_quạt = ${frac('n', '360')} · πR²  =  ${frac('l · R', '2')}`,
          math: `S_q = ${frac('n', '360')} · πR²  &nbsp;(hoặc S_q = ${frac('l · R', '2')} khi đã biết độ dài cung l)`,
          explain: 'Diện tích cả hình tròn là πR². Miếng quạt góc n° chiếm n/360 phần nên diện tích bằng (n/360)·πR². Ngoài ra, nếu đã tính độ dài cung l rồi thì lấy l nhân R chia 2 (giống diện tích tam giác đáy l, cao R)!',
          why: 'Công thức l·R/2 siêu tiện khi đề đã cho sẵn độ dài cung l mà không cho góc n°!',
          visual: () => MotionSVG.sectorAndRing('sector', { deg: 90, R: '8 cm' })
        },
        {
          badge: 'Bước 3 / 3 • Diện tích hình vành khuyên (Mặt đĩa CD)',
          heading: 'S_vành khuyên = Hình tròn LỚN − Hình tròn NHỎ = π(R² − r²)',
          math: 'S_v = πR² − πr² = π(R² − r²)  (với R > r)',
          explain: 'Hình vành khuyên là phần viền nằm giữa hai đường tròn đồng tâm (bán kính ngoài R, bán kính lỗ trong r). Chỉ cần lấy bình phương R trừ bình phương r rồi nhân với π!',
          why: 'Cảnh báo lỗi hay sai: R² − r² KHÁC (R − r)² nhé! Ví dụ R = 5, r = 3 thì R² − r² = 25 − 9 = 16 (không phải (5−3)² = 4 đâu nha!).',
          visual: () => MotionSVG.sectorAndRing('ring', { R: '6 cm', r: '4 cm' })
        }
      ]
    },
    {
      id: 'b15-type-1',
      group: 'Bài 15 (SGK tr.91–95): Độ dài cung, Quạt & Vành khuyên',
      kind: 'ex-type',
      icon: '➰',
      title: 'Dạng 15.1: Tính chu vi đường tròn và độ dài cung tròn n°',
      shortTitle: 'Dạng 15.1: Chu vi & Độ dài cung l',
      desc: 'Thay đúng R và n° vào công thức l = (n/180)·πR, rút gọn phân số thật khéo.',
      cheatTag: 'Công thức Dạng 15.1',
      cheatSummary: `
        • <b>Chu vi</b>: <code>C = 2πR = πd</code> (lấy <code>π ≈ 3,14</code> khi đề yêu cầu).<br/>
        • <b>Độ dài cung</b>: <code>l = ${frac('n', '180')} · πR</code>.<br/>
        • <em>Chú ý:</em> Nếu đề cho đường kính d → tính <code>R = d / 2</code> trước!
      `,
      generalFormula: [
        'Bước 1: Đọc kỹ đề tìm bán kính R (nếu cho đường kính d thì R = d/2) và số đo góc n° của cung.',
        'Bước 2: Thay vào công thức l = (n / 180) · π · R.',
        'Bước 3: Rút gọn phân số n/180 trước cho số nhỏ rồi nhân với R và π.'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu • Bước 1 / 2',
          heading: 'Tính độ dài cung 60° của đường tròn có bán kính R = 6 cm.',
          math: 'Đã biết: n = 60°, R = 6 cm',
          explain: 'Viết công thức ra trước: l = (n/180)·πR. Thay n = 60 và R = 6 vào.',
          why: 'Luôn viết công thức chữ trước khi thay số để có điểm công thức và tránh nhầm 180 với 360.',
          visual: () => MotionSVG.sectorAndRing('sector', { deg: 60, R: '6 cm' })
        },
        {
          badge: 'Bước 2 / 2 • Rút gọn phân số ra kết quả đẹp',
          heading: 'l = (60 / 180) · π · 6 = (1/3) · 6π = 2π ≈ 6,28 cm',
          math: `l = ${frac('60', '180')} · π · 6 = ${frac('1', '3')} · 6π = 2π (cm)`,
          explain: 'Rút gọn 60/180 = 1/3. Lấy 1/3 nhân 6 được 2. Vậy l = 2π cm (nếu đổi ra số thập phân thì nhân 3,14 được ≈ 6,28 cm).',
          why: 'Rút gọn 60/180 thành 1/3 trước giúp nhẩm bằng đầu cũng ra, không sợ bấm máy sai!',
          visual: () => MotionSVG.sectorAndRing('sector', { deg: 60, R: '6 cm' })
        }
      ],
      lineByLine: [
        { math: `Áp dụng công thức độ dài cung tròn: l = ${frac('n', '180')} · πR.`, why: 'Nêu đúng công thức của Bài 15.' },
        { math: `Thay n = 60 và R = 6: l = ${frac('60', '180')} · π · 6 = 2π (cm).`, why: 'Rút gọn 60/180 = 1/3 rồi nhân với 6.' }
      ],
      exercises: [
        {
          id: 'ex-15-1-a',
          prompt: '(Hệ thống bài tập) Tính chu vi vành xe đạp có đường kính d = 20 cm (lấy π ≈ 3,14, làm tròn đến hàng đơn vị)?',
          options: [
            { label: '63 cm', value: '63' },
            { label: '126 cm', value: '126' },
            { label: '31 cm', value: '31' },
            { label: '314 cm', value: '314' }
          ],
          answer: '63',
          hint: 'Chu vi C = π · d = 3,14 × 20 = 62,8 ≈ 63 cm! (Nhớ đề cho ĐƯỜNG KÍNH d = 20 nên dùng πd, không nhân thêm 2 nữa!).',
          explain: 'C = π · d ≈ 3,14 · 20 = 62,8 ≈ 63 (cm).'
        },
        {
          id: 'ex-15-1-b',
          prompt: 'Tính độ dài cung tròn 90° của đường tròn có bán kính R = 8 cm (giữ nguyên π):',
          diagram: () => MotionSVG.sectorAndRing('sector', { deg: 90, R: '8 cm' }),
          options: [
            { label: '4π cm', value: '4pi' },
            { label: '2π cm', value: '2pi' },
            { label: '8π cm', value: '8pi' },
            { label: '16π cm', value: '16pi' }
          ],
          answer: '4pi',
          hint: 'l = (90 / 180) · π · 8 = (1/2) · 8π!',
          explain: 'l = (90/180) · π · 8 = (1/2) · 8π = 4π (cm).'
        }
      ]
    },
    {
      id: 'b15-type-2',
      group: 'Bài 15 (SGK tr.91–95): Độ dài cung, Quạt & Vành khuyên',
      kind: 'ex-type',
      icon: '🍰',
      title: 'Dạng 15.2: Tính diện tích hình quạt tròn',
      shortTitle: 'Dạng 15.2: Diện tích hình quạt tròn',
      desc: 'Tính diện tích miếng quạt tròn theo công thức S = (n/360)·πR² (nhớ bình phương bán kính R²!).',
      cheatTag: 'Công thức Dạng 15.2',
      cheatSummary: `
        • Biết góc n° và R: <code>S_q = ${frac('n', '360')} · πR²</code><br/>
        • Biết độ dài cung l và R: <code>S_q = ${frac('l · R', '2')}</code><br/>
        • <em>Lưu ý:</em> Diện tích luôn có <b>R²</b> và mẫu là <b>360</b>!
      `,
      generalFormula: [
        'Bước 1: Xác định bán kính R và góc ở tâm n° (hoặc độ dài cung l).',
        'Bước 2: Chọn công thức phù hợp: S_q = (n / 360) · πR² hoặc S_q = (l · R) / 2.',
        'Bước 3: Tính R² trước, rút gọn phân số n/360 rồi nhân lại (ghi đúng đơn vị cm², dm², m²).'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu (Hệ thống BT) • Bước 1 / 2',
          heading: 'Tính diện tích hình quạt tròn bán kính R = 6 cm, ứng với cung 60°.',
          math: `S_q = ${frac('n', '360')} · πR² = ${frac('60', '360')} · π · 6²`,
          explain: 'Thay n = 60 và R = 6 vào công thức. Chú ý 6² = 6 × 6 = 36 (đừng nhầm thành 6 × 2 = 12 nhé!).',
          why: 'Phân biệt nhanh: Độ dài cung có R mũ 1 (chia 180), Diện tích quạt có R mũ 2 (chia 360)!',
          visual: () => MotionSVG.sectorAndRing('sector', { deg: 60, R: '6 cm' })
        },
        {
          badge: 'Bước 2 / 2 • Rút gọn siêu đẹp',
          heading: 'S_q = (1/6) · 36π = 6π cm²',
          math: `S_q = ${frac('1', '6')} · 36π = 6π (cm²)`,
          explain: '60/360 rút gọn thành 1/6. Lấy 36 chia 6 được 6. Vậy diện tích là 6π cm²!',
          why: 'Đơn vị diện tích luôn có mũ 2 (cm²).',
          visual: () => MotionSVG.sectorAndRing('sector', { deg: 60, R: '6 cm' })
        }
      ],
      lineByLine: [
        { math: `Áp dụng công thức diện tích hình quạt tròn: S_q = ${frac('n', '360')} · πR².`, why: 'Viết công thức chuẩn SGK.' },
        { math: `Thay n = 60 và R = 6: S_q = ${frac('60', '360')} · π · 6² = ${frac('1', '6')} · 36π = 6π (cm²).`, why: 'Tính 6² = 36 và rút gọn 60/360 = 1/6.' }
      ],
      exercises: [
        {
          id: 'ex-15-2-a',
          prompt: '(Hệ thống bài tập) Diện tích hình quạt tròn có bán kính R = 10 cm và góc ở tâm 90° bằng:',
          diagram: () => MotionSVG.sectorAndRing('sector', { deg: 90, R: '10 cm' }),
          options: [
            { label: '25π cm²', value: '25pi' },
            { label: '50π cm²', value: '50pi' },
            { label: '100π cm²', value: '100pi' },
            { label: '5π cm²', value: '5pi' }
          ],
          answer: '25pi',
          hint: 'S_q = (90 / 360) · π · 10² = (1/4) · 100π!',
          explain: 'S_q = (90/360) · π · 10² = (1/4) · 100π = 25π (cm²).'
        },
        {
          id: 'ex-15-2-b',
          prompt: '(Hệ thống bài tập) Một hình quạt có bán kính R = 4 cm và độ dài cung tròn l = 6 cm. Diện tích hình quạt đó bằng:',
          options: [
            { label: '12 cm²', value: '12' },
            { label: '24 cm²', value: '24' },
            { label: '10 cm²', value: '10' },
            { label: '12π cm²', value: '12pi' }
          ],
          answer: '12',
          hint: 'Đề cho sẵn độ dài cung l = 6 cm và R = 4 cm → Dùng ngay công thức thứ 2: S_q = (l · R) / 2 = (6 × 4) / 2!',
          explain: 'S_q = (l · R) / 2 = (6 · 4) / 2 = 12 (cm²).'
        }
      ]
    },
    {
      id: 'b15-type-3',
      group: 'Bài 15 (SGK tr.91–95): Độ dài cung, Quạt & Vành khuyên',
      kind: 'ex-type',
      icon: '💿',
      title: 'Dạng 15.3: Tính diện tích hình vành khuyên (Đĩa CD, Đường viền tròn)',
      shortTitle: 'Dạng 15.3: Diện tích hình vành khuyên',
      desc: 'Áp dụng công thức S = π(R² − r²) cực dễ nhớ để giải các bài toán thực tế về đĩa CD, bồn hoa!',
      cheatTag: 'Công thức Dạng 15.3',
      cheatSummary: `
        • <b>S_vành khuyên = π(R² − r²)</b> (với R là bán kính lớn, r là bán kính nhỏ).<br/>
        • <em>Tuyệt đối tránh nhầm:</em> Tính <b>R²</b> và <b>r²</b> riêng rồi mới trừ nhau!
      `,
      generalFormula: [
        'Bước 1: Xác định bán kính lớn R và bán kính nhỏ r (nếu đề cho đường kính thì nhớ chia 2 trước!).',
        'Bước 2: Tính bình phương R² và r², sau đó lấy R² − r².',
        'Bước 3: Nhân kết quả với π (hoặc 3,14 nếu đề yêu cầu làm tròn).'
      ],
      motionSteps: [
        {
          badge: 'Ví dụ mẫu • Bước 1 / 2',
          heading: 'Tính diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm (O; 6 cm) và (O; 4 cm).',
          math: 'R = 6 cm, r = 4 cm ⇒ R² = 36, r² = 16',
          explain: 'Bán kính vòng ngoài R = 6 cm ⇒ R² = 36. Bán kính vòng trong r = 4 cm ⇒ r² = 16.',
          why: 'Tính riêng R² và r² ra trước sẽ tránh 100% lỗi nhầm thành (6 − 4)² = 4!',
          visual: () => MotionSVG.sectorAndRing('ring', { R: '6 cm', r: '4 cm' })
        },
        {
          badge: 'Bước 2 / 2 • Trừ hai bình phương và nhân π',
          heading: 'S_v = π(36 − 16) = 20π ≈ 62,8 cm²',
          math: 'S_v = π(6² − 4²) = π(36 − 16) = 20π (cm²)',
          explain: 'Lấy 36 − 16 = 20, nhân thêm π là xong: 20π cm²! Quá nhẹ nhàng!',
          why: 'Bài hình vành khuyên gần như là câu "cho điểm" trong đề kiểm tra HK1, nhất định phải lấy trọn nhé!',
          visual: () => MotionSVG.sectorAndRing('ring', { R: '6 cm', r: '4 cm' })
        }
      ],
      lineByLine: [
        { math: 'Áp dụng công thức diện tích hình vành khuyên: S = π(R² − r²).', why: 'Viết công thức tổng quát.' },
        { math: 'Thay R = 6 cm, r = 4 cm: S = π(6² − 4²) = π(36 − 16) = 20π (cm²).', why: 'Tính bình phương từng số rồi trừ nhau.' }
      ],
      exercises: [
        {
          id: 'ex-15-3-a',
          prompt: '(Hệ thống bài tập) Tính diện tích hình vành khuyên giới hạn bởi (O; 5 cm) và (O; 3 cm) (giữ nguyên π):',
          diagram: () => MotionSVG.sectorAndRing('ring', { R: '5 cm', r: '3 cm' }),
          options: [
            { label: '16π cm²', value: '16pi' },
            { label: '4π cm²', value: '4pi' },
            { label: '34π cm²', value: '34pi' },
            { label: '8π cm²', value: '8pi' }
          ],
          answer: '16pi',
          hint: 'S = π(5² − 3²) = π(25 − 9)! Đừng lấy (5 − 3)² = 4 nhé!',
          explain: 'S = π(5² − 3²) = π(25 − 9) = 16π (cm²).'
        },
        {
          id: 'ex-15-3-b',
          prompt: 'Mặt một chiếc đĩa CD có bán kính ngoài R = 6 cm và lỗ tròn ở giữa bán kính r = 1 cm. Diện tích phần ghi dữ liệu của đĩa CD là:',
          options: [
            { label: '35π cm²', value: '35pi' },
            { label: '25π cm²', value: '25pi' },
            { label: '5π cm²', value: '5pi' },
            { label: '37π cm²', value: '37pi' }
          ],
          answer: '35pi',
          hint: 'Áp dụng công thức hình vành khuyên: S = π(6² − 1²) = π(36 − 1)!',
          explain: 'S = π(6² − 1²) = π(36 − 1) = 35π (cm²).'
        }
      ]
    }
  ]
};
