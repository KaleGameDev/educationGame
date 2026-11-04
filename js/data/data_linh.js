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
            { text: "👉 Khuyên can trực diện: 'Mình không nên làm thế, các cậu dừng lại đi, bắt nạt là xấu'.", nextScene: "linh_1_sai_a" },
            { text: "👉 Bức xúc chửi thẳng mặt: 'Cậu bị ảo quyền lực à?' rồi tự thoát nhóm.", nextScene: "linh_1_sai_b" },
            { text: "👉 Khoan phản hồi ngay lúc nhóm đang căng thẳng, chọn cách im lặng để tìm phương án hỗ trợ Trà sau.", nextScene: "linh_1_1" }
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
            { text: "👉 Sợ Thư phát hiện nên xem tin nhắn nhưng không trả lời, chặn luôn Trà cho an toàn.", nextScene: "linh_1_1_sai_a" },
            { text: "👉 Trả lời cho có: 'Không, nhưng Thư bắt thế, cậu chịu khó né Thư ra nhé, mình không làm gì được đâu'.", nextScene: "linh_1_1_sai_b" },
            { text: "👉 Nhắn tin động viên: 'Tớ không ghét cậu. Mai ra quán nước cạnh trường mình nói chuyện riêng để tìm cách nhé'.", nextScene: "linh_1_2" }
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
            { text: "👉 Sợ hãi giải thích: 'Tớ xin lỗi, tớ chỉ ra đây nói chuyện xíu thôi, tớ không có ý chống lại cậu'.", nextScene: "linh_1_2_sai_a" },
            { text: "👉 Gắt lên thách thức: 'Cậu dám đe dọa tớ à? Tớ báo giáo viên cho cậu xem!'.", nextScene: "linh_1_2_sai_b" },
            { text: "👉 Bí mật bật ghi âm, bình tĩnh nói: 'Chúng ta đều là bạn, không ai có quyền cấm người khác chơi với ai cả'.", nextScene: "linh_1_3" }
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
            { text: "👉 Cất vội điện thoại, kéo tay Trà bỏ chạy khỏi quán để tránh xô xát.", nextScene: "linh_1_3_sai_a" },
            { text: "👉 Cầm cốc nước trên bàn dọa tạt lại Thư nếu cô ấy tiến tới.", nextScene: "linh_1_3_sai_b" },
            { text: "👉 Lùi lại giữ khoảng cách an toàn, chỉ lên góc tường: 'Camera quán đang quay, cậu muốn cô chủ nhiệm và gia đình xem được cảnh này không?'.", nextScene: "linh_1_thanh_cong" }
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
            { text: "👉 Chỉ thẳng mặt Ngọc khai ngay trước lớp: 'Em thưa cô em thấy bạn Ngọc tự lấy ạ'.", nextScene: "linh_2_sai_a" },
            { text: "👉 Thương Ngọc bị bắt nạt nhiều nên nói dối: 'Dạ em không thấy gì hết cô ơi'.", nextScene: "linh_2_sai_b" },
            { text: "👉 Khéo léo trả lời: 'Lúc nãy em có việc ra ngoài nên không để ý kỹ, lớp mình có camera, cô trích xuất để đảm bảo tính khách quan ạ'.", nextScene: "linh_2_1" }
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
            { text: "👉 Run rẩy xin lỗi: 'Tớ không cố ý đâu, cậu tha cho tớ nhé'.", nextScene: "linh_2_1_sai_a" },
            { text: "👉 Lớn tiếng lại: 'Cậu sai rành rành ra còn dám đe dọa tớ à?'.", nextScene: "linh_2_1_sai_b" },
            { text: "👉 Bấm ghi âm điện thoại trong túi áo, bình tĩnh nói: 'Tớ chỉ đề xuất xem camera để khách quan, sự thật như thế nào là do cậu làm'.", nextScene: "linh_2_2" }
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
            { text: "👉 Bật khóc nhặt điện thoại lên và lớn tiếng bắt Ngọc đền tiền.", nextScene: "linh_2_2_sai_a" },
            { text: "👉 Tức quá định đẩy Ngọc để trả đũa.", nextScene: "linh_2_2_sai_b" },
            { text: "👉 Nhặt máy lên, lùi lại nói: 'Điện thoại tớ tự động sao lưu dữ liệu lên đám mây. Cậu vừa làm hỏng đồ của tớ, tớ sẽ báo cáo việc này với cô chủ nhiệm'.", nextScene: "linh_2_3" }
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
            { text: "👉 Mủi lòng đồng ý lấy tiền sửa máy và hứa xóa file ghi âm.", nextScene: "linh_2_3_sai_a" },
            { text: "👉 Trách móc thậm tệ: 'Bây giờ mới biết sợ à? Tớ không tha cho cậu đâu!'.", nextScene: "linh_2_3_sai_b" },
            { text: "👉 Cương quyết: 'Tớ cần cậu lên văn phòng cùng tớ để trình bày rõ với cô giáo. Nếu cậu thành khẩn, cô sẽ xem xét nhẹ nhàng hơn'.", nextScene: "linh_2_thanh_cong" }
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
    // MÀN 3: ÁP LỰC MẠNG XÀ HỘI
    // ------------------------------------------
    "linh_man_3": {
        charName: "LINH (Cảnh 3: Drama Đảo Chiều)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Quỳnh - một học sinh hay bắt nạt các bạn khác, nay vô tình làm hỏng đạo cụ diễn văn nghệ của trường. Cả trường hùa nhau lên án, bóc phốt Quỳnh trên Facebook. Tối đó, Quỳnh đăng một status rất tiêu cực: 'Mọi người dồn mình vào đường cùng, mình không muốn sống nữa...'.",
        choices: [
            { text: "👉 Mặc kệ, cho rằng đó là hậu quả Quỳnh phải nhận vì trước đây hay bắt nạt người khác.", nextScene: "linh_3_sai_a" },
            { text: "👉 Hùa vào bình luận khiêu khích: 'Cậu diễn sâu vừa thôi, sai thì nhận đi'.", nextScene: "linh_3_sai_b" },
            { text: "👉 Chụp ngay status đó gửi cho cô GVCN và phụ huynh Quỳnh để can thiệp kịp thời, tuyệt đối không bình luận thêm.", nextScene: "linh_3_1" }
        ]
    },
    "linh_3_sai_a": {
        charName: "LINH (Cảnh 3: Sự vô tâm)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - BỎ QUA DẤU HIỆU NGUY HIỂM",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Mặc kệ lời cầu cứu của một người đang hoảng loạn là rất rủi ro. Quỳnh đã có hành động suy nghĩ nông nổi và phải nhập viện. Tính mạng con người luôn là trên hết.",
        choices: [{ text: "↺ Suy ngẫm lại và chọn cách hỗ trợ", nextScene: "linh_man_3", isUndo: true }]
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
            { text: "👉 Đồng ý đăng bài bênh vực để Quỳnh vui lòng.", nextScene: "linh_3_1_sai_a" },
            { text: "👉 Từ chối gay gắt: 'Cậu bớt đòi hỏi đi, tớ cứu cậu chứ không có nghĩa vụ phải đi tẩy trắng cho cậu'.", nextScene: "linh_3_1_sai_b" },
            { text: "👉 Rep lại rõ ràng: 'Việc cậu bị cộng đồng mạng công kích là sai, nên tớ báo cô giáo bảo vệ cậu. Nhưng tớ không thể nói dối về những việc làm trước đây của cậu'.", nextScene: "linh_3_2" }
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
        story: "Từ chối gay gắt một người đang nhạy cảm có thể khiến họ suy sụp trở lại. Cần thiết lập ranh giới đúng sai nhưng vẫn giữ thái độ chừng mực.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_3_1", isUndo: true }]
    },

    "linh_3_2": {
        charName: "LINH (Cảnh 3.2: Sự Thật Được Phơi Bày)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "normal",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Thấy Linh kiên định, Quỳnh không nhờ vả nữa. Sáng hôm sau, dư luận trên trường vẫn xôn xao đòi nhà trường kỷ luật Quỳnh về vụ làm hỏng đồ và những vụ bắt nạt trước kia.",
        choices: [
            { text: "👉 Chọn cách im lặng, không tham gia thêm vào bất cứ chuyện gì của lớp.", nextScene: "linh_3_2_sai_a" },
            { text: "👉 Hùa theo nhóm đòi kỷ luật, yêu cầu nhà trường đuổi học Quỳnh.", nextScene: "linh_3_2_sai_b" },
            { text: "👉 Xin phép giáo viên để đăng một bài ẩn danh trên diễn đàn trường: 'Nhà trường đang xử lý sự việc. Mong mọi người dừng công kích cá nhân để tránh hậu quả đáng tiếc'.", nextScene: "linh_3_3" }
        ]
    },
    "linh_3_2_sai_a": {
        charName: "LINH (Cảnh 3.2: Bỏ mặc đám đông)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA ĐỦ SỨC MẠNH - LAN TỎA SỰ TÍCH CỰC",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_2_Scene_11.webp",
        story: "Sự im lặng của người có khả năng xoa dịu đám đông khiến làn sóng bạo lực mạng tiếp tục kéo dài. Đôi khi, một tiếng nói lý trí là rất cần thiết.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_3_2", isUndo: true }]
    },
    "linh_3_2_sai_b": {
        charName: "LINH (Cảnh 3.2: Áp lực bầy đàn)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - ĐẨY CAO CĂNG THẲNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_2_Scene_13.webp",
        story: "Tham gia vào việc gây áp lực cho nhà trường không giúp ích cho quá trình giáo dục mà chỉ thể hiện tâm lý đám đông tiêu cực.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_3_2", isUndo: true }]
    },

    "linh_3_3": {
        charName: "LINH (Cảnh 3.3: Làn Sóng Hạ Nhiệt)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Sau bài đăng của Linh, nhiều học sinh bắt đầu bình tâm lại. Cô giáo chủ nhiệm đã liên hệ thông báo gia đình đang đưa Quỳnh đi tư vấn tâm lý và nhà trường sẽ có hình thức xử lý nội quy sau.",
        choices: [
            { text: "👉 Đi kể lể với bạn bè: 'Thấy chưa, tớ méc cô nên nó mới được đi khám tâm lý đấy'.", nextScene: "linh_3_3_sai_a" },
            { text: "👉 Tỏ vẻ hả hê vì Quỳnh phải nhận hậu quả thích đáng.", nextScene: "linh_3_3_sai_b" },
            { text: "👉 Khuyên các bạn trong lớp: 'Sự việc đã có thầy cô giải quyết, lớp mình tập trung vào việc học thôi'.", nextScene: "linh_3_thanh_cong" }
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
        story: "Việc kể lể công trạng trong một tình huống nhạy cảm làm mất đi ý nghĩa của hành động giúp đỡ ban đầu. Chuyện riêng tư của người khác cần được bảo mật.",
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
        story: "Việc hả hê trước hình phạt của người khác không giúp môi trường học đường thân thiện hơn. Sự bao dung và hướng tới thay đổi tích cực mới là mục đích giáo dục.",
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
        story: "Những chia sẻ đúng mực của Linh đã giúp ngăn chặn làn sóng công kích trên không gian mạng trường học. Linh chứng minh được rằng: Lên án hành vi sai trái không có nghĩa là đánh mất đi sự đồng cảm. Bạn có tư duy xử lý khủng hoảng rất tuyệt vời!",
        choices: [{ text: "➔ Chuyển sang Màn 4: Ứng phó tin đồn", nextScene: "linh_man_4" }]
    },

    // ------------------------------------------
    // MÀN 4: ỨNG PHÓ TIN ĐỒN THẤT THIỆT
    // ------------------------------------------
    "linh_man_4": {
        charName: "LINH (Cảnh 4: Sóng Gió Tin Đồn)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Giờ ra chơi, Linh nghe thấy nhóm của Thư đang bàn tán rôm rả: 'Ê, dạo này con Mai xài đồ xịn, lại còn thấy bước lên ô tô sang của người lớn lạ mặt. Chắc chắn là có vấn đề!'. Cả đám cười ồ lên và lan truyền tin đồn ác ý.",
        choices: [
            { text: "👉 Mắng các bạn: 'Các cậu không có bằng chứng thì đừng đi nói xấu người khác!'.", nextScene: "linh_4_sai_a" },
            { text: "👉 Tò mò hùa theo: 'Thật á? Thảo nào dạo này thấy nó thay đổi, hóa ra là vậy'.", nextScene: "linh_4_sai_b" },
            { text: "👉 Hỏi ngược lại bằng lý trí: 'Các cậu có kiểm chứng thông tin đó chưa hay chỉ nghe kể lại? Đừng vội phán xét'.", nextScene: "linh_4_1" }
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
        story: "Chỉ một câu nói hùa theo tò mò, bạn đã tiếp tay đẩy tin đồn lan rộng ra toàn trường. Người bị đồn đại sẽ gặp áp lực tâm lý rất lớn.",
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
            description: "Tin đồn đang lan nhanh trong group lớp! Phản xạ chạm nhanh vào ít nhất 7 hộp thoại cảnh báo Đỏ để Báo cáo/Nhắc nhở kịp thời!",
            successScene: "linh_4_2",
            failScene: "linh_4_1_sai_b"
        },

        choices: [
            { text: "👉 Sang tận lớp bên cạnh để hỏi cho ra nhẽ và lớn tiếng cãi nhau.", nextScene: "linh_4_1_sai_a" },
            { text: "👉 Cảm thấy rắc rối nên bỏ qua, cho rằng chuyện của ai người nấy tự lo.", nextScene: "linh_4_1_sai_b" },
            { text: "👉 Chủ động nhắn tin riêng cho Mai: 'Lớp mình đang có tin đồn không đúng về cậu. Cậu có cần tớ đính chính giúp với cô giáo không?'.", nextScene: "linh_4_2" }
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
        story: "Việc đi cãi vã với các lớp khác làm sự việc ầm ĩ hơn và vi phạm nội quy trường học, trong khi sự thật vẫn chưa được Mai xác nhận.",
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
        story: "Khi những người hiểu chuyện chọn cách im lặng, tin đồn sai lệch sẽ có cơ hội phá hoại hình ảnh của một người vô tội. Hãy chủ động tìm hiểu sự thật từ chính người trong cuộc.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_4_1", isUndo: true }]
    },

    "linh_4_2": {
        charName: "LINH (Cảnh 4.2: Sự Thật Được Làm Sáng Tỏ)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "normal",
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Mai nhắn lại giải thích: 'Đó là cậu ruột tớ ở quê lên. Mẹ tớ đang mổ ruột thừa trong viện nên cậu lái xe qua đón tớ vào chăm mẹ'.",
        choices: [
            { text: "👉 Chụp đoạn tin nhắn gửi vào group và mắng các bạn trong lớp một trận.", nextScene: "linh_4_2_sai_a" },
            { text: "👉 Bảo Mai: 'Cậu cứ im lặng đi, không cần giải thích với họ làm gì'.", nextScene: "linh_4_2_sai_b" },
            { text: "👉 Đề nghị Mai báo với cô giáo chủ nhiệm để cô đính chính công khai trong tiết sinh hoạt lớp.", nextScene: "linh_4_3" }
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
        story: "Dùng thái độ mắng mỏ để đính chính thông tin thường gây ra sự bảo thủ từ đối phương. Hãy để giáo viên là người đưa ra thông báo chính thức.",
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
        story: "Trong môi trường học đường, việc im lặng trước tin đồn thất thiệt đôi khi khiến sự việc tồi tệ hơn. Cần có tiếng nói xác nhận từ giáo viên để dập tắt hiểu lầm.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "linh_4_2", isUndo: true }]
    },

    "linh_4_3": {
        charName: "LINH (Cảnh 4.3: Lời Nhắc Nhở Từ Cô)",
        charColor: "text-sky-400",
        charSprite: "assets/characters/Char_2.webp",
        charEmotion: "think", 
        bgTheme: "border-sky-500/30 bg-slate-900/95",
        story: "Trong tiết sinh hoạt, Cô giáo giải thích rõ hoàn cảnh của Mai và nhắc nhở nghiêm khắc việc lan truyền thông tin sai lệch. Các bạn tung tin bắt đầu cảm thấy xấu hổ và xin lỗi.",
        choices: [
            { text: "👉 Nhân cơ hội này chế giễu lại các bạn đó trước lớp.", nextScene: "linh_4_3_sai_a" },
            { text: "👉 Cho rằng lời xin lỗi là chưa đủ, yêu cầu cô phạt các bạn đó thật nặng.", nextScene: "linh_4_3_sai_b" },
            { text: "👉 Đồng tình với cô giáo: 'Việc chưa kiểm chứng đã lan truyền thông tin có thể gây hậu quả xấu, chúng ta rút kinh nghiệm chung nhé'.", nextScene: "linh_4_thanh_cong" }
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
        story: "Mạt sát người đã nhận lỗi khiến bạn trở nên thiếu bao dung. Mục tiêu cuối cùng là mọi người cùng hiểu ra vấn đề và đoàn kết hơn.",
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
        story: "Cô giáo sẽ có biện pháp xử lý phù hợp với mức độ vi phạm. Việc gay gắt đòi hình phạt nặng nề làm giảm đi sự bao dung trong môi trường lớp học.",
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
        story: "Cách tiếp cận có lý trí của Linh đã giúp Mai được minh oan một cách văn minh. Lớp học có được một bài học quý giá về việc kiểm chứng thông tin và không hùa theo tin đồn thất thiệt!",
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
        story: "Hùng (một học sinh hay quậy phá) biết Linh vô tình thấy cảnh mình đang thu 'phí bảo kê' của học sinh lớp dưới. Hùng gặp riêng Linh, đưa một món quà nhỏ: 'Tặng cậu này. Cô giáo có hỏi thì bảo hôm qua không thấy tớ ở nhà xe nhé'.",
        choices: [
            { text: "👉 Hất món quà đi và lớn tiếng mắng Hùng ngay tại sân trường.", nextScene: "linh_5_sai_a" },
            { text: "👉 Tạm nhận món quà để Hùng đi khỏi rồi định sẽ lén đi báo cô giáo sau.", nextScene: "linh_5_sai_b" },
            { text: "👉 Lịch sự từ chối: 'Tớ không nhận quà đâu. Chuyện hôm qua tớ sẽ coi như chưa thấy, nhưng cậu đừng làm vậy nữa'.", nextScene: "linh_5_1" }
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
        story: "Sự phản kháng quá gay gắt khi chỉ có hai người rất dễ khiến Hùng mất bình tĩnh và có hành vi xô xát. Hãy luôn giữ sự an toàn cho bản thân trước tiên.",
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
        story: "Hành vi nhận quà (dù với ý định gì) khiến lời làm chứng của Linh sau này bị giảm độ tin cậy. Hùng có thể vu khống ngược lại Linh đã nhận đồ của cậu ta.",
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
            { text: "👉 Hoảng loạn bật khóc và van xin Hùng đừng gửi hình ảnh đó.", nextScene: "linh_5_1_sai_a" },
            { text: "👉 Tức giận lao tới giật điện thoại của Hùng để tự xóa.", nextScene: "linh_5_1_sai_b" },
            { text: "👉 Cố gắng điềm tĩnh lùi lại: 'Ảnh đó là cắt ghép. Cậu đang vi phạm quy định nhà trường, hãy cất máy đi'.", nextScene: "linh_5_2" }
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
        story: "Sự hoảng loạn của Linh cho thấy trò uy hiếp đã thành công. Hùng sẽ tiếp tục dùng bức ảnh giả này để khống chế Linh làm bài tập thay cậu ta.",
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
            { text: "👉 Sợ bức ảnh bị phát tán nên nói dối: 'Dạ em đi ngang qua không nhìn rõ sự việc ạ'.", nextScene: "linh_5_2_sai_a" },
            { text: "👉 Né tránh trách nhiệm: 'Cô hỏi các bạn khác đi ạ, em không muốn liên quan'.", nextScene: "linh_5_2_sai_b" },
            { text: "👉 Trình bày trung thực: 'Dạ có ạ. Và hôm qua Hùng đã đưa ảnh ghép đe dọa em nếu em báo cô. Xin cô giúp đỡ em'.", nextScene: "linh_5_3" }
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
            { text: "👉 Uất ức khóc lóc lớn tiếng ngay trong phòng giáo viên.", nextScene: "linh_5_3_sai_a" },
            { text: "👉 Mắng Hùng: 'Cậu ăn nói thiếu trung thực vừa thôi, cô giáo hãy phạt cậu ta đi!'.", nextScene: "linh_5_3_sai_b" },
            { text: "👉 Điềm đạm gợi ý: 'Thưa cô, ở nhà xe hôm qua có camera giám sát, và nếu cô yêu cầu, bạn Hùng có thể mở thư mục ảnh trong điện thoại ra đối chứng ạ'.", nextScene: "linh_5_thanh_cong" }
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
            { text: "👉 Báo ngay với Cô giáo dù chưa có chứng cứ rõ ràng về việc phân công.", nextScene: "linh_6_sai_a" },
            { text: "👉 Lén sửa lại file bài tập chung để xóa tên My cho bõ tức.", nextScene: "linh_6_sai_b" },
            { text: "👉 Nhắn tin vào nhóm: 'My ơi, khối lượng công việc này là quá sức với một người. Chúng ta nên chia lại cho đồng đều'.", nextScene: "linh_6_1" }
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
            { text: "👉 Tranh cãi qua lại gay gắt với My trong nhóm chat.", nextScene: "linh_6_1_sai_a" },
            { text: "👉 Cảm thấy không thể thay đổi được, đành im lặng chấp nhận.", nextScene: "linh_6_1_sai_b" },
            { text: "👉 Chụp lại tin nhắn nhóm, hỗ trợ Mai hoàn thành bài trên nền tảng Google Docs để lưu lại lịch sử làm việc.", nextScene: "linh_6_2" }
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
            { text: "👉 Đứng phắt dậy ngắt lời và lớn tiếng phản đối.", nextScene: "linh_6_2_sai_a" },
            { text: "👉 Rụt rè không dám nói gì vì sợ làm hỏng buổi báo cáo.", nextScene: "linh_6_2_sai_b" },
            { text: "👉 Giơ tay xin phép Cô: 'Thưa Cô, em xin phép được chiếu bảng lịch sử làm việc trên Google Docs để Cô đánh giá quá trình đóng góp của từng thành viên ạ'.", nextScene: "linh_6_3" }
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
            { text: "👉 Mỉa mai My trước mặt cả lớp để bạn ấy phải xấu hổ.", nextScene: "linh_6_3_sai_a" },
            { text: "👉 Lúng túng đồng tình với My để mau kết thúc.", nextScene: "linh_6_3_sai_b" },
            { text: "👉 Trình bày với Cô giáo: 'Dạ đây là dữ liệu khách quan từ hệ thống, em gửi cô xem xét để có đánh giá công bằng nhất cho bài tập nhóm ạ'.", nextScene: "linh_6_thanh_cong" }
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
            { text: "👉 Đề xuất hình thức phạt nặng: Ai vi phạm nội quy nhiều lần lập tức bị đuổi học.", nextScene: "linh_7_sai_a" },
            { text: "👉 Làm một chuyên mục bêu tên những bạn hay vi phạm trên bảng tin trường.", nextScene: "linh_7_sai_b" },
            { text: "👉 Đề xuất lập 'Hòm thư chia sẻ trực tuyến' được bảo mật thông tin, do Ban Giám Hiệu và chuyên viên tâm lý trực tiếp quản lý.", nextScene: "linh_7_1" }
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
            { text: "👉 Nản chí, đề nghị Thầy cô đóng luôn hệ thống vì có quá nhiều tin nhắn rác.", nextScene: "linh_7_1_sai_a" },
            { text: "👉 Đăng bài chỉ trích gay gắt trên fanpage trường về những bạn gửi tin nhắn đùa cợt.", nextScene: "linh_7_1_sai_b" },
            { text: "👉 Đề xuất Thầy IT cấu hình hệ thống: Chỉ nhận báo cáo từ tài khoản email của trường cung cấp, đảm bảo xác thực nhưng vẫn giữ bảo mật danh tính người gửi.", nextScene: "linh_7_2" }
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
            { text: "👉 Đăng nội dung tin nhắn lên nhóm chung của trường để cảnh báo mọi người.", nextScene: "linh_7_2_sai_a" },
            { text: "👉 Bỏ qua tin nhắn vì nghĩ rằng việc ở ngoài trường không thuộc trách nhiệm của mình.", nextScene: "linh_7_2_sai_b" },
            { text: "👉 Chuyển tiếp ngay thông tin này cho Ban Giám Hiệu để nhà trường liên hệ chính quyền địa phương có phương án đảm bảo an ninh.", nextScene: "linh_7_3" }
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
            { text: "👉 Lo lắng nên xóa hệ thống Hòm thư để không liên lụy đến trường.", nextScene: "linh_7_3_sai_a" },
            { text: "👉 Tự ý phản bác lại nhóm học sinh đó bằng tài khoản cá nhân trên mạng.", nextScene: "linh_7_3_sai_b" },
            { text: "👉 Bàn giao các dữ liệu đe dọa mới phát sinh trên hệ thống cho Thầy Hiệu trưởng để cung cấp cho cơ quan công an xử lý.", nextScene: "linh_7_thanh_cong" }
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