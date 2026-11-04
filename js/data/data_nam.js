// ==========================================
// TUYẾN 4: NAM - NGƯỜI CHỨNG KIẾN NAM (CẤU TRÚC 7 MÀN ĐA TẦNG - 6 MINI-GAMES ĐỘC QUYỀN)
// Phiên bản chuẩn hóa Tâm lý Sư phạm THCS | Tối ưu 60 FPS | 5 Biểu cảm
// ==========================================
const DATA_NAM = {
    // ------------------------------------------
    // MÀN 1: GÓC KHUẤT NHÀ VỆ SINH
    // ------------------------------------------
    "nam_man_1": {
        charName: "NAM (Cảnh 1: Góc Khuất)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "worried",
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Giờ ra chơi, nhà vệ sinh nam vắng vẻ. Bạn bước vào và khựng lại khi thấy ba học sinh lớp trên đang khóa trái nửa cánh cửa, dồn một bạn khối dưới vào góc. Một đứa đang dội nước bồn cầu lên người nạn nhân, trong khi hai đứa khác cợt nhả quay phim bằng điện thoại.",
        choices: [
            { text: "👉 Lập tức xông vào can ngăn: 'Tụi mày làm cái trò gì đấy? Thả nó ra ngay!'.", nextScene: "nam_1_sai_a" },
            { text: "👉 Cúi gầm mặt, giả vờ đi vệ sinh rồi lặng lẽ bước ra ngoài coi như không thấy.", nextScene: "nam_1_sai_b" },
            { text: "👉 Lùi lại ra hành lang, đập mạnh vào cánh cửa và hô to: 'Thầy Giám thị đang đi kiểm tra!'.", nextScene: "nam_1_1" }
        ]
    },
    "nam_1_sai_a": {
        charName: "NAM (Cảnh 1: Phản ứng bộc phát)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - NGUY CƠ BỊ TẤN CÔNG CHUNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_1.webp",
        story: "Sự trượng nghĩa của bạn rất đáng quý, nhưng đối đầu trực diện một mình với ba kẻ hung hãn trong không gian hẹp là quá nguy hiểm. Hãy nghĩ đến việc tìm kiếm sự trợ giúp thay vì tự biến mình thành mục tiêu tiếp theo.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_1", isUndo: true }]
    },
    "nam_1_sai_b": {
        charName: "NAM (Cảnh 1: Sự cam chịu)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry", 
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - BỎ LỠ CƠ HỘI BẢO VỆ BẠN HỌC",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_3_Scene_1.webp",
        story: "Rời đi trong im lặng giúp bạn an toàn tạm thời, nhưng nạn nhân sẽ tiếp tục chịu đựng và đoạn clip xấu sẽ bị phát tán. Sự im lặng của bạn vô tình tạo điều kiện cho hành vi bắt nạt tiếp diễn.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_1", isUndo: true }]
    },

    "nam_1_1": {
        charName: "NAM (Cảnh 1.1: Hiện Trường)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Tiếng hô 'Giám thị' làm bọn chúng giật mình, vội vã cất điện thoại. Nạn nhân ngồi sụp ở góc tường, ướt sũng và hoảng sợ. Hùng - kẻ cầm đầu ngoái lại, phát hiện ra không có thầy cô nào cả. Hắn bực tức bước tới chỗ bạn.",
        choices: [
            { text: "👉 Rút điện thoại ra dọa: 'Tao quay clip lại hết rồi, liệu hồn mà cút đi'.", nextScene: "nam_1_1_sai_a" },
            { text: "👉 Căng thẳng quá, bạn vội vàng quay lưng bỏ chạy thật nhanh về lớp.", nextScene: "nam_1_1_sai_b" },
            { text: "👉 Lùi dần về phía cửa, vừa đi vừa nói to: 'Các cậu dừng lại đi, tôi đang gọi thầy Giám thị tới đây'.", nextScene: "nam_1_2" }
        ]
    },
    "nam_1_1_sai_a": {
        charName: "NAM (Cảnh 1.1: Đe dọa suông)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - KÍCH ĐỘNG ĐỐI PHƯƠNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_3.webp",
        story: "Lời đe dọa không có thật chỉ khiến đối phương thêm bực tức. Chúng có thể lao tới giật điện thoại của bạn, dẫn đến hư hỏng tài sản và xô xát không đáng có.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_1_1", isUndo: true }]
    },
    "nam_1_1_sai_b": {
        charName: "NAM (Cảnh 1.1: Bỏ dở sự việc)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRỌN VẸN - NẠN NHÂN VẪN GẶP NGUY",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_3_Scene_1.webp",
        story: "Bỏ chạy giúp bạn tránh rắc rối, nhưng bạn học kia lại bị bỏ mặc trong hoảng loạn. Hãy tìm cách thông báo cho người lớn để xử lý triệt để tình huống.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_1_1", isUndo: true }]
    },

    // 🌟 [MINI-GAME 1: STEALTH - RÚT LUI BÁO CÁO] 🌟
    "nam_1_2": {
        charName: "NAM (Cảnh 1.2: Rút Lui Khéo Léo)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Thấy bạn quả quyết, nhóm Hùng chùn bước và định quay lại đe dọa nạn nhân: 'Mày mà khai ra thì biết tay tao'. Bạn cần nhanh chóng rời khỏi khu vực này để đi gọi Giám thị mà không làm chúng chú ý thêm.",
        
        minigame: {
            type: "stealth",
            duration: 8,
            title: "RÚT LUI BÁO CÁO",
            description: "Nhấn GIỮ để di chuyển nhẹ nhàng ra ngoài. NHƯNG khi hệ thống nháy ĐỎ (Hùng nhìn sang), phải lập tức BUÔNG TAY RA NGAY kẻo bị giữ lại!",
            successScene: "nam_1_3",
            failScene: "nam_1_2_sai_a"
        },

        choices: [
            { text: "👉 Nổi nóng quay lại ném đồ đạc để cảnh cáo Hùng.", nextScene: "nam_1_2_sai_a" },
            { text: "👉 Thành công thoát ra, chạy thẳng tới phòng Đoàn trường báo cáo.", nextScene: "nam_1_3" }
        ]
    },
    "nam_1_2_sai_a": {
        charName: "NAM (Cảnh 1.2: Kích động bạo lực)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY XÔ XÁT KHÔNG CẦN THIẾT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_3.webp",
        story: "Hành động khiêu khích biến bạn từ người đi can ngăn thành người tham gia ẩu đả. Nhà trường rất khó bênh vực hành vi dùng bạo lực để phản đối bạo lực.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_1_2", isUndo: true }]
    },

    "nam_1_3": {
        charName: "NAM (Cảnh 1.3: Làm Rõ Sự Việc)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Tại văn phòng Đoàn, Hùng bị gọi lên đối chất. Hắn tỏ vẻ ngây thơ: 'Thầy ơi em thề em chỉ trêu bạn ấy xíu thôi, tự nhiên bạn Nam báo cáo sai sự thật'. Thầy giáo nghiêm mặt nhìn Nam: 'Sự việc rất nghiêm trọng, em có thông tin nào để làm rõ không?'.",
        choices: [
            { text: "👉 Lớn tiếng cãi tay đôi với Hùng ngay trước mặt thầy giáo.", nextScene: "nam_1_3_sai_a" },
            { text: "👉 Bình tĩnh trình bày: 'Thầy có thể kiểm tra camera hành lang để xem ai đã bước vào, và mời bạn học sinh kia lên đây để làm rõ ạ'.", nextScene: "nam_1_thanh_cong" }
        ]
    },
    "nam_1_3_sai_a": {
        charName: "NAM (Cảnh 1.3: Mất bình tĩnh)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ẢNH HƯỞNG ĐẾN QUÁ TRÌNH XÁC MINH",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_3_Scene_1.webp",
        story: "Việc cãi vã không cung cấp được thông tin khách quan. Thầy cô cần sự bình tĩnh và những bằng chứng cụ thể để có thể xử lý công bằng.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_1_3", isUndo: true }]
    },
    "nam_1_thanh_cong": {
        charName: "NAM (Kết Quả Màn 1)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "victory", 
        bgTheme: "border-amber-500/80 bg-blue-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ LÊN TIẾNG KỊP THỜI",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_3_Scene_2.webp",
        story: "Sự gợi ý của Nam giúp thầy Giám thị làm việc trực tiếp với nạn nhân. Camera hành lang xác nhận thời gian nhóm Hùng xuất hiện. Sự việc được xử lý nghiêm khắc, nạn nhân được bảo vệ an toàn. Hành động báo cáo của bạn là rất dũng cảm!",
        choices: [{ text: "➔ Chuyển sang Màn 2: Nhóm Bạn Khó Khăn", nextScene: "nam_man_2" }]
    },

    // ------------------------------------------
    // MÀN 2: LÔI KÉO VÀO HỘI ANH EM
    // ------------------------------------------
    "nam_man_2": {
        charName: "NAM (Cảnh 2: Áp Lực Đám Đông)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Một số bạn thân trong đội bóng rủ rê Nam: 'Chiều nay đi dằn mặt thằng Minh lớp bên, nó dám ăn nói hỗn với bọn này. Cậu đi cùng đứng vòng ngoài canh chừng thôi, cho có đội hình là được'.",
        choices: [
            { text: "👉 Cả nể nên đồng ý đi theo nhưng tự hứa sẽ không đánh ai.", nextScene: "nam_2_sai_a" },
            { text: "👉 Hào hứng nhận lời để chứng tỏ bản thân với nhóm.", nextScene: "nam_2_sai_c" },
            { text: "👉 Từ chối thẳng thắn: 'Việc này sai rồi, tớ không muốn liên quan đến các vụ xô xát'.", nextScene: "nam_2_1" }
        ]
    },
    "nam_2_sai_a": {
        charName: "NAM (Cảnh 2: Thiếu cảnh giác pháp lý)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "TIỀM ẨN RỦI RO - VI PHẠM KỶ LUẬT CHUNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_3.webp",
        story: "Bạn nghĩ mình không đánh là vô tội? Hành vi 'đứng canh chừng' và 'tạo đội hình' vẫn được xem là đồng lõa, cổ vũ bạo lực. Bạn sẽ bị liên lụy và kỷ luật cùng nhóm.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_2", isUndo: true }]
    },
    "nam_2_sai_c": {
        charName: "NAM (Cảnh 2: Sai lầm đáng tiếc)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - THAM GIA HÀNH VI SAI TRÁI",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_3.webp",
        story: "Sự bốc đồng đã biến bạn thành một người tham gia bạo lực. Hậu quả của các vụ ẩu đả có thể rất nghiêm trọng đối với sức khỏe của người khác và học bạ của bạn.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_2", isUndo: true }]
    },

    // 🌟 [MINI-GAME 2: SHIELD - TỪ CHỐI KHÉO LÉO] 🌟
    "nam_2_1": {
        charName: "NAM (Cảnh 2.1: Đối Diện Căng Thẳng)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Lời từ chối khiến nhóm bạn bực bội. Chúng bắt đầu vây quanh và dùng những lời lẽ khích tướng: 'Tưởng thế nào, hóa ra là nhát gan!', 'Đồ không biết nể mặt anh em!'.",
        
        minigame: {
            type: "shield",
            duration: 8,
            target: 5,
            title: "GIỮ VỮNG LẬP TRƯỜNG",
            description: "Nhóm bạn đang buông lời khích tướng từ 3 hướng [TRÁI - GIỮA - PHẢI]. Phản xạ bấm ngay vào hướng có báo động đỏ để gạt bỏ những lời nói này, không bị kích động!",
            successScene: "nam_2_thanh_cong",
            failScene: "nam_2_sai_c"
        },

        choices: [
            { text: "👉 Bực tức lao vào xô xát với nhóm bạn để chứng tỏ mình không nhát.", nextScene: "nam_2_sai_c" },
            { text: "👉 Im lặng lùi dần về phía có đông người và thầy cô.", nextScene: "nam_2_2" },
            { text: "👉 Bình tĩnh lách qua, nói: 'Tớ có việc bận rồi, các cậu giải quyết mâu thuẫn bằng cách khác đi'.", nextScene: "nam_2_thanh_cong" }
        ]
    },
    "nam_2_2": {
        charName: "NAM (Cảnh 2.2: Rời Hiện Trường)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Bạn chủ động lùi về khu vực nhà xe đông học sinh, nhưng nhóm kia vẫn đi theo và tiếp tục dùng lời lẽ gây sức ép.",
        choices: [
            { text: "👉 Cuối cùng đành nhượng bộ và đồng ý đi theo cho xong chuyện.", nextScene: "nam_2_sai_a" },
            { text: "👉 Lớn tiếng nhờ thầy giám thị khu vực can thiệp: 'Thầy ơi, các bạn đang ép em tham gia việc không đúng ạ'.", nextScene: "nam_2_thanh_cong" }
        ]
    },
    "nam_2_thanh_cong": {
        charName: "NAM (Kết Quả Màn 2)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "victory", 
        bgTheme: "border-amber-500/80 bg-blue-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - LẬP TRƯỜNG VỮNG VÀNG",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_3_Scene_4.webp",
        story: "Nhờ sự kiên định và kỹ năng từ chối áp lực đám đông, bạn không những bảo vệ được bản thân mà còn ngăn chặn được một cuộc xô xát. Nhóm bạn dần hiểu ra và từ bỏ ý định xấu. Sự dũng cảm đôi khi là biết nói 'Không' đúng lúc.",
        choices: [{ text: "➔ Chuyển sang Màn 3: Bạo Lực Mạng", nextScene: "nam_man_3" }]
    },

    // ------------------------------------------
    // MÀN 3: BẠO LỰC MẠNG VÀ TIN ĐỒN
    // ------------------------------------------
    "nam_man_3": {
        charName: "NAM (Cảnh 3: Nhóm Chat Tiêu Cực)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Tối hôm đó, trong nhóm chat của lớp, vài bạn nam liên tục chế ảnh và mang hoàn cảnh gia đình của Khang ra làm trò cười. Chúng liên tục tag tên Nam: 'Vào bình luận cho vui đi Nam ơi'.",
        choices: [
            { text: "👉 Thấy không liên quan đến mình nên lờ đi và tắt mạng đi ngủ.", nextScene: "nam_3_sai_c" },
            { text: "👉 Tức giận nhắn lại: 'Các cậu vô duyên vừa thôi, lôi gia đình người khác ra đùa không thấy quá đáng à?'.", nextScene: "nam_3_1" },
            { text: "👉 Bấm thả biểu tượng cười cho có lệ để không bị chú ý rồi lờ đi.", nextScene: "nam_3_sai_a" }
        ]
    },
    "nam_3_sai_c": {
        charName: "NAM (Cảnh 3: Sự thờ ơ)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry", 
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - NẠN NHÂN VẪN CHỊU TỔN THƯƠNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_3_Scene_5.webp",
        story: "Sự im lặng của bạn tạo điều kiện cho hành vi trêu chọc tiếp diễn. Khang phải chịu đựng áp lực tâm lý lớn khi thấy không ai đứng ra bảo vệ mình.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_3", isUndo: true }]
    },
    " hùa theo": {
        charName: "NAM (Cảnh 3: Vô tình tiếp tay)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - ỦNG HỘ HÀNH VI SAI TRÁI",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_5.webp",
        story: "Một biểu cảm tương tác, dù vô tình, cũng là sự cổ vũ cho hành vi bạo lực mạng. Điều này khiến Khang cảm thấy tổn thương sâu sắc hơn.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_3", isUndo: true }]
    },

    // 🌟 [MINI-GAME 3: BALANCE - LÁI TÂM LÝ ĐÁM ĐÔNG VỀ LÝ TRÍ] 🌟
    "nam_3_1": {
        charName: "NAM (Cảnh 3.1: Phản Ứng Dữ Dội)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Lời nhắn của bạn khiến nhóm bạn kia chuyển hướng công kích sang bạn: 'Nam làm người tốt trên mạng à?', 'Ngày mai lên lớp cẩn thận đó'. Môi trường nhóm chat đang rất độc hại.",
        
        minigame: {
            type: "balance",
            duration: 6,
            title: "CẢN LÀN SÓNG TIÊU CỰC",
            description: "Nhóm chat đang bị kích động trượt thẳng về BẠO LỰC (Đỏ). Bấm nhấp thật nhanh vào nút 'LÁI VỀ LÝ TRÍ' để giữ kim luôn trong vùng Xanh suốt 6 giây!",
            successScene: "nam_3_2",
            failScene: "nam_3_1_sai_a"
        },

        choices: [
            { text: "👉 Chụp màn hình đoạn chat, gửi cho giáo viên chủ nhiệm để nhờ cô can thiệp và nhắc nhở.", nextScene: "nam_3_2" },
            { text: "👉 Bực tức chửi tay đôi liên tục với cả nhóm để bảo vệ Khang.", nextScene: "nam_3_1_sai_a" }
        ]
    },
    "nam_3_1_sai_a": {
        charName: "NAM (Cảnh 3.1: Cuộc chiến bàn phím)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - LÀM MÂU THUẪN LEO THANG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_5.webp",
        story: "Tranh cãi trực diện trên mạng xã hội hiếm khi giải quyết được vấn đề mà còn khiến bạn vi phạm quy tắc ứng xử, bị lôi cuốn vào những cuộc cãi vã không hồi kết.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_3_1", isUndo: true }]
    },

    "nam_3_2": {
        charName: "NAM (Cảnh 3.2: Ứng Phó Tin Đồn)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Giáo viên chủ nhiệm đã nhắc nhở nhóm bạn kia. Tuy nhiên, một số người vì bực tức đã lập tài khoản giả mạo tên Nam, đăng những bài viết bôi nhọ nhà trường để đổ lỗi cho Nam.",
        choices: [
            { text: "👉 Đăng bài đính chính trên trang cá nhân kèm thông tin xác nhận từ giáo viên chủ nhiệm.", nextScene: "nam_3_thanh_cong" },
            { text: "👉 Sợ hãi tạm khóa tài khoản và giữ im lặng hoàn toàn.", nextScene: "nam_3_2_sai_a" }
        ]
    },
    "nam_3_2_sai_a": {
        charName: "NAM (Cảnh 3.2: Che giấu sự thật)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - TẠO SỰ HIỂU LẦM TỪ NGƯỜI KHÁC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_6.webp",
        story: "Việc im lặng và trốn tránh khi bị giả mạo thông tin dễ khiến mọi người tin vào tin đồn. Hãy lên tiếng rõ ràng với sự hỗ trợ của giáo viên.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_3_2", isUndo: true }]
    },
    "nam_3_thanh_cong": {
        charName: "NAM (Kết Quả Màn 3)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "victory", 
        bgTheme: "border-amber-500/80 bg-blue-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ MINH BẠCH BẢO VỆ CHÍNH MÌNH",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_3_Scene_6.webp",
        story: "Sự đính chính kịp thời và minh bạch giúp các bạn học sinh và thầy cô hiểu rõ sự thật. Nhà trường đã xử lý nghiêm các cá nhân giả mạo thông tin. Sự bình tĩnh đối phó với khủng hoảng mạng của bạn rất đáng khen!",
        choices: [{ text: "➔ Chuyển sang Màn 4: Đồng Tiền Nhơ Bẩn", nextScene: "nam_man_4" }]
    },

    // ------------------------------------------
    // MÀN 4: ĐỒNG TIỀN ĐE DỌA
    // ------------------------------------------
    "nam_man_4": {
        charName: "NAM (Cảnh 4: Sự Việc Ở Căng Tin)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Nam tình cờ thấy Tuấn đang rụt rè đưa tiền cho một nhóm học sinh lớp trên. Tuấn sau đó thú nhận bị nhóm này ép nộp tiền hàng tuần, nếu không sẽ bị làm phiền trên đường về.",
        choices: [
            { text: "👉 Trách móc Tuấn là tại sao lại dễ dàng đưa tiền như vậy.", nextScene: "nam_4_sai_a" },
            { text: "👉 Đưa cho Tuấn vay tiền để nộp tạm cho qua chuyện.", nextScene: "nam_4_sai_b" },
            { text: "👉 Khuyên Tuấn: 'Cậu đưa tiền không giải quyết được đâu. Tan học tớ sẽ đi cùng cậu và báo cáo việc này'.", nextScene: "nam_4_1" }
        ]
    },
    "nam_4_sai_a": {
        charName: "NAM (Cảnh 4: Phán xét nạn nhân)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA TẾ NHỊ - GÂY THÊM ÁP LỰC CHO BẠN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_7.webp",
        story: "Tuấn đang rất sợ hãi. Sự trách móc của bạn sẽ làm Tuấn mất đi chỗ dựa tinh thần và ngày càng thu mình lại.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_4", isUndo: true }]
    },
    "nam_4_sai_b": {
        charName: "NAM (Cảnh 4: Thỏa hiệp sai cách)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - KHUYẾN KHÍCH HÀNH VI TỐNG TIỀN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_3_Scene_8.webp",
        story: "Việc nộp tiền giúp giải quyết tạm thời nhưng kẻ bắt nạt sẽ tiếp tục tống tiền với mức cao hơn. Cần giải pháp từ nhà trường và gia đình.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_4", isUndo: true }]
    },

    // 🌟 [MINI-GAME 4: STEALTH - GỬI ĐỊNH VỊ BÍ MẬT] 🌟
    "nam_4_1": {
        charName: "NAM (Cảnh 4.1: Chặn Đường)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Tan học, nhóm kia đã chặn đầu Nam và Tuấn ở đoạn đường vắng. Nam cần nhanh chóng thông báo vị trí của mình cho đội cờ đỏ hoặc bảo vệ đang đi tuần gần đó mà không làm chúng phát hiện.",
        
        minigame: {
            type: "stealth",
            duration: 7,
            title: "GỬI ĐỊNH VỊ KHẨN CẤP",
            description: "Nhấn GIỮ để lén soạn tin nhắn định vị. NHƯNG khi tên đại ca ngó sang (hệ thống nháy ĐỎ), lập tức BUÔNG TAY RA NGAY kẻo bị phát hiện!",
            successScene: "nam_4_2",
            failScene: "nam_4_1_sai_a"
        },

        choices: [
            { text: "👉 Kéo Tuấn rồ ga xe đạp định tông vào đám chặn đường để chạy thoát.", nextScene: "nam_4_1_sai_a" },
            { text: "👉 Bí mật nhắn tin định vị và kéo dài thời gian: 'Các anh ép buộc bạn em như vậy, em sẽ báo nhà trường'.", nextScene: "nam_4_2" }
        ]
    },
    "nam_4_1_sai_a": {
        charName: "NAM (Cảnh 4.1: Hành động nguy hiểm)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "NGUY HIỂM - NGUY CƠ TAI NẠN CAO",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_8.webp",
        story: "Hành động lao xe vào người khác rất dễ gây thương tích cho cả hai bên và khiến tình huống trở thành ẩu đả nghiêm trọng.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_4_1", isUndo: true }]
    },

    "nam_4_2": {
        charName: "NAM (Cảnh 4.2: Chờ Đợi Cứu Viện)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Nhóm kia vẫn đang cố gắng ép Tuấn giao tiền. Rất may, tốp cờ đỏ đã nhận được tin nhắn và đang đạp xe tới gần.",
        choices: [
            { text: "👉 Im lặng không dám phản ứng thêm vì sợ chúng manh động.", nextScene: "nam_4_2_sai_a" },
            { text: "👉 Lớn tiếng vẫy tay: 'Các bạn cờ đỏ ơi, qua đây giúp tụi mình với!'.", nextScene: "nam_4_thanh_cong" }
        ]
    },
    "nam_4_2_sai_a": {
        charName: "NAM (Cảnh 4.2: Thiếu quyết đoán)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ĐÁNH MẤT CƠ HỘI ĐƯỢC GIÚP ĐỠ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_3_Scene_7.webp",
        story: "Khi người hỗ trợ đã ở gần, sự im lặng của bạn sẽ khiến họ không nhận biết được tình huống khẩn cấp đang xảy ra.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_4_2", isUndo: true }]
    },
    "nam_4_thanh_cong": {
        charName: "NAM (Kết Quả Màn 4)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "victory", 
        bgTheme: "border-amber-500/80 bg-blue-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - SỰ BÌNH TĨNH VÀ KỸ NĂNG",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_3_Scene_8.webp",
        story: "Nhờ tín hiệu định vị và tiếng gọi kịp thời, tốp cờ đỏ đã lập tức can thiệp và báo giám thị. Nhóm tống tiền bị xử lý nghiêm khắc. Bạn đã hỗ trợ Tuấn thoát khỏi nỗi sợ hãi bằng một giải pháp thông minh và an toàn!",
        choices: [{ text: "➔ Chuyển sang Màn 5: Lời Cám Dỗ", nextScene: "nam_man_5" }]
    },

    // ------------------------------------------
    // MÀN 5: ÁP LỰC GIA NHẬP NHÓM BẠN XẤU
    // ------------------------------------------
    "nam_man_5": {
        charName: "NAM (Cảnh 5: Cái Bẫy Của Định Kiến)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Một nhóm nam sinh hay bày trò chọc phá trong trường muốn kéo Nam vào nhóm. Họ đưa ra yêu cầu: 'Cậu muốn chơi cùng thì phải giấu cặp của bạn mọt sách lớp bên cạnh đi để chứng tỏ sự lém lỉnh'.",
        choices: [
            { text: "👉 Làm theo yêu cầu vì sợ bị nhóm này tẩy chay.", nextScene: "nam_5_sai_a" },
            { text: "👉 Đồng ý giả vờ, bảo nhóm kia đi chỗ khác rồi dắt bạn học sinh kia đi.", nextScene: "nam_5_sai_c" },
            { text: "👉 Từ chối rõ ràng: 'Việc giấu đồ đạc người khác không phải là trò đùa vui, tớ không làm đâu'.", nextScene: "nam_5_1" }
        ]
    },
    "nam_5_sai_a": {
        charName: "NAM (Cảnh 5: Bắt nạt theo đám đông)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - TRỞ THÀNH NGƯỜI BẮT NẠT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_9.webp",
        story: "Dưới áp lực bạn bè, việc làm tổn thương người khác khiến bạn đánh mất giá trị bản thân và trực tiếp vi phạm nội quy trường học.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_5", isUndo: true }]
    },
    "nam_5_sai_c": {
        charName: "NAM (Cảnh 5: Xử lý nửa vời)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - TRỐN TRÁNH VẤN ĐỀ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_3_Scene_9.webp",
        story: "Sự việc sẽ không được giải quyết nếu bạn chỉ nói dối để hoãn binh. Nhóm bạn kia sẽ tức giận và tiếp tục chọc phá người khác.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_5", isUndo: true }]
    },

    "nam_5_1": {
        charName: "NAM (Cảnh 5.1: Đối Mặt Tin Đồn)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Nhóm đó bắt đầu chế giễu Nam là 'yếu đuối', 'nhát cáy' và kêu gọi tẩy chay Nam khỏi các hoạt động thể thao của trường.",
        choices: [
            { text: "👉 Tìm nhóm đó xô xát để chứng minh mình không yếu đuối.", nextScene: "nam_5_1_sai_a" },
            { text: "👉 Bỏ qua tin đồn, vẫn duy trì sự tử tế và kết bạn với những người phù hợp.", nextScene: "nam_5_2" }
        ]
    },
    "nam_5_1_sai_a": {
        charName: "NAM (Cảnh 5.1: Xô xát chứng tỏ)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - MẮC BẪY ĐỊNH KIẾN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_9.webp",
        story: "Dùng bạo lực để phản bác tin đồn chỉ chứng minh bạn đang mất kiểm soát. Sự nam tính không nằm ở việc gây hấn với người khác.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_5_1", isUndo: true }]
    },

    // 🌟 [MINI-GAME 5: SHIELD - TỪ CHỐI NHỮNG LỜI KHIÊU KHÍCH] 🌟
    "nam_5_2": {
        charName: "NAM (Cảnh 5.2: Khẳng Định Giá Trị)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Thấy Nam vẫn bình thản kết bạn với học sinh lớp bên, nhóm bạn kia đến tận bàn và buông những lời mỉa mai, khích tướng để chọc tức Nam.",
        
        minigame: {
            type: "shield",
            duration: 8,
            target: 5,
            title: "BỎ QUA KHIÊU KHÍCH",
            description: "Họ đang dùng lời lẽ tiêu cực từ 3 hướng [TRÁI - GIỮA - PHẢI]. Phản xạ bấm ngay vào hướng báo động để bỏ ngoài tai những lời khiêu khích!",
            successScene: "nam_5_thanh_cong",
            failScene: "nam_5_2_sai_a"
        },

        choices: [
            { text: "👉 Nóng giận đập mạnh xuống bàn và cãi vã lớn tiếng.", nextScene: "nam_5_2_sai_a" },
            { text: "👉 Trả lời một cách chừng mực: 'Mỗi người có cách kết bạn riêng. Sự tôn trọng quan trọng hơn việc tỏ ra mạnh mẽ bằng cách chê bai người khác'.", nextScene: "nam_5_thanh_cong" }
        ]
    },
    "nam_5_2_sai_a": {
        charName: "NAM (Cảnh 5.2: Mất bình tĩnh)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY ỒN ÀO LỚP HỌC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_10.webp",
        story: "Sự ồn ào và cãi vã trong lớp học sẽ khiến giáo viên đánh giá thấp ý thức kỷ luật của cả hai bên.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_5_2", isUndo: true }]
    },
    "nam_5_thanh_cong": {
        charName: "NAM (Kết Quả Màn 5)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "victory", 
        bgTheme: "border-amber-500/80 bg-blue-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - LÝ TRÍ VÀ TRƯỞNG THÀNH",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_3_Scene_10.webp",
        story: "Sự điềm đạm và lập luận vững vàng của Nam đã khiến nhóm bạn cá biệt không thể tiếp tục bắt bẻ. Các bạn trong lớp cũng nhận ra giá trị của sự tử tế. Đôi khi, bản lĩnh lớn nhất là không bị cuốn vào vòng xoáy tiêu cực!",
        choices: [{ text: "➔ Chuyển sang Màn 6: Bạo Lực Thể Thao", nextScene: "nam_man_6" }]
    },

    // ------------------------------------------
    // MÀN 6: THỂ THAO CAO THƯỢNG (PHẢN ỨNG TRÊN SÂN CỎ)
    // ------------------------------------------
    "nam_man_6": {
        charName: "NAM (Cảnh 6: Trận Căng Thẳng)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Trận giao hữu bóng đá của trường, đội bạn đang dùng lối chơi xấu, liên tục đẩy ngã và kéo áo đồng đội của Nam, nhưng trọng tài học sinh lại chưa thổi phạt do bị khuất tầm nhìn.",
        choices: [
            { text: "👉 Trả đũa bằng cách cố tình gạt chân cầu thủ đội bạn khi trọng tài không để ý.", nextScene: "nam_6_sai_a" },
            { text: "👉 Bực tức đòi rời sân không tiếp tục thi đấu nữa.", nextScene: "nam_6_sai_b" },
            { text: "👉 Nhờ đội trưởng yêu cầu tạm dừng trận đấu và báo cáo với Ban tổ chức (Thầy Thể dục) về lối chơi xấu.", nextScene: "nam_6_1" }
        ]
    },
    "nam_6_sai_a": {
        charName: "NAM (Cảnh 6: Lối chơi phi thể thao)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - HÀNH VI CHƠI XẤU",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_11.webp",
        story: "Trả đũa trên sân là vi phạm nghiêm trọng tinh thần thể thao. Nam sẽ bị phạt thẻ và làm mất hình ảnh tốt đẹp của đội nhà.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_6", isUndo: true }]
    },
    "nam_6_sai_b": {
        charName: "NAM (Cảnh 6: Tự ý bỏ cuộc)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ĐÁNH MẤT TINH THẦN ĐỒNG ĐỘI",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_3_Scene_11.webp",
        story: "Việc bỏ thi đấu khiến đội bạn thiệt thòi quân số và cũng không vạch trần được sự bất công. Cần có cách giải quyết tuân thủ luật lệ hơn.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_6", isUndo: true }]
    },

    "nam_6_1": {
        charName: "NAM (Cảnh 6.1: Sự Khiêu Khích)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "normal",
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Thầy Thể dục đã nhắc nhở trọng tài quan sát kỹ hơn. Đội bạn có vẻ bực tức vì bị nhắc nhở nên cố tình khiêu khích Nam bằng lời nói: 'Đá bóng mà hở tí là báo giáo viên à?'.",
        choices: [
            { text: "👉 Tức giận định xô đẩy cầu thủ vừa khiêu khích.", nextScene: "nam_6_1_sai_a" },
            { text: "👉 Bỏ ngoài tai, động viên đồng đội tập trung chuyên môn.", nextScene: "nam_6_2" }
        ]
    },
    "nam_6_1_sai_a": {
        charName: "NAM (Cảnh 6.1: Dễ bị kích động)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - MẮC BẪY TÂM LÝ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_11.webp",
        story: "Nếu Nam mất bình tĩnh và xô xát, Nam sẽ là người bị trọng tài phạt thẻ. Việc kiểm soát cảm xúc trong thi đấu là vô cùng quan trọng.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_6_1", isUndo: true }]
    },

    // 🌟 [MINI-GAME 5: BALANCE - ĐIỀU HƯỚNG TINH THẦN] 🌟
    "nam_6_2": {
        charName: "NAM (Cảnh 6.2: Sức Mạnh Tập Thể)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Tuy nhiên, một số thành viên trong đội của Nam bắt đầu cảm thấy ức chế và muốn chơi rắn lại để dằn mặt đối thủ.",
        
        minigame: {
            type: "balance",
            duration: 6,
            title: "DUY TRÌ SỰ TẬP TRUNG",
            description: "Đồng đội đang sôi máu muốn đánh trả (Trượt về Đỏ). Nhấp liên tục nút 'LÁI VỀ LÝ TRÍ' để động viên cả đội tập trung vào trận đấu suốt 6 giây!",
            successScene: "nam_6_thanh_cong",
            failScene: "nam_6_sai_a"
        },

        choices: [
            { text: "👉 Nhắc nhở toàn đội giữ bình tĩnh, phối hợp đồng đội để tránh va chạm trực tiếp.", nextScene: "nam_6_thanh_cong" },
            { text: "👉 Hùa theo, khuyên các bạn cứ chơi thô bạo lại cho đội bạn biết tay.", nextScene: "nam_6_sai_a" }
        ]
    },
    "nam_6_thanh_cong": {
        charName: "NAM (Kết Quả Màn 6)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "victory", 
        bgTheme: "border-amber-500/80 bg-blue-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - CHIẾN THẮNG BẰNG THỰC LỰC",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_3_Scene_12.webp",
        story: "Sự bình tĩnh đã giúp đội của Nam triển khai lối chơi hiệu quả và giành chiến thắng chung cuộc. Đội bạn sau đó cũng bị thầy giáo phạt vì thái độ thi đấu không tốt. Nam đã chứng minh rằng bạo lực không bao giờ là cách để chiến thắng thể thao!",
        choices: [{ text: "➔ Chuyển sang Màn 7: Khởi xướng phong trào", nextScene: "nam_man_7" }]
    },

    // ------------------------------------------
    // MÀN 7: KHỞI XƯỚNG CHIẾN DỊCH HỌC ĐƯỜNG
    // ------------------------------------------
    "nam_man_7": {
        charName: "NAM (Cảnh 7: Chia Sẻ Thông Điệp)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Nam được giao nhiệm vụ đại diện học sinh chia sẻ trong buổi phát động 'Nói Không Với Bạo Lực Học Đường'. Trong lúc Nam trình bày, một nhóm học sinh phía dưới cố tình nói chuyện ồn ào và gấp máy bay giấy ném lên.",
        choices: [
            { text: "👉 Bỏ qua, cứ đọc bài viết đã chuẩn bị thật nhanh cho xong việc.", nextScene: "nam_7_sai_b" },
            { text: "👉 Ngừng lại, mời các bạn đó nêu ý kiến trực tiếp nếu có điều gì không đồng tình với phong trào.", nextScene: "nam_7_1" }
        ]
    },
    "nam_7_sai_b": {
        charName: "NAM (Cảnh 7: Phớt lờ hiệu quả)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - BÀI CHIA SẺ THIẾU TƯƠNG TÁC",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_3_Scene_13.webp",
        story: "Một buổi tuyên truyền một chiều sẽ không giải quyết được tâm lý chống đối của những bạn chưa hiểu chuyện. Cần có sự đối thoại cởi mở.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_man_7", isUndo: true }]
    },

    "nam_7_1": {
        charName: "NAM (Cảnh 7.1: Tranh Luận Lớp Học)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Một bạn nam đứng lên nói: 'Nói lý thuyết thì hay lắm. Nhưng đi học đôi khi cũng phải va chạm một chút thì mới trưởng thành được chứ, làm gì mà phải nghiêm trọng hóa lên?'.",
        choices: [
            { text: "👉 Chỉ trích gay gắt: 'Tư duy của bạn thật độc hại, bạn không hiểu gì về tổn thương cả'.", nextScene: "nam_7_1_sai_a" },
            { text: "👉 Bình tĩnh chia sẻ những cảm nhận về sự cô đơn, khủng hoảng tâm lý kéo dài từ góc nhìn của các nạn nhân đã từng bị bạo lực học đường.", nextScene: "nam_7_2" }
        ]
    },
    "nam_7_1_sai_a": {
        charName: "NAM (Cảnh 7.1: Phản ứng gay gắt)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY CĂNG THẲNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_13.webp",
        story: "Sử dụng từ ngữ phán xét cá nhân trong buổi thảo luận chung sẽ tạo ra tâm lý đối kháng. Chúng ta cần hướng tới việc chia sẻ để thay đổi nhận thức.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_7_1", isUndo: true }]
    },

    // 🌟 [MINI-GAME 6: DEBATE - LAN TỎA SỰ TÍCH CỰC] 🌟
    "nam_7_2": {
        charName: "NAM (Cảnh 7.2: Chạm Tới Nhận Thức)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "think", 
        sfx: "sfx_heartbeat",
        bgTheme: "border-amber-500/30 bg-slate-900/95",
        story: "Sau những câu chuyện Nam kể, cả hội trường im lặng lắng nghe. Nhưng bạn nam kia vẫn thắc mắc: 'Vậy những lúc mâu thuẫn thì phải làm sao nếu không được dùng sức mạnh?'.",
        
        minigame: {
            type: "debate",
            duration: 3.5,
            title: "GIẢI ĐÁP BẰNG SỰ THẤU HIỂU",
            description: "Hãy đưa ra lập luận tích cực! Có 3.5 giây phản xạ bấm ngay vào 'Câu trả lời đúng đắn' để giúp bạn ấy thay đổi suy nghĩ!",
            qteOptions: [
              { text: "YÊU CẦU BẢO VỆ MỜI BẠN ẤY RA NGOÀI", correct: false },
              { text: "HÃY DÙNG SỨC ẢNH HƯỞNG ĐỂ BẢO VỆ NGƯỜI YẾU THẾ HƠN", correct: true },
              { text: "MÂU THUẪN LÀ DO CÁC BẠN THÍCH GÂY CHUYỆN", correct: false }
            ],
            successScene: "nam_7_thanh_cong",
            failScene: "nam_7_2_sai_a"
        },

        choices: [
            { text: "👉 Bỏ qua câu hỏi và nhờ giáo viên mời bạn ấy ra ngoài vì làm mất thời gian.", nextScene: "nam_7_2_sai_a" },
            { text: "👉 Đáp lại chân thành: 'Sức mạnh thực sự là biết kiểm soát hành vi và dùng sự ảnh hưởng của mình để bảo vệ những bạn yếu thế hơn, tạo ra một môi trường an toàn cho tất cả'.", nextScene: "nam_7_thanh_cong" }
        ]
    },
    "nam_7_2_sai_a": {
        charName: "NAM (Cảnh 7.2: Từ chối giải đáp)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "angry", 
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - BỎ QUA CƠ HỘI GIÁO DỤC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_3_Scene_13.webp",
        story: "Từ chối trả lời thắc mắc làm giảm đi giá trị của buổi tuyên truyền. Hãy kiên nhẫn chia sẻ để giúp các bạn học sinh khác thực sự hiểu rõ thông điệp.",
        choices: [{ text: "↺ Phân tích lại tình huống", nextScene: "nam_7_2", isUndo: true }]
    },
    "nam_7_thanh_cong": {
        charName: "NAM (Kết Quả Màn 7)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_3.webp",
        charEmotion: "victory", 
        bgTheme: "border-amber-500/80 bg-blue-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG RỰC RỠ - SỰ ĐỒNG CẢM LAN TỎA",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_3_Scene_14.webp",
        story: "Câu trả lời đúng đắn và thái độ kiên định của Nam đã nhận được sự đồng tình lớn từ thầy cô và học sinh toàn trường. Những bạn hay gây gổ cũng bắt đầu nhận ra giá trị của sự tôn trọng. Nam đã trở thành một người truyền cảm hứng tích cực, đóng góp vào việc xây dựng một ngôi trường thân thiện và an toàn!",
        choices: [{ text: "🏆 KẾT THÚC CÂU CHUYỆN - TRỞ VỀ MENU", nextScene: "RESET_GAME", isUndo: true }]
    }
};