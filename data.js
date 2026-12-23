const DEFAULT_WORDS = [
  { id: 1, kanji: "食べる", kana: "たべる", hanviet: "THỰC", meaning: "Ăn", level: "N5", category: "Động từ", example: "毎日<ruby>朝<rt>あさ</rt></ruby>ごはんを<ruby>食<rt>た</rt></ruby>べます。" },
  { id: 2, kanji: "勉強する", kana: "べんきょうする", hanviet: "MIỄN CƯỜNG", meaning: "Học tập", level: "N5", category: "Học tập", example: "<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>します。" },
  { id: 3, kanji: "予約", kana: "よやく", hanviet: "DỰ ƯỚC", meaning: "Đặt trước", level: "N4", category: "Công việc", example: "レストランを<ruby>予約<rt>よやく</rt></ruby>しました。" },
  { id: 4, kanji: "経験", kana: "けいけん", hanviet: "KINH NGHIỆM", meaning: "Kinh nghiệm", level: "N4", category: "Công việc", example: "<ruby>開発<rt>かいはつ</rt></ruby>の<ruby>経験<rt>けいけん</rt></ruby>があります。" },
  { id: 101, kanji: "飲む", kana: "のむ", hanviet: "ẨM", meaning: "Uống", level: "N5", category: "Động từ", example: "コーヒーを<ruby>飲<rt>の</rt></ruby>みます。" },
  { id: 102, kanji: "書く", kana: "かく", hanviet: "THƯ", meaning: "Viết", level: "N5", category: "Động từ", example: "<ruby>毎日<rt>まいにち</rt></ruby><ruby>漢字<rt>かんじ</rt></ruby>を<ruby>書<rt>か</rt></ruby>きます。" },
  { id: 103, kanji: "読む", kana: "よむ", hanviet: "ĐỘC", meaning: "Đọc", level: "N5", category: "Động từ", example: "<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>新聞<rt>しんぶん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みます。" },
  { id: 104, kanji: "聞く", kana: "きく", hanviet: "VĂN", meaning: "Nghe, hỏi", level: "N5", category: "Động từ", example: "<ruby>先生<rt>せんせい</rt></ruby>に<ruby>聞<rt>き</rt></ruby>いてみます。" },
  { id: 105, kanji: "帰る", kana: "かえる", hanviet: "QUY", meaning: "Về (nhà)", level: "N5", category: "Động từ", example: "6<ruby>時<rt>じ</rt></ruby>に<ruby>家<rt>いえ</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>ります。" },
  { id: 106, kanji: "図書館", kana: "としょかん", hanviet: "ĐỒ THƯ QUÁN", meaning: "Thư viện", level: "N5", category: "Đời sống", example: "<ruby>図書館<rt>としょかん</rt></ruby>は<ruby>静<rt>しず</rt></ruby>かです。" },
  { id: 107, kanji: "電車", kana: "でんしゃ", hanviet: "ĐIỆN XA", meaning: "Tàu điện", level: "N5", category: "Đời sống", example: "<ruby>電車<rt>でんしゃ</rt></ruby>で<ruby>学校<rt>がっこう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。" },
  { id: 108, kanji: "毎日", kana: "まいにち", hanviet: "MỖI NHẬT", meaning: "Mỗi ngày", level: "N5", category: "Đời sống", example: "<ruby>毎日<rt>まいにち</rt></ruby>30<ruby>分<rt>ぷん</rt></ruby><ruby>運動<rt>うんどう</rt></ruby>します。" },
  { id: 109, kanji: "難しい", kana: "むずかしい", hanviet: "NAN", meaning: "Khó", level: "N5", category: "Tính từ", example: "この<ruby>問題<rt>もんだい</rt></ruby>はちょっと<ruby>難<rt>むずか</rt></ruby>しいです。" },
  { id: 110, kanji: "優しい", kana: "やさしい", hanviet: "ƯU", meaning: "Dịu dàng, hiền", level: "N4", category: "Tính từ", example: "<ruby>部長<rt>ぶちょう</rt></ruby>はとても<ruby>優<rt>やさ</rt></ruby>しい<ruby>人<rt>ひと</rt></ruby>です。" },
  { id: 111, kanji: "準備", kana: "じゅんび", hanviet: "CHUẨN BỊ", meaning: "Chuẩn bị", level: "N4", category: "Công việc", example: "<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>をしました。" },
  { id: 112, kanji: "確認", kana: "かくにん", hanviet: "XÁC NHẬN", meaning: "Xác nhận, kiểm tra lại", level: "N4", category: "Công việc", example: "<ruby>内容<rt>ないよう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>してください。" },
  { id: 113, kanji: "説明", kana: "せつめい", hanviet: "THUYẾT MINH", meaning: "Giải thích", level: "N4", category: "Công việc", example: "わかりやすく<ruby>説明<rt>せつめい</rt></ruby>しました。" },
  { id: 114, kanji: "相談", kana: "そうだん", hanviet: "TƯƠNG ĐÀM", meaning: "Trao đổi, tư vấn", level: "N4", category: "Công việc", example: "<ruby>先輩<rt>せんぱい</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>したいです。" },
  { id: 115, kanji: "練習", kana: "れんしゅう", hanviet: "LUYỆN TẬP", meaning: "Luyện tập", level: "N4", category: "Học tập", example: "<ruby>会話<rt>かいわ</rt></ruby>の<ruby>練習<rt>れんしゅう</rt></ruby>をします。" },
  { id: 116, kanji: "復習", kana: "ふくしゅう", hanviet: "PHỤC TẬP", meaning: "Ôn tập", level: "N4", category: "Học tập", example: "<ruby>授業<rt>じゅぎょう</rt></ruby>の<ruby>後<rt>あと</rt></ruby>で<ruby>復習<rt>ふくしゅう</rt></ruby>します。" },
  { id: 117, kanji: "翻訳", kana: "ほんやく", hanviet: "PHIÊN DỊCH", meaning: "Dịch văn bản", level: "N4", category: "Học tập", example: "<ruby>資料<rt>しりょう</rt></ruby>を<ruby>日本語<rt>にほんご</rt></ruby>に<ruby>翻訳<rt>ほんやく</rt></ruby>します。" },
  { id: 118, kanji: "習慣", kana: "しゅうかん", hanviet: "TẬP QUÁN", meaning: "Thói quen", level: "N4", category: "Đời sống", example: "<ruby>早起<rt>はやお</rt></ruby>きする<ruby>習慣<rt>しゅうかん</rt></ruby>があります。" },
  { id: 119, kanji: "予定", kana: "よてい", hanviet: "DỰ ĐỊNH", meaning: "Dự định, lịch trình", level: "N4", category: "Công việc", example: "<ruby>来週<rt>らいしゅう</rt></ruby>の<ruby>予定<rt>よてい</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えてください。" },
  { id: 120, kanji: "意見", kana: "いけん", hanviet: "Ý KIẾN", meaning: "Ý kiến", level: "N4", category: "Giao tiếp", example: "あなたの<ruby>意見<rt>いけん</rt></ruby>を<ruby>聞<rt>き</rt></ruby>かせてください。" },
  { id: 121, kanji: "連絡", kana: "れんらく", hanviet: "LIÊN LẠC", meaning: "Liên lạc", level: "N4", category: "Giao tiếp", example: "<ruby>後<rt>あと</rt></ruby>でメールで<ruby>連絡<rt>れんらく</rt></ruby>します。" },
  { id: 122, kanji: "必ず", kana: "かならず", hanviet: "TẤT", meaning: "Nhất định, chắc chắn", level: "N4", category: "Giao tiếp", example: "<ruby>必<rt>かなら</rt></ruby>ず<ruby>時間<rt>じかん</rt></ruby>を<ruby>守<rt>まも</rt></ruby>ります。" },
  { id: 123, kanji: "開発", kana: "かいはつ", hanviet: "KHAI PHÁT", meaning: "Phát triển (hệ thống/SP)", level: "N3", category: "Công việc", example: "<ruby>新<rt>あたら</rt></ruby>しいアプリを<ruby>開発<rt>かいはつ</rt></ruby>しています。" },
  { id: 124, kanji: "設計", kana: "せっけい", hanviet: "THIẾT KẾ", meaning: "Thiết kế", level: "N3", category: "Công việc", example: "システムの<ruby>設計<rt>せっけい</rt></ruby>を<ruby>見直<rt>みなお</rt></ruby>します。" },
  { id: 125, kanji: "解決", kana: "かいけつ", hanviet: "GIẢI QUYẾT", meaning: "Giải quyết", level: "N3", category: "Công việc", example: "エラーの<ruby>原因<rt>げんいん</rt></ruby>を<ruby>解決<rt>かいけつ</rt></ruby>しました。" },
  { id: 126, kanji: "改善", kana: "かいぜん", hanviet: "CẢI THIỆN", meaning: "Cải thiện", level: "N3", category: "Công việc", example: "<ruby>毎日<rt>まいにち</rt></ruby><ruby>少<rt>すこ</rt></ruby>しずつ<ruby>改善<rt>かいぜん</rt></ruby>しています。" },
  { id: 127, kanji: "影響", kana: "えいきょう", hanviet: "ẢNH HƯỞNG", meaning: "Ảnh hưởng", level: "N3", category: "Giao tiếp", example: "<ruby>天気<rt>てんき</rt></ruby>が<ruby>予定<rt>よてい</rt></ruby>に<ruby>影響<rt>えいきょう</rt></ruby>します。" },
  { id: 128, kanji: "記録", kana: "きろく", hanviet: "KÝ LỤC", meaning: "Ghi chép, lưu lại", level: "N3", category: "Học tập", example: "<ruby>学習<rt>がくしゅう</rt></ruby>の<ruby>記録<rt>きろく</rt></ruby>を<ruby>残<rt>のこ</rt></ruby>します。" },
  { id: 129, kanji: "集中", kana: "しゅうちゅう", hanviet: "TẬP TRUNG", meaning: "Tập trung", level: "N3", category: "Học tập", example: "1<ruby>時間<rt>じかん</rt></ruby><ruby>集中<rt>しゅうちゅう</rt></ruby>して<ruby>勉強<rt>べんきょう</rt></ruby>します。" },
  { id: 130, kanji: "効率", kana: "こうりつ", hanviet: "HIỆU SUẤT", meaning: "Hiệu suất, hiệu quả", level: "N3", category: "Công việc", example: "<ruby>効率<rt>こうりつ</rt></ruby>よく<ruby>覚<rt>おぼ</rt></ruby>えたいです。" }
];

const KANJI_DATA = [
  { id: "k1", char: "学", hanviet: "HỌC", on: "ガク", kun: "まな.ぶ", meaning: "Học tập", strokes: 8, level: "N5", tip: "Đứa trẻ (子) dưới mái nhà (冖) tiếp nhận tri thức.", examples: [{ w: "学生", k: "がくせい", m: "Học sinh" }, { w: "大学", k: "だいがく", m: "Đại học" }] },
  { id: "k2", char: "食", hanviet: "THỰC", on: "ショク", kun: "た.べる", meaning: "Ăn, thức ăn", strokes: 9, level: "N5", tip: "Mái che (𠆢) phủ lên bát cơm đầy (良).", examples: [{ w: "食べる", k: "たべる", m: "Ăn" }, { w: "食事", k: "しょくじ", m: "Bữa ăn" }] },
  { id: "k3", char: "飲", hanviet: "ẨM", on: "イン", kun: "の.む", meaning: "Uống", strokes: 12, level: "N5", tip: "Bộ thực (飠) bên trái + người há miệng (欠) bên phải.", examples: [{ w: "飲む", k: "のむ", m: "Uống" }, { w: "飲み物", k: "のみもの", m: "Đồ uống" }] },
  { id: "k4", char: "書", hanviet: "THƯ", on: "ショ", kun: "か.く", meaning: "Viết, sách", strokes: 10, level: "N5", tip: "Bàn tay cầm bút (聿) viết vào trang giấy (日).", examples: [{ w: "書く", k: "かく", m: "Viết" }, { w: "辞書", k: "じしょ", m: "Từ điển" }] },
  { id: "k5", char: "読", hanviet: "ĐỘC", on: "ドク", kun: "よ.む", meaning: "Đọc", strokes: 14, level: "N5", tip: "Bộ ngôn (言) đứng cạnh chữ 売.", examples: [{ w: "読む", k: "よむ", m: "Đọc" }, { w: "読書", k: "どくしょ", m: "Đọc sách" }] },
  { id: "k6", char: "買", hanviet: "MÃI", on: "バイ", kun: "か.う", meaning: "Mua", strokes: 12, level: "N5", tip: "Dùng lưới/túi (罒) đựng vỏ sò tiền tệ (貝).", examples: [{ w: "買う", k: "かう", m: "Mua" }, { w: "買い物", k: "かいもの", m: "Mua sắm" }] },
  { id: "k7", char: "見", hanviet: "KIẾN", on: "ケン", kun: "み.る", meaning: "Nhìn, thấy", strokes: 7, level: "N5", tip: "Đôi mắt (目) gắn trên đôi chân (儿) đi ngắm cảnh.", examples: [{ w: "見る", k: "みる", m: "Xem" }, { w: "意見", k: "いけん", m: "Ý kiến" }] },
  { id: "k8", char: "行", hanviet: "HÀNH", on: "コウ / ギョウ", kun: "い.く", meaning: "Đi, thực hiện", strokes: 6, level: "N5", tip: "Hình tượng ngã tư đường phố.", examples: [{ w: "行く", k: "いく", m: "Đi" }, { w: "旅行", k: "りょこう", m: "Du lịch" }] },
  { id: "k9", char: "来", hanviet: "LAI", on: "ライ", kun: "く.る", meaning: "Đến, tới", strokes: 7, level: "N5", tip: "Cây lúa (木) mang thêm hạt ở hai bên.", examples: [{ w: "来る", k: "くる", m: "Đến" }, { w: "来週", k: "らいしゅう", m: "Tuần sau" }] },
  { id: "k10", char: "帰", hanviet: "QUY", on: "キ", kun: "かえ.る", meaning: "Trở về", strokes: 10, level: "N5", tip: "Hình cây chổi quét dọn (帚) đón người trở về.", examples: [{ w: "帰る", k: "かえる", m: "Về nhà" }, { w: "帰国", k: "きこく", m: "Về nước" }] },
  { id: "k11", char: "電", hanviet: "ĐIỆN", on: "デン", kun: "—", meaning: "Điện", strokes: 13, level: "N5", tip: "Mưa (雨) kèm tia chớp đánh xuống.", examples: [{ w: "電車", k: "でんしゃ", m: "Tàu điện" }, { w: "電話", k: "でんわ", m: "Điện thoại" }] },
  { id: "k12", char: "時", hanviet: "THỜI", on: "ジ", kun: "とき", meaning: "Thời gian, giờ", strokes: 10, level: "N5", tip: "Mặt trời (日) chiếu qua ngôi chùa (寺) để tính giờ.", examples: [{ w: "時間", k: "じかん", m: "Thời gian" }, { w: "時計", k: "とけい", m: "Đồng hồ" }] },
  { id: "k13", char: "働", hanviet: "ĐỘNG", on: "ドウ", kun: "はたら.く", meaning: "Làm việc, lao động", strokes: 13, level: "N4", tip: "Người (亻) chuyển động (動) chính là đang làm việc.", examples: [{ w: "働く", k: "はたらく", m: "Làm việc" }, { w: "労働", k: "ろうどう", m: "Lao động" }] },
  { id: "k14", char: "練", hanviet: "LUYỆN", on: "レン", kun: "ね.る", meaning: "Rèn luyện", strokes: 14, level: "N4", tip: "Sợi tơ (糸) được phơi dưới ánh nắng phương Đông (東).", examples: [{ w: "練習", k: "れんしゅう", m: "Luyện tập" }, { w: "訓練", k: "くんれん", m: "Huấn luyện" }] },
  { id: "k15", char: "習", hanviet: "TẬP", on: "シュウ", kun: "なら.う", meaning: "Học tập, tập quen", strokes: 11, level: "N4", tip: "Đôi cánh chim (羽) tập bay lặp đi lặp lại.", examples: [{ w: "習う", k: "ならう", m: "Học (từ ai)" }, { w: "復習", k: "ふくしゅう", m: "Ôn tập" }] },
  { id: "k16", char: "験", hanviet: "NGHIỆM", on: "ケン", kun: "—", meaning: "Kiểm nghiệm, thi cử", strokes: 18, level: "N4", tip: "Bộ mã (馬) kiểm tra sức bền khi đi xa.", examples: [{ w: "試験", k: "しけん", m: "Kỳ thi" }, { w: "経験", k: "けいけん", m: "Kinh nghiệm" }] },
  { id: "k17", char: "説", hanviet: "THUYẾT", on: "セツ", kun: "と.く", meaning: "Giải thích, thuyết", strokes: 14, level: "N3", tip: "Lời nói (言) giúp làm sáng tỏ vấn đề (兌).", examples: [{ w: "説明", k: "せつめい", m: "Giải thích" }, { w: "小説", k: "しょうせつ", m: "Tiểu thuyết" }] },
  { id: "k18", char: "設", hanviet: "THIẾT", on: "セツ", kun: "もう.ける", meaning: "Thiết lập, thiết kế", strokes: 11, level: "N3", tip: "Lời nói (言) + bàn tay thao tác (殳) tạo nên thiết kế.", examples: [{ w: "設計", k: "せっけい", m: "Thiết kế" }, { w: "設定", k: "せってい", m: "Thiết lập" }] }
];

const GRAMMAR_DATA = [
  {
    id: "g1", level: "N5", title: "〜ています",
    pattern: "V(て) + います",
    meaning: "Diễn tả hành động đang diễn ra hoặc trạng thái/thói quen được duy trì.",
    note: "Với động từ tức thời (結婚する, 知る, 住む), mẫu này diễn tả trạng thái hiện tại đang giữ.",
    examples: [
      { ruby: "<ruby>今<rt>いま</rt></ruby>、<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>しています。", vi: "Bây giờ tôi đang học tiếng Nhật." },
      { ruby: "ハノイに<ruby>住<rt>す</rt></ruby>んでいます。", vi: "Tôi đang sống ở Hà Nội." }
    ],
    quiz: {
      q: "Chọn đáp án đúng: 兄は東京に＿＿＿。",
      options: ["住ます", "住んでいます", "住んであります", "住みました"],
      answer: 1,
      explain: "Trạng thái sinh sống lâu dài dùng V(て) + います → 住んでいます."
    }
  },
  {
    id: "g2", level: "N5", title: "〜てもいいですか",
    pattern: "V(て) + もいいですか",
    meaning: "Xin phép làm một hành động nào đó ('Làm ~ có được không?').",
    note: "Cách nói lịch sự hơn có thể thay bằng 〜てもかまいませんか.",
    examples: [
      { ruby: "ここで<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ってもいいですか。", vi: "Tôi chụp ảnh ở đây có được không?" },
      { ruby: "<ruby>辞書<rt>じしょ</rt></ruby>を<ruby>使<rt>つか</rt></ruby>ってもいいですか。", vi: "Tôi dùng từ điển có được không?" }
    ],
    quiz: {
      q: "ここでタバコを＿＿＿いいですか。",
      options: ["吸うも", "吸ったも", "吸っても", "吸いも"],
      answer: 2,
      explain: "Mẫu xin phép luôn đi với thể て của động từ: 吸う → 吸ってもいいですか."
    }
  },
  {
    id: "g3", level: "N5", title: "〜てはいけません",
    pattern: "V(て) + はいけません",
    meaning: "Cấm đoán ('Không được làm ~').",
    note: "Trong văn nói thân mật thường rút gọn thành 〜ちゃいけない / 〜じゃいけない.",
    examples: [
      { ruby: "この<ruby>部屋<rt>へや</rt></ruby>で<ruby>電話<rt>でんわ</rt></ruby>を<ruby>使<rt>つか</rt></ruby>ってはいけません。", vi: "Không được dùng điện thoại trong phòng này." },
      { ruby: "<ruby>授業中<rt>じゅぎょうちゅう</rt></ruby>に<ruby>寝<rt>ね</rt></ruby>てはいけません。", vi: "Không được ngủ trong giờ học." }
    ],
    quiz: {
      q: "図書館で大きい声で＿＿＿。",
      options: ["話してもいいです", "話してはいけません", "話すことがありません", "話したつもりです"],
      answer: 1,
      explain: "Trong thư viện bị cấm nói to → dùng 〜てはいけません."
    }
  },
  {
    id: "g4", level: "N4", title: "〜たことがある",
    pattern: "V(た) + ことがある / ない",
    meaning: "Diễn tả kinh nghiệm đã từng (hoặc chưa từng) làm gì trong quá khứ.",
    note: "Không dùng V(る) — bắt buộc chia quá khứ ngắn V(た).",
    examples: [
      { ruby: "<ruby>一度<rt>いちど</rt></ruby>も<ruby>日本<rt>にほん</rt></ruby>に<ruby>行<rt>い</rt></ruby>ったことがありません。", vi: "Tôi chưa từng đi Nhật lần nào." },
      { ruby: "<ruby>富士山<rt>ふじさん</rt></ruby>に<ruby>登<rt>のぼ</rt></ruby>ったことがあります。", vi: "Tôi đã từng leo núi Phú Sĩ." }
    ],
    quiz: {
      q: "すしを＿＿＿ことがあります。",
      options: ["食べる", "食べて", "食べた", "食べない"],
      answer: 2,
      explain: "Mẫu kinh nghiệm bắt buộc đi với V(た): 食べたことがある."
    }
  },
  {
    id: "g5", level: "N4", title: "〜つもりです",
    pattern: "V(る / ない) + つもりです",
    meaning: "Diễn tả dự định cá nhân của người nói.",
    note: "Không dùng trực tiếp để khẳng định ý định chắc nịch của ngôi thứ 3 (chỉ dùng cho bản thân hoặc hỏi đối phương).",
    examples: [
      { ruby: "<ruby>来年<rt>らいねん</rt></ruby>N3を<ruby>受<rt>う</rt></ruby>けるつもりです。", vi: "Năm sau tôi dự định thi N3." },
      { ruby: "<ruby>今日<rt>きょう</rt></ruby>はどこも<ruby>行<rt>い</rt></ruby>かないつもりです。", vi: "Hôm nay tôi định không đi đâu cả." }
    ],
    quiz: {
      q: "週末は家でゆっくり＿＿＿つもりです。",
      options: ["休んだ", "休んで", "休む", "休まないで"],
      answer: 2,
      explain: "Trước つもりです dùng động từ thể từ điển V(る) hoặc V(ない) → 休むつもりです."
    }
  },
  {
    id: "g6", level: "N4", title: "〜ので",
    pattern: "Thể thông thường + ので (N / なA: な + ので)",
    meaning: "Nguyên nhân, lý do ('Vì ~ nên ~'). Sắc thái khách quan, lịch sự hơn から.",
    note: "Danh từ và tính từ đuôi な phải thêm な trước ので (VD: 雨なので).",
    examples: [
      { ruby: "<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>ったので、<ruby>電車<rt>でんしゃ</rt></ruby>で<ruby>行<rt>い</rt></ruby>きました。", vi: "Vì trời mưa nên tôi đi bằng tàu điện." },
      { ruby: "<ruby>静<rt>しず</rt></ruby>かなので、<ruby>勉強<rt>べんきょう</rt></ruby>しやすいです。", vi: "Vì yên tĩnh nên rất dễ học." }
    ],
    quiz: {
      q: "明日はテスト＿＿＿、早く寝ます。",
      options: ["ので", "なので", "だので", "でので"],
      answer: 1,
      explain: "テスト là danh từ nên cần thêm な trước ので → テストなので."
    }
  },
  {
    id: "g7", level: "N4", title: "〜たら",
    pattern: "V(た) / いA(かった) / なA・N(だった) + ら",
    meaning: "Câu điều kiện giả định ('Nếu ~ thì ~') hoặc 'Sau khi ~ xong thì ~'.",
    note: "Dùng rất linh hoạt cho cả giả định tương lai lẫn trình tự thời gian.",
    examples: [
      { ruby: "<ruby>時間<rt>じかん</rt></ruby>があったら、<ruby>漢字<rt>かんじ</rt></ruby>を<ruby>復習<rt>ふくしゅう</rt></ruby>したいです。", vi: "Nếu có thời gian, tôi muốn ôn tập Kanji." },
      { ruby: "<ruby>家<rt>いえ</rt></ruby>に<ruby>帰<rt>かえ</rt></ruby>ったら、<ruby>連絡<rt>れんらく</rt></ruby>してください。", vi: "Khi về tới nhà thì hãy liên lạc nhé." }
    ],
    quiz: {
      q: "安く＿＿＿、そのパソコンを買います。",
      options: ["なったら", "なるたら", "なってたら", "ないたら"],
      answer: 0,
      explain: "Thể た của なる là なった + ら → なったら."
    }
  },
  {
    id: "g8", level: "N4", title: "〜ようになる",
    pattern: "V(る / Khả năng / ない) + ようになる",
    meaning: "Diễn tả sự biến đổi trạng thái hoặc khả năng (từ không thể thành có thể).",
    note: "Thường đi kèm động từ thể khả năng như 話せるようになる, 読めるようになる.",
    examples: [
      { ruby: "<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>新聞<rt>しんぶん</rt></ruby>が<ruby>読<rt>よ</rt></ruby>めるようになりました。", vi: "Tôi đã có thể đọc được báo tiếng Nhật rồi." },
      { ruby: "<ruby>前<rt>まえ</rt></ruby>より<ruby>早<rt>はや</rt></ruby>く<ruby>起<rt>お</rt></ruby>きられるようになりました。", vi: "Tôi đã có thể dậy sớm hơn trước." }
    ],
    quiz: {
      q: "毎日練習したら、少しずつ＿＿＿ようになりました。",
      options: ["話して", "話した", "話せる", "話そう"],
      answer: 2,
      explain: "Nói về khả năng đạt được dùng V(khả năng) + ようになる → 話せる."
    }
  },
  {
    id: "g9", level: "N3", title: "〜ようにする",
    pattern: "V(る / ない) + ようにする / している",
    meaning: "Cố gắng thực hiện/duy trì một thói quen ('Cố gắng để ~').",
    note: "Phân biệt với 〜ようになる: 〜ようにする là nỗ lực chủ động của bản thân.",
    examples: [
      { ruby: "<ruby>毎日<rt>まいにち</rt></ruby>10<ruby>個<rt>こ</rt></ruby><ruby>単語<rt>たんご</rt></ruby>を<ruby>覚<rt>おぼ</rt></ruby>えるようにしています。", vi: "Tôi đang cố gắng mỗi ngày thuộc 10 từ vựng." },
      { ruby: "<ruby>忘<rt>わす</rt></ruby>れないように、メモをとるようにします。", vi: "Để không quên, tôi sẽ cố gắng ghi chú lại." }
    ],
    quiz: {
      q: "健康のために、夜遅く＿＿＿ようにしています。",
      options: ["食べた", "食べない", "食べて", "食べよう"],
      answer: 1,
      explain: "Cố gắng KHÔNG ăn khuya dùng V(ない) + ようにしています → 食べない."
    }
  },
  {
    id: "g10", level: "N3", title: "〜わけではない",
    pattern: "Thể thông thường + わけではない (なA: な + わけ)",
    meaning: "Phủ định một phần ('Không hẳn là ~', 'Không phải lúc nào cũng ~').",
    note: "Tính từ đuôi い giữ nguyên い (VD: 難しいわけではない).",
    examples: [
      { ruby: "<ruby>日本語<rt>にほんご</rt></ruby>はとても<ruby>難<rt>むずか</rt></ruby>しいわけではありません。", vi: "Tiếng Nhật không hẳn là quá khó đâu." },
      { ruby: "<ruby>嫌<rt>きら</rt></ruby>いなわけではなく、<ruby>時間<rt>じかん</rt></ruby>がないだけです。", vi: "Không phải là tôi ghét, chỉ là không có thời gian thôi." }
    ],
    quiz: {
      q: "忙しいからといって、全然＿＿＿わけではありません。",
      options: ["寝て", "寝た", "寝ない", "寝だ"],
      answer: 2,
      explain: "Thể thông thường phủ định: 寝ない + わけではありません (không hẳn là hoàn toàn không ngủ)."
    }
  }
];

const REFLEX_DATA = [
  {
    id: "r1", level: "N5", topic: "Địa điểm & Quá khứ",
    vi: "Hôm qua tôi đã học tiếng Nhật ở thư viện.",
    hint: "Từ vựng: 昨日 (きのう), 図書館 (としょかん), 日本語 (にほんご), 勉強する. Chú ý trợ từ địa điểm diễn ra hành động!",
    modelAnswers: ["昨日、図書館で日本語を勉強しました。", "きのうとしょかんでにほんごをべんきょうしました。"],
    vocabChecks: [
      { label: "Hôm qua (昨日 / きのう)", forms: ["昨日", "きのう"] },
      { label: "Thư viện (図書館 / としょかん)", forms: ["図書館", "としょかん"] },
      { label: "Tiếng Nhật (日本語 / にほんご)", forms: ["日本語", "にほんご"] },
      { label: "Học tập (勉強 / べんきょう)", forms: ["勉強", "べんきょう"] }
    ],
    grammarChecks: [
      { label: "Trợ từ で sau nơi diễn ra hành động", pattern: "(図書館|としょかん)で", tip: "Sau 図書館 dùng で (chỉ nơi diễn ra hành động), không dùng に." },
      { label: "Trợ từ を sau tân ngữ 日本語", pattern: "(日本語|にほんご)を", tip: "Cần trợ từ を giữa 日本語 và động từ 勉強する." },
      { label: "Chia quá khứ (勉強しました / 勉強した)", pattern: "(勉強|べんきょう)(しました|した)", tip: "Có 'hôm qua' nên động từ phải chia thì quá khứ." }
    ],
    commonMistakes: [
      { pattern: "(図書館|としょかん)に.*(勉強|べんきょう)", msg: "Bạn đang dùng に sau 図書館. Vì 'học' là hành động diễn ra tại đó nên phải dùng で." }
    ],
    explanation: "Cấu trúc chuẩn: [Thời gian] + [Địa điểm]で + [Tân ngữ]を + Vました."
  },
  {
    id: "r2", level: "N5", topic: "Xin phép",
    vi: "Tôi chụp ảnh ở đây có được không?",
    hint: "Từ vựng: ここ, 写真 (しゃしん), 撮る (とる). Mẫu ngữ pháp: V(て) + もいいですか.",
    modelAnswers: ["ここで写真を撮ってもいいですか。", "ここでしゃしんをとってもいいですか。"],
    vocabChecks: [
      { label: "Ở đây (ここ)", forms: ["ここ"] },
      { label: "Ảnh (写真 / しゃしん)", forms: ["写真", "しゃしん"] },
      { label: "Chụp (撮 / と)", forms: ["撮", "と"] }
    ],
    grammarChecks: [
      { label: "Trợ từ で (ここで)", pattern: "ここで", tip: "Dùng で sau ここ để chỉ nơi chụp ảnh." },
      { label: "Mẫu xin phép V(て)もいい", pattern: "(撮|と)って(もいい|もかまいません|も大丈夫)", tip: "Chia động từ 撮る sang thể て → 撮ってもいいですか." }
    ],
    commonMistakes: [
      { pattern: "(撮|と)るもいい", msg: "Trước もいい phải dùng thể て (撮って), không dùng thể từ điển 撮る." }
    ],
    explanation: "Chú ý chữ Hán động từ chụp ảnh là 撮る (khác với 取る lấy), và mẫu xin phép là 〜てもいいですか."
  },
  {
    id: "r3", level: "N5", topic: "Cấm đoán",
    vi: "Không được sử dụng điện thoại trong phòng này.",
    hint: "Từ vựng: この部屋 (へや), 携帯/電話/スマホ, 使う (つかう). Mẫu: V(て) + はいけません.",
    modelAnswers: ["この部屋で携帯電話を使ってはいけません。", "このへやでスマホをつかってはいけません。"],
    vocabChecks: [
      { label: "Phòng (部屋 / へや)", forms: ["部屋", "へや"] },
      { label: "Điện thoại (電話 / 携帯 / スマホ)", forms: ["電話", "でんわ", "携帯", "けいたい", "スマホ"] },
      { label: "Sử dụng (使 / つか)", forms: ["使", "つか"] }
    ],
    grammarChecks: [
      { label: "Trợ từ nơi chốn で/では", pattern: "(部屋|へや)(で|では|の中)", tip: "Dùng この部屋で hoặc この部屋の中で." },
      { label: "Mẫu cấm V(て)はいけません", pattern: "(使|つか)(っては|っちゃ)(いけません|いけない|だめ|ダメ|駄目)", tip: "Dùng を使ってはいけません (hoặc khẩu ngữ を使っちゃいけない)." }
    ],
    commonMistakes: [],
    explanation: "Cấm làm gì ở nơi nào: [Nơi]で + [Tân ngữ]を + V(て)はいけません."
  },
  {
    id: "r4", level: "N4", topic: "Kinh nghiệm",
    vi: "Tôi chưa từng đi Nhật Bản lần nào.",
    hint: "Từ vựng: 一度も (いちども), 日本 (にほん), 行く (いく). Mẫu: V(た) + ことがありません.",
    modelAnswers: ["一度も日本に行ったことがありません。", "日本へ行ったことがありません。"],
    vocabChecks: [
      { label: "Nhật Bản (日本 / にほん)", forms: ["日本", "にほん"] },
      { label: "Đi (行 / い)", forms: ["行", "い"] },
      { label: "Danh từ trải nghiệm (こと)", forms: ["こと"] }
    ],
    grammarChecks: [
      { label: "Trợ từ chỉ hướng に / へ", pattern: "(日本|にほん)(に|へ)", tip: "Sau địa điểm đi tới cần に hoặc へ." },
      { label: "Cấu trúc V(た) + こと", pattern: "(行|い)ったこと", tip: "Động từ 行きます chia quá khứ ngắn là 行った." },
      { label: "Phủ định (ありません / ない)", pattern: "(ありません|ない)", tip: "Chưa từng thì kết thúc bằng ことがありません hoặc ことがない." }
    ],
    commonMistakes: [
      { pattern: "(行|い)くこと", msg: "Mẫu kinh nghiệm bắt buộc dùng thể quá khứ 行ったこと, không dùng 行 くこと." }
    ],
    explanation: "Thêm 一度も (chưa một lần nào) ở đầu câu sẽ làm nghĩa câu tự nhiên và nhấn mạnh hơn."
  },
  {
    id: "r5", level: "N4", topic: "Dự định",
    vi: "Ngày mai tôi dự định sẽ chuẩn bị bài thuyết trình.",
    hint: "Từ vựng: 明日 (あした), 発表 (はっぴょう), 準備 (じゅんび). Mẫu: V(る) + つもりです.",
    modelAnswers: ["明日、発表の準備をするつもりです。", "あしたはっぴょうのじゅんびをするつもりです。"],
    vocabChecks: [
      { label: "Ngày mai (明日 / あした)", forms: ["明日", "あした", "あす"] },
      { label: "Thuyết trình (発表 / プレゼン)", forms: ["発表", "はっぴょう", "プレゼン"] },
      { label: "Chuẩn bị (準備 / じゅんび)", forms: ["準備", "じゅんび"] }
    ],
    grammarChecks: [
      { label: "Mẫu dự định V(る) + つもり", pattern: "(する|おこなう|行う|進める)つもり", tip: "Trước つもり cần động từ thể từ điển (するつもり)." },
      { label: "Kết câu です / だ", pattern: "つもり(です|だ)", tip: "Kết thúc câu bằng つもりです." }
    ],
    commonMistakes: [
      { pattern: "(準備|じゅんび)つもり", msg: "Thiếu động từ する hoặc の giữa danh từ 準備 và つもり (phải là 準備をするつもりです)." }
    ],
    explanation: "Khi đi với danh từ động từ như 準備 (chuẩn bị), dùng 準備をするつもりです."
  },
  {
    id: "r6", level: "N4", topic: "Nguyên nhân",
    vi: "Vì trời mưa nên tôi đã đi bằng tàu điện.",
    hint: "Từ vựng: 雨 (あめ), 電車 (でんしゃ), 行く (いく). Mẫu: 〜ので (hoặc 〜から).",
    modelAnswers: ["雨が降ったので、電車で行きました。", "雨だったので、電車で行きました。"],
    vocabChecks: [
      { label: "Mưa (雨 / あめ)", forms: ["雨", "あめ"] },
      { label: "Tàu điện (電車 / でんしゃ)", forms: ["電車", "でんしゃ"] },
      { label: "Đi (行 / い)", forms: ["行", "い"] }
    ],
    grammarChecks: [
      { label: "Liên từ chỉ nguyên nhân (ので / から)", pattern: "(ので|から)", tip: "Dùng 雨だったので hoặc 雨が降ったので để nối mệnh đề nguyên nhân." },
      { label: "Trợ từ phương tiện で", pattern: "(電車|でんしゃ)で", tip: "Phương tiện đi lại dùng trợ từ で." },
      { label: "Động từ quá khứ (行きました / 行った)", pattern: "(行|い)(きました|った)", tip: "Câu tiếng Việt có 'đã đi' → chia quá khứ 行きました." }
    ],
    commonMistakes: [
      { pattern: "(電車|でんしゃ)に", msg: "Với phương tiện đi lại dùng で (電車で行く), không dùng に." }
    ],
    explanation: "Danh từ 雨 đi với ので phải thêm な thành 雨なので (quá khứ: 雨だったので), hoặc dùng động từ 雨が降ったので."
  },
  {
    id: "r7", level: "N4", topic: "Nhờ vả lịch sự",
    vi: "Bạn có thể nói chậm hơn một chút được không?",
    hint: "Từ vựng: もう少し (もうすこし), ゆっくり, 話す (はなす). Mẫu: V(て) + もらえますか / いただけませんか.",
    modelAnswers: ["もう少しゆっくり話していただけませんか。", "もう少しゆっくり話してもらえますか。"],
    vocabChecks: [
      { label: "Một chút (もう少し / ちょっと)", forms: ["もう少", "もうすこ", "少", "すこ", "ちょっと"] },
      { label: "Chậm rãi (ゆっくり)", forms: ["ゆっくり"] },
      { label: "Nói (話 / はな)", forms: ["話", "はな"] }
    ],
    grammarChecks: [
      { label: "Mẫu nhờ vả lịch sự / khả năng", pattern: "(話|はな)(して(ください|もらえ|くれ|いただけ)|せ(ますか|ませんか))", tip: "Dùng 話してもらえますか, 話していただけませんか hoặc 話せませんか." }
    ],
    commonMistakes: [],
    explanation: "Trong giao tiếp thực tế hoặc công việc, 〜ていただけませんか lịch sự hơn 〜てください rất nhiều."
  },
  {
    id: "r8", level: "N4", topic: "Điều kiện",
    vi: "Nếu có thời gian thì tôi muốn ôn tập Kanji.",
    hint: "Từ vựng: 時間 (じかん), 漢字 (かんじ), 復習する (ふくしゅう). Mẫu: 〜たら + Vたいです.",
    modelAnswers: ["時間があったら、漢字を復習したいです。", "じかんがあったらかんじをふくしゅうしたいです。"],
    vocabChecks: [
      { label: "Thời gian (時間 / じかん)", forms: ["時間", "じかん"] },
      { label: "Kanji (漢字 / かんじ)", forms: ["漢字", "かんじ"] },
      { label: "Ôn tập (復習 / ふくしゅう)", forms: ["復習", "ふくしゅう"] }
    ],
    grammarChecks: [
      { label: "Điều kiện (あったら / あれば / あるなら)", pattern: "(あったら|あれば|あるなら|あるとき|ある時)", tip: "Dùng 時間があったら hoặc 時間があれば." },
      { label: "Mong muốn Vたい", pattern: "(復習|ふくしゅう)したい", tip: "Chuyển 復習する → 復習したいです." }
    ],
    commonMistakes: [],
    explanation: "Mẫu 〜たら tự nhiên nhất khi mệnh đề sau diễn tả mong muốn (Vたい) hoặc lời mời."
  },
  {
    id: "r9", level: "N4", topic: "Thay đổi khả năng",
    vi: "Tôi đã có thể đọc được báo tiếng Nhật rồi.",
    hint: "Từ vựng: 日本語 (にほんご), 新聞 (しんぶん), 読む (よむ). Mẫu: V(khả năng) + ようになりました.",
    modelAnswers: ["日本語の新聞が読めるようになりました。", "にほんごのしんぶんがよめるようになりました。"],
    vocabChecks: [
      { label: "Tiếng Nhật (日本語 / にほんご)", forms: ["日本語", "にほんご"] },
      { label: "Báo (新聞 / しんぶん)", forms: ["新聞", "しんぶん"] },
      { label: "Đọc (読 / よ)", forms: ["読", "よ"] }
    ],
    grammarChecks: [
      { label: "Động từ thể khả năng 読める", pattern: "(読|よ)める", tip: "Thể khả năng của 読む là 読める." },
      { label: "Mẫu biến đổi ようになりました", pattern: "ように(なりました|なった)", tip: "Kết câu bằng ようになりました (hoặc なった)." }
    ],
    commonMistakes: [
      { pattern: "(読|よ)むようになり", msg: "Phải chia động từ sang thể khả năng 読める rồi mới cộng ようになる." }
    ],
    explanation: "Khi nói về khả năng đạt được (đọc được), trước ようになる dùng thể khả năng và trợ từ thường là が (新聞が読める)."
  },
  {
    id: "r10", level: "N3", topic: "Thói quen chủ động",
    vi: "Tôi đang cố gắng mỗi ngày luyện tập tiếng Nhật.",
    hint: "Từ vựng: 毎日 (まいにち), 日本語 (にほんご), 練習する (れんしゅう). Mẫu: V(る) + ようにしています.",
    modelAnswers: ["毎日、日本語を練習するようにしています。", "まいにちにほんごをれんしゅうするようにしています。"],
    vocabChecks: [
      { label: "Mỗi ngày (毎日 / まいにち)", forms: ["毎日", "まいにち"] },
      { label: "Tiếng Nhật (日本語 / にほんご)", forms: ["日本語", "にほんご"] },
      { label: "Luyện tập (練習 / れんしゅう)", forms: ["練習", "れんしゅう"] }
    ],
    grammarChecks: [
      { label: "Mẫu cố gắng duy trì ようにしています", pattern: "ようにして(います|いる)", tip: "Dùng V(る) + ようにしています để chỉ thói quen đang cố gắng duy trì." }
    ],
    commonMistakes: [
      { pattern: "ようになる|ようになり", msg: "〜ようになる là tự nhiên thay đổi; khi bạn chủ động CỐ GẮNG duy trì thói quen phải dùng 〜ようにしています." }
    ],
    explanation: "Phân biệt rõ: 〜ようになる (kết quả thay đổi) vs 〜ようにしている (ý chí duy trì thói quen hiện tại)."
  },
  {
    id: "r11", level: "N3", topic: "Phủ định một phần",
    vi: "Tôi nghĩ là tiếng Nhật không hẳn là quá khó.",
    hint: "Từ vựng: 日本語 (にほんご), 難しい (むずかしい), 思う (おもう). Mẫu: 〜わけではない + と思います.",
    modelAnswers: ["日本語はとても難しいわけではないと思います。", "にほんごはとてもむずかしいわけではないとおもいます。"],
    vocabChecks: [
      { label: "Tiếng Nhật (日本語 / にほんご)", forms: ["日本語", "にほんご"] },
      { label: "Khó (難しい / むずかしい)", forms: ["難", "むずか"] },
      { label: "Nghĩ rằng (思う / おもう)", forms: ["思", "おも"] }
    ],
    grammarChecks: [
      { label: "Mẫu không hẳn là 〜わけではない", pattern: "わけ(では|じゃ)(ない|ありません)", tip: "Dùng 難しいわけではない hoặc 難しいわけではありません." },
      { label: "Trích dẫn ý kiến と思います", pattern: "と思(います|う)", tip: "Cuối câu thêm と思います." }
    ],
    commonMistakes: [
      { pattern: "難しわけ", msg: "Tính từ đuôi い trước わけ phải giữ nguyên い: 難しいわけ." }
    ],
    explanation: "Cấu trúc 〜わけではない giúp câu nói mềm mại hơn, tránh khẳng định phủ định hoàn toàn."
  },
  {
    id: "r12", level: "N3", topic: "Công việc / Email",
    vi: "Trước khi gửi email, nhất định phải xác nhận nội dung.",
    hint: "Từ vựng: メール, 送る (おくる), 必ず (かならず), 内容 (ないよう), 確認する. Mẫu: V(る)前に + 〜なければなりません.",
    modelAnswers: ["メールを送る前に、必ず内容を確認しなければなりません。", "メールをおくるまえにかならずないようをかくにんしなければなりません。"],
    vocabChecks: [
      { label: "Email (メール)", forms: ["メール"] },
      { label: "Gửi (送る / おくる)", forms: ["送", "おく"] },
      { label: "Nhất định (必ず / かならず)", forms: ["必", "かなら"] },
      { label: "Nội dung (内容 / ないよう)", forms: ["内容", "ないよう"] },
      { label: "Xác nhận (確認 / かくにん)", forms: ["確認", "かくにん"] }
    ],
    grammarChecks: [
      { label: "Mẫu V(る) + 前に", pattern: "(送|おく)る前", tip: "Trước 前に luôn dùng động từ thể từ điển (送る前に)." },
      { label: "Mẫu bắt buộc (〜なければなりません)", pattern: "(確認|かくにん)(しなければ|しなくては|しないと)(なりません|ならない|いけません|いけない|だめ|ダメ)", tip: "Chia 確認する → 確認しなければなりません." }
    ],
    commonMistakes: [
      { pattern: "(送|おく)った前", msg: "Lưu ý kinh điển: trước 前に không dùng V(た), luôn dùng V(る) → 送る前に." }
    ],
    explanation: "Đây là câu cực kỳ hữu ích khi làm việc bằng tiếng Nhật: kết hợp [Vる前に] và [Vなければなりません]."
  }
];
