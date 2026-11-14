// ==========================================
// TUYẾN 3: LINH - NỮ CHỨNG KIẾN (CẤU TRÚC 7 MÀN ĐA TẦNG - 6 MINI-GAMES ĐỘC QUYỀN)
// Phiên bản chuẩn hóa Tâm lý Sư phạm THCS | Tối ưu 60 FPS | 5 Biểu cảm
// ==========================================
const DATA_LINH = {
    // ------------------------------------------
    // MÀN 1: BẤT ĐỒNG TRONG NHÓM BẠN THÂN
    // ------------------------------------------
    "linh_man_1": {
        charName: "LINH (Cảnh 1: Luật Ngầm Của Nhóm)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "worried",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Linh đang chơi trong hội 'chị em' gồm 4 người. Thư (trưởng nhóm) đang rất ghét một bạn nữ khác tên Trà. Thư tuyên bố trong nhóm chat: 'Từ mai cấm đứa nào chơi với con Trà, block hết nó cho tao. Đứa nào trái lệnh thì xác định ra chuồng gà'.",
        choices: [
            { text: "👉 Nhắn lại trên nhóm, khuyên các bạn bình tĩnh lại và không nên đi tẩy chay bạn khác.", nextScene: "linh_1_sai_a" },
            { text: "👉 Khoan phản hồi ngay lúc nhóm đang căng thẳng, chọn cách im lặng để tìm phương án sau.", nextScene: "linh_1_1" },
            { text: "👉 Cảm thấy bức xúc nên nhắn tin trách móc thái độ và quyền lực ảo của trưởng nhóm.", nextScene: "linh_1_sai_b" }
        ]
    },
    "linh_1_sai_a": {
        charName: "LINH (Cảnh 1: Khuyên can chưa đúng lúc)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - PHẢN TÁC DỤNG TÂM LÝ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Nói lý lẽ khi người khác đang mất bình tĩnh thường không mang lại kết quả. Thư chụp màn hình lời khuyên của Linh gửi cho cả lớp để chế giễu. Việc khuyên can cần diễn ra riêng tư và khéo léo hơn.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "linh_man_1", isUndo: true }]
    },
    "linh_1_sai_b": {
        charName: "LINH (Cảnh 1: Xung đột trực diện)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - LÀM GAY GẮT MÂU THUẪN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_5.webp",
        story: "Thái độ gay gắt biến Linh thành 'kẻ đối đầu' trong mắt nhóm bạn. Hôm sau, Thư kéo các bạn khác cô lập và gây khó dễ cho Linh. Giải quyết mâu thuẫn bằng sự tức giận luôn mang lại rủi ro.",
        choices: [{ text: "↺ Rút kinh nghiệm và thử lại", nextScene: "linh_man_1", isUndo: true }]
    },

    "linh_1_1": {
        charName: "LINH (Cảnh 1.1: Lời Tâm Sự Trong Đêm)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Sự im lặng giúp Linh không bị lôi vào cuộc tẩy chay. Đêm đó, Trà nhắn tin riêng cho Linh, giọng điệu rất suy sụp: 'Linh ơi, cậu cũng ghét mình và hùa theo Thư hả? Mình mệt mỏi quá, mình không muốn đi học nữa...'.",
        choices: [
            { text: "👉 Quyết định không phản hồi tin nhắn đó và chủ động chặn liên lạc để tránh rắc rối.", nextScene: "linh_1_1_sai_a" },
            { text: "👉 Nhắn tin động viên, khẳng định mình không ghét bạn và hẹn gặp riêng vào hôm sau.", nextScene: "linh_1_2" },
            { text: "👉 Trả lời là mình không làm gì được, khuyên bạn ấy chịu khó tránh mặt nhóm Thư ra.", nextScene: "linh_1_1_sai_b" }
        ]
    },
    "linh_1_1_sai_a": {
        charName: "LINH (Cảnh 1.1: Tránh né trách nhiệm)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - ĐÁNH MẤT SỰ ĐỒNG CẢM",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Hành động chặn tin nhắn của Linh khiến Trà cảm thấy bị cô lập hoàn toàn. Trà suy sụp tinh thần và quyết định xin chuyển trường. Sự im lặng của bạn đôi khi là vô tình đẩy người khác ra xa.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_1_1", isUndo: true }]
    },
    "linh_1_1_sai_b": {
        charName: "LINH (Cảnh 1.1: Lời an ủi thiếu hành động)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - GÂY THÊM SỰ HOANG MANG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_1.webp",
        story: "Cách nói nhượng bộ của Linh vô tình khẳng định hành vi tẩy chay của Thư là không thể thay đổi. Trà càng thêm bi quan vì nghĩ rằng không ai có thể bảo vệ mình.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_1_1", isUndo: true }]
    },

    // 🌟 [GAME LINH 1]: TIMING - CANH CHUẨN GHI HÌNH BẰNG CHỨNG
    "linh_1_2": {
        charName: "LINH (Cảnh 1.2: Thu Thập Bằng Chứng)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Tại quán nước, Linh đang an ủi Trà thì Thư và một bạn khác bất ngờ xuất hiện. Thư hất cốc nước xuống đất, trừng mắt nhìn Linh: 'Cậu đâm sau lưng tớ à? Cậu chọn chơi với ai?'.",
        
        minigame: {
            type: "timing",
            duration: 8,
            target: 3,
            title: "THU THẬP BẰNG CHỨNG AN TOÀN",
            description: "Canh chuẩn xác thời điểm bấm nút GHI ÂM đúng lúc con trỏ đi qua vùng sáng mục tiêu 3 lần để bí mật lưu lại lời đe dọa của Thư!",
            successScene: "linh_1_3",
            failScene: "linh_1_2_sai_a"
        },

        choices: [
            { text: "👉 Bí mật bật tính năng ghi âm và nhẹ nhàng khẳng định mọi người đều là bạn bè.", nextScene: "linh_1_3" },
            { text: "👉 Luống cuống xin lỗi Thư và thanh minh rằng mình không có ý gì phản đối cả.", nextScene: "linh_1_2_sai_a" },
            { text: "👉 Nổi nóng lớn tiếng lại và đe dọa sẽ đi báo cáo sự việc này cho thầy cô giáo.", nextScene: "linh_1_2_sai_b" }
        ]
    },
    "linh_1_2_sai_a": {
        charName: "LINH (Cảnh 1.2: Lùi bước)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ĐÁNH MẤT SỰ TÔN TRỌNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_9.webp",
        story: "Việc xin lỗi khi mình không làm sai khiến Linh mất đi tiếng nói bảo vệ bản thân và bạn bè. Thư không tôn trọng Linh, và Trà thì cảm thấy thất vọng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_1_2", isUndo: true }]
    },
    "linh_1_2_sai_b": {
        charName: "LINH (Cảnh 1.2: Đe dọa suông)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - KÍCH ĐỘNG ĐỐI PHƯƠNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_5.webp",
        story: "Lời đe dọa bằng cách báo giáo viên khi đang ở thế bất lợi dễ khiến Thư tức giận và có hành vi xô xát ngay tại quán nước.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_1_2", isUndo: true }]
    },

    "linh_1_3": {
        charName: "LINH (Cảnh 1.3: Bảo Vệ Lẽ Phải)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "normal",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Thư cười khẩy tiến lại gần, giơ tay định giật điện thoại của Linh: 'Cậu tưởng nói đạo lý là tớ sợ à? Tớ nói không là không!'.",
        choices: [
            { text: "👉 Vội vàng giấu điện thoại, nắm lấy tay Trà và bỏ chạy thật nhanh ra khỏi quán.", nextScene: "linh_1_3_sai_a" },
            { text: "👉 Nhặt vội chiếc cốc nước ở trên bàn lên và dọa sẽ ném nếu bạn đó dám tiến tới.", nextScene: "linh_1_3_sai_b" },
            { text: "👉 Giữ khoảng cách, chỉ tay lên góc tường và nhắc nhở rằng camera quán đang ghi hình.", nextScene: "linh_1_thanh_cong" }
        ]
    },
    "linh_1_3_sai_a": {
        charName: "LINH (Cảnh 1.3: Trốn tránh)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRIỆT ĐỂ - SỰ VIỆC CHƯA ĐƯỢC GIẢI QUYẾT",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Bỏ chạy giúp bạn an toàn lúc đó, nhưng hành vi bắt nạt của Thư sẽ không dừng lại. Thư hiểu rằng Linh không dám phản kháng mạnh mẽ.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_1_3", isUndo: true }]
    },
    "linh_1_3_sai_b": {
        charName: "LINH (Cảnh 1.3: Hành vi rủi ro)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY THƯƠNG TÍCH KHÔNG ĐÁNG CÓ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Cầm đồ vật đe dọa dễ biến một cuộc cãi vã thành xô xát vật lý. Chủ quán nước buộc phải can thiệp và báo cáo với nhà trường. Cả hai đều vi phạm kỷ luật.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_1_3", isUndo: true }]
    },
    "linh_1_thanh_cong": {
        charName: "LINH (Kết Quả Màn 1)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "victory", 
        bgTheme: "border-sky-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ BẢO VỆ THÔNG MINH",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_2_Scene_14.webp",
        story: "Việc nhắc nhở về camera khiến Thư chùn bước và bỏ đi. Hôm sau, Linh đã đem đoạn ghi âm tới báo cáo kín với Cô chủ nhiệm. Cô giáo đã tổ chức một buổi sinh hoạt lớp khéo léo để hàn gắn các bạn mà không làm lớn chuyện. Sự bình tĩnh của Linh đã bảo vệ thành công tình bạn!",
        choices: [{ text: "➔ Chuyển sang Màn 2: Sự Cố Trộm Tiền", nextScene: "linh_man_2" }]
    },

    // ------------------------------------------
    // MÀN 2: LÀM CHỨNG OAN (BẪY LÒNG THƯƠNG HẠI)
    // ------------------------------------------
    "linh_man_2": {
        charName: "LINH (Cảnh 2: Kẻ Ăn Cắp Bí Ẩn)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Trong giờ ra chơi, Linh vô tình thấy Ngọc (bạn cùng bàn, rất hay bị bắt nạt) lén lút mở cặp của lớp trưởng lấy đi 500k. Khi lớp trưởng báo mất tiền, Cô giáo kiểm tra và phát hiện tiền nằm trong túi Ngọc. Tuy nhiên Ngọc gào khóc: 'Em bị oan, chắc ai ghét em nên nhét vào'. Cô giáo quay sang hỏi Linh: 'Linh ngồi cạnh, em có thấy gì không?'.",
        choices: [
            { text: "👉 Đứng lên chỉ tay về phía Ngọc và báo cáo sự thật trước sự chứng kiến của cả lớp.", nextScene: "linh_2_sai_a" },
            { text: "👉 Do thấy thương bạn nên cố tình che giấu và trả lời cô rằng mình không thấy gì.", nextScene: "linh_2_sai_b" },
            { text: "👉 Đề xuất cô giáo trích xuất camera để đảm bảo sự khách quan cho tất cả các bạn.", nextScene: "linh_2_1" }
        ]
    },
    "linh_2_sai_a": {
        charName: "LINH (Cảnh 2: Lên tiếng thiếu bảo vệ)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - DỄ TRỞ THÀNH MỤC TIÊU",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_7.webp",
        story: "Khai sự thật trước lớp là tốt, nhưng điều này khiến Ngọc mang hận. Chiều đó, Ngọc chặn đường Linh yêu cầu giải thích. Hãy cung cấp bằng chứng cho thầy cô một cách kín đáo hơn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_2", isUndo: true }]
    },
    "linh_2_sai_b": {
        charName: "LINH (Cảnh 2: Lòng thương hại sai cách)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - BAO CHE HÀNH VI SAI TRÁI",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Vì Linh không làm chứng, Cô giáo thiếu cơ sở để xử lý vụ việc. Sự bao che của Linh không giúp Ngọc tốt lên, mà còn khiến Ngọc ỷ lại và tiếp tục vi phạm nội quy.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_2", isUndo: true }]
    },

    "linh_2_1": {
        charName: "LINH (Cảnh 2.1: Lời Đe Dọa)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Nhờ Linh nhắc vụ camera, Ngọc bị bắt quả tang và nhận kỷ luật đình chỉ 3 ngày. Ngày Ngọc đi học lại, Ngọc chặn Linh ở cầu thang, ánh mắt tức giận: 'Cậu rảnh lắm đúng không? Vì cậu nhắc bà cô xem camera mà tớ bị phạt. Tớ không để yên đâu'.",
        choices: [
            { text: "👉 Cuống cuồng gửi lời xin lỗi và hy vọng bạn sẽ bỏ qua chuyện cũ.", nextScene: "linh_2_1_sai_a" },
            { text: "👉 Nhanh tay bật ghi âm và giữ thái độ bình tĩnh để đáp trả lại.", nextScene: "linh_2_2" },
            { text: "👉 Tức giận lớn tiếng cãi lại hành vi ngang ngược sai trái của bạn.", nextScene: "linh_2_1_sai_b" }
        ]
    },
    "linh_2_1_sai_a": {
        charName: "LINH (Cảnh 2.1: Xin lỗi không cần thiết)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ĐÁNH MẤT SỰ TỰ TIN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_9.webp",
        story: "Xin lỗi khi mình đang làm đúng quy định nhà trường khiến Ngọc nghĩ rằng cô ấy có thể bắt nạt Linh trong tương lai.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_2_1", isUndo: true }]
    },
    "linh_2_1_sai_b": {
        charName: "LINH (Cảnh 2.1: Tranh cãi trực diện)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - KÍCH ĐỘNG ĐỐI PHƯƠNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_5.webp",
        story: "Sự phản kháng gay gắt ở khu vực cầu thang vắng người dễ dẫn đến xô xát. Ngọc xô Linh một cái khiến Linh suýt ngã. Hãy ưu tiên sự an toàn của bản thân.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_2_1", isUndo: true }]
    },

    // 🌟 [GAME LINH 2]: EVIDENCE SCAN - SOI CHIẾU DỮ LIỆU ICLOUD TRƯỚC KHI ĐIỆN THOẠI HỎNG
    "linh_2_2": {
        charName: "LINH (Cảnh 2.2: Tình Thế Bất Ngờ)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Thấy Linh vẫn bình tĩnh, Ngọc tức giận gạt mạnh làm chiếc điện thoại trên tay Linh rơi xuống đất nứt kính: 'Ghi âm này! Cậu tưởng tớ sợ à?'.",
        
        minigame: {
            type: "evidence_scan",
            duration: 6,
            target: 6,
            title: "SAO LƯU DỮ LIỆU ĐÁM MÁY",
            description: "Điện thoại có nguy cơ hỏng! Bấm phản xạ ngay vào ít nhất 6 biểu tượng Đám Mây (Màu Xanh) để đồng bộ đoạn ghi âm lên Drive an toàn!",
            successScene: "linh_2_3",
            failScene: "linh_2_2_sai_a"
        },

        choices: [
            { text: "👉 Nhặt máy lên và khẳng định rằng dữ liệu đã được sao lưu tự động trên hệ thống đám mây.", nextScene: "linh_2_3" },
            { text: "👉 Quá xót ruột nên bật khóc nức nở và bắt bạn đó phải chịu trách nhiệm đền bù tài sản.", nextScene: "linh_2_2_sai_a" },
            { text: "👉 Bực tức xông vào đẩy ngã Ngọc để trả thù cho chiếc điện thoại vừa bị hỏng của mình.", nextScene: "linh_2_2_sai_b" }
        ]
    },
    "linh_2_2_sai_a": {
        charName: "LINH (Cảnh 2.2: Mất bình tĩnh)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - KHÔNG GIẢI QUYẾT ĐƯỢC VẤN ĐỀ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Khóc lóc đòi đền tiền không khiến người đang mất kiểm soát nhận ra lỗi lầm. Ngọc bỏ đi, để lại Linh không kịp sao lưu bằng chứng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_2_2", isUndo: true }]
    },
    "linh_2_2_sai_b": {
        charName: "LINH (Cảnh 2.2: Xô xát)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - VI PHẠM NỘI QUY",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Hành động đẩy người sẽ biến bạn thành người vi phạm kỷ luật của trường, làm mất đi sự đúng đắn ban đầu của bạn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_2_2", isUndo: true }]
    },

    "linh_2_3": {
        charName: "LINH (Cảnh 2.3: Đứng Trước Lựa Chọn)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "normal",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Nghe đến việc bằng chứng đã được sao lưu và báo giáo viên, Ngọc lo sợ hạ giọng: 'Linh ơi, tớ sai rồi. Cậu đừng báo cô được không, tớ đền tiền sửa máy cho cậu, nha?'.",
        choices: [
            { text: "👉 Nhận tiền bồi thường cá nhân và hứa sẽ xóa toàn bộ các đoạn ghi âm bằng chứng.", nextScene: "linh_2_3_sai_a" },
            { text: "👉 Yêu cầu Ngọc phải tự mình trình bày thành khẩn sự thật trước mặt giáo viên chủ nhiệm.", nextScene: "linh_2_thanh_cong" },
            { text: "👉 Liên tục dùng những lời lẽ nặng nề để chê bai và trách móc thái độ sửa sai của bạn.", nextScene: "linh_2_3_sai_b" }
        ]
    },
    "linh_2_3_sai_a": {
        charName: "LINH (Cảnh 2.3: Thỏa hiệp sai nguyên tắc)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - BỎ QUA QUY TRÌNH KỶ LUẬT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_9.webp",
        story: "Nhận tiền đền bù cá nhân để giấu nhẹm sự việc sẽ khiến nhà trường không thể quản lý và giáo dục học sinh. Ngọc không nhận được bài học đúng đắn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_2_3", isUndo: true }]
    },
    "linh_2_3_sai_b": {
        charName: "LINH (Cảnh 2.3: Lời lẽ nặng nề)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - GÂY CĂNG THẲNG KHÔNG CẦN THIẾT",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Sự trách móc nặng nề có thể làm Ngọc hoảng loạn và sinh ra phản ứng tiêu cực. Hãy giải quyết vấn đề bằng lý trí và sự nghiêm minh của nội quy.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_2_3", isUndo: true }]
    },
    "linh_2_thanh_cong": {
        charName: "LINH (Kết Quả Màn 2)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "victory", 
        bgTheme: "border-sky-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ CHÍNH TRỰC VÀ BAO DUNG",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_2_Scene_12.webp",
        story: "Bạn từ chối việc thỏa hiệp cá nhân và hướng Ngọc đến việc chịu trách nhiệm trước cô giáo. Nhà trường đã yêu cầu gia đình Ngọc bồi thường thiệt hại và có biện pháp giáo dục tích cực. Sự rõ ràng của Linh đã giúp một người bạn nhận ra lỗi lầm!",
        choices: [{ text: "➔ Chuyển sang Màn 3: Áp Lực Mạng Xã Hội", nextScene: "linh_man_3" }]
    },

    // ------------------------------------------
    // MÀN 3: KẺ BẮT NẠT ĐÓNG VAI NẠN NHÂN
    // ------------------------------------------
    "linh_man_3": {
        charName: "LINH (Cảnh 3: Drama Đảo Chiều)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Quỳnh - hotgirl của lớp từng đi bắt nạt rất nhiều người. Nay Quỳnh vô tình làm vỡ bình hoa quý của trường. Cả trường hả hê hùa nhau chửi rủa, bóc phốt Quỳnh trên mạng. Đêm đó, Quỳnh khóc lóc up một status: 'Mình mệt mỏi quá, hẹn kiếp sau...'.",
        choices: [
            { text: "👉 Thấy không liên quan đến mình nên quyết định ngó lơ coi như không thấy gì.", nextScene: "linh_3_sai_a" },
            { text: "👉 Tham gia bình luận mỉa mai dưới bài viết để tạo thêm áp lực cho bạn đó.", nextScene: "linh_3_sai_b" },
            { text: "👉 Chụp màn hình bài viết và báo ngay cho phụ huynh và cô giáo chủ nhiệm lớp.", nextScene: "linh_3_1" }
        ]
    },
    "linh_3_sai_a": {
        charName: "LINH (Cảnh 3: Sự vô cảm)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - BỎ QUA DẤU HIỆU NGUY HIỂM",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Mặc kệ lời kêu cứu của một người đang hoảng loạn là rất rủi ro. Quỳnh đã có hành động suy nghĩ nông nổi và phải nhập viện. Tính mạng con người luôn là trên hết.",
        choices: [{ text: "↺ Cứu một mạng người, thử lại", nextScene: "linh_man_3", isUndo: true }]
    },
    "linh_3_sai_b": {
        charName: "LINH (Cảnh 3: Góp phần bạo lực mạng)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - LÀM TĂNG TỔN THƯƠNG TÂM LÝ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_7.webp",
        story: "Việc khiêu khích một người đang có tâm lý bất ổn trên mạng xã hội sẽ đẩy họ vào tình trạng tồi tệ hơn, đồng thời biến bạn thành một phần của làn sóng bạo lực mạng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_3", isUndo: true }]
    },

    // 🌟 [GAME LINH 3]: BALANCE - CẢN KIM CHỈ NANH LÁI ĐÁM ĐÔNG VỀ LÝ TRÍ
    "linh_3_1": {
        charName: "LINH (Cảnh 3.1: Lời Nhờ Vả Khó Xử)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Nhờ Linh báo tin, gia đình Quỳnh kịp thời theo dõi và ổn định tâm lý cho bạn. Tuy nhiên, biết Linh là người báo, Quỳnh nhắn tin: 'Cậu thương mình đúng không? Cậu lên group trường đăng bài bênh vực mình và nói tớ chưa từng bắt nạt ai đi, giúp tớ với!'.",
        
        minigame: {
            type: "balance",
            duration: 6,
            title: "GIỮ VỮNG LÝ TRÍ",
            description: "Tình huống đang đẩy bạn vào việc bênh vực mù quáng (Trượt về Đỏ). Bấm nhấp liên tục nút 'LÁI VỀ LÝ TRÍ' để giữ kim trong vùng Xanh, phân định rõ đúng sai!",
            successScene: "linh_3_2",
            failScene: "linh_3_1_sai_a"
        },

        choices: [
            { text: "👉 Sợ hãi trước lời đe dọa nên đành chấp nhận đăng bài viết tẩy trắng.", nextScene: "linh_3_1_sai_a" },
            { text: "👉 Từ chối thẳng thừng và khẳng định không có nghĩa vụ phải bao che.", nextScene: "linh_3_1_sai_b" },
            { text: "👉 Giải thích rõ ràng rằng mình chỉ báo cáo để bảo vệ an toàn của bạn.", nextScene: "linh_3_2" }
        ]
    },
    "linh_3_1_sai_a": {
        charName: "LINH (Cảnh 3.1: Đồng tình sai cách)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - ĐÁNH MẤT SỰ KHÁCH QUAN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_9.webp",
        story: "Việc nói dối để bênh vực người làm sai khiến cộng đồng mạng quay sang chỉ trích cả Linh vì cho rằng Linh đang bao che. Bạn mất đi uy tín của chính mình.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_3_1", isUndo: true }]
    },
    "linh_3_1_sai_b": {
        charName: "LINH (Cảnh 3.1: Từ chối thiếu tế nhị)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA TÂM LÝ - CẦN LỜI TỪ CHỐI KHÉO LÉO",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Sỉ nhục người đang có tâm lý bất ổn là cực kỳ nguy hiểm. Cần thiết lập ranh giới đúng sai nhưng vẫn giữ thái độ chừng mực.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_3_1", isUndo: true }]
    },

    "linh_3_2": {
        charName: "LINH (Cảnh 3.2: Mặt Nạ Rơi Xuống)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "normal",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Bị Linh từ chối bao che, Quỳnh lộ bản chất, nhắn lại: 'Mày là con khốn nạn giả tạo, chờ tao khỏe lại tao sẽ gọi người đập nát mặt mày!'.",
        choices: [
            { text: "👉 Tránh rắc rối bằng cách chặn liên lạc hoàn toàn và giữ thái độ im lặng.", nextScene: "linh_3_2_sai_a" },
            { text: "👉 Khiêu khích lại đối phương bằng những lời lẽ thách thức sự dũng cảm.", nextScene: "linh_3_2_sai_b" },
            { text: "👉 Báo cáo tình huống này với giáo viên để nhờ sự can thiệp từ phía gia đình.", nextScene: "linh_3_3" }
        ]
    },
    "linh_3_2_sai_a": {
        charName: "LINH (Cảnh 3.2: Trốn tránh)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRIỆT ĐỂ - BỎ CHẠY TRƯỚC SỰ THẬT",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Việc im lặng và block khiến nhà trường nghĩ Quỳnh đã 'hiền' lại. Khi Quỳnh trở lại trường, Linh sẽ là người đầu tiên chịu trận đòn thù.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_3_2", isUndo: true }]
    },
    "linh_3_2_sai_b": {
        charName: "LINH (Cảnh 3.2: Hành vi rủi ro)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - NGÔNG CUỒNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Thách thức kẻ lưu manh không làm bạn ngầu hơn, nó chỉ chứng minh bạn không đủ tỉnh táo để xử lý rắc rối. Quỳnh nhờ đàn anh khối trên chặn đường Linh thật.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_3_2", isUndo: true }]
    },

    "linh_3_3": {
        charName: "LINH (Cảnh 3.3: Làn Sóng Phản Bội)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Cô GVCN gọi điện thẳng cho bố mẹ Quỳnh. Biết con gái dối trá và đe dọa bạn, bố mẹ Quỳnh tịch thu điện thoại và bắt Quỳnh đi điều trị tâm lý. Thấy Quỳnh vắng mặt, học sinh toàn trường tiếp tục mổ xẻ, chửi bới Quỳnh thậm tệ trên group trường.",
        choices: [
            { text: "👉 Kể lể chiến tích của mình với các bạn khác để thể hiện sự quan trọng.", nextScene: "linh_3_3_sai_a" },
            { text: "👉 Tỏ ra vui vẻ, hả hê vì cho rằng người bạn kia đã phải nhận hình phạt.", nextScene: "linh_3_3_sai_b" },
            { text: "👉 Đăng một bài viết ẩn danh khuyên mọi người dừng các hành vi công kích lại.", nextScene: "linh_3_thanh_cong" }
        ]
    },
    "linh_3_3_sai_a": {
        charName: "LINH (Cảnh 3.3: Khoe khoang thiếu tế nhị)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - CẦN GIỮ SỰ TẾ NHỊ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_7.webp",
        story: "Mang bệnh tật và sự trừng phạt của người khác ra làm trò đùa khiến nhân cách của bạn trở nên méo mó. Bạn đang tự biến mình thành một 'Quỳnh' thứ hai.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_3_3", isUndo: true }]
    },
    "linh_3_3_sai_b": {
        charName: "LINH (Cảnh 3.3: Cảm xúc tiêu cực)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA NHÂN VĂN - TRÁNH SỰ HẢ HÊ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Bạo lực mạng nhân danh 'công lý' vẫn là bạo lực mạng. Sự im lặng đồng tình của bạn đang tạo ra một môi trường mạng xã hội đầy sự thù hằn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_3_3", isUndo: true }]
    },
    "linh_3_thanh_cong": {
        charName: "LINH (Kết Quả Màn 3)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "victory", 
        bgTheme: "border-sky-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - GÓC NHÌN TÍCH CỰC & LÝ TRÍ",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_2_Scene_14.webp",
        story: "Dòng trạng thái của Linh đã làm hạ nhiệt đám đông đang khát máu trên mạng. Linh chứng minh được rằng: Mình kiên quyết với cái ác, nhưng không mất đi lòng nhân đạo. Bạn có tư duy thấu cảm tuyệt vời!",
        choices: [{ text: "➔ Chuyển sang Màn 4: Lời Đồn Sugar Baby", nextScene: "linh_man_4" }]
    },

    // ------------------------------------------
    // MÀN 4: LỜI ĐỒN "SUGAR BABY" (TIN ĐỒN THẤT THIỆT)
    // ------------------------------------------
    "linh_man_4": {
        charName: "LINH (Cảnh 4: Sóng Gió Tin Đồn)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Giờ ra chơi, Linh nghe thấy nhóm của Thư đang bàn tán rôm rả: 'Ê, dạo này con Mai xài iPhone 15, đi xe xịn. Trưa qua tao còn thấy nó bước lên Mercedes của một lão già bụng bự. Chắc chắn là làm Sugar Baby rồi!'. Cả đám cười ồ lên khinh bỉ.",
        choices: [
            { text: "👉 Mắng các bạn vì đã tung tin đồn vô căn cứ và làm tổn thương bạn bè.", nextScene: "linh_4_sai_a" },
            { text: "👉 Tỏ vẻ tò mò, hùa theo câu chuyện để tránh bị nhóm bạn bè cô lập.", nextScene: "linh_4_sai_b" },
            { text: "👉 Yêu cầu các bạn đưa ra chứng cứ và khuyên không nên vội vàng phán xét.", nextScene: "linh_4_1" }
        ]
    },
    "linh_4_sai_a": {
        charName: "LINH (Cảnh 4: Phản ứng gay gắt)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - GÂY TRANH CÃI CÁ NHÂN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_7.webp",
        story: "Thư đáp trả lại khiến Linh cũng bị lôi vào rắc rối. Việc chỉ trích gay gắt khi tin đồn đang lan truyền thường không hiệu quả bằng việc đưa ra câu hỏi phản biện nhẹ nhàng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_4", isUndo: true }]
    },
    "linh_4_sai_b": {
        charName: "LINH (Cảnh 4: Tham gia bàn tán)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÓP PHẦN LAN TRUYỀN TIN GIẢ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Chỉ một câu nói hùa theo tò mò, bạn đã tiếp tay đẩy tin đồn lan rộng ra toàn trường. Mai không chịu nổi áp lực đã bị trầm cảm nặng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_4", isUndo: true }]
    },

    // 🌟 [GAME LINH 4]: CLEANER - QUÉC SẠCH TIN ĐỒN TRÊN GROUP LỚP
    "linh_4_1": {
        charName: "LINH (Cảnh 4.1: Đi Tìm Sự Thật)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Nghe Linh hỏi, một bạn ấp úng: 'Thì nghe mấy bạn lớp bên kể lại là thấy Mai lên xe người lạ ở cổng bệnh viện'. Linh quyết định làm rõ chuyện này thay vì để tin đồn lan rộng.",
        
        minigame: {
            type: "cleaner",
            duration: 6,
            target: 7,
            title: "NGĂN CHẶN TIN ĐỒN",
            description: "Tin đồn Sugar Baby đang bị phát tán ác ý! Phản xạ chạm nhanh vào ít nhất 7 hộp thoại màu đỏ để Report/Xóa trước khi Mai bị hủy hoại danh dự!",
            successScene: "linh_4_2",
            failScene: "linh_4_1_sai_b"
        },

        choices: [
            { text: "👉 Đến thẳng lớp của người kể chuyện để cãi nhau tay đôi nhằm bảo vệ bạn.", nextScene: "linh_4_1_sai_a" },
            { text: "👉 Cảm thấy phiền phức nên quyết định đứng ngoài cuộc và không can thiệp thêm.", nextScene: "linh_4_1_sai_b" },
            { text: "👉 Gửi tin nhắn cho bạn để tìm hiểu sự thật và đề nghị giúp đỡ nếu cần thiết.", nextScene: "linh_4_2" }
        ]
    },
    "linh_4_1_sai_a": {
        charName: "LINH (Cảnh 4.1: Làm lớn chuyện)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - XÂY RA XUNG ĐỘT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_5.webp",
        story: "Kéo bè phái sang lớp khác dằn mặt lập tức bị quy vào tội 'gây rối, kích động bạo lực'. Bạn bị mời phụ huynh và chưa kịp giải oan cho bạn mình.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_4_1", isUndo: true }]
    },
    "linh_4_1_sai_b": {
        charName: "LINH (Cảnh 4.1: Sự thờ ơ)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - TIN ĐỒN TIẾP TỤC LAN RỘNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Sự im lặng của người hiểu chuyện chính là con dao sắc nhất đâm vào nạn nhân. Tin đồn bùng nổ mất kiểm soát phá nát danh dự một cô gái trong sạch.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_4_1", isUndo: true }]
    },

    "linh_4_2": {
        charName: "LINH (Cảnh 4.2: Sự Thật Ngỡ Ngàng)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "normal",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Mai nhắn lại cùng bức ảnh chụp gia đình: 'Trời ơi, đó là cậu ruột tớ ở quê lên. Mẹ tớ đang mổ ruột thừa trong viện nên cậu lái xe qua đón tớ vào chăm mẹ. Tớ có cả giấy xuất viện đây'.",
        choices: [
            { text: "👉 Đăng tải câu chuyện lên mạng xã hội với những lời lẽ chỉ trích nặng nề.", nextScene: "linh_4_2_sai_a" },
            { text: "👉 Đề xuất bạn giữ im lặng vì cho rằng thời gian sẽ chứng minh tất cả.", nextScene: "linh_4_2_sai_b" },
            { text: "👉 Nhờ bạn gửi thông tin cho giáo viên để đính chính lại trước cả lớp.", nextScene: "linh_4_3" }
        ]
    },
    "linh_4_2_sai_a": {
        charName: "LINH (Cảnh 4.2: Phản ứng gay gắt)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY CĂNG THẲNG TRONG LỚP",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_7.webp",
        story: "Dùng từ ngữ thô tục để chửi rủa khiến đám đông cay cú. Thay vì nhận sai, chúng bắt đầu soi mói và chế ảnh gia đình Mai để tiếp tục bạo lực mạng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_4_2", isUndo: true }]
    },
    "linh_4_2_sai_b": {
        charName: "LINH (Cảnh 4.2: Bỏ mặc tin đồn)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - SỰ IM LẶNG KHÔNG DẬP TẮT ĐƯỢC TIN ĐỒN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Thời gian không chứng minh điều gì trên MXH. Tốc độ lan truyền của tin giả luôn nhanh gấp ngàn lần sự thật nếu không bị dập tắt ngay lập tức.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_4_2", isUndo: true }]
    },

    "linh_4_3": {
        charName: "LINH (Cảnh 4.3: Kẻ Xấu Bị Lộ Diện)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Thấy bằng chứng rõ ràng, cả group lớp im lặng. Thư và Ngọc bị quê xệ. Ngọc vội nhắn vào: 'Ơ tao thấy sao tao nói vậy, hiểu lầm xíu thôi làm gì căng, tao có ý xấu đâu'.",
        choices: [
            { text: "👉 Cười mỉa mai và chế giễu những bạn đã tung tin đồn để họ phải xấu hổ.", nextScene: "linh_4_3_sai_a" },
            { text: "👉 Phản đối lời xin lỗi và yêu cầu giáo viên đưa ra hình phạt thật nặng nề.", nextScene: "linh_4_3_sai_b" },
            { text: "👉 Tán thành quan điểm của giáo viên và nhắc nhở lớp nên rút kinh nghiệm.", nextScene: "linh_4_thanh_cong" }
        ]
    },
    "linh_4_3_sai_a": {
        charName: "LINH (Cảnh 4.3: Chế giễu bạn)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA TẾ NHỊ - MẤT ĐI Ý NGHĨA GIÁO DỤC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Mạt sát kẻ sai chỉ khiến bạn trở nên kiêu ngạo và phản cảm. Bạn đánh mất đi sự đồng tình của những người văn minh trong lớp.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_4_3", isUndo: true }]
    },
    "linh_4_3_sai_b": {
        charName: "LINH (Cảnh 4.3: Đòi hỏi khắt khe)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - QUYỀN XỬ LÝ THUỘC VỀ GIÁO VIÊN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_9.webp",
        story: "Bỏ qua quá dễ dàng khiến kẻ thêu dệt tin đồn không nhận thức được hậu quả. Lần sau, chúng sẽ tiếp tục tung tin đồn ác ý khác vì 'cùng lắm chỉ là hiểu nhầm'.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_4_3", isUndo: true }]
    },
    "linh_4_thanh_cong": {
        charName: "LINH (Kết Quả Màn 4)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "victory", 
        bgTheme: "border-sky-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ LAN TỎA THÔNG ĐIỆP ĐÚNG ĐẮN",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_2_Scene_14.webp",
        story: "Lời nói đanh thép và có tình có lý của Linh đã bẻ gãy hoàn toàn sự ngụy biện. Ngọc và Thư phải xấu hổ lên bài xin lỗi Mai. Linh không chỉ dập tắt tin đồn mà còn răn đe toàn lớp về tác hại của Fake News!",
        choices: [{ text: "➔ Chuyển sang Màn 5: Lời Cám Dỗ", nextScene: "linh_man_5" }]
    },

    // ------------------------------------------
    // MÀN 5: LỜI ĐỀ NGHỊ ĐÁNH ĐỔI
    // ------------------------------------------
    "linh_man_5": {
        charName: "LINH (Cảnh 5: Sự Cám Dỗ)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Hùng (một đàn anh hay bắt nạt) biết Linh vô tình thấy cảnh mình tống tiền học sinh lớp dưới. Hùng chặn đường Linh, dúi vào tay thỏi son M.A.C xịn: 'Nhận đi em gái. Thầy Giám thị có hỏi thì bảo là anh em trêu nhau thôi. Tốt nhất là ngậm miệng lại'.",
        choices: [
            { text: "👉 Vứt món quà xuống đất và lớn tiếng mắng người đó ngay giữa sân trường.", nextScene: "linh_5_sai_a" },
            { text: "👉 Cứ nhận lấy món quà để họ đi khỏi rồi sau đó âm thầm báo với giáo viên.", nextScene: "linh_5_sai_b" },
            { text: "👉 Trả lại món quà và khẳng định rằng mình sẽ không bao che cho việc làm sai.", nextScene: "linh_5_1" }
        ]
    },
    "linh_5_sai_a": {
        charName: "LINH (Cảnh 5: Phản ứng mạnh)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - KÍCH ĐỘNG ĐỐI PHƯƠNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_5.webp",
        story: "Sự phản kháng gay gắt khi chỉ có một mình trước kẻ hung hãn là rất nguy hiểm. Hùng điên tiết tát Linh và giật điện thoại của Linh đập nát ngay tại chỗ.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_5", isUndo: true }]
    },
    "linh_5_sai_b": {
        charName: "LINH (Cảnh 5: Nhận quà rủi ro)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY BẤT LỢI LÀM CHỨNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_9.webp",
        story: "Hành vi nhận quà (dù với ý định gì) khiến lời khai của Linh trước thầy cô mất đi tính khách quan (nghi ngờ tống tiền ngược). Hơn nữa, Hùng tức giận vì bị lừa nên đã gọi giang hồ trả thù Linh.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_5", isUndo: true }]
    },

    // 🌟 [GAME LINH 5]: HOLD - GỒNG TÂM LÝ KHI BỊ UY HIẾP BẰNG HÌNH ẢNH
    "linh_5_1": {
        charName: "LINH (Cảnh 5.1: Chiêu Trò Uy Hiếp)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Hùng thấy Linh từ chối thì đổi thái độ, đưa điện thoại ra chỉ vào một bức ảnh chụp lén Linh đang thay đồ ở phòng tập thể dục bị chỉnh sửa xấu xí: 'Nếu cậu báo giáo viên, tớ sẽ gửi hình này cho cả trường'.",
        
        minigame: {
            type: "hold",
            duration: 7,
            title: "GIỮ BÌNH TĨNH",
            description: "Hùng đang dùng hình ảnh để uy hiếp tâm lý! Nhấn GIỮ CHẶT nút không buông để giữ bình tĩnh, tuyệt đối không được tỏ ra hoảng loạn!",
            successScene: "linh_5_2",
            failScene: "linh_5_1_sai_a"
        },

        choices: [
            { text: "👉 Khóc lóc van xin người đó đừng phát tán hình ảnh của mình đi khắp nơi.", nextScene: "linh_5_1_sai_a" },
            { text: "👉 Xông tới giằng lấy chiếc điện thoại bằng mọi giá để xóa bức ảnh đó đi.", nextScene: "linh_5_1_sai_b" },
            { text: "👉 Thể hiện thái độ cứng rắn, chỉ ra những điểm cắt ghép và yêu cầu cất máy đi.", nextScene: "linh_5_2" }
        ]
    },
    "linh_5_1_sai_a": {
        charName: "LINH (Cảnh 5.1: Hoảng sợ)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - RƠI VÀO BẪY THAO TÚNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Sự sợ hãi của Linh cho thấy trò uy hiếp đã thành công. Hùng sẽ tiếp tục dùng bức ảnh giả này để khống chế Linh làm bài tập thay cậu ta.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_5_1", isUndo: true }]
    },
    "linh_5_1_sai_b": {
        charName: "LINH (Cảnh 5.1: Xô xát giật máy)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - NGUY CƠ VA CHẠM THỂ CHẤT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Hành động giật máy có thể dẫn đến việc Hùng xô ngã Linh gây chấn thương. Hơn nữa, ảnh có thể đã được Hùng sao lưu nơi khác.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_5_1", isUndo: true }]
    },

    "linh_5_2": {
        charName: "LINH (Cảnh 5.2: Báo Cáo Sự Việc)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Sau khi an toàn rời đi, Linh quyết định lên gặp cô giáo chủ nhiệm. Cô hỏi: 'Cô nhận được báo cáo về việc thu tiền ở nhà xe hôm qua, em có biết gì không?'.",
        choices: [
            { text: "👉 Vì lo sợ bị lộ ảnh nên nói dối rằng mình đã không quan sát rõ sự việc.", nextScene: "linh_5_2_sai_a" },
            { text: "👉 Đùn đẩy trách nhiệm xác minh cho những người khác để bản thân được an toàn.", nextScene: "linh_5_2_sai_b" },
            { text: "👉 Trình bày chi tiết vụ việc, bao gồm cả hành vi sử dụng hình ảnh giả để đe dọa.", nextScene: "linh_5_3" }
        ]
    },
    "linh_5_2_sai_a": {
        charName: "LINH (Cảnh 5.2: Giấu giếm sự thật)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - BỎ QUA CƠ HỘI ĐƯỢC BẢO VỆ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_1.webp",
        story: "Nói dối vì sợ hãi khiến hành vi sai trái của Hùng tiếp tục diễn ra. Khi bạn giấu giếm, thầy cô sẽ không có đủ thông tin để bảo vệ bạn khỏi sự đe dọa.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_5_2", isUndo: true }]
    },
    "linh_5_2_sai_b": {
        charName: "LINH (Cảnh 5.2: Thái độ lảng tránh)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA TRỌN VẸN - THIẾU SỰ HỢP TÁC VỚI GIÁO VIÊN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_7.webp",
        story: "Việc lảng tránh làm cô giáo gặp khó khăn trong việc xác minh sự việc và Hùng vẫn nắm được điểm yếu của Linh.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_5_2", isUndo: true }]
    },

    "linh_5_3": {
        charName: "LINH (Cảnh 5.3: Sự Thật Sáng Tỏ)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Cô giáo lập tức mời Hùng lên văn phòng đối chất. Hùng chối bay chối biến: 'Thưa cô bạn Linh tự nghĩ ra đấy ạ! Em làm gì có ảnh nào!'.",
        choices: [
            { text: "👉 Mất bình tĩnh và bắt đầu khóc lớn ngay trong buổi làm việc với giáo viên.", nextScene: "linh_5_3_sai_a" },
            { text: "👉 Mắng mỏ người đó bằng ngôn từ gay gắt và yêu cầu giáo viên ra quyết định phạt.", nextScene: "linh_5_3_sai_b" },
            { text: "👉 Điềm đạm yêu cầu trích xuất hệ thống giám sát và kiểm tra thiết bị của bạn ấy.", nextScene: "linh_5_thanh_cong" }
        ]
    },
    "linh_5_3_sai_a": {
        charName: "LINH (Cảnh 5.3: Mất bình tĩnh)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ẢNH HƯỞNG BUỔI LÀM VIỆC",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Sự khóc lóc khiến buổi đối chất mất tập trung vào vấn đề chính. Hãy bình tĩnh đưa ra các căn cứ để thầy cô có cơ sở làm việc.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_5_3", isUndo: true }]
    },
    "linh_5_3_sai_b": {
        charName: "LINH (Cảnh 5.3: Lời lẽ gay gắt)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - QUYỀN KẾT LUẬN THUỘC VỀ GIÁO VIÊN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Tranh cãi trực diện trước mặt giáo viên không mang lại hiệu quả cao bằng việc đưa ra các lập luận logic.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_5_3", isUndo: true }]
    },
    "linh_5_thanh_cong": {
        charName: "LINH (Kết Quả Màn 5)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "victory", 
        bgTheme: "border-sky-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ BẢO VỆ TỪ NHÀ TRƯỜNG",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_2_Scene_12.webp",
        story: "Sự logic và điềm tĩnh của Linh đã giúp cô giáo xác minh rõ vụ việc. Điện thoại của Hùng bị kiểm tra và nhà trường đã yêu cầu xóa toàn bộ hình ảnh không phù hợp. Hùng bị đình chỉ học và gia đình phải làm việc với nhà trường. Khi có người lớn đồng hành, không lời đe dọa nào có thể làm khó bạn!",
        choices: [{ text: "➔ Chuyển sang Màn 6: Bất Công Bài Tập Nhóm", nextScene: "linh_man_6" }]
    },

    // ------------------------------------------
    // MÀN 6: BẤT CÔNG TRONG BÀI TẬP NHÓM
    // ------------------------------------------
    "linh_man_6": {
        charName: "LINH (Cảnh 6: Áp Đặt Công Việc)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Trong bài luận nhóm lấy điểm hệ số 2, My (nhóm trưởng) giao toàn bộ phần việc nặng nhất cho Mai (một bạn hiền lành) và bắt phải làm xong trong đêm. My và một bạn khác thì đi chơi, nhưng lại tự ý ghi tên mình đóng góp phần quan trọng nhất trong báo cáo.",
        choices: [
            { text: "👉 Quyết định tố cáo với giáo viên mặc dù chưa nắm được thông tin cụ thể.", nextScene: "linh_6_sai_a" },
            { text: "👉 Lén lút chỉnh sửa và xóa tên trưởng nhóm ra khỏi tài liệu học tập chung.", nextScene: "linh_6_sai_b" },
            { text: "👉 Nhắn tin nhẹ nhàng đề nghị trưởng nhóm xem xét lại việc phân bổ nhiệm vụ.", nextScene: "linh_6_1" }
        ]
    },
    "linh_6_sai_a": {
        charName: "LINH (Cảnh 6: Thiếu minh chứng)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA THUYẾT PHỤC - CẦN CÓ CƠ SỞ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_7.webp",
        story: "Khi chưa có lịch sử làm việc rõ ràng, việc khiếu nại dễ bị My bác bỏ. My có thể nói rằng mọi người đã bàn bạc nội bộ xong xuôi, khiến cô giáo khó xử lý.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_6", isUndo: true }]
    },
    "linh_6_sai_b": {
        charName: "LINH (Cảnh 6: Phá hoại sản phẩm chung)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY THIỆT HẠI ĐIỂM SỐ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Việc lén sửa tên làm bài tập bị rối tung, dẫn đến điểm chung của cả nhóm (bao gồm cả Mai) bị kéo xuống. Hành động này không giải quyết được tính công bằng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_6", isUndo: true }]
    },

    "linh_6_1": {
        charName: "LINH (Cảnh 6.1: Sự Bất Hợp Tác)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "My trả lời lại trong nhóm: 'Mai tự nguyện nhận làm mà, rảnh thì để bạn ấy làm. Cậu có ý kiến gì thì tự đi mà nhận thêm đi'.",
        choices: [
            { text: "👉 Tiếp tục tranh luận căng thẳng với trưởng nhóm trong cuộc hội thoại chung.", nextScene: "linh_6_1_sai_a" },
            { text: "👉 Nhẫn nhịn bỏ qua vì cảm thấy không thể thay đổi được cục diện hiện tại.", nextScene: "linh_6_1_sai_b" },
            { text: "👉 Hỗ trợ bạn hoàn thiện nội dung trên hệ thống trực tuyến để lưu lại minh chứng.", nextScene: "linh_6_2" }
        ]
    },
    "linh_6_1_sai_a": {
        charName: "LINH (Cảnh 6.1: Tranh cãi không hồi kết)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ẢNH HƯỞNG TIẾN ĐỘ BÀI TẬP",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_5.webp",
        story: "Việc cãi vã trong nhóm không làm My thay đổi thái độ mà còn làm mất thời gian hoàn thành bài tập chung. Cần tìm cách chứng minh sự đóng góp một cách hệ thống hơn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_6_1", isUndo: true }]
    },
    "linh_6_1_sai_b": {
        charName: "LINH (Cảnh 6.1: Sự cam chịu)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HỢP LÝ - TIẾP TAY CHO SỰ Ỷ LẠI",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Sự im lặng khiến công sức của Mai không được ghi nhận đúng mức, đồng thời để nhóm trưởng tiếp tục có thói quen ỷ lại vào thành viên khác.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_6_1", isUndo: true }]
    },

    // 🌟 [GAME LINH 6]: QTE - BẢO VỆ CÔNG SỨC ĐÓNG GÓP
    "linh_6_2": {
        charName: "LINH (Cảnh 6.2: Ngày Thuyết Trình)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Giờ báo cáo, My đứng lên thuyết trình rất trơn tru dựa trên nội dung Mai viết. Khi kết thúc, My báo cáo: 'Bài này do em lên ý tưởng chính và phân công các bạn hỗ trợ ạ'.",
        
        minigame: {
            type: "qte",
            duration: 3.5,
            title: "BẢO VỆ CÔNG SỨC THỰC SỰ",
            description: "My đang nhận công về mình! Có 3.5 giây phản xạ bấm ngay hành động PHÙ HỢP NHẤT để trình bày rõ ràng với Cô giáo!",
            qteOptions: [
              { text: "ĐỨNG LÊN CẮT NGANG LỜI MY CHỈ TRÍCH", correct: false },
              { text: "IM LẶNG VÌ NGẠI LÀM PHIỀN CÔ GIÁO", correct: false },
              { text: "XIN PHÉP CÔ BỔ SUNG LỊCH SỬ LÀM VIỆC NHÓM", correct: true }
            ],
            successScene: "linh_6_3",
            failScene: "linh_6_2_sai_b"
        },

        choices: [
            { text: "👉 Đứng lên chỉ trích hành vi của bạn ấy một cách gay gắt giữa buổi học.", nextScene: "linh_6_2_sai_a" },
            { text: "👉 Do dự không dám phản đối vì không muốn làm ảnh hưởng đến bài báo cáo.", nextScene: "linh_6_2_sai_b" },
            { text: "👉 Xin phép giáo viên được trình bày lịch sử làm việc để đảm bảo tính công bằng.", nextScene: "linh_6_3" }
        ]
    },
    "linh_6_2_sai_a": {
        charName: "LINH (Cảnh 6.2: Ngắt lời trên bục)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY MẤT TRẬT TỰ TIẾT HỌC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Cắt ngang lời bạn khi đang thuyết trình là thiếu tôn trọng nội quy lớp học. Nên chờ bạn kết thúc rồi mới đưa ra ý kiến phản biện.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_6_2", isUndo: true }]
    },
    "linh_6_2_sai_b": {
        charName: "LINH (Cảnh 6.2: Đánh rơi cơ hội)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - THIẾU SỰ BẢO VỆ CẦN THIẾT",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_9.webp",
        story: "Chuẩn bị kỹ lưỡng nhưng phút chót lại bỏ qua cơ hội lên tiếng khiến công sức của Mai không được ghi nhận đúng mực.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_6_2", isUndo: true }]
    },

    "linh_6_3": {
        charName: "LINH (Cảnh 6.3: Minh Chứng Công Nghệ)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Bảng lịch sử Docs hiện lên rõ ràng số lần chỉnh sửa và thời gian làm việc của Mai, còn tài khoản của My không có hoạt động. Cả lớp xôn xao. My đỏ bừng mặt, lúng túng nói: 'Tối qua em làm bài trên máy tính khác...'.",
        choices: [
            { text: "👉 Dùng những lời lẽ khiêu khích để làm bạn ấy cảm thấy tồi tệ hơn trước lớp.", nextScene: "linh_6_3_sai_a" },
            { text: "👉 Tỏ ra lúng túng và gật đầu đồng ý để kết thúc tình huống khó xử này nhanh chóng.", nextScene: "linh_6_3_sai_b" },
            { text: "👉 Nhờ giáo viên xem xét những dữ liệu đã được ghi nhận trên nền tảng chung.", nextScene: "linh_6_thanh_cong" }
        ]
    },
    "linh_6_3_sai_a": {
        charName: "LINH (Cảnh 6.3: Thái độ mỉa mai)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA TẾ NHỊ - CẦN GIỮ THÁI ĐỘ TÔN TRỌNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_7.webp",
        story: "Sử dụng từ ngữ mỉa mai làm giảm đi tính xây dựng của buổi thuyết trình. Cô giáo sẽ tự có đánh giá dựa trên dữ liệu hệ thống được cung cấp.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_6_3", isUndo: true }]
    },
    "linh_6_3_sai_b": {
        charName: "LINH (Cảnh 6.3: Rút lui không cần thiết)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ĐÁNH MẤT TÍNH KHÁCH QUAN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Sự đồng tình không đúng lúc khiến bảng dữ liệu trở nên vô nghĩa, và tình trạng đùn đẩy công việc trong nhóm sẽ còn tiếp diễn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_6_3", isUndo: true }]
    },
    "linh_6_thanh_cong": {
        charName: "LINH (Kết Quả Màn 6)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "victory", 
        bgTheme: "border-sky-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ KHÁCH QUAN VÀ MINH BẠCH",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_2_Scene_12.webp",
        story: "Dựa vào minh chứng từ hệ thống, Cô giáo đã nhận ra sự việc và điều chỉnh lại điểm số nhóm một cách công bằng. Mai nhận được điểm cao xứng đáng với công sức bỏ ra, còn My bị nhắc nhở nghiêm khắc về trách nhiệm nhóm!",
        choices: [{ text: "➔ Chuyển sang Màn 7: Khởi Xướng Chiến Dịch", nextScene: "linh_man_7" }]
    },

    // ------------------------------------------
    // MÀN 7: CHIẾN DỊCH HỌC ĐƯỜNG (CÚ CHỐT)
    // ------------------------------------------
    "linh_man_7": {
        charName: "LINH (Cảnh 7: Ý Tưởng Môi Trường Học Đường)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Sau khi hỗ trợ nhiều bạn, Linh được nhà trường xin ý kiến đóng góp cho phong trào 'Ngôi Trường An Toàn'. Linh nhận ra cần có một hệ thống để học sinh dễ dàng phản ánh khó khăn.",
        choices: [
            { text: "👉 Đề nghị áp dụng các biện pháp xử phạt thật nặng cho những người vi phạm.", nextScene: "linh_7_sai_a" },
            { text: "👉 Xây dựng một không gian công khai để bêu rếu các hành vi chưa chuẩn mực.", nextScene: "linh_7_sai_b" },
            { text: "👉 Thiết lập một kênh tiếp nhận thông tin được bảo mật danh tính một cách an toàn.", nextScene: "linh_7_1" }
        ]
    },
    "linh_7_sai_a": {
        charName: "LINH (Cảnh 7: Kỷ luật quá cứng nhắc)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - MỤC TIÊU GIÁO DỤC",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Hình phạt quá nặng nề không mang tính giáo dục, dễ gây tâm lý hoang mang và khiến học sinh có xu hướng che giấu vi phạm kỹ hơn.",
        choices: [{ text: "↺ Suy ngẫm và thử lại", nextScene: "linh_man_7", isUndo: true }]
    },
    "linh_7_sai_b": {
        charName: "LINH (Cảnh 7: Hành vi bêu rếu)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA TÂM LÝ - XÂM PHẠM QUYỀN TÔN TRỌNG CÁ NHÂN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_5.webp",
        story: "Công khai tên tuổi để bêu rếu cũng là một dạng bạo lực tinh thần. Mục đích của nhà trường là giúp học sinh nhận ra lỗi lầm và tiến bộ, không phải để hạ nhục.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_man_7", isUndo: true }]
    },

    // 🌟 [GAME LINH 7]: FIREWALL - LỌC BÁO CÁO RÁC
    "linh_7_1": {
        charName: "LINH (Cảnh 7.1: Thử Thách Hệ Thống)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Hệ thống Hòm thư vừa ra mắt đã nhận được rất nhiều phản hồi, nhưng trong đó có cả những tin nhắn đùa cợt, quấy rối cố tình gửi đến để gây nhiễu loạn.",
        
        minigame: {
            type: "firewall",
            duration: 7,
            target: 7,
            title: "LỌC THÔNG TIN RÁC",
            description: "Một số người dùng đang gửi thư trêu đùa! Bấm XÓA các gói 'TIN RÁC/QUẤY RỐI (Đỏ)' và ĐỂ NGUYÊN cho 'TIN CHIA SẺ THẬT (Xanh)' đi qua!",
            successScene: "linh_7_2",
            failScene: "linh_7_1_sai_b"
        },

        choices: [
            { text: "👉 Đề xuất tạm dừng hoạt động của kênh vì có quá nhiều thông tin gây nhiễu.", nextScene: "linh_7_1_sai_a" },
            { text: "👉 Đăng tải một bài viết bày tỏ thái độ phẫn nộ đối với những hành vi chống phá.", nextScene: "linh_7_1_sai_b" },
            { text: "👉 Nhờ bộ phận kỹ thuật điều chỉnh cài đặt để quá trình tiếp nhận được kiểm duyệt tốt hơn.", nextScene: "linh_7_2" }
        ]
    },
    "linh_7_1_sai_a": {
        charName: "LINH (Cảnh 7.1: Từ bỏ dự án)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - BỎ LỠ CƠ HỘI HỖ TRỢ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Đóng cửa hệ thống khi mới gặp khó khăn ban đầu khiến những bạn học sinh đang thực sự cần hỗ trợ mất đi một kênh liên lạc an toàn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_7_1", isUndo: true }]
    },
    "linh_7_1_sai_b": {
        charName: "LINH (Cảnh 7.1: Chỉ trích trên mạng)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY CĂNG THẲNG TRÊN MẠNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_7.webp",
        story: "Tranh cãi trên mạng xã hội không làm giảm tin nhắn rác mà còn làm giảm uy tín của phong trào. Cần tìm giải pháp quản lý kỹ thuật hiệu quả hơn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_7_1", isUndo: true }]
    },

    "linh_7_2": {
        charName: "LINH (Cảnh 7.2: Tin Nhắn Khẩn Cấp)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Hệ thống hoạt động ổn định. Một buổi tối, hệ thống nhận được một tin nhắn khẩn cấp báo về việc một nhóm học sinh đang có ý định gây gổ với trường khác vào sáng hôm sau ở khu vực gần trường.",
        choices: [
            { text: "👉 Đăng nội dung của đoạn thông điệp lên trang cộng đồng của trường để cảnh báo.", nextScene: "linh_7_2_sai_a" },
            { text: "👉 Bỏ qua thông điệp vì cho rằng những vấn đề bên ngoài không thuộc thẩm quyền xử lý.", nextScene: "linh_7_2_sai_b" },
            { text: "👉 Chuyển thông tin cho ban giám hiệu để có phương án phối hợp đảm bảo trật tự.", nextScene: "linh_7_3" }
        ]
    },
    "linh_7_2_sai_a": {
        charName: "LINH (Cảnh 7.2: Chia sẻ thông tin sai cách)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - CÓ THỂ GÂY HOANG MANG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Công khai thông tin khi chưa xác minh có thể gây hoang mang trong trường học và vô tình làm mất tính bảo mật của hòm thư.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_7_2", isUndo: true }]
    },
    "linh_7_2_sai_b": {
        charName: "LINH (Cảnh 7.2: Bỏ qua cảnh báo)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRIỆT ĐỂ - TIỀM ẨN NGUY CƠ BẠO LỰC",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_5.webp",
        story: "Những mâu thuẫn dù ở ngoài trường vẫn có thể ảnh hưởng đến sự an toàn của học sinh. Sự hỗ trợ từ nhà trường và chính quyền là rất cần thiết lúc này.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_7_2", isUndo: true }]
    },

    "linh_7_3": {
        charName: "LINH (Cảnh 7.3: Hỗ Trợ Kịp Thời)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Nhờ thông tin từ nhà trường, cơ quan công an địa phương đã có mặt kịp thời tại khu vực đó vào sáng hôm sau để kiểm tra và ngăn chặn thành công vụ gây gổ. Nhóm học sinh vi phạm có biểu hiện bất hợp tác và buông lời đe dọa người báo tin.",
        choices: [
            { text: "👉 Xóa toàn bộ dữ liệu trên hệ thống do lo sợ bản thân sẽ bị vạ lây từ những người này.", nextScene: "linh_7_3_sai_a" },
            { text: "👉 Tự ý đáp trả những bình luận tiêu cực của nhóm người đó trên các nền tảng số.", nextScene: "linh_7_3_sai_b" },
            { text: "👉 Bàn giao lại bằng chứng cho các bên có liên quan để phục vụ cho quá trình điều tra.", nextScene: "linh_7_thanh_cong" }
        ]
    },
    "linh_7_3_sai_a": {
        charName: "LINH (Cảnh 7.3: Đóng cửa hệ thống)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - LÀM MẤT KÊNH HỖ TRỢ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Hệ thống bảo mật do nhà trường quản lý rất an toàn. Việc xóa hệ thống lúc này sẽ khiến các bạn học sinh khác mất đi một công cụ kết nối hữu ích.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_7_3", isUndo: true }]
    },
    "linh_7_3_sai_b": {
        charName: "LINH (Cảnh 7.3: Tự ý tranh luận)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - CẦN ĐỂ CƠ QUAN CHỨC NĂNG XỬ LÝ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_9.webp",
        story: "Đối đầu trực tiếp trên mạng với nhóm học sinh vi phạm có thể khiến bạn trở thành mục tiêu công kích mới. Nhà trường và cơ quan chức năng sẽ có biện pháp xử lý phù hợp hơn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_7_3", isUndo: true }]
    },
    "linh_7_thanh_cong": {
        charName: "LINH (Kết Quả Cuối Cùng)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "victory", 
        bgTheme: "border-sky-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "HOÀN THÀNH XUẤT SẮC - MÔI TRƯỜNG HỌC ĐƯỜNG AN TOÀN! 🎉",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_2_Scene_14.webp",
        story: "Từ bằng chứng đe dọa được nhà trường cung cấp, nhóm học sinh vi phạm đã bị cơ quan chức năng nhắc nhở và quản lý chặt chẽ. Hòm thư chia sẻ tiếp tục là nơi an toàn để học sinh giãi bày tâm tư. Linh đã góp phần lan tỏa sự quan tâm và xây dựng một môi trường học đường tích cực!",
        choices: [{ text: "🏆 Chúc mừng bạn hoàn thành Tuyến LINH", nextScene: "RESET_GAME" }]
    }
};