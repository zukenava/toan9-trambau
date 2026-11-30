// BÀI TẬP TỰ LUẬN TỪNG DÒNG TUẦN TỰ (SCAFFOLDING GIẢM DẦN: NHIỀU → ÍT → KHÔNG) — CHƯƠNG IV (BÀI 11 & BÀI 12)
// Quy tắc: Phải làm ĐÚNG từng dòng mới mở khóa dòng tiếp theo, không nhảy cóc được!

window.SCAFFOLD_ESSAYS = window.SCAFFOLD_ESSAYS || {};

function cGuide(keys, note) {
  return { keys, note };
}

Object.assign(window.SCAFFOLD_ESSAYS, {
  // =========================================================================
  // BÀI 11 — DẠNG 1.1: TÍNH TỈ SỐ LƯỢNG GIÁC TRONG TAM GIÁC VUÔNG
  // =========================================================================
  'type-1-1': [
    {
      id: 'es-1-1-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính tỉ số lượng giác góc B',
      prompt: 'Cho ΔABC vuông tại A có AB = 6 cm, AC = 8 cm. Tính sin B và tan B theo đúng trình tự suy luận từng dòng:',
      steps: [
        {
          label: 'Dòng 1: Đề hỏi sin B → Viết công thức sin B = Đối / Huyền = AC / BC → Xác định cạnh còn THIẾU',
          scaffold: '💡 Gợi ý nhiều: Đề hỏi sin B. Công thức: sin B = Cạnh đối / Cạnh huyền. Nhìn ΔABC vuông tại A, đứng ở góc B: cạnh đối là AC (đề đã cho = 8 cm), còn cạnh huyền là cạnh đối diện góc vuông A (đề CHƯA cho!). Vậy ta phải tìm cạnh nào trước?',
          prefix: 'Vì sin B = AC / BC mà đề mới cho AC = 8, chưa biết cạnh huyền ⇒ Cần tìm cạnh:',
          suffix: '(gõ tên cạnh, vd: BC)',
          accepts: ['BC', 'CB'],
          hint: 'Trong ΔABC vuông tại A, cạnh huyền đối diện góc vuông A là cạnh BC.'
        },
        {
          label: 'Dòng 2: Do đã biết 2 cạnh góc vuông (AB, AC) → Dùng Pythagore tìm BC',
          scaffold: '💡 Gợi ý nhiều: Áp dụng định lý Pythagore cho ΔABC vuông tại A: BC² = AB² + AC². Do đề bài cho AB = 6 cm và AC = 8 cm, thay AB bằng 6 và AC bằng 8 ta có: BC² = 6² + 8² = 36 + 64 = 100. Tính BC = √100:',
          prefix: 'Do AB = 6, AC = 8 ⇒ BC² = 6² + 8² = 100 ⇒ BC =',
          suffix: 'cm',
          accepts: ['10'],
          hint: 'BC = √100 = 10 cm.',
          casio: cGuide(['√', '6', 'x²', '+', '8', 'x²', '='], 'Máy tính Casio fx-580VN X tự kéo dài dấu căn, bấm = ra ngay 10!')
        },
        {
          label: 'Dòng 3: Quay lại công thức ở Dòng 1 để tính sin B',
          scaffold: '💡 Gợi ý nhiều: Quay lại công thức sin B = AC / BC. Do đề cho AC = 8 cm và ở Dòng 2 ta vừa tính được BC = 10 cm, thay vào ta có sin B = 8/10. Rút gọn phân số:',
          prefix: 'Do AC = 8, BC = 10 ⇒ sin B = AC / BC = 8/10 =',
          suffix: '(viết phân số tối giản hoặc số thập phân)',
          accepts: ['4/5', '0.8', '0,8', '8/10'],
          hint: 'Chia cả tử và mẫu cho 2: 8/10 = 4/5 (hoặc 0,8).',
          casio: cGuide(['8', 'a/b', '10', '='], 'Nhập phân số 8/10 rồi bấm = máy tự rút gọn thành 4/5! Bấm thêm [S⇔D] nếu muốn xem 0.8.')
        },
        {
          label: 'Dòng 4: Tính tan B (Tan đoàn kết = Đối / Kề = AC / AB)',
          scaffold: '💡 Gợi ý nhiều: Viết công thức tan B = AC / AB. Do đề bài đã cho sẵn AC = 8 cm và AB = 6 cm nên thay trực tiếp vào: tan B = 8/6. Rút gọn phân số:',
          prefix: 'Do AC = 8, AB = 6 ⇒ tan B = AC / AB = 8/6 =',
          suffix: '(viết phân số tối giản)',
          accepts: ['4/3', '8/6'],
          hint: 'Chia cả tử và mẫu cho 2: 8/6 = 4/3.',
          casio: cGuide(['8', 'a/b', '6', '='], 'Bấm phân số 8/6 rồi = máy tự rút gọn ra 4/3!')
        }
      ]
    },
    {
      id: 'es-1-1-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tự suy ra cạnh thiếu rồi tìm cos B, cot B',
      prompt: 'Cho ΔABC vuông tại A có cạnh huyền BC = 13 cm, cạnh đối AC = 5 cm. Tính cos B và cot B:',
      steps: [
        {
          label: 'Dòng 1: Viết công thức cos B = Kề / Huyền = AB / BC → Hiện thiếu cạnh AB ⇒ Dùng Pythagore tìm AB',
          scaffold: '💡 Nhắc nhẹ: Ta có BC² = AB² + AC² ⇒ AB² = BC² − AC². Do đề cho BC = 13 và AC = 5, thay vào tính AB:',
          prefix: 'Do BC = 13, AC = 5 ⇒ AB = √(13² − 5²) =',
          suffix: 'cm',
          accepts: ['12'],
          hint: 'AB = √(169 − 25) = √144 = 12.',
          casio: cGuide(['√', '13', 'x²', '−', '5', 'x²', '='], 'Bấm đúng thứ tự cạnh huyền 13 trước, trừ 5 sau → ra 12.')
        },
        {
          label: 'Dòng 2: Thay AB (vừa tính) và BC (đề cho = 13) vào công thức cos B = AB / BC',
          scaffold: '💡 Nhắc nhẹ: Cos không hư = Kề / Huyền = AB / BC.',
          prefix: 'cos B =',
          suffix: '',
          accepts: ['12/13'],
          hint: 'Do AB = 12 và BC = 13 ⇒ cos B = 12/13.',
          casio: cGuide(['12', 'a/b', '13', '='], 'Phân số 12/13 đã tối giản.')
        },
        {
          label: 'Dòng 3: Thay AB (vừa tính) và AC (đề cho = 5) vào công thức cot B = AB / AC',
          scaffold: '💡 Nhắc nhẹ: Cot kết đoàn = Kề / Đối = AB / AC.',
          prefix: 'cot B =',
          suffix: '',
          accepts: ['12/5', '2.4', '2,4'],
          hint: 'Do AB = 12 và AC = 5 ⇒ cot B = 12/5.',
          casio: cGuide(['12', 'a/b', '5', '='], 'Bấm 12/5 = để kiểm tra tối giản.')
        }
      ]
    },
    {
      id: 'es-1-1-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Không có gợi ý sẵn!',
      prompt: 'Cho ΔMNP vuông tại M có MN = 9 cm, MP = 12 cm. Em tự giải từng dòng để tính sin N và cos N:',
      steps: [
        {
          label: 'Dòng 1: Tính cạnh huyền NP',
          scaffold: '',
          prefix: 'NP =',
          suffix: 'cm',
          accepts: ['15'],
          hint: 'NP = √(9² + 12²) = √(81 + 144) = √225 = 15.',
          casio: cGuide(['√', '9', 'x²', '+', '12', 'x²', '='], 'Tính nhanh cạnh huyền NP = 15.')
        },
        {
          label: 'Dòng 2: Tính sin N (phân số tối giản)',
          scaffold: '',
          prefix: 'sin N =',
          suffix: '',
          accepts: ['4/5', '0.8', '0,8', '12/15'],
          hint: 'Đối góc N là MP = 12, huyền là NP = 15 ⇒ sin N = 12/15 = 4/5.',
          casio: cGuide(['12', 'a/b', '15', '='], 'Máy tự rút gọn 12/15 thành 4/5.')
        },
        {
          label: 'Dòng 3: Tính cos N (phân số tối giản)',
          scaffold: '',
          prefix: 'cos N =',
          suffix: '',
          accepts: ['3/5', '0.6', '0,6', '9/15'],
          hint: 'Kề góc N là MN = 9, huyền là NP = 15 ⇒ cos N = 9/15 = 3/5.',
          casio: cGuide(['9', 'a/b', '15', '='], 'Máy tự rút gọn 9/15 thành 3/5.')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 11 — DẠNG 1.2: TÌM CẠNH NHỜ GÓC ĐẶC BIỆT 30°, 45°, 60°
  // =========================================================================
  'type-1-2': [
    {
      id: 'es-1-2-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tìm cạnh đối & cạnh kề khi biết góc 30°',
      prompt: 'Cho ΔABC vuông tại A có góc B = 30° và cạnh huyền BC = 12 cm. Tính AC và AB:',
      steps: [
        {
          label: 'Dòng 1: Tra bảng giá trị sin 30°',
          scaffold: '💡 Gợi ý nhiều: Hàng sin đếm 1-2-3 dưới căn chia 2 ⇒ sin 30° = √1 / 2 = 1/2 (hoặc 0,5).',
          prefix: 'sin 30° =',
          suffix: '',
          accepts: ['1/2', '0.5', '0,5'],
          hint: 'sin 30° = 1/2.',
          casio: cGuide(['sin', '3', '0', '='], 'Bấm sin 30 = ra ngay 1/2 (nhớ màn hình có chữ D!).')
        },
        {
          label: 'Dòng 2: Tính cạnh đối AC = BC · sin 30°',
          scaffold: '💡 Gợi ý nhiều: Ta có sin B = AC / BC ⇒ AC = BC · sin 30° = 12 · (1/2).',
          prefix: 'AC = 12 · (1/2) =',
          suffix: 'cm',
          accepts: ['6'],
          hint: '12 chia 2 bằng 6 cm.',
          casio: cGuide(['12', '×', 'sin', '30', '='], 'Bấm thẳng 12 × sin(30) = ra ngay 6!')
        },
        {
          label: 'Dòng 3: Tính cạnh kề AB = BC · cos 30°',
          scaffold: '💡 Gợi ý nhiều: cos 30° = √3/2 ⇒ AB = 12 · (√3/2). Lấy 12 chia 2 được 6, giữ nguyên √3!',
          prefix: 'AB =',
          suffix: 'cm (bấm nút √ bên dưới để gõ căn)',
          accepts: ['6√3', '6*√3'],
          hint: '12 · (√3/2) = 6√3 cm.',
          casio: cGuide(['12', '×', 'cos', '30', '='], 'Casio fx-580VN X hiển thị đẹp chính xác 6√3!')
        }
      ]
    },
    {
      id: 'es-1-2-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Biết cạnh kề và góc 45°, tính cạnh đối & huyền',
      prompt: 'Cho ΔABC vuông tại A có góc C = 45° và cạnh kề AC = 5 cm. Tính AB và BC:',
      steps: [
        {
          label: 'Dòng 1: Tính cạnh đối AB dựa vào tan 45°',
          scaffold: '💡 Nhắc nhẹ: tan 45° = AB / AC ⇒ AB = AC · tan 45°.',
          prefix: 'AB =',
          suffix: 'cm',
          accepts: ['5'],
          hint: 'Vì tan 45° = 1 nên AB = 5 · 1 = 5 cm.',
          casio: cGuide(['5', '×', 'tan', '45', '='], 'Ra ngay 5.')
        },
        {
          label: 'Dòng 2: Tính cạnh huyền BC dựa vào cos 45° (hoặc Pythagore)',
          scaffold: '💡 Nhắc nhẹ: BC = AC / cos 45° = 5 : (√2/2) = 5√2.',
          prefix: 'BC =',
          suffix: 'cm',
          accepts: ['5√2'],
          hint: 'BC = √(5² + 5²) = √50 = 5√2 cm.',
          casio: cGuide(['5', '÷', 'cos', '45', '='], 'Máy tự trục căn thức và hiện ngay 5√2!')
        }
      ]
    },
    {
      id: 'es-1-2-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tìm cạnh huyền khi biết góc 60°',
      prompt: 'Cho tam giác vuông có góc nhọn 60° và cạnh KỀ bằng 4 cm. Tự tính cạnh huyền và cạnh đối:',
      steps: [
        {
          label: 'Dòng 1: Tính cạnh huyền',
          scaffold: '',
          prefix: 'Cạnh huyền =',
          suffix: 'cm',
          accepts: ['8'],
          hint: 'cos 60° = Kề / Huyền = 4 / Huyền ⇒ Huyền = 4 / cos 60° = 4 / 0,5 = 8 cm.',
          casio: cGuide(['4', '÷', 'cos', '60', '='], 'Bấm 4 ÷ cos(60) = ra ngay 8!')
        },
        {
          label: 'Dòng 2: Tính cạnh đối',
          scaffold: '',
          prefix: 'Cạnh đối =',
          suffix: 'cm',
          accepts: ['4√3'],
          hint: 'tan 60° = Đối / 4 ⇒ Đối = 4 · tan 60° = 4√3 cm.',
          casio: cGuide(['4', '×', 'tan', '60', '='], 'Máy tính hiện ngay 4√3!')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 11 — DẠNG 1.3: TÍNH GIÁ TRỊ BIỂU THỨC GÓC ĐẶC BIỆT
  // =========================================================================
  'type-1-3': [
    {
      id: 'es-1-3-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính A = 2·sin 30° + 4·cos² 45°',
      prompt: 'Tính giá trị biểu thức A = 2·sin 30° + 4·cos² 45° theo từng dòng:',
      steps: [
        {
          label: 'Dòng 1: Tính cụm thứ nhất: 2 · sin 30°',
          scaffold: '💡 Gợi ý nhiều: Tra bảng có sin 30° = 1/2. Thay vào: 2 · (1/2) = ?',
          prefix: '2 · sin 30° =',
          suffix: '',
          accepts: ['1'],
          hint: '2 nhân 1/2 bằng 1.',
          casio: cGuide(['2', '×', 'sin', '30', '='], 'Bấm 2 × sin(30) = ra 1.')
        },
        {
          label: 'Dòng 2: Tính cos² 45° = (cos 45°)²',
          scaffold: '💡 Gợi ý nhiều: cos 45° = √2/2 ⇒ Bình phương cả tử và mẫu: (√2)² / 2² = 2/4 = 1/2.',
          prefix: 'cos² 45° =',
          suffix: '',
          accepts: ['1/2', '0.5', '0,5'],
          hint: '(√2/2)² = 2/4 = 1/2.',
          casio: cGuide(['(', 'cos', '45', ')', 'x²', '='], 'Nhớ đóng ngoặc trước khi bấm x² để tính cos² 45° → ra 1/2!')
        },
        {
          label: 'Dòng 3: Cộng hai cụm lại tính A = 1 + 4 · (1/2)',
          scaffold: '💡 Gợi ý nhiều: Tính nhân trước: 4 · (1/2) = 2, rồi cộng 1!',
          prefix: 'A =',
          suffix: '',
          accepts: ['3'],
          hint: 'A = 1 + 2 = 3.',
          casio: cGuide(['1', '+', '4', '×', '1/2', '='], 'Kết quả cuối cùng A = 3.')
        }
      ]
    },
    {
      id: 'es-1-3-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tính B = 4·sin² 60° − tan 45°',
      prompt: 'Tính B = 4·sin² 60° − tan 45° tuần tự từng dòng:',
      steps: [
        {
          label: 'Dòng 1: Tính sin² 60°',
          scaffold: '💡 Nhắc nhẹ: sin 60° = √3/2 ⇒ bình phương cả tử và mẫu.',
          prefix: 'sin² 60° =',
          suffix: '',
          accepts: ['3/4', '0.75', '0,75'],
          hint: '(√3/2)² = 3/4.',
          casio: cGuide(['(', 'sin', '60', ')', 'x²', '='], 'Bấm (sin 60)² = ra 3/4.')
        },
        {
          label: 'Dòng 2: Thay vào tính B = 4 · (3/4) − tan 45°',
          scaffold: '💡 Nhắc nhẹ: tan 45° = 1.',
          prefix: 'B =',
          suffix: '',
          accepts: ['2'],
          hint: '4 · (3/4) = 3; lấy 3 − 1 = 2.',
          casio: cGuide(['4', '×', '(', 'sin', '60', ')', 'x²', '−', 'tan', '45', '='], 'Kiểm tra lại cả biểu thức trên Casio → ra 2!')
        }
      ]
    },
    {
      id: 'es-1-3-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tính C = tan² 60° + 2·cos 60°',
      prompt: 'Em tự tính C = tan² 60° + 2·cos 60° theo 2 dòng:',
      steps: [
        {
          label: 'Dòng 1: Tính tan² 60°',
          scaffold: '',
          prefix: 'tan² 60° =',
          suffix: '',
          accepts: ['3'],
          hint: 'tan 60° = √3 ⇒ (√3)² = 3.',
          casio: cGuide(['(', 'tan', '60', ')', 'x²', '='], 'Ra ngay 3.')
        },
        {
          label: 'Dòng 2: Tính giá trị cuối cùng của C',
          scaffold: '',
          prefix: 'C =',
          suffix: '',
          accepts: ['4'],
          hint: 'cos 60° = 1/2 ⇒ 2·cos 60° = 1 ⇒ C = 3 + 1 = 4.',
          casio: cGuide(['3', '+', '2', '×', 'cos', '60', '='], 'Kết quả C = 4.')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 11 — DẠNG 2.1: ĐỔI VỀ GÓC NHỎ HƠN 45°
  // =========================================================================
  'type-2-1': [
    {
      id: 'es-2-1-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Đổi sin 72° về góc nhỏ hơn 45°',
      prompt: 'Viết sin 72° thành tỉ số lượng giác của góc nhỏ hơn 45° theo từng bước:',
      steps: [
        {
          label: 'Dòng 1: Tìm góc phụ của 72° (lấy 90° − 72°)',
          scaffold: '💡 Gợi ý nhiều: Hai góc phụ nhau cộng lại bằng 90°. Lấy 90 − 72 = ?',
          prefix: '90° − 72° =',
          suffix: '°',
          accepts: ['18', '18°'],
          hint: '90 − 72 = 18°.',
          casio: cGuide(['90', '−', '72', '='], 'Ra 18°.')
        },
        {
          label: 'Dòng 2: Áp dụng Phụ chéo (sin đổi thành cos)',
          scaffold: '💡 Gợi ý nhiều: Viết tên hàm mới (cos) ghép với góc 18° vừa tìm (ví dụ: cos 18°).',
          prefix: 'sin 72° =',
          suffix: '',
          accepts: ['cos18°', 'cos18'],
          hint: 'sin 72° = cos 18°.'
        }
      ]
    },
    {
      id: 'es-2-1-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Đổi tan 68°20\' (góc có phút!)',
      prompt: 'Viết tan 68°20\' thành tỉ số lượng giác của góc nhỏ hơn 45°:',
      steps: [
        {
          label: 'Dòng 1: Tính 90° − 68°20\' bằng cách tách 90° = 89°60\'',
          scaffold: '💡 Nhắc nhẹ: Độ trừ độ (89 − 68), phút trừ phút (60 − 20).',
          prefix: "89°60' − 68°20' =",
          suffix: "(ví dụ: 21°40')",
          accepts: ["21°40'"],
          hint: "89 − 68 = 21°; 60 − 20 = 40' ⇒ 21°40'.",
          casio: cGuide(['90', "° ' \"", '−', '68', "° ' \"", '20', "° ' \"", '='], "Bấm nút độ [° ' \"] trên Casio, máy tính thẳng ra 21°40'0\" không lo trừ nhầm!")
        },
        {
          label: 'Dòng 2: Viết kết quả Phụ chéo (tan đổi thành cot)',
          scaffold: '💡 Nhắc nhẹ: tan đổi sang cot!',
          prefix: "tan 68°20' =",
          suffix: '',
          accepts: ["cot21°40'"],
          hint: "tan 68°20' = cot 21°40'."
        }
      ]
    },
    {
      id: 'es-2-1-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Đổi cot 79°15\'',
      prompt: 'Tự đổi cot 79°15\' thành tỉ số lượng giác của góc nhỏ hơn 45°:',
      steps: [
        {
          label: 'Dòng 1: Tính góc phụ 90° − 79°15\'',
          scaffold: '',
          prefix: "90° − 79°15' =",
          suffix: '',
          accepts: ["10°45'"],
          hint: "89°60' − 79°15' = 10°45'.",
          casio: cGuide(['90', "° ' \"", '−', '79', "° ' \"", '15', "° ' \"", '='], "Ra ngay 10°45'!")
        },
        {
          label: 'Dòng 2: Viết kết quả hoàn chỉnh',
          scaffold: '',
          prefix: "cot 79°15' =",
          suffix: '',
          accepts: ["tan10°45'"],
          hint: "cot đổi chéo thành tan ⇒ tan 10°45'."
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 11 — DẠNG 2.2: SO SÁNH TỈ SỐ LƯỢNG GIÁC
  // =========================================================================
  'type-2-2': [
    {
      id: 'es-2-2-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): So sánh cos 70° và sin 35°',
      prompt: 'So sánh cos 70° và sin 35° không dùng máy tính theo từng dòng:',
      steps: [
        {
          label: 'Dòng 1: Đổi cos 70° sang sin để cùng tên với sin 35°',
          scaffold: '💡 Gợi ý nhiều: Dùng Phụ chéo: cos 70° = sin(90° − 70°) = sin ...°?',
          prefix: 'cos 70° =',
          suffix: '',
          accepts: ['sin20°', 'sin20'],
          hint: '90° − 70° = 20° ⇒ cos 70° = sin 20°.'
        },
        {
          label: 'Dòng 2: So sánh sin 20° với sin 35° (điền dấu <, > hoặc =)',
          scaffold: '💡 Gợi ý nhiều: Với SIN, góc nhỏ hơn thì SIN nhỏ hơn! Vì 20° < 35° nên điền dấu gì?',
          prefix: 'cos 70°',
          suffix: 'sin 35°',
          accepts: ['<'],
          hint: 'Vì 20° < 35° ⇒ sin 20° < sin 35° ⇒ cos 70° < sin 35°.'
        }
      ]
    },
    {
      id: 'es-2-2-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): So sánh tan 50° và cot 30°',
      prompt: 'So sánh tan 50° và cot 30° theo từng bước:',
      steps: [
        {
          label: 'Dòng 1: Đổi cot 30° sang tan',
          scaffold: '💡 Nhắc nhẹ: cot α = tan(90° − α).',
          prefix: 'cot 30° =',
          suffix: '',
          accepts: ['tan60°', 'tan60'],
          hint: 'cot 30° = tan(90° − 30°) = tan 60°.'
        },
        {
          label: 'Dòng 2: Điền dấu <, > hoặc = giữa tan 50° và cot 30°',
          scaffold: '💡 Nhắc nhẹ: So sánh tan 50° và tan 60°.',
          prefix: 'tan 50°',
          suffix: 'cot 30°',
          accepts: ['<'],
          hint: 'Vì 50° < 60° ⇒ tan 50° < tan 60° ⇒ tan 50° < cot 30°.'
        }
      ]
    },
    {
      id: 'es-2-2-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): So sánh sin 55° và cos 35°',
      prompt: 'Tự đổi cùng tên rồi điền dấu <, > hoặc =:',
      steps: [
        {
          label: 'Dòng 1: Đổi cos 35° sang sin',
          scaffold: '',
          prefix: 'cos 35° =',
          suffix: '',
          accepts: ['sin55°', 'sin55'],
          hint: 'cos 35° = sin(90° − 35°) = sin 55°.'
        },
        {
          label: 'Dòng 2: Kết luận dấu so sánh',
          scaffold: '',
          prefix: 'sin 55°',
          suffix: 'cos 35°',
          accepts: ['='],
          hint: 'Vì 55° + 35° = 90° nên sin 55° = cos 35°!'
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 11 — DẠNG 2.3: RÚT GỌN BIỂU THỨC BẰNG GÓC PHỤ NHAU
  // =========================================================================
  'type-2-3': [
    {
      id: 'es-2-3-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính P = sin 38° − cos 52° + 3',
      prompt: 'Tính nhanh P = sin 38° − cos 52° + 3 theo từng dòng:',
      steps: [
        {
          label: 'Dòng 1: Đổi cos 52° sang sin (vì 38° + 52° = 90°)',
          scaffold: '💡 Gợi ý nhiều: Giữ nguyên sin 38°, chỉ đổi cos 52° = sin(90° − 52°) = ?',
          prefix: 'cos 52° =',
          suffix: '',
          accepts: ['sin38°', 'sin38'],
          hint: 'cos 52° = sin 38°.'
        },
        {
          label: 'Dòng 2: Thay vào tính P = sin 38° − sin 38° + 3',
          scaffold: '💡 Gợi ý nhiều: Hai số giống nhau trừ nhau bằng 0, chỉ còn lại + 3!',
          prefix: 'P =',
          suffix: '',
          accepts: ['3'],
          hint: 'P = 0 + 3 = 3.'
        }
      ]
    },
    {
      id: 'es-2-3-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tính Q = (tan 40° / cot 50°) + 4',
      prompt: 'Tính giá trị Q = (tan 40° / cot 50°) + 4:',
      steps: [
        {
          label: 'Dòng 1: Đổi cot 50° sang tan',
          scaffold: '💡 Nhắc nhẹ: 40° + 50° = 90°.',
          prefix: 'cot 50° =',
          suffix: '',
          accepts: ['tan40°', 'tan40'],
          hint: 'cot 50° = tan(90° − 50°) = tan 40°.'
        },
        {
          label: 'Dòng 2: Tính giá trị cuối của Q',
          scaffold: '💡 Nhắc nhẹ: tan 40° / tan 40° = 1.',
          prefix: 'Q =',
          suffix: '',
          accepts: ['5'],
          hint: 'Q = 1 + 4 = 5.'
        }
      ]
    },
    {
      id: 'es-2-3-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tính R = sin² 20° + sin² 70°',
      prompt: 'Tính R = sin² 20° + sin² 70° (gợi ý: nhớ sin² α + cos² α = 1):',
      steps: [
        {
          label: 'Dòng 1: Đổi sin 70° sang cos',
          scaffold: '',
          prefix: 'sin 70° =',
          suffix: '',
          accepts: ['cos20°', 'cos20'],
          hint: 'Vì 70° + 20° = 90° nên sin 70° = cos 20°.'
        },
        {
          label: 'Dòng 2: Tính R = sin² 20° + cos² 20°',
          scaffold: '',
          prefix: 'R =',
          suffix: '',
          accepts: ['1'],
          hint: 'Với mọi góc nhọn α luôn có sin² α + cos² α = 1 ⇒ R = 1!'
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 11 — DẠNG 3.1: DÙNG MTCT TÍNH TỈ SỐ LƯỢNG GIÁC
  // =========================================================================
  'type-3-1': [
    {
      id: 'es-3-1-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Bấm máy tính cos 52°15\'',
      prompt: 'Dùng máy tính Casio tính cos 52°15\' (làm tròn đến chữ số thập phân thứ ba):',
      steps: [
        {
          label: 'Dòng 1: Bấm máy và đọc 4 chữ số sau dấu phẩy',
          scaffold: '💡 Gợi ý nhiều: Xem kỹ các phím Casio màu đen bên dưới, bấm đúng nút [° \' "] sau số 52 và sau số 15!',
          prefix: "cos 52°15' ≈ 0,6122... ⇒ Làm tròn 3 chữ số là:",
          suffix: '',
          accepts: ['0.612', '0,612'],
          hint: 'Chữ số thứ 4 là 2 (< 5) nên giữ nguyên 0,612.',
          casio: cGuide(['cos', '52', "° ' \"", '15', "° ' \"", '='], 'Màn hình hiện 0.612217... Nhìn chữ số thứ 4 là 2 < 5 ⇒ làm tròn là 0,612!')
        }
      ]
    },
    {
      id: 'es-3-1-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Bấm máy tính cot 25°18\'',
      prompt: 'Tính cot 25°18\' (làm tròn đến chữ số thập phân thứ ba):',
      steps: [
        {
          label: 'Dòng 1: Chuyển cot 25°18\' sang 1 / tan và bấm máy',
          scaffold: '💡 Nhắc nhẹ: Máy không có nút cot nên bấm 1 ÷ tan(25°18\') =.',
          prefix: "cot 25°18' ≈",
          suffix: '(làm tròn 3 chữ số thập phân)',
          accepts: ['2.116', '2,116'],
          hint: '1 ÷ tan(25°18\') = 2,115516... Chữ số thứ 4 là 5 (≥ 5) ⇒ cộng 1 vào số 5 thành 2,116!',
          casio: cGuide(['1', '÷', 'tan', '25', "° ' \"", '18', "° ' \"", '='], 'Ra 2.115516... Vì chữ số thứ 4 là 5 ≥ 5 nên làm tròn lên thành 2,116!')
        }
      ]
    },
    {
      id: 'es-3-1-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tính tan 63°36\'',
      prompt: 'Tự bấm máy tính tan 63°36\' (làm tròn đến chữ số thập phân thứ ba):',
      steps: [
        {
          label: 'Dòng 1: Bấm máy và làm tròn chuẩn',
          scaffold: '',
          prefix: "tan 63°36' ≈",
          suffix: '',
          accepts: ['2.014', '2,014'],
          hint: 'tan(63°36\') = 2,014486... Chữ số thứ 4 là 4 (< 5) ⇒ 2,014.',
          casio: cGuide(['tan', '63', "° ' \"", '36', "° ' \"", '='], 'Ra 2.014486... ⇒ làm tròn 2,014.')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 11 — DẠNG 3.2: DÙNG MTCT TÌM GÓC NHỌN
  // =========================================================================
  'type-3-2': [
    {
      id: 'es-3-2-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tìm góc α biết sin α = 0,5',
      prompt: 'Tập bấm SHIFT + sin trên Casio để tìm góc α biết sin α = 0,5:',
      steps: [
        {
          label: 'Dòng 1: Bấm tổ hợp SHIFT + sin để tìm góc α',
          scaffold: '💡 Gợi ý nhiều: Tìm GÓC (chiều ngược) luôn phải bấm phím màu vàng [SHIFT] trước rồi mới bấm [sin]!',
          prefix: 'α =',
          suffix: '°',
          accepts: ['30', '30°'],
          hint: 'SHIFT → sin → 0.5 → = ra ngay 30°!',
          casio: cGuide(['SHIFT', 'sin', '0.5', '='], 'Màn hình hiện sin⁻¹(0.5) = 30 (tức 30°)!')
        }
      ]
    },
    {
      id: 'es-3-2-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tìm góc x (làm tròn đến phút) biết cos x = 0,6224',
      prompt: '(SGK Bài 4.7b tr.73) Tìm số đo góc nhọn x (làm tròn đến phút) biết cos x = 0,6224:',
      steps: [
        {
          label: 'Dòng 1: Bấm SHIFT + cos rồi bấm nút [° \' "] và làm tròn phút',
          scaffold: '💡 Nhắc nhẹ: Nếu phần giây ≥ 30" thì cộng thêm 1 phút!',
          prefix: 'x ≈',
          suffix: "(ví dụ: 51°30')",
          accepts: ["51°30'"],
          hint: 'SHIFT → cos → 0.6224 → = → [° \' "] ra 51°30\'29,5". Vì 29,5" < 30" nên giữ nguyên 51°30\'!',
          casio: cGuide(['SHIFT', 'cos', '0.6224', '=', "° ' \""], "Màn hình hiện 51°30'29.5\". Vì 29.5\" < 30\" nên giữ nguyên 51°30'!")
        }
      ]
    },
    {
      id: 'es-3-2-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tìm góc x biết tan x = 1,236',
      prompt: '(SGK Bài 4.7c tr.73) Tìm số đo góc nhọn x (làm tròn đến phút) biết tan x = 1,236:',
      steps: [
        {
          label: 'Dòng 1: Bấm máy và làm tròn đến phút',
          scaffold: '',
          prefix: 'x ≈',
          suffix: '',
          accepts: ["51°2'"],
          hint: "SHIFT → tan → 1.236 → = → [° ' \"] ra 51°1'30.5\". Vì 30.5\" ≥ 30\" nên cộng thêm 1 phút thành 51°2'!",
          casio: cGuide(['SHIFT', 'tan', '1.236', '=', "° ' \""], "Ra 51°1'30.5\" → làm tròn thành 51°2'!")
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 11 — DẠNG 3.3: BÀI TOÁN THỰC TẾ
  // =========================================================================
  'type-3-3': [
    {
      id: 'es-3-3-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Tính góc dốc cầu trượt',
      prompt: 'Một cầu trượt dài 5 m (cạnh huyền), cao 2,5 m (cạnh đối). Tính góc dốc α của cầu trượt:',
      steps: [
        {
          label: 'Dòng 1: Tính sin α = Đối / Huyền',
          scaffold: '💡 Gợi ý nhiều: Chiều cao đứng 2,5 m là Cạnh ĐỐI; mặt trượt nghiêng 5 m là Cạnh HUYỀN ⇒ sin α = 2,5 / 5.',
          prefix: 'sin α = 2,5 / 5 =',
          suffix: '',
          accepts: ['0.5', '0,5', '1/2'],
          hint: '2,5 chia 5 bằng 0,5 (hoặc 1/2).',
          casio: cGuide(['2.5', '÷', '5', '='], 'Bấm 2.5 ÷ 5 = ra 1/2 (hoặc 0.5).')
        },
        {
          label: 'Dòng 2: Tìm góc dốc α bằng SHIFT + sin',
          scaffold: '💡 Gợi ý nhiều: Bấm SHIFT → sin → 0.5 → = để ra góc α!',
          prefix: 'α =',
          suffix: '°',
          accepts: ['30', '30°'],
          hint: 'sin α = 0,5 ⇒ α = 30°.',
          casio: cGuide(['SHIFT', 'sin', '0.5', '='], 'Ra ngay 30°!')
        }
      ]
    },
    {
      id: 'es-3-3-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Cột đèn đổ bóng trên mặt đất',
      prompt: 'Một cột đèn cao 6 m có bóng trên mặt đất dài 6 m. Tính góc α tạo bởi tia nắng và mặt đất:',
      steps: [
        {
          label: 'Dòng 1: Tính tan α = Đối / Kề',
          scaffold: '💡 Nhắc nhẹ: Cột đứng (6 m) là Đối, bóng nằm ngang (6 m) là Kề.',
          prefix: 'tan α =',
          suffix: '',
          accepts: ['1'],
          hint: 'tan α = 6 / 6 = 1.',
          casio: cGuide(['6', '÷', '6', '='], '6 ÷ 6 = 1.')
        },
        {
          label: 'Dòng 2: Tìm góc α',
          scaffold: '💡 Nhắc nhẹ: Bấm SHIFT + tan(1).',
          prefix: 'α =',
          suffix: '°',
          accepts: ['45', '45°'],
          hint: 'tan α = 1 ⇒ α = 45°.',
          casio: cGuide(['SHIFT', 'tan', '1', '='], 'Ra ngay 45°!')
        }
      ]
    },
    {
      id: 'es-3-3-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Cái thang dựa tường',
      prompt: 'Một cái thang dài 6 m dựa vào tường sao cho chân thang cách tường 3 m. Tính góc α giữa thang và mặt đất:',
      steps: [
        {
          label: 'Dòng 1: Tính cos α',
          scaffold: '',
          prefix: 'cos α =',
          suffix: '',
          accepts: ['0.5', '0,5', '1/2'],
          hint: 'Chân thang cách tường (3 m) là KỀ, cái thang (6 m) là HUYỀN ⇒ cos α = 3/6 = 0,5.',
          casio: cGuide(['3', '÷', '6', '='], '3 ÷ 6 = 0.5.')
        },
        {
          label: 'Dòng 2: Tìm góc α',
          scaffold: '',
          prefix: 'α =',
          suffix: '°',
          accepts: ['60', '60°'],
          hint: 'SHIFT → cos → 0.5 → = ra 60°.',
          casio: cGuide(['SHIFT', 'cos', '0.5', '='], 'Ra ngay 60°!')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 12 — DẠNG 12.1: GIẢI TAM GIÁC VUÔNG
  // =========================================================================
  'b12-type-1': [
    {
      id: 'es-12-1-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Giải ΔABC vuông tại A (BC = 20 cm, góc B = 30°)',
      prompt: 'Giải ΔABC vuông tại A biết BC = 20 cm, góc B = 30° theo đúng 3 dòng tuần tự:',
      steps: [
        {
          label: 'Dòng 1: Tìm góc nhọn C còn lại',
          scaffold: '💡 Gợi ý nhiều: Hai góc nhọn phụ nhau ⇒ góc C = 90° − 30°.',
          prefix: 'Góc C =',
          suffix: '°',
          accepts: ['60', '60°'],
          hint: '90° − 30° = 60°.'
        },
        {
          label: 'Dòng 2: Tính cạnh AC = BC · sin B',
          scaffold: '💡 Gợi ý nhiều: Định lý 1: AC = 20 · sin 30° = 20 · (1/2).',
          prefix: 'AC =',
          suffix: 'cm',
          accepts: ['10'],
          hint: '20 × 0,5 = 10 cm.',
          casio: cGuide(['20', '×', 'sin', '30', '='], 'Bấm 20 × sin(30) = ra 10!')
        },
        {
          label: 'Dòng 3: Tính cạnh AB = BC · cos B',
          scaffold: '💡 Gợi ý nhiều: AB = 20 · cos 30° = 20 · (√3/2).',
          prefix: 'AB =',
          suffix: 'cm',
          accepts: ['10√3'],
          hint: '20 · (√3/2) = 10√3 cm.',
          casio: cGuide(['20', '×', 'cos', '30', '='], 'Casio hiện ngay 10√3!')
        }
      ]
    },
    {
      id: 'es-12-1-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Giải ΔABC vuông tại A (AB = 6 cm, góc B = 45°)',
      prompt: 'Cho ΔABC vuông tại A biết AB = 6 cm, góc B = 45°. Tìm góc C, AC và BC:',
      steps: [
        {
          label: 'Dòng 1: Tính góc C',
          scaffold: '💡 Nhắc nhẹ: 90° − góc B.',
          prefix: 'Góc C =',
          suffix: '°',
          accepts: ['45', '45°'],
          hint: '90° − 45° = 45°.'
        },
        {
          label: 'Dòng 2: Tính AC = AB · tan 45°',
          scaffold: '💡 Nhắc nhẹ: Dùng Định lý 2 (biết 1 cạnh góc vuông).',
          prefix: 'AC =',
          suffix: 'cm',
          accepts: ['6'],
          hint: 'AC = 6 · tan 45° = 6 · 1 = 6 cm.',
          casio: cGuide(['6', '×', 'tan', '45', '='], 'Ra 6.')
        },
        {
          label: 'Dòng 3: Tính cạnh huyền BC',
          scaffold: '💡 Nhắc nhẹ: BC = AB / cos 45° hoặc √(6² + 6²).',
          prefix: 'BC =',
          suffix: 'cm',
          accepts: ['6√2'],
          hint: 'BC = 6√2 cm.',
          casio: cGuide(['6', '÷', 'cos', '45', '='], 'Casio hiện ngay 6√2!')
        }
      ]
    },
    {
      id: 'es-12-1-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Giải ΔABC vuông tại A (AB = 3 cm, AC = 4 cm)',
      prompt: 'Biết 2 cạnh góc vuông AB = 3 cm, AC = 4 cm. Tự tìm BC và góc B (làm tròn đến độ):',
      steps: [
        {
          label: 'Dòng 1: Tính cạnh huyền BC',
          scaffold: '',
          prefix: 'BC =',
          suffix: 'cm',
          accepts: ['5'],
          hint: 'BC = √(3² + 4²) = 5 cm.',
          casio: cGuide(['√', '3', 'x²', '+', '4', 'x²', '='], 'Ra 5.')
        },
        {
          label: 'Dòng 2: Tìm góc B (làm tròn đến độ) biết tan B = 4/3',
          scaffold: '',
          prefix: 'Góc B ≈',
          suffix: '°',
          accepts: ['53', '53°'],
          hint: 'Bấm SHIFT → tan → (4 ÷ 3) → = ra 53,13° ≈ 53°.',
          casio: cGuide(['SHIFT', 'tan', '4', '÷', '3', '='], 'Ra 53.13° → làm tròn đến độ là 53°!')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 12 — DẠNG 12.2: GIẢI TAM GIÁC NHỌN (KẺ ĐƯỜNG CAO)
  // =========================================================================
  'b12-type-2': [
    {
      id: 'es-12-2-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Kẻ đường cao AH trong ΔABC',
      prompt: 'Cho ΔABC có AB = 10 cm, góc B = 30°, góc C = 45°. Kẻ đường cao AH ⊥ BC. Tính AH và AC:',
      steps: [
        {
          label: 'Dòng 1: Xét ΔABH vuông tại H, tính đường cao AH = AB · sin 30°',
          scaffold: '💡 Gợi ý nhiều: Trong ΔABH vuông tại H, AB = 10 là huyền, AH là đối góc B = 30° ⇒ AH = 10 · sin 30°.',
          prefix: 'AH =',
          suffix: 'cm',
          accepts: ['5'],
          hint: 'AH = 10 · 0,5 = 5 cm.',
          casio: cGuide(['10', '×', 'sin', '30', '='], 'Ra ngay 5.')
        },
        {
          label: 'Dòng 2: Xét ΔACH vuông tại H, tính AC = AH / sin 45°',
          scaffold: '💡 Gợi ý nhiều: Có AH = 5 rồi, thay vào AC = 5 / sin 45° = 5√2!',
          prefix: 'AC =',
          suffix: 'cm',
          accepts: ['5√2'],
          hint: 'AC = 5 / (√2/2) = 5√2 cm.',
          casio: cGuide(['5', '÷', 'sin', '45', '='], 'Casio tự trục căn ra ngay 5√2!')
        }
      ]
    },
    {
      id: 'es-12-2-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tính cạnh đáy BC của ΔABC cân',
      prompt: 'Cho ΔABC cân tại A có AB = 8 cm, góc B = 60°, kẻ đường cao AH ⊥ BC. Tính BH và BC:',
      steps: [
        {
          label: 'Dòng 1: Tính BH trong ΔABH vuông tại H',
          scaffold: '💡 Nhắc nhẹ: BH là cạnh KỀ góc B = 60° ⇒ BH = AB · cos 60°.',
          prefix: 'BH =',
          suffix: 'cm',
          accepts: ['4'],
          hint: 'BH = 8 · 0,5 = 4 cm.',
          casio: cGuide(['8', '×', 'cos', '60', '='], 'Ra ngay 4.')
        },
        {
          label: 'Dòng 2: Suy ra độ dài đáy BC = 2 · BH',
          scaffold: '💡 Nhắc nhẹ: Tam giác cân nên H là trung điểm BC.',
          prefix: 'BC =',
          suffix: 'cm',
          accepts: ['8'],
          hint: 'BC = 2 × 4 = 8 cm.'
        }
      ]
    },
    {
      id: 'es-12-2-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Tính đường cao và cạnh AC',
      prompt: 'Cho ΔABC có AB = 6 cm, góc B = 30°, góc C = 30°. Kẻ đường cao AH ⊥ BC. Tự tính AH và AC:',
      steps: [
        {
          label: 'Dòng 1: Tính đường cao AH',
          scaffold: '',
          prefix: 'AH =',
          suffix: 'cm',
          accepts: ['3'],
          hint: 'AH = AB · sin 30° = 6 · 0,5 = 3 cm.',
          casio: cGuide(['6', '×', 'sin', '30', '='], 'Ra 3.')
        },
        {
          label: 'Dòng 2: Tính cạnh AC',
          scaffold: '',
          prefix: 'AC =',
          suffix: 'cm',
          accepts: ['6'],
          hint: 'AC = AH / sin 30° = 3 / 0,5 = 6 cm (hoặc thấy góc B = góc C ⇒ Δ cân nên AC = AB = 6 cm!).',
          casio: cGuide(['3', '÷', 'sin', '30', '='], 'Ra 6.')
        }
      ]
    }
  ],

  // =========================================================================
  // BÀI 12 — DẠNG 12.3: ỨNG DỤNG THỰC TẾ
  // =========================================================================
  'b12-type-3': [
    {
      id: 'es-12-3-lv1',
      level: 1,
      title: 'Bài Tự luận 1 (Mức 1 • Hỗ trợ nhiều): Máy bay cất cánh lên cao',
      prompt: 'Một máy bay bay lên theo đường nghiêng dài 10 km tạo với mặt đất góc 30°. Tính độ cao của máy bay:',
      steps: [
        {
          label: 'Dòng 1: Xác định cạnh huyền = 10 km, độ cao là cạnh đối ⇒ dùng SIN',
          scaffold: '💡 Gợi ý nhiều: Độ cao h = 10 · sin 30°.',
          prefix: 'Độ cao h =',
          suffix: 'km',
          accepts: ['5'],
          hint: '10 × sin 30° = 10 × 0,5 = 5 km.',
          casio: cGuide(['10', '×', 'sin', '30', '='], 'Bấm 10 × sin(30) = ra ngay 5 km!')
        }
      ]
    },
    {
      id: 'es-12-3-lv2',
      level: 2,
      title: 'Bài Tự luận 2 (Mức 2 • Hỗ trợ ít): Tính chiều cao tòa nhà khi biết bóng nắng',
      prompt: 'Tia nắng tạo với mặt đất góc 60°, bóng tòa nhà trên mặt đất dài 20 m. Tính chiều cao h của tòa nhà:',
      steps: [
        {
          label: 'Dòng 1: Áp dụng Định lý 2 (biết cạnh kề 20 m, tìm cạnh đối h)',
          scaffold: '💡 Nhắc nhẹ: h = 20 · tan 60°.',
          prefix: 'h =',
          suffix: 'm (giữ dạng căn)',
          accepts: ['20√3'],
          hint: 'tan 60° = √3 ⇒ h = 20√3 m.',
          casio: cGuide(['20', '×', 'tan', '60', '='], 'Casio hiện ngay 20√3!')
        }
      ]
    },
    {
      id: 'es-12-3-lv3',
      level: 3,
      title: 'Bài Tự luận 3 (Mức 3 • Tự lực hoàn toàn): Con đò qua sông rộng 100 m',
      prompt: 'Khúc sông rộng 100 m. Con đò đi lệch góc 60° so với phương vuông góc bờ sông. Tính quãng đường đò đi:',
      steps: [
        {
          label: 'Dòng 1: Tính quãng đường (cạnh huyền)',
          scaffold: '',
          prefix: 'Quãng đường =',
          suffix: 'm',
          accepts: ['200'],
          hint: 'Bề rộng 100 m là cạnh kề góc 60° ⇒ Quãng đường = 100 / cos 60° = 100 / 0,5 = 200 m!',
          casio: cGuide(['100', '÷', 'cos', '60', '='], 'Bấm 100 ÷ cos(60) = ra 200 m!')
        }
      ]
    }
  ]
});
