// ==========================================
// TUYẾN 2: MINH - NAM NẠN NHÂN (CẤU TRÚC 7 MÀN ĐA TẦNG - 6 MINI-GAMES HARDCORE)
// Phiên bản chuẩn hóa Tâm lý Sư phạm THCS | Tối ưu 60 FPS | 5 Biểu cảm
// ==========================================
const DATA_MINH = {
    // ------------------------------------------
    // MÀN 1: BẠO LỰC SÂN BÓNG (TRANH SÂN)
    // ------------------------------------------
    "minh_man_1": {
        charName: "MINH (Cảnh 1: Tranh Sân Bóng Rổ)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "worried",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Giờ ra chơi, Minh và các bạn đang ném bóng rổ thì nhóm của Long khối 9 đi tới. Long giành quả bóng trên tay Minh ném ra xa, yêu cầu: 'Sân này giờ để bọn anh tập. Mấy em nhường sân đi'.",
        choices: [
            { text: "👉 Nhắc nhở anh ấy rằng sân trường là không gian chung, không ai có quyền được đuổi người khác đi cả.", nextScene: "minh_1_sai_a" },
            { text: "👉 Bức xúc lao tới xô đẩy Long và lớn tiếng vì thái độ ức hiếp và vô lý của đàn anh khối trên.", nextScene: "minh_1_sai_b" },
            { text: "👉 Giữ khoảng cách an toàn và bình tĩnh đáp: 'Tụi em đã đăng ký mượn sân này với Thầy Thể chất từ trước rồi ạ'.", nextScene: "minh_1_1" }
        ]
    },
    "minh_1_sai_a": {
        charName: "MINH (Cảnh 1: Xung đột thể chất)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - NGUY CƠ VA CHẠM THỂ CHẤT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_1.webp",
        story: "Hành động xô đẩy khi đang ở thế bất lợi về thể hình dễ dẫn đến xô xát không đáng có. Ưu tiên hàng đầu là giữ an toàn và báo cáo sự việc cho giáo viên.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "minh_man_1", isUndo: true }]
    },
    "minh_1_sai_b": {
        charName: "MINH (Cảnh 1: Im lặng nhượng bộ)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - BỎ QUA QUYỀN LỢI BẢN THÂN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_1.webp",
        story: "Sự nhường nhịn vô lý khiến nhóm Long cho rằng họ có thể tiếp tục chiếm dụng sân. Bạn cần học cách lên tiếng bảo vệ quyền lợi của mình một cách khéo léo.",
        choices: [{ text: "↺ Lấy lại bản lĩnh và thử lại", nextScene: "minh_man_1", isUndo: true }]
    },

    "minh_1_1": {
        charName: "MINH (Cảnh 1.1: Trả Đũa Sau Lưng)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Nghe nhắc đến Thầy giáo, Long bực bội bỏ đi nhưng để lại lời đe dọa. Cuối giờ học, Minh ra nhà xe thì phát hiện lốp xe đạp điện của mình bị xì hơi và làm hỏng van.",
        choices: [
            { text: "👉 Báo ngay cho chú bảo vệ trường và nhờ trích xuất camera khu vực nhà xe để tìm người làm hỏng.", nextScene: "minh_1_2" },
            { text: "👉 Tức giận đăng đàn trên nhóm trường với lời lẽ gay gắt để nhanh chóng tìm ra kẻ phá hoại xe.", nextScene: "minh_1_1_sai_a" },
            { text: "👉 Lẳng lặng tự dắt xe đi sửa, không dám kể lại sự việc vì sợ bị trả thù hoặc gặp thêm rắc rối.", nextScene: "minh_1_1_sai_b" }
        ]
    },
    "minh_1_1_sai_a": {
        charName: "MINH (Cảnh 1.1: Phản ứng mạng xã hội)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - KHÔNG GIẢI QUYẾT ĐƯỢC VẤN ĐỀ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_3.webp",
        story: "Đăng bài bức xúc trên mạng không giúp tìm ra người phá hoại mà còn khiến môi trường trường học thêm căng thẳng. Việc báo cáo cho nhân viên an ninh là giải pháp đúng đắn nhất.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_1_1", isUndo: true }]
    },
    "minh_1_1_sai_b": {
        charName: "MINH (Cảnh 1.1: Che giấu sự việc)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - ĐÁNH MẤT CƠ HỘI XỬ LÝ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_3.webp",
        story: "Việc dắt xe đi ngay làm mất hiện trường và khiến nhà trường khó nắm bắt tình hình để có biện pháp ngăn chặn hành vi phá hoại tài sản.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_1_1", isUndo: true }]
    },

    "minh_1_2": {
        charName: "MINH (Cảnh 1.2: Đối Diện Kẻ Gây Rối)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Tuy camera bị khuất một phần, nhưng chú bảo vệ đã nhận diện được nhóm của Long qua trang phục. Lúc đó, Long quay lại lấy xe và cười cợt: 'Xe hỏng rồi hả em? Cần anh giúp dắt về không?'.",
        choices: [
            { text: "👉 Lén lút tìm mọi cách làm hỏng lại chiếc xe của người đó để trả đũa lại những hành vi vừa qua.", nextScene: "minh_1_2_sai_b" },
            { text: "👉 Mất kiểm soát, ném mũ bảo hiểm xuống đất và lớn tiếng đôi co với Long ngay trước mặt mọi người.", nextScene: "minh_1_2_sai_a" },
            { text: "👉 Bình tĩnh phản hồi lại hành vi vi phạm kỷ luật và báo rằng chú bảo vệ đang xử lý vụ việc này.", nextScene: "minh_1_3" }
        ]
    },
    "minh_1_2_sai_a": {
        charName: "MINH (Cảnh 1.2: Đôi co mất kiểm soát)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - DỄ LÀM MÂU THUẪN LEO THANG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Mất bình tĩnh và đôi co trực tiếp trước mặt bảo vệ khiến hình ảnh của bạn trở nên thiếu kiểm soát. Hãy để người có trách nhiệm đứng ra giải quyết.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_1_2", isUndo: true }]
    },
    "minh_1_2_sai_b": {
        charName: "MINH (Cảnh 1.2: Trả đũa sai cách)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - TRỞ THÀNH NGƯỜI VI PHẠM",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Việc trả đũa bằng hành vi tương tự biến Minh từ người bị hại thành người vi phạm kỷ luật nhà trường. Cả hai đều sẽ phải chịu trách nhiệm.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_1_2", isUndo: true }]
    },

    // 🌟 [GAME MINH 1]: TIMING - KẾT NỐI CUỘC GỌI
    "minh_1_3": {
        charName: "MINH (Cảnh 1.3: Cú Điện Thoại Quyết Định)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Nghe đến việc mời Giám thị, Long có vẻ nao núng nhưng vẫn nói cứng: 'Làm gì có bằng chứng mà đổ thừa? Chú bảo vệ không làm gì được cháu đâu'.",
        
        minigame: {
            type: "timing",
            duration: 8,
            target: 3,
            title: "KẾT NỐI HỖ TRỢ",
            description: "Canh chuẩn thời điểm bấm nút GỌI đúng lúc con trỏ đi qua vùng sáng mục tiêu 3 lần để kết nối liên lạc với thầy Giám thị!",
            successScene: "minh_1_thanh_cong",
            failScene: "minh_1_3_sai_a"
        },

        choices: [
            { text: "👉 Nhờ chú bảo vệ giữ liên lạc và gọi điện cho thầy Giám thị để giải quyết triệt để sự việc này.", nextScene: "minh_1_thanh_cong" },
            { text: "👉 Cố tình bịa chuyện và nói rằng hệ thống camera đã quay lại hết mọi hành động của anh ta.", nextScene: "minh_1_3_sai_b" },
            { text: "👉 Thấy Long có thái độ thách thức nên cảm thấy e sợ, im lặng và không dám báo cáo thêm.", nextScene: "minh_1_3_sai_a" }
        ]
    },
    "minh_1_3_sai_a": {
        charName: "MINH (Cảnh 1.3: Thiếu quyết đoán)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - BỎ QUA CƠ HỘI XỬ LÝ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_3.webp",
        story: "Sự chùn bước của Minh khiến Long nghĩ rằng hành vi bắt nạt có thể tiếp tục. Việc dứt khoát nhờ nhà trường can thiệp là cần thiết.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_1_3", isUndo: true }]
    },
    "minh_1_3_sai_b": {
        charName: "MINH (Cảnh 1.3: Thông tin không chính xác)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA TẾ NHỊ - SỬ DỤNG THÔNG TIN KHÔNG CÓ THẬT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Sử dụng thông tin không xác thực làm giảm tính nghiêm túc của sự việc. Hãy hành động một cách minh bạch.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_1_3", isUndo: true }]
    },
    "minh_1_thanh_cong": {
        charName: "MINH (Kết Quả Màn 1)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "victory", 
        bgTheme: "border-indigo-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ CAN THIỆP ĐÚNG LÚC",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_4_Scene_2.webp",
        story: "Sự có mặt kịp thời của thầy Giám thị đã giúp làm rõ vấn đề. Gia đình Long được mời lên trường để thống nhất việc bồi thường sửa xe. Bằng cách dựa vào nội quy và thầy cô, Minh đã giải quyết xung đột một cách an toàn!",
        choices: [{ text: "➔ Chuyển sang Màn 2: Bạo lực mạng trong Game", nextScene: "minh_man_2" }]
    },

    // ------------------------------------------
    // MÀN 2: BẠO LỰC MẠNG TRONG GAME LỚP
    // ------------------------------------------
    "minh_man_2": {
        charName: "MINH (Cảnh 2: Trò Chơi Mạng Độc Hại)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "worried",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Đêm qua Minh chơi một trận game đồng đội cùng nhóm bạn trong lớp. Do kết nối mạng không tốt, Minh thao tác không hiệu quả. Huy bực tức, dùng lời lẽ rất khó nghe với Minh và sau đó chụp màn hình kết quả trận đấu đăng lên nhóm lớp kèm những bình luận bôi nhọ.",
        choices: [
            { text: "👉 Cảm thấy xấu hổ, chán nản và dự định xin phép phụ huynh cho nghỉ học ngày hôm sau vì ngại.", nextScene: "minh_2_sai_b" },
            { text: "👉 Nóng giận nên đã soạn một tin nhắn thật dài vào nhóm lớp để phản pháo và chỉ trích lại Huy.", nextScene: "minh_2_sai_a" },
            { text: "👉 Lưu lại hình ảnh làm minh chứng, thoát khỏi các cuộc trò chuyện trên nhóm rồi tắt máy nghỉ ngơi.", nextScene: "minh_2_1" }
        ]
    },
    "minh_2_sai_a": {
        charName: "MINH (Cảnh 2: Đôi co trên mạng)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - TRANH CÃI KHÔNG ĐI ĐẾN ĐÂU",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_3.webp",
        story: "Việc cãi vã trong nhóm học tập khiến vấn đề nhỏ trong game biến thành xung đột lớp học, đồng thời cả hai bạn đều vi phạm quy tắc ứng xử trên mạng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_man_2", isUndo: true }]
    },
    "minh_2_sai_b": {
        charName: "MINH (Cảnh 2: Tự tạo áp lực)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - ĐỂ CẢM XÚC TIÊU CỰC CHI PHỐI",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Việc nghỉ học vì một cuộc tranh luận trong game cho thấy bạn đang để không gian mạng ảnh hưởng quá lớn đến cuộc sống thực. Bạn cần giữ khoảng cách với những năng lượng tiêu cực đó.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_man_2", isUndo: true }]
    },

    // 🌟 [GAME MINH 2]: CLEANER - GẠT BỎ ĐỘC TỐ TÂM LÝ
    "minh_2_1": {
        charName: "MINH (Cảnh 2.1: Sức Ép Mạng Xã Hội)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Sáng hôm sau vào lớp, Huy và một số bạn vẫn tiếp tục đem câu chuyện trong game ra trêu chọc và chế giễu Minh trước lớp. Những lời nói này tạo áp lực tâm lý khá lớn.",
        
        minigame: {
            type: "cleaner",
            duration: 6,
            target: 7,
            title: "BẢO VỆ TÂM LÝ",
            description: "Phản xạ chạm nhanh vào ít nhất 7 lời sỉ nhục hiển thị trên màn hình để bỏ qua chúng và giữ vững sự tập trung!",
            successScene: "minh_2_2",
            failScene: "minh_2_1_sai_b"
        },

        choices: [
            { text: "👉 Lờ đi tất cả những lời khiêu khích, ngồi vào vị trí của mình và tập trung đọc lại bài vở.", nextScene: "minh_2_2" },
            { text: "👉 Mất kiểm soát và xông tới túm lấy áo Huy để yêu cầu cậu ta phải im lặng ngay lập tức.", nextScene: "minh_2_1_sai_a" },
            { text: "👉 Quá áp lực trước sự chế giễu của bạn bè nên bật khóc nức nở rồi chạy vội ra ngoài hành lang.", nextScene: "minh_2_1_sai_b" }
        ]
    },
    "minh_2_1_sai_a": {
        charName: "MINH (Cảnh 2.1: Xung đột vật lý)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - NGUY CƠ VI PHẠM KỶ LUẬT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Túm áo bạn học không làm họ dừng lại mà chỉ tạo cớ cho một cuộc ẩu đả trong lớp. Sự việc có thể dẫn đến hậu quả kỷ luật nặng nề.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_2_1", isUndo: true }]
    },
    "minh_2_1_sai_b": {
        charName: "MINH (Cảnh 2.1: Rút lui do áp lực)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ẢNH HƯỞNG TÂM LÝ DÀI HẠN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Khóc và bỏ chạy chỉ khiến những người hay trêu đùa cảm thấy thích thú vì đã tác động được đến bạn. Học cách kiểm soát cảm xúc là một bước quan trọng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_2_1", isUndo: true }]
    },

    "minh_2_2": {
        charName: "MINH (Cảnh 2.2: Tiết Sinh Hoạt Lớp)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Thấy Minh không phản ứng, Huy tức tối đem câu chuyện chia sẻ sang các nhóm lớp khác. Tới tiết sinh hoạt, thầy giáo chủ nhiệm nhắc nhở chung: 'Các em chơi game ngoài giờ thì nên đoàn kết, không nên cãi vã làm ảnh hưởng đến tình bạn'.",
        choices: [
            { text: "👉 Im lặng và chấp nhận những lời nhắc nhở chung đó dù bản thân là người đang bị xúc phạm.", nextScene: "minh_2_2_sai_a" },
            { text: "👉 Đứng lên và phản ánh lại những hành vi miệt thị cá nhân công khai trên không gian mạng.", nextScene: "minh_2_3" },
            { text: "👉 Đứng lên cãi lại và cho rằng cách xử lý của thầy giáo là chưa thỏa đáng đối với bản thân.", nextScene: "minh_2_2_sai_b" }
        ]
    },
    "minh_2_2_sai_a": {
        charName: "MINH (Cảnh 2.2: Bỏ lỡ cơ hội làm rõ)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRIỆT ĐỂ - VẤN ĐỀ VẪN TỒN TẠI",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_1.webp",
        story: "Nếu không nêu rõ mức độ nghiêm trọng của sự việc, giáo viên có thể chỉ nghĩ đây là xích mích nhỏ. Sự miệt thị vẫn có thể tiếp diễn nếu không được giải quyết.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_2_2", isUndo: true }]
    },
    "minh_2_2_sai_b": {
        charName: "MINH (Cảnh 2.2: Phản ứng gay gắt với giáo viên)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - THIẾU TÔN TRỌNG THẦY CÔ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Thái độ phản ứng tiêu cực với giáo viên không giúp minh oan mà còn khiến bạn bị đánh giá chưa tốt về nề nếp. Hãy luôn trình bày một cách bình tĩnh.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_2_2", isUndo: true }]
    },

    "minh_2_3": {
        charName: "MINH (Cảnh 2.3: Bằng Chứng Rõ Ràng)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "normal",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Huy phản bác ngay lập tức: 'Thầy ơi, em chỉ đùa một chút chứ không lăng mạ ai. Bạn Minh vu khống em. Thầy xem nhóm lớp đâu còn bài nào của em đâu?' (Huy đã kịp xóa bài).",
        choices: [
            { text: "👉 Cảm thấy bối rối vì toàn bộ bài viết đã bị xóa sạch, không biết làm cách nào để giải thích.", nextScene: "minh_2_3_sai_a" },
            { text: "👉 Nổi cáu lên tiếng tranh cãi và đòi được tự tay kiểm tra thiết bị của bạn ấy để làm bằng chứng.", nextScene: "minh_2_3_sai_b" },
            { text: "👉 Cung cấp hình ảnh những đoạn tin nhắn tiêu cực đã được mình cẩn thận lưu trữ từ đêm qua.", nextScene: "minh_2_thanh_cong" }
        ]
    },
    "minh_2_3_sai_a": {
        charName: "MINH (Cảnh 2.3: Thiếu minh chứng)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - KHÔNG ĐỦ CƠ SỞ XỬ LÝ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Vì không có bằng chứng, thầy giáo không thể kết luận Huy đã vi phạm. Việc sao lưu thông tin trên không gian mạng là kỹ năng rất quan trọng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_2_3", isUndo: true }]
    },
    "minh_2_3_sai_b": {
        charName: "MINH (Cảnh 2.3: Vi phạm quyền riêng tư)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - HÀNH XỬ QUÁ MỨC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Đòi kiểm tra điện thoại cá nhân của bạn là hành vi không phù hợp và thiếu tế nhị. Quyền xác minh thuộc về giáo viên và nhà trường.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_2_3", isUndo: true }]
    },
    "minh_2_thanh_cong": {
        charName: "MINH (Kết Quả Màn 2)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "victory", 
        bgTheme: "border-indigo-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ CHUẨN BỊ HOÀN HẢO",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_4_Scene_4.webp",
        story: "Những bức ảnh chụp màn hình rõ ràng thời gian và nội dung đã giúp thầy giáo nắm rõ bản chất sự việc. Huy bị nhắc nhở nghiêm khắc về hành vi giao tiếp trên mạng và phải xin lỗi Minh. Sự chuẩn bị kỹ càng đã giúp Minh giải quyết vấn đề hiệu quả!",
        choices: [{ text: "➔ Chuyển sang Màn 3: Trấn Lột Đồ Dùng", nextScene: "minh_man_3" }]
    },

    // ------------------------------------------
    // MÀN 3: TRẤN LỘT BẠO LỰC (NHÀ VỆ SINH)
    // ------------------------------------------
    "minh_man_3": {
        charName: "MINH (Cảnh 3: Không Gian Kín)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "worried",
        sfx: "sfx_heartbeat",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Minh vừa được tặng chiếc đồng hồ mới. Trong lúc đang rửa tay ở nhà vệ sinh vắng, một nhóm ba học sinh lớp trên bước vào, chốt cửa lại. Một người cầm vật nhọn gõ nhẹ vào tường đe dọa: 'Tháo đồng hồ đưa cho tụi anh mượn vài bữa coi em trai'.",
        choices: [
            { text: "👉 Liều lĩnh xông thẳng vào giằng co để tranh đoạt vật nhọn và tìm cơ hội mở đường chạy trốn.", nextScene: "minh_3_sai_a" },
            { text: "👉 Cương quyết từ chối với lý do hành động này là sai trái và lớn tiếng yêu cầu được ra ngoài.", nextScene: "minh_3_sai_b" },
            { text: "👉 Giữ bình tĩnh, tháo đồng hồ ra và giao cho nhóm người kia để bảo vệ an toàn cho chính mình.", nextScene: "minh_3_1" }
        ]
    },
    "minh_3_sai_a": {
        charName: "MINH (Cảnh 3: Phản kháng nguy hiểm)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "RẤT NGUY HIỂM - NGUY CƠ THƯƠNG TÍCH CAO",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Trong không gian hẹp và đối phương có lợi thế về số lượng lẫn hung khí, giằng co là quyết định vô cùng nguy hiểm. Tính mạng và sức khỏe luôn quý giá hơn bất kỳ món đồ nào.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "minh_man_3", isUndo: true }]
    },
    "minh_3_sai_b": {
        charName: "MINH (Cảnh 3: Tranh luận không đúng lúc)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - KÍCH ĐỘNG ĐỐI TƯỢNG XẤU",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_1.webp",
        story: "Đối đáp lý lẽ với những kẻ đang đe dọa trực tiếp thường không mang lại kết quả mà còn dễ khiến chúng sử dụng vũ lực. An toàn bản thân phải được đặt lên hàng đầu.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "minh_man_3", isUndo: true }]
    },

    // 🌟 [GAME MINH 3]: TAP-TAP - BÁM ĐUỔI TỪ XA
    "minh_3_1": {
        charName: "MINH (Cảnh 3.1: Định Vị Thiết Bị)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Nhóm người lấy đồng hồ nhanh chóng rời đi. Minh an toàn nhưng mất chiếc đồng hồ trị giá khá lớn. Minh nhớ ra chiếc đồng hồ có tích hợp tính năng định vị kết nối với điện thoại.",
        
        minigame: {
            type: "taptap",
            duration: 5,
            target: 30,
            title: "DUY TRÌ TÍN HIỆU ĐỊNH VỊ",
            description: "Nhấp liên tục tốc độ cao để duy trì tín hiệu phần mềm định vị, chụp lại vị trí chiếc đồng hồ để cung cấp cho cơ quan chức năng!",
            successScene: "minh_3_2",
            failScene: "minh_3_1_sai_b"
        },

        choices: [
            { text: "👉 Mở điện thoại theo dõi vị trí món đồ, chụp ảnh màn hình và thông báo ngay cho phụ huynh.", nextScene: "minh_3_2" },
            { text: "👉 Vội vã đi theo tín hiệu định vị mà không nói với ai để tự tay mình giải quyết lấy lại đồ.", nextScene: "minh_3_1_sai_b" },
            { text: "👉 Lo sợ bị phát hiện nên quyết định im lặng và nói dối gia đình là đã làm rơi chiếc đồng hồ.", nextScene: "minh_3_1_sai_a" }
        ]
    },
    "minh_3_1_sai_a": {
        charName: "MINH (Cảnh 3.1: Giấu giếm sự việc)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - TIẾP TAY CHO HÀNH VI XẤU",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Nói dối gia đình khiến những kẻ lấy đồ dễ dàng tẩu tán tài sản và tiếp tục đe dọa các bạn học sinh khác. Hãy tìm sự hỗ trợ từ người thân.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_3_1", isUndo: true }]
    },
    "minh_3_1_sai_b": {
        charName: "MINH (Cảnh 3.1: Hành động đơn độc)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - THIẾU SỰ BẢO VỆ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Tự mình bám theo dấu tội phạm là việc làm rất mạo hiểm. Cơ quan chức năng mới là người có đủ thẩm quyền và chuyên môn để xử lý tình huống này.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_3_1", isUndo: true }]
    },

    "minh_3_2": {
        charName: "MINH (Cảnh 3.2: Công An Xác Minh)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Dựa vào tín hiệu định vị và lời kể của Minh, gia đình đã trình báo Công an phường. Các cán bộ công an nhanh chóng xác định được nhóm người đang giữ đồng hồ. Minh được mời đến để nhận diện đồ vật.",
        choices: [
            { text: "👉 Đứng ra nhận diện đồ vật và mở khóa kết nối điện thoại để minh chứng quyền sở hữu hợp pháp.", nextScene: "minh_3_3" },
            { text: "👉 Lên tiếng đe dọa lại nhóm đối tượng đó ngay trước mặt lực lượng chức năng để xả cơn giận.", nextScene: "minh_3_2_sai_a" },
            { text: "👉 Lo sợ nhóm đó sẽ nhớ mặt trả thù nên lùi về phía sau, không dám tự mình xác nhận món đồ.", nextScene: "minh_3_2_sai_b" }
        ]
    },
    "minh_3_2_sai_a": {
        charName: "MINH (Cảnh 3.2: Thái độ thiếu chuẩn mực)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TẾ NHỊ - GÂY MẤT THIỆN CẢM",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Việc đe dọa hay tỏ ra quá khích trước mặt cơ quan chức năng làm hình ảnh của bạn trở nên tiêu cực. Hãy để pháp luật thực thi nhiệm vụ.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_3_2", isUndo: true }]
    },
    "minh_3_2_sai_b": {
        charName: "MINH (Cảnh 3.2: Chùn bước)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - GÂY KHÓ KHĂN CHO VIỆC XÁC MINH",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Sự sợ hãi của Minh khiến cơ quan công an thiếu căn cứ quan trọng để lập hồ sơ xử lý hành vi chiếm đoạt tài sản.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_3_2", isUndo: true }]
    },

    "minh_3_3": {
        charName: "MINH (Cảnh 3.3: Lời Cãi Cùn Cuối Cùng)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Khi không thể chối cãi việc giữ đồng hồ, một người trong nhóm kia ngụy biện: 'Dạ, do em Minh nợ tiền tụi cháu nên đưa đồng hồ để làm tin thôi ạ!'.",
        choices: [
            { text: "👉 Phủ nhận sự việc và nhắc lực lượng chức năng trích xuất hình ảnh ghi nhận tại khu vực hành lang.", nextScene: "minh_3_thanh_cong" },
            { text: "👉 Cảm thấy vô lý nên lớn tiếng tranh luận gay gắt và khẳng định mình không hề mượn một đồng nào.", nextScene: "minh_3_3_sai_a" },
            { text: "👉 Giữ im lặng và không thanh minh thêm vì cho rằng các chú công an sẽ tự hiểu rõ hoàn cảnh.", nextScene: "minh_3_3_sai_b" }
        ]
    },
    "minh_3_3_sai_a": {
        charName: "MINH (Cảnh 3.3: Tranh cãi thiếu bằng chứng)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - TRANH LUẬN KHÔNG GIẢI QUYẾT ĐƯỢC VẤN ĐỀ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Cãi vã trực tiếp không mang lại bằng chứng thuyết phục. Cung cấp hướng điều tra khách quan như trích xuất camera sẽ hiệu quả hơn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_3_3", isUndo: true }]
    },
    "minh_3_3_sai_b": {
        charName: "MINH (Cảnh 3.3: Sự im lặng bất lợi)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - DỄ GÂY HIỂU LẦM TÌNH TIẾT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Sự im lặng của Minh trước lời vu khống nợ nần khiến quá trình điều tra gặp khó khăn và kéo dài thời gian làm rõ sự thật.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_3_3", isUndo: true }]
    },
    "minh_3_thanh_cong": {
        charName: "MINH (Kết Quả Màn 3)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "victory", 
        bgTheme: "border-indigo-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - HÀNH XỬ ĐÚNG PHÁP LUẬT",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_4_Scene_2.webp",
        story: "Nhờ gợi ý kiểm tra camera của Minh, cơ quan Công an đã có đủ căn cứ để lập hồ sơ xử lý nhóm đối tượng về hành vi cưỡng đoạt tài sản. Bằng sự điềm tĩnh và biết cách tìm kiếm sự trợ giúp hợp pháp, Minh đã bảo vệ an toàn cho bản thân và thu hồi tài sản!",
        choices: [{ text: "➔ Chuyển sang Màn 4: Thử Thách Mạo Hiểm", nextScene: "minh_man_4" }]
    },

    // ------------------------------------------
    // MÀN 4: THỬ THÁCH MẠO HIỂM (ÁP LỰC ĐỒNG TRANG LỨA)
    // ------------------------------------------
    "minh_man_4": {
        charName: "MINH (Cảnh 4: Trào Lưu Độc Hại)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Một số bạn trong lớp đang tham gia trào lưu thực hiện các thử thách thể chất mạo hiểm (như leo trèo nơi nguy hiểm) để quay video. Chúng kích động Minh: 'Chơi thử thách này mới là nam tính, không làm thì chứng tỏ nhát gan'.",
        choices: [
            { text: "👉 Khẳng định sự dũng cảm không nằm ở sự liều mạng vô ích và từ chối tham gia các hoạt động này.", nextScene: "minh_4_1" },
            { text: "👉 Cảm thấy tự ái trước lời khích bác nên quyết định nhắm mắt nhảy xuống để khẳng định bản lĩnh.", nextScene: "minh_4_sai_a" },
            { text: "👉 Nóng giận lôi kéo tất cả các bạn liên quan đến gặp giáo viên nhằm yêu cầu xử phạt thật nặng nề.", nextScene: "minh_4_sai_b" }
        ]
    },
    "minh_4_sai_a": {
        charName: "MINH (Cảnh 4: Đánh cược an toàn)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "NGUY HIỂM - NGUY CƠ CHẤN THƯƠNG NGHIÊM TRỌNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Thực hiện những thử thách thiếu an toàn có thể dẫn đến chấn thương nặng nề. Bạn không cần phải chứng minh bản thân bằng cách đánh đổi sức khỏe.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "minh_man_4", isUndo: true }]
    },
    "minh_4_sai_b": {
        charName: "MINH (Cảnh 4: Phản ứng vội vã)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY CĂNG THẲNG TRONG TẬP THỂ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Lôi kéo báo cáo ngay lập tức khi chưa có hành vi vi phạm rõ ràng dễ khiến bạn bè nghĩ Minh thiếu tinh thần xây dựng. Hãy từ chối bằng lý lẽ trước.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "minh_man_4", isUndo: true }]
    },

    "minh_4_1": {
        charName: "MINH (Cảnh 4.1: Sự Kích Bác Leo Thang)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Thấy Minh từ chối, một bạn tên Kiên cố tình bước ra gờ lan can có dấu hiệu lỏng lẻo để thể hiện: 'Nhìn tao làm mẫu cho xem này!'.",
        choices: [
            { text: "👉 Chỉ đứng nhìn, mỉm cười quay lại một đoạn video và đăng tải nó lên mạng xã hội để tăng tương tác.", nextScene: "minh_4_1_sai_a" },
            { text: "👉 Lên tiếng nhắc nhở bạn mình rằng lan can đó không hề chắc chắn và yêu cầu cậu ta bước xuống ngay.", nextScene: "minh_4_2" },
            { text: "👉 Không thèm để ý, coi như không liên quan và quay lưng bỏ đi chỗ khác để tránh rước thêm bực tức.", nextScene: "minh_4_1_sai_b" }
        ]
    },
    "minh_4_1_sai_a": {
        charName: "MINH (Cảnh 4.1: Cổ vũ thụ động)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - KHUYẾN KHÍCH HÀNH VI NGUY HIỂM",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Việc quay video cổ xúy sẽ khiến người thực hiện càng hưng phấn và liều lĩnh hơn, gián tiếp đẩy bạn học vào tình huống mất an toàn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_4_1", isUndo: true }]
    },
    "minh_4_1_sai_b": {
        charName: "MINH (Cảnh 4.1: Bỏ mặc bạn bè)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TÂM LÝ - THIẾU TRÁCH NHIỆM BẠN BÈ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Làm ngơ trước hành động nguy hiểm của bạn học không phải là cách giải quyết tốt. Một lời nhắc nhở có thể ngăn chặn những sự cố đáng tiếc.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_4_1", isUndo: true }]
    },

    // 🌟 [GAME MINH 4]: HOLD - KÊU GỌI SỰ TRỢ GIÚP
    "minh_4_2": {
        charName: "MINH (Cảnh 4.2: Tình Tống Bất Ngờ)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Vừa nghe Minh nhắc nhở, mảng lan can cũ bất ngờ lung lay. Kiên hoảng hốt mất thăng bằng và trượt chân bám hờ bên ngoài gờ tường. Tình huống vô cùng khẩn cấp.",
        
        minigame: {
            type: "hold",
            duration: 7,
            title: "TÌM KIẾM HỖ TRỢ",
            description: "Nhấn GIỮ CHẶT nút hành động để giữ vững tinh thần và liên tục kêu gọi các bạn xung quanh cùng tham gia kéo Kiên lên thay vì tự làm một mình!",
            successScene: "minh_4_3",
            failScene: "minh_4_2_sai_b"
        },

        choices: [
            { text: "👉 Hô to để mọi người cùng phối hợp giúp đỡ, đồng thời cử một bạn chạy đi gọi giáo viên tới can thiệp.", nextScene: "minh_4_3" },
            { text: "👉 Quyết định tự mình dùng hết sức lực kéo bạn lên mà không thèm nhờ đến bất kỳ sự viện trợ nào.", nextScene: "minh_4_2_sai_b" },
            { text: "👉 Ngay lập tức bỏ chạy đi tìm sự giúp đỡ từ phía thầy cô mà quên mất phải có người giữ lại trước.", nextScene: "minh_4_2_sai_a" }
        ]
    },
    "minh_4_2_sai_a": {
        charName: "MINH (Cảnh 4.2: Phối hợp chưa tốt)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - BỎ LỠ THỜI GIAN VÀNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Trong tình thế cấp bách, cần huy động sự trợ giúp ngay tại chỗ trước. Việc bỏ đi tìm người lớn mà không có biện pháp sơ cứu tạm thời rất dễ dẫn đến hậu quả xấu.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_4_2", isUndo: true }]
    },
    "minh_4_2_sai_b": {
        charName: "MINH (Cảnh 4.2: Hành động đơn độc)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - QUÁ SỨC BẢN THÂN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Kéo một người đang treo lơ lửng đòi hỏi nhiều sức lực. Tự mình làm có thể khiến cả Minh và Kiên cùng gặp nguy hiểm. Làm việc nhóm là giải pháp an toàn nhất.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_4_2", isUndo: true }]
    },

    "minh_4_3": {
        charName: "MINH (Cảnh 4.3: Hậu Sự Cố)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Nhờ sự chung sức của các bạn, Kiên được kéo lên an toàn. Thầy Giám thị chạy tới kiểm tra và hỏi nguyên nhân. Do quá hoảng sợ bị phạt, Kiên lắp bắp: 'Dạ... dạ... em bị bạn Minh xô đẩy ạ!'.",
        choices: [
            { text: "👉 Tức giận đến mức lớn tiếng quát mắng vì cảm thấy bản thân bị phản bội ngay trước mặt giáo viên.", nextScene: "minh_4_3_sai_a" },
            { text: "👉 Cảm thấy ấm ức và bật khóc tại chỗ vì không biết làm cách nào để giải thích sự việc một cách rõ ràng.", nextScene: "minh_4_3_sai_b" },
            { text: "👉 Bình tĩnh đề nghị những người đang có mặt ở đó làm chứng và thuật lại toàn bộ quá trình vừa xảy ra.", nextScene: "minh_4_thanh_cong" }
        ]
    },
    "minh_4_3_sai_a": {
        charName: "MINH (Cảnh 4.3: Phản ứng gay gắt)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY MẤT THIỆN CẢM",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Quát mắng người khác trước mặt giáo viên dễ khiến thầy cô đánh giá không tốt về thái độ của bạn, làm giảm tính thuyết phục của lời thanh minh.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_4_3", isUndo: true }]
    },
    "minh_4_3_sai_b": {
        charName: "MINH (Cảnh 4.3: Yếu thế)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - CẦN LÊN TIẾNG BẢO VỆ MÌNH",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Nếu Minh không giải thích, sự hiểu lầm sẽ ngày càng sâu sắc. Hãy dũng cảm nói lên sự thật để bảo vệ bản thân.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_4_3", isUndo: true }]
    },
    "minh_4_thanh_cong": {
        charName: "MINH (Kết Quả Màn 4)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "victory", 
        bgTheme: "border-indigo-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ BÌNH TĨNH MINH OAN",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_4_Scene_4.webp",
        story: "Nhờ sự giải thích rõ ràng và lời làm chứng của các bạn xung quanh, thầy giám thị đã nắm rõ sự việc. Kiên bị nhắc nhở nghiêm khắc vì chơi trò mạo hiểm và thiếu trung thực. Minh đã thể hiện được sự chín chắn, sẵn sàng giúp đỡ bạn bè nhưng cũng biết bảo vệ lẽ phải!",
        choices: [{ text: "➔ Chuyển sang Màn 5: Định Kiến Giới", nextScene: "minh_man_5" }]
    },

    // ------------------------------------------
    // MÀN 5: ĐỊNH KIẾN GIỚI (NAM TÍNH ĐỘC HẠI)
    // ------------------------------------------
    "minh_man_5": {
        charName: "MINH (Cảnh 5: Sở Thích Bị Chê Bai)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Minh rất đam mê vẽ hội họa. Giờ tự quản, một nhóm nam sinh cố tình cầm cuốn sổ vẽ của Minh lên trêu đùa, xé rách một bức tranh và mỉa mai: 'Con trai mà đi vẽ vời ủy mị thế, ra sân đá bóng đi cho mạnh mẽ'.",
        choices: [
            { text: "👉 Cố gắng nhịn xuống, lặng lẽ cất những cuốn sổ vẽ của mình đi để không làm mâu thuẫn lớn hơn.", nextScene: "minh_5_sai_a" },
            { text: "👉 Nổi cáu xông tới và có hành vi xô xát vì không thể chấp nhận được việc bị xúc phạm như vậy.", nextScene: "minh_5_sai_b" },
            { text: "👉 Yêu cầu mọi người phải tôn trọng sở thích cá nhân, đồng thời đề nghị xin lỗi và đền bù thiệt hại.", nextScene: "minh_5_1" }
        ]
    },
    "minh_5_sai_a": {
        charName: "MINH (Cảnh 5: Cam chịu)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - TIẾP TAY CHO ĐỊNH KIẾN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Sự im lặng của Minh khiến nhóm bạn nghĩ rằng họ có quyền tiếp tục chê bai. Bạn cần lên tiếng bảo vệ đam mê và tài sản của mình.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "minh_man_5", isUndo: true }]
    },
    "minh_5_sai_b": {
        charName: "MINH (Cảnh 5: Phản ứng thể chất)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - XẢY RA XÔ XÁT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Hành động xô đẩy có thể biến một sự việc vi phạm nội quy nhỏ thành bạo lực học đường. Không nên để sự tức giận kiểm soát hành vi.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "minh_man_5", isUndo: true }]
    },

    "minh_5_1": {
        charName: "MINH (Cảnh 5.1: Thái Độ Thách Thức)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Trường (người xé tranh) cười nhạo, ném một tờ tiền lẻ xuống bàn: 'Vài tờ giấy nháp, đền thế này đủ chưa?'.",
        choices: [
            { text: "👉 Vứt lại tờ tiền rồi dùng những ngôn từ thiếu chuẩn mực để phản ứng với hành động khiêu khích đó.", nextScene: "minh_5_1_sai_a" },
            { text: "👉 Ghi lại hình ảnh làm chứng cứ và thông báo rằng những hành vi vừa rồi sẽ bị báo cáo với giáo viên.", nextScene: "minh_5_2" },
            { text: "👉 Xấu hổ và cảm thấy bị bẽ mặt nên quyết định cầm cặp rời khỏi lớp để tránh sự soi mói của bạn bè.", nextScene: "minh_5_1_sai_b" }
        ]
    },
    "minh_5_1_sai_a": {
        charName: "MINH (Cảnh 5.1: Đôi co thiếu văn hóa)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY MẤT HÌNH ẢNH BẢN THÂN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Sử dụng từ ngữ kém văn minh sẽ làm xấu đi hình ảnh của Minh và làm mờ đi tính đúng đắn trong việc bảo vệ quyền lợi của mình.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_5_1", isUndo: true }]
    },
    "minh_5_1_sai_b": {
        charName: "MINH (Cảnh 5.1: Trốn tránh vấn đề)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - TỰ HẠ THẤP ĐAM MÊ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Bỏ chạy không giúp giải quyết được định kiến của các bạn. Hãy kiên định bảo vệ những sở thích lành mạnh và văn minh.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_5_1", isUndo: true }]
    },

    "minh_5_2": {
        charName: "MINH (Cảnh 5.2: Đối Mặt Thầy Cô)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Hôm sau, Minh đem sự việc nhờ Cô giáo chủ nhiệm giải quyết. Trường chối cãi: 'Em vô tình làm rách một chút, bạn Minh tự xé ra để ăn vạ đấy ạ'.",
        choices: [
            { text: "👉 Mất kiểm soát và bắt đầu lớn tiếng tranh luận với người bạn đó ngay trước mặt giáo viên chủ nhiệm.", nextScene: "minh_5_2_sai_a" },
            { text: "👉 Trình bày logic, gợi ý việc đối chứng qua vết màu dính trên áo để chứng minh tính trung thực.", nextScene: "minh_5_3" },
            { text: "👉 Chỉ biết đứng khóc và mong cô giáo sẽ đặt niềm tin vào những lời nói của mình dù không có bằng chứng.", nextScene: "minh_5_2_sai_b" }
        ]
    },
    "minh_5_2_sai_a": {
        charName: "MINH (Cảnh 5.2: Mất bình tĩnh)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY RỐI BUỔI LÀM VIỆC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Cãi vã trước mặt cô giáo làm buổi làm việc trở nên căng thẳng. Hãy để giáo viên là người phân xử dựa trên thông tin được cung cấp.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_5_2", isUndo: true }]
    },
    "minh_5_2_sai_b": {
        charName: "MINH (Cảnh 5.2: Thiếu lập luận)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - CẦN CUNG CẤP CĂN CỨ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Nước mắt không thể thay thế cho các minh chứng. Hãy bình tĩnh chỉ ra những điểm bất hợp lý trong lời nói của Trường.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_5_2", isUndo: true }]
    },

    "minh_5_3": {
        charName: "MINH (Cảnh 5.3: Giải Quyết Công Bằng)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "normal",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Cô giáo yêu cầu kiểm tra và thấy có vết màu trên áo của Trường. Trường lúng túng thừa nhận lỗi và xin lỗi Minh.",
        choices: [
            { text: "👉 Dễ dàng cho qua mọi chuyện và từ bỏ yêu cầu bồi thường nhằm giữ gìn sự hòa khí trong môi trường lớp.", nextScene: "minh_5_3_sai_a" },
            { text: "👉 Bày tỏ sự không hài lòng và mong muốn nhà trường áp dụng hình thức kỷ luật mạnh nhất là đuổi học.", nextScene: "minh_5_3_sai_b" },
            { text: "👉 Đồng ý nhận lời xin lỗi nhưng vẫn yêu cầu bồi thường đúng quy định để tạo thành một bài học thực tế.", nextScene: "minh_5_thanh_cong" }
        ]
    },
    "minh_5_3_sai_a": {
        charName: "MINH (Cảnh 5.3: Quá dễ dãi)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRIỆT ĐỂ - THIẾU TÍNH RĂN ĐE",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_1.webp",
        story: "Bỏ qua mà không yêu cầu bồi thường thiệt hại có thể khiến hành vi thiếu tôn trọng lặp lại. Cần có sự cam kết khắc phục từ phía người làm sai.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_5_3", isUndo: true }]
    },
    "minh_5_3_sai_b": {
        charName: "MINH (Cảnh 5.3: Đòi hỏi thái quá)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - HÌNH PHẠT KHÔNG TƯƠNG XỨNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Việc đề nghị một hình phạt quá nặng như đuổi học cho một sự cố nhỏ là thiếu bao dung. Nhà trường sẽ có biện pháp kỷ luật phù hợp với lứa tuổi.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_5_3", isUndo: true }]
    },
    "minh_5_thanh_cong": {
        charName: "MINH (Kết Quả Màn 5)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_4_Attack.webp",
        charEmotion: "victory", 
        bgTheme: "border-indigo-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - BẢO VỆ SỰ TÔN TRỌNG",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_4_Scene_10.webp",
        story: "Nhờ sự cương quyết của Minh, Trường đã phải bồi thường thiệt hại và hiểu ra bài học về tôn trọng sở thích cá nhân. Định kiến về giới tính không thể cản bước đam mê. Minh đã tự tin tiếp tục vẽ những tác phẩm tuyệt vời của mình!",
        choices: [{ text: "➔ Chuyển sang Màn 6: Bạo Lực Thể Thao", nextScene: "minh_man_6" }]
    },

    // ------------------------------------------
    // MÀN 6: BẠO LỰC THỂ THAO (CÔ LẬP TRÊN SÂN)
    // ------------------------------------------
    "minh_man_6": {
        charName: "MINH (Cảnh 6: Sự Cạnh Tranh Không Lành Mạnh)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Trong giải bóng đá nội bộ, Minh thi đấu rất nỗ lực nhưng lại bị một số thành viên trong đội cố tình cô lập, không chuyền bóng do xích mích cá nhân từ trước. Minh cảm thấy mình bị thừa thãi trên sân.",
        choices: [
            { text: "👉 Lên tiếng trách móc, thể hiện sự bức xúc của mình đối với tinh thần thi đấu của cả đội trên sân bóng.", nextScene: "minh_6_sai_b" },
            { text: "👉 Gạt bỏ những cảm giác đó, chủ động chơi lùi sâu để làm tốt nhiệm vụ hỗ trợ tuyến phòng ngự cho đội.", nextScene: "minh_6_1" },
            { text: "👉 Cảm thấy thất vọng và đưa ra quyết định xin rời khỏi đội bóng khi trận đấu chỉ mới đang diễn ra nửa hiệp.", nextScene: "minh_6_sai_a" }
        ]
    },
    "minh_6_sai_a": {
        charName: "MINH (Cảnh 6: Bỏ cuộc sớm)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ĐÁNH MẤT CƠ HỘI",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Rời bỏ đội bóng vì sự bất công sẽ làm Minh đánh mất cơ hội thể hiện đam mê thể thao. Hãy tìm cách khẳng định giá trị của mình qua những pha bóng đẹp.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "minh_man_6", isUndo: true }]
    },
    "minh_6_sai_b": {
        charName: "MINH (Cảnh 6: Gây mất đoàn kết)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - PHẢN ỨNG THIẾU TÍNH XÂY DỰNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Trách móc trên sân làm ảnh hưởng tiêu cực đến tinh thần toàn đội và hình ảnh của chính Minh trong mắt khán giả. Hãy dùng hành động chuyên môn để trả lời.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "minh_man_6", isUndo: true }]
    },

    // 🌟 [MINI-GAME 5: BALANCE - CẢN CƠN GIẬN ĐỂ KHÔNG PHẠM LỖI TRẢ ĐŨA] 🌟
    "minh_6_1": {
        charName: "MINH (Cảnh 6.1: Pha Phạm Lỗi Nguy Hiểm)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Thấy Minh vẫn chơi tốt và cắt được nhiều đường bóng quan trọng, một cầu thủ đội bạn cố tình xô ngã Minh bằng những tiểu xảo liên tục để khiêu khích.",
        
        minigame: {
            type: "balance",
            duration: 6,
            title: "KIỀM CHẾ CẢM XÚC",
            description: "Đối thủ đang cố tình chọc tức để bạn phạm lỗi trả đũa (Trượt về Đỏ). Bấm nhấp thật nhanh nút 'LÁI VỀ LÝ TRÍ' để giữ tinh thần thể thao trong vùng Xanh!",
            successScene: "minh_6_2",
            failScene: "minh_6_1_sai_a"
        },

        choices: [
            { text: "👉 Quyết định đứng dậy và dùng sức mạnh để đẩy ngã lại cầu thủ đó nhằm trả đũa những hành vi khiêu khích.", nextScene: "minh_6_1_sai_a" },
            { text: "👉 Chọn cách báo cáo vấn đề này với trọng tài chính để xử lý hành động phi thể thao của đội đối phương.", nextScene: "minh_6_2" },
            { text: "👉 Tự mình xin thay người và rời sân mà không để lại phản hồi nào về những hành động chơi xấu của bạn.", nextScene: "minh_6_1_sai_b" }
        ]
    },
    "minh_6_1_sai_a": {
        charName: "MINH (Cảnh 6.1: Hành vi bạo lực)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - VI PHẠM TINH THẦN THỂ THAO",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Trả đũa trên sân sẽ khiến Minh bị phạt thẻ đỏ. Bạn đã rơi vào bẫy tâm lý của đối thủ và tự tước đi quyền thi đấu của mình.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_6_1", isUndo: true }]
    },
    "minh_6_1_sai_b": {
        charName: "MINH (Cảnh 6.1: Cam chịu rủi ro)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - BỎ QUA SỰ BẢO VỆ CÔNG BẰNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Tự rời sân mà không báo cáo sự việc khiến những hành vi chơi xấu có cơ hội tiếp tục diễn ra với những bạn khác. Trọng tài có trách nhiệm bảo vệ sự công bằng trên sân.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_6_1", isUndo: true }]
    },

    "minh_6_2": {
        charName: "MINH (Cảnh 6.2: Cách Xử Lý Của Trọng Tài)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Trọng tài cho rằng đó chỉ là va chạm vô tình và không đưa ra thẻ phạt. Minh cảm thấy đau nhẹ ở vùng bị xô ngã.",
        choices: [
            { text: "👉 Yêu cầu tạm dừng để nhờ y tế kiểm tra nếu có dấu hiệu không ổn nhằm đảm bảo an toàn cho bản thân.", nextScene: "minh_6_3" },
            { text: "👉 Ném chai nước xuống sân vận động và thể hiện thái độ không đồng ý với những phán quyết của trọng tài.", nextScene: "minh_6_2_sai_a" },
            { text: "👉 Cố gắng cắn răng chịu đựng chấn thương và tiếp tục tham gia vào trận đấu để không bị chê là yếu ớt.", nextScene: "minh_6_2_sai_b" }
        ]
    },
    "minh_6_2_sai_a": {
        charName: "MINH (Cảnh 6.2: Thái độ phản ứng)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - HÀNH VI QUÁ KHÍCH",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Hành động ném đồ vật thể hiện sự thiếu chuyên nghiệp và không thay đổi được quyết định của trọng tài.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_6_2", isUndo: true }]
    },
    "minh_6_2_sai_b": {
        charName: "MINH (Cảnh 6.2: Bỏ qua sức khỏe)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - NGUY CƠ CHẤN THƯƠNG THÊM",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Cố thi đấu khi bị đau có thể biến một chấn thương nhẹ thành nghiêm trọng. Sức khỏe và sự an toàn của học sinh luôn là ưu tiên cao nhất trong thể thao.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_6_2", isUndo: true }]
    },

    "minh_6_3": {
        charName: "MINH (Cảnh 6.3: Tinh Thần Đích Thực)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Sau khi được xịt thuốc giảm đau, Minh trở lại sân. Thái độ thi đấu chuyên nghiệp của Minh khiến khán giả ủng hộ. Trọng tài cũng bắt đầu chú ý và thổi phạt nghiêm khắc những pha tiểu xảo của đội bạn.",
        choices: [
            { text: "👉 Canh lúc được thực hiện một pha đá phạt để trả đũa bằng cách nhắm sút bóng thật mạnh vào đối thủ.", nextScene: "minh_6_3_sai_a" },
            { text: "👉 Khiếu nại gay gắt để gây áp lực buộc ban tổ chức phải cấm thi đấu cá nhân đã có những hành vi sai.", nextScene: "minh_6_3_sai_b" },
            { text: "👉 Duy trì phong độ thi đấu chuyên nghiệp, phối hợp tốt và tạo đường chuyền kiến tạo cho đội nhà ghi bàn.", nextScene: "minh_6_thanh_cong" }
        ]
    },
    "minh_6_3_sai_a": {
        charName: "MINH (Cảnh 6.3: Trả thù ngầm)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA TẾ NHỊ - MẤT ĐI SỰ CAO THƯỢNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Sử dụng bóng để cố ý gây thương tổn là một hình thức chơi xấu khác. Bạn đã đánh mất tinh thần Fair-play mà mình đang cố gắng bảo vệ.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_6_3", isUndo: true }]
    },
    "minh_6_3_sai_b": {
        charName: "MINH (Cảnh 6.3: Yêu cầu thái quá)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - VƯỢT QUÁ THẨM QUYỀN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Ban tổ chức đã có các quy định phạt thẻ đối với các lỗi thông thường. Hãy tin tưởng vào sự phân xử của ban trọng tài.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_6_3", isUndo: true }]
    },
    "minh_6_thanh_cong": {
        charName: "MINH (Kết Quả Màn 6)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "victory", 
        bgTheme: "border-indigo-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - TINH THẦN THỂ THAO CAO THƯỢNG",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_4_Scene_12.webp",
        story: "Bằng sự điềm tĩnh và tôn trọng luật lệ, Minh đã tạo ra những đường chuyền quyết định giúp đội nhà chiến thắng. Các thành viên trong đội cũng nhận ra sai lầm khi cô lập Minh và đã đến xin lỗi. Khả năng giữ cái đầu lạnh đã giúp bạn tỏa sáng rực rỡ!",
        choices: [{ text: "➔ Chuyển sang Màn 7: Bẫy Vu Khống", nextScene: "minh_man_7" }]
    },

    // ------------------------------------------
    // MÀN 7: BẪY VU KHỐNG (NHỮNG MÓN ĐỒ LẠ)
    // ------------------------------------------
    "minh_man_7": {
        charName: "MINH (Cảnh 7: Sự Cố Bất Ngờ)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Một nhóm học sinh cá biệt đã lén bỏ thuốc lá điện tử vào cặp của Minh khi cậu không có trong lớp. Lát sau, thầy Giám thị đi kiểm tra đột xuất và yêu cầu Minh mở cặp vì 'có người báo cáo'.",
        choices: [
            { text: "👉 Tự tin mở toang chiếc cặp ra ngay lập tức trước mặt mọi người để chứng tỏ rằng mình hoàn toàn vô tội.", nextScene: "minh_7_sai_a" },
            { text: "👉 Giữ bình tĩnh, không tự mở cặp và yêu cầu cần có thêm sự chứng kiến của giáo viên chủ nhiệm.", nextScene: "minh_7_1" },
            { text: "👉 Có thái độ chống đối, lớn tiếng tranh cãi và không cho phép giáo viên kiểm tra đồ đạc của mình.", nextScene: "minh_7_sai_b" }
        ]
    },
    "minh_7_sai_a": {
        charName: "MINH (Cảnh 7: Thiếu sự cảnh giác)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - THIẾU SỰ BẢO VỆ TỪ GIÁO VIÊN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Việc mở cặp ngay lập tức giữa lớp khiến Minh bất ngờ rơi vào tình thế 'tình ngay lý gian' khi đồ lạ rơi ra. Đám đông dễ bị kích động, khiến bạn gặp khó khăn trong việc thanh minh.",
        choices: [{ text: "↺ Lấy lại bình tĩnh và thử lại", nextScene: "minh_man_7", isUndo: true }]
    },
    "minh_7_sai_b": {
        charName: "MINH (Cảnh 7: Phản ứng chống đối)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - CẦN HỢP TÁC VỚI NHÀ TRƯỜNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Nhà trường có quyền kiểm tra tư trang để đảm bảo an ninh học đường. Từ chối hợp tác sẽ khiến bạn bị nghi ngờ giấu đồ cấm và vi phạm nội quy kỷ luật.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_man_7", isUndo: true }]
    },

    // 🌟 [MINI-GAME 6: DEBATE - YÊU CẦU TRÍCH XUẤT CAMERA KHÁCH QUAN] 🌟
    "minh_7_1": {
        charName: "MINH (Cảnh 7.1: Làm Rõ Sự Việc Tại Văn Phòng)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Khi mở cặp dưới sự giám sát của camera và giáo viên, hai điếu thuốc lá điện tử xuất hiện. Thầy Giám thị cau mày: 'Minh, thầy cần em giải trình rõ việc tàng trữ đồ cấm này'.",
        
        minigame: {
            type: "debate",
            duration: 3.5,
            title: "TƯ DUY PHẢN BIỆN",
            description: "Thầy đang đợi lời giải trình! Có 3.5 giây phản xạ bấm ngay vào 'Luận điểm Hợp lý' để bảo vệ sự trong sạch của bản thân!",
            qteOptions: [
              { text: "SỢ HÃI NHẬN LỖI BỪA ĐỂ MONG THA THỨ", correct: false },
              { text: "ĐỔ LỖI NGAY CHO BẠN BẢO NGỒI CẠNH BÀN", correct: false },
              { text: "YÊU CẦU THẦY KIỂM TRA CAMERA LỚP HỌC GIỜ NGHỈ", correct: true }
            ],
            successScene: "minh_7_2",
            failScene: "minh_7_1_sai_a"
        },

        choices: [
            { text: "👉 Lo sợ các hình thức kỷ luật nên đành nhận lỗi bừa và hứa sẽ không mang đồ này đến trường nữa.", nextScene: "minh_7_1_sai_a" },
            { text: "👉 Kiên quyết khẳng định món đồ này không phải của mình và đề nghị thầy trích xuất camera lớp học.", nextScene: "minh_7_2" },
            { text: "👉 Đưa ra những lời lẽ khẳng định chắc nịch rằng chính một người bạn có hiềm khích đã gài bẫy.", nextScene: "minh_7_1_sai_b" }
        ]
    },
    "minh_7_1_sai_a": {
        charName: "MINH (Cảnh 7.1: Ngầm nhận lỗi)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - TỰ ĐÁNH MẤT QUYỀN MINH OAN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Nhận lỗi cho việc mình không làm vì hoảng sợ sẽ khiến Minh phải đối mặt với hình thức kỷ luật học đường và mang tiếng oan.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_7_1", isUndo: true }]
    },
    "minh_7_1_sai_b": {
        charName: "MINH (Cảnh 7.1: Vu khống người khác)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - THIẾU CĂN CỨ KẾT TỘI",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Đổ lỗi khi chưa có bằng chứng rõ ràng là hành vi sai trái và không giúp thầy cô xác định được sự thật của vấn đề.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_7_1", isUndo: true }]
    },

    "minh_7_2": {
        charName: "MINH (Cảnh 7.2: Tìm Ra Sự Thật)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "think", 
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Thấy Minh tự tin đề nghị kiểm tra camera, một bạn trong nhóm cá biệt (là người báo cáo lúc nãy) bắt đầu lo lắng và xin thầy Giám thị bỏ qua sự việc để tập trung vào tiết học.",
        choices: [
            { text: "👉 Không đồng ý bỏ qua, kiên định yêu cầu tiếp tục quá trình xác minh để làm rõ hành vi sai trái này.", nextScene: "minh_7_3" },
            { text: "👉 Nổi giận và lớn tiếng mắng người bạn đó ngay trong văn phòng vì thái độ vu khống người khác.", nextScene: "minh_7_2_sai_b" },
            { text: "👉 Cảm thấy phiền phức nên đồng ý nhanh chóng khép lại sự việc để không gây thêm bất cứ rắc rối nào.", nextScene: "minh_7_2_sai_a" }
        ]
    },
    "minh_7_2_sai_a": {
        charName: "MINH (Cảnh 7.2: Sự dễ dãi)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRIỆT ĐỂ - NGUY CƠ TIẾP TỤC BỊ CHƠI XẤU",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Bỏ qua sự việc dễ dàng sẽ khiến những tin đồn và các trò đùa ác ý tiếp tục diễn ra. Cần làm rõ vấn đề dưới góc nhìn của thầy cô.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_7_2", isUndo: true }]
    },
    "minh_7_2_sai_b": {
        charName: "MINH (Cảnh 7.2: Mất kiểm soát ngôn từ)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY MẤT TRẬT TỰ VĂN PHÒNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_7.webp",
        story: "Quát mắng bạn bè tại phòng Giám thị thể hiện sự thiếu bình tĩnh và có thể khiến bạn bị nhắc nhở về đạo đức học sinh.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_7_2", isUndo: true }]
    },

    "minh_7_3": {
        charName: "MINH (Cảnh 7.3: Hậu Quả Của Việc Làm Sai)",
        charColor: "text-indigo-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "normal",
        bgTheme: "border-indigo-500/30 bg-slate-900/95",
        story: "Camera lớp học đã ghi hình rõ ràng hành vi lén bỏ đồ cấm vào cặp Minh. Nhóm học sinh vi phạm phải làm bản kiểm điểm và xin lỗi Minh trước lớp.",
        choices: [
            { text: "👉 Thể hiện sự kiêu ngạo, buông những lời cười cợt, chế giễu khi thấy những bạn đó đang phải nhận lỗi.", nextScene: "minh_7_3_sai_a" },
            { text: "👉 Cho rằng lời xin lỗi là chưa đủ và khăng khăng yêu cầu nhà trường đưa ra các hình thức kỷ luật nặng.", nextScene: "minh_7_3_sai_b" },
            { text: "👉 Chấp nhận lời xin lỗi và khuyến khích các bạn cần rút ra bài học sâu sắc để không lặp lại lỗi lầm.", nextScene: "minh_7_thanh_cong" }
        ]
    },
    "minh_7_3_sai_a": {
        charName: "MINH (Cảnh 7.3: Thái độ kiêu ngạo)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA TẾ NHỊ - THIẾU SỰ BAO DUNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_4_Scene_13.webp",
        story: "Việc cười nhạo người đang chịu phạt không thể hiện sự bao dung và tinh thần xây dựng trong tập thể. Hãy để sự việc khép lại một cách văn minh.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_7_3", isUndo: true }]
    },
    "minh_7_3_sai_b": {
        charName: "MINH (Cảnh 7.3: Đòi hỏi khắt khe)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_4.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - QUYỀN QUYẾT ĐỊNH THUỘC VỀ NHÀ TRƯỜNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_4_Scene_11.webp",
        story: "Nhà trường sẽ có những biện pháp giáo dục và răn đe phù hợp với học sinh. Việc đòi hỏi những hình thức kỷ luật thái quá là vượt quá thẩm quyền của học sinh.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "minh_7_3", isUndo: true }]
    },
    "minh_7_thanh_cong": {
        charName: "MINH (Kết Quả Cuối Cùng)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_4_Attack.webp",
        charEmotion: "victory", 
        bgTheme: "border-indigo-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "CHIẾN THẮNG RỰC RỠ!",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_4_Scene_14.webp",
        story: "Nhờ sự điềm tĩnh và biết cách tự bảo vệ mình bằng yêu cầu kiểm tra dữ liệu khách quan từ nhà trường, Minh đã dễ dàng vượt qua được cái bẫy vu khống. Minh chứng minh được rằng sự thật luôn chiến thắng khi chúng ta không từ bỏ và biết cách ứng xử đúng đắn, dựa vào pháp luật và thầy cô!",
        choices: [{ text: "🏆 Chúc mừng bạn hoàn thành Tuyến MINH", nextScene: "RESET_GAME" }]
    }
};