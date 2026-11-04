// ==========================================
// TUYẾN 1: MAI - NỮ NẠN NHÂN (CẤU TRÚC 7 MÀN ĐA TẦNG - 6 MINI-GAMES)
// Phiên bản chuẩn hóa Tâm lý Sư phạm THCS | Tối ưu 60 FPS | 5 Biểu cảm
// ==========================================
const DATA_MAI = {
    // ------------------------------------------
    // MÀN 1: BỨC ẢNH CHỤP LÉN TRONG GROUP LỚP
    // ------------------------------------------
    "mai_man_1": {
        charName: "MAI (Cảnh 1: Biến Cố Group Lớp)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "worried",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Tối thứ 7, điện thoại Mai rung liên tục. Mở nhóm chat của lớp, Mai sững sờ thấy một bức ảnh chụp lén mình lúc đang buồn bã bị cắt ghép trêu chọc kèm dòng chú thích thiếu tôn trọng. Nhiều bạn trong lớp đang thả biểu tượng cười và bình luận hùa theo.",
        choices: [
            { text: "👉 Nhắn tin ngay cho Cô GVCN trong lúc hoảng loạn mà chưa kịp lưu lại hình ảnh làm minh chứng.", nextScene: "mai_1_sai_a" },
            { text: "👉 Tức giận nhắn thẳng vào nhóm lời lẽ gay gắt để yêu cầu các bạn xóa ảnh ngay lập tức.", nextScene: "mai_1_sai_b" },
            { text: "👉 Hít thở sâu, khoan phản hồi vào nhóm. Chụp màn hình toàn bộ tin nhắn và hình ảnh để lưu lại bằng chứng.", nextScene: "mai_1_1" }
        ]
    },
    "mai_1_sai_a": {
        charName: "MAI (Cảnh 1: Chưa đủ cơ sở)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - THIẾU BẰNG CHỨNG XÁC MINH",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_1.webp",
        story: "Khi cô giáo vào kiểm tra thì Hùng đã kịp thu hồi bức ảnh. Vì Mai chưa lưu lại hình ảnh minh chứng nên cô giáo khó xử lý triệt để, đồng thời một số bạn lại nảy sinh tâm lý e dè, xa lánh Mai. Hãy nhớ lưu bằng chứng trước khi báo cáo nhé.",
        choices: [{ text: "↺ Suy ngẫm và thử lại Màn 1", nextScene: "mai_man_1", isUndo: true }]
    },
    "mai_1_sai_b": {
        charName: "MAI (Cảnh 1: Phản ứng nóng vội)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - DỄ BỊ LỢI DỤNG CẢM XÚC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_1.webp",
        story: "Khi mất bình tĩnh và dùng lời lẽ gay gắt, những tin nhắn đó lại bị Hùng chụp lại và cắt ghép theo hướng bất lợi cho Mai. Việc đôi co trực tiếp lúc đang nóng giận thường làm mâu thuẫn leo thang thay vì giải quyết được vấn đề.",
        choices: [{ text: "↺ Thử lại Màn 1", nextScene: "mai_man_1", isUndo: true }]
    },

    // [MINI-GAME 1: CLEANER - DẬP TẮT TIN ĐỒN TOXIC]
    "mai_1_1": {
        charName: "MAI (Cảnh 1.1: Trò Đùa Dai Dẳng)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Sau khi đã lưu lại ảnh chụp màn hình làm bằng chứng, Mai thấy Hùng vẫn tiếp tục gắn thẻ tên mình kèm những lời trêu chọc quá trớn. Một vài bạn khác cũng bắt đầu bình luận hùa theo.",
        
        minigame: {
            type: "cleaner",
            duration: 6,
            target: 7,
            title: "DẬP TẮT TIN ĐỒN",
            description: "Chạm phản xạ thật nhanh vào ít nhất 7 tin nhắn độc hại để Báo cáo/Ẩn thông báo trước khi chúng ảnh hưởng đến tâm lý!",
            successScene: "mai_1_2",
            failScene: "mai_1_1_sai_b"
        },

        choices: [
            { text: "👉 Đăng trạng thái lên trang cá nhân với lời lẽ trách móc nặng nề để đáp trả.", nextScene: "mai_1_1_sai_a" },
            { text: "👉 Tự rời khỏi nhóm lớp và chặn liên lạc với mọi người để không phải nhìn thấy tin nhắn nữa.", nextScene: "mai_1_1_sai_b" },
            { text: "👉 Nhắn tin riêng cho Lan (lớp phó học tập) và Cô chủ nhiệm kèm ảnh chụp màn hình để nhờ can thiệp.", nextScene: "mai_1_2" }
        ]
    },
    "mai_1_1_sai_a": {
        charName: "MAI (Cảnh 1.1: Trả đũa trên mạng)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - MÂU THUẪN LAN RỘNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_7.webp",
        story: "Việc đăng bài trách móc công khai vô tình khiến nhiều người hiểu lầm và kéo theo các cuộc tranh cãi không đáng có. Mạng xã hội không phải là nơi an toàn để giải quyết mâu thuẫn bằng cảm xúc nóng giận.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_1_1", isUndo: true }]
    },
    "mai_1_1_sai_b": {
        charName: "MAI (Cảnh 1.1: Thu mình né tránh)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - MẤT KẾT NỐI HỖ TRỢ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_1.webp",
        story: "Rời nhóm lớp giúp Mai tạm thời không thấy tin nhắn trêu chọc, nhưng lại làm Mai mất kết nối thông tin học tập và chưa ngăn chặn được hành vi sai trái. Tìm kiếm sự hỗ trợ từ thầy cô và bạn bè tin cậy sẽ giúp giải quyết tận gốc vấn đề.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_1_1", isUndo: true }]
    },

    "mai_1_2": {
        charName: "MAI (Cảnh 1.2: Kẻ Nặc Danh Lên Tiếng)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Nhờ Lan lên tiếng nhắc nhở và cô giáo can thiệp, các bình luận trong nhóm lớp đã dừng lại. Tuy nhiên hôm sau, trên trang Confession tự phát của học sinh xuất hiện một bài đăng ẩn danh bịa đặt thông tin không đúng sự thật về Mai.",
        choices: [
            { text: "👉 Dùng tài khoản cá nhân vào phần bình luận để tranh cãi với các tài khoản ẩn danh.", nextScene: "mai_1_2_sai_a" },
            { text: "👉 Chỉ bấm nút báo cáo trên mạng xã hội rồi im lặng tự chịu đựng một mình.", nextScene: "mai_1_2_sai_b" },
            { text: "👉 Chia sẻ sự việc với Bố Mẹ và cùng gia đình gửi toàn bộ bằng chứng lên Ban Giám Hiệu nhà trường.", nextScene: "mai_1_3" }
        ]
    },
    "mai_1_2_sai_a": {
        charName: "MAI (Cảnh 1.2: Tranh cãi vô ích)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - TĂNG TƯƠNG TÁC TIÊU CỰC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_7.webp",
        story: "Việc tự mình tranh luận dưới bài đăng ẩn danh càng thu hút sự hiếu kỳ và làm bài viết hiển thị nhiều hơn. Khi đối diện với thông tin vu khống trên mạng, sự can thiệp của gia đình và nhà trường luôn hiệu quả hơn việc tự đôi co.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_1_2", isUndo: true }]
    },
    "mai_1_2_sai_b": {
        charName: "MAI (Cảnh 1.2: Chờ đợi thụ động)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRIỆT ĐỂ - CẦN SỰ HỖ TRỢ TỪ NGƯỜI LỚN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_1.webp",
        story: "Hệ thống mạng xã hội thường mất nhiều thời gian để duyệt báo cáo tự động. Trong lúc đó, tin đồn vẫn gây ảnh hưởng tâm lý cho Mai. Đừng ngần ngại lên tiếng nhờ Bố Mẹ và Thầy Cô bảo vệ nhé.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_1_2", isUndo: true }]
    },

    "mai_1_3": {
        charName: "MAI (Cảnh 1.3: Vạch Trần Sự Thật)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Ban Giám Hiệu mời học sinh quản lý trang Confession lên làm việc. Bạn này trình bày rằng bài viết được gửi qua biểu mẫu ẩn danh nên không rõ người gửi. Thầy Hiệu trưởng quay sang hỏi ý kiến của Mai và gia đình.",
        choices: [
            { text: "👉 Cảm thấy nản lòng và xin bố mẹ cho nghỉ học vài ngày để né tránh.", nextScene: "mai_1_3_sai_a" },
            { text: "👉 Nóng vội kết tội ngay một bạn trong lớp khi chưa đưa ra dữ liệu đối chứng.", nextScene: "mai_1_3_sai_b" },
            { text: "👉 Cung cấp các ảnh chụp màn hình đã lưu từ trước để nhà trường đối chiếu thời gian và xác minh theo quy định.", nextScene: "mai_1_thanh_cong" }
        ]
    },
    "mai_1_3_sai_a": {
        charName: "MAI (Cảnh 1.3: Bỏ dở quá trình)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA GIẢI QUYẾT TRIỆT ĐỂ VẤN ĐỀ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Nghỉ học lúc này khiến việc học của Mai bị gián đoạn trong khi hiểu lầm vẫn chưa được làm sáng tỏ. Khi đã có gia đình và nhà trường đồng hành, hãy kiên trì cung cấp thông tin để thầy cô xử lý tận gốc.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_1_3", isUndo: true }]
    },
    "mai_1_3_sai_b": {
        charName: "MAI (Cảnh 1.3: Thiếu cơ sở)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - CẦN DỰA TRÊN BẰNG CHỨNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Việc chỉ mặt kết tội khi chưa đưa ra bằng chứng cụ thể khiến cuộc làm việc trở nên căng thẳng và thiếu thuyết phục. Hãy để những bằng chứng bạn đã thu thập lên tiếng một cách khách quan.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_1_3", isUndo: true }]
    },
    "mai_1_thanh_cong": {
        charName: "MAI (Kết Quả Màn 1)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "victory",
        bgTheme: "border-emerald-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - BÌNH TĨNH & ĐÚNG QUY TRÌNH",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_1_Scene_2.webp",
        story: "Từ các ảnh chụp màn hình của Mai và dữ liệu thời gian trên biểu mẫu, nhà trường đã xác minh được người đăng bài là Hùng. Bài viết sai sự thật bị gỡ bỏ, Hùng phải nhận hình thức kỷ luật và xin lỗi Mai theo quy định nhà trường!",
        choices: [{ text: "➔ Chuyển sang Màn 2: Ứng phó trấn lột", nextScene: "mai_man_2" }]
    },

    // ------------------------------------------
    // MÀN 2: TRẤN LỘT & ĐE DỌA (NHÀ XE)
    // ------------------------------------------
    "mai_man_2": {
        charName: "MAI (Cảnh 2: Góc Khuất Nhà Xe)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "worried",
        sfx: "sfx_heartbeat",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Giờ tan học tại khu vực nhà xe vắng người, một học sinh khối trên tên Vy chặn xe Mai lại. Vy giữ tay lái xe và yêu cầu: 'Ngày mai phải mang 200 nghìn nộp cho tụi chị, nếu báo cho ai biết sẽ không yên đâu'.",
        choices: [
            { text: "👉 Cố giằng co đẩy Vy ra để lấy xe chạy đi ngay lúc đang có một mình.", nextScene: "mai_2_sai_a" },
            { text: "👉 Rút điện thoại ra giơ lên trước mặt Vy dọa sẽ quay video lại.", nextScene: "mai_2_sai_b" },
            { text: "👉 Giữ bình tĩnh, khéo léo nói lời trì hoãn để rời khỏi khu vực vắng người về nơi an toàn trước.", nextScene: "mai_2_1" }
        ]
    },
    "mai_2_sai_a": {
        charName: "MAI (Cảnh 2: Rủi ro va chạm)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - NGUY CƠ XÔ XÁT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_3.webp",
        story: "Khi đang ở khu vực vắng người và bất lợi về sức lực, việc giằng co trực tiếp dễ dẫn đến xô xát gây thương tích. Ưu tiên hàng đầu trong tình huống này là bình tĩnh thoát khỏi điểm nguy hiểm để tìm người lớn hỗ trợ.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_2", isUndo: true }]
    },
    "mai_2_sai_b": {
        charName: "MAI (Cảnh 2: Hành động mạo hiểm)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - KÍCH ĐỘNG ĐỐI PHƯƠNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_5.webp",
        story: "Việc giơ điện thoại quay trực diện khi đang bị chặn ở góc khuất khiến đối phương nổi nóng, giật lấy điện thoại và gây nguy hiểm cho bản thân. Không nên tự mình thu thập bằng chứng trong tình thế đối đầu trực tiếp.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_2", isUndo: true }]
    },

    "mai_2_1": {
        charName: "MAI (Cảnh 2.1: Tìm Kiếm Sự Trợ Giúp)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Về đến nhà an toàn, Mai thấy bố mẹ đang bận giải quyết công việc gia đình căng thẳng nên hơi ngại mở lời. Tuy nhiên, tối đó tài khoản của Vy lại nhắn tin thúc giục chuyện nộp tiền vào sáng mai.",
        choices: [
            { text: "👉 Tự lấy tiền tiết kiệm hoặc nói dối xin tiền bố mẹ để mang nộp cho Vy.", nextScene: "mai_2_1_sai_a" },
            { text: "👉 Tìm vật sắc nhọn bỏ vào cặp để ngày mai tự mình đối phó nếu bị chặn đường.", nextScene: "mai_2_1_sai_b" },
            { text: "👉 Gọi Tổng đài Quốc gia Bảo vệ Trẻ em (111) để được tư vấn và quyết định báo cho Bố Mẹ, Thầy Cô.", nextScene: "mai_2_2" }
        ]
    },
    "mai_2_1_sai_a": {
        charName: "MAI (Cảnh 2.1: Thỏa hiệp sai cách)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - KÉO DÀI SỰ VIỆC",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_3.webp",
        story: "Việc âm thầm đưa tiền không làm chấm dứt sự việc mà còn khiến người bắt nạt tiếp tục đòi hỏi nhiều hơn ở những tuần sau, gây áp lực tâm lý kéo dài cho Mai. Hãy tìm kiếm sự bảo vệ từ người lớn ngay từ đầu.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_2_1", isUndo: true }]
    },
    "mai_2_1_sai_b": {
        charName: "MAI (Cảnh 2.1: Vi phạm nội quy)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "NGUY HIỂM - VI PHẠM QUY ĐỊNH AN TOÀN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_5.webp",
        story: "Mang vật sắc nhọn đến trường là hành vi vi phạm nghiêm trọng nội quy an toàn trường học và có thể gây nguy hiểm lớn cho chính mình cũng như người khác. Mọi sự việc đe dọa cần được giao cho nhà trường và gia đình xử lý.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_2_1", isUndo: true }]
    },

    // [MINI-GAME 2: TIMING - CHỚP THỜI CƠ LƯU BẰNG CHỨNG AN TOÀN]
    "mai_2_2": {
        charName: "MAI (Cảnh 2.2: Phối Hợp Cùng Nhà Trường)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        sfx: "sfx_heartbeat",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Nhờ lời khuyên từ Tổng đài 111, Mai đã mạnh dạn kể cho Bố Mẹ và báo cáo sớm cho thầy Giám thị. Thầy dặn Mai tuyệt đối không tự đi gặp Vy một mình ở góc khuất, mà hãy lưu lại các tin nhắn đòi tiền Vy vừa gửi để thầy và nhà trường trực tiếp giải quyết.",
        
        minigame: {
            type: "timing",
            duration: 8,
            target: 3,
            title: "SAO LƯU BẰNG CHỨNG",
            description: "Canh chuẩn xác thời điểm bấm nút SAO LƯU đúng lúc con trỏ đi qua vùng sáng mục tiêu 3 lần liên tiếp để trích xuất tin nhắn cho thầy Giám thị!",
            successScene: "mai_2_3",
            failScene: "mai_2_2_sai_a"
        },

        choices: [
            { text: "👉 Lo lắng quá nên xóa hết lịch sử trò chuyện trước khi đưa điện thoại cho thầy xem.", nextScene: "mai_2_2_sai_a" },
            { text: "👉 Tự ý ra nhà xe gặp riêng Vy để nói chuyện phải trái trước khi thầy Giám thị tới.", nextScene: "mai_2_2_sai_b" },
            { text: "👉 Ngồi tại phòng Giám thị an toàn, cung cấp đầy đủ tin nhắn và thời gian camera nhà xe cho thầy.", nextScene: "mai_2_3" }
        ]
    },
    "mai_2_2_sai_a": {
        charName: "MAI (Cảnh 2.2: Mất dữ liệu)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - MẤT MINH CHỨNG QUAN TRỌNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Việc xóa đi các tin nhắn đe dọa làm nhà trường mất đi căn cứ quan trọng để làm rõ sự việc. Khi đã ở nơi an toàn cùng thầy cô, việc giữ nguyên vẹn lịch sử tin nhắn là điều rất cần thiết.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_2_2", isUndo: true }]
    },
    "mai_2_2_sai_b": {
        charName: "MAI (Cảnh 2.2: Tự ý đối đầu)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - RỦI RO KHI ĐI MỘT MÌNH",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Việc tự ý ra gặp người đang đe dọa mình khi không có người lớn đi kèm khiến Mai rơi vào tình huống nguy hiểm không đáng có. Hãy luôn tuân thủ hướng dẫn an toàn của thầy cô.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_2_2", isUndo: true }]
    },

    "mai_2_3": {
        charName: "MAI (Cảnh 2.3: Làm Rõ Sự Việc)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "normal",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Thầy Giám thị trích xuất camera khu vực nhà xe chiều qua và mời Vy cùng phụ huynh lên làm việc. Ban đầu, Vy tìm cách chối quanh: 'Thưa thầy, em chỉ hỏi mượn tiền bạn Mai thôi chứ không hề ép buộc bạn ấy'.",
        choices: [
            { text: "👉 Bức xúc đứng dậy lớn tiếng cãi tay đôi với Vy ngay trong phòng Giám thị.", nextScene: "mai_2_3_sai_a" },
            { text: "👉 Lo lắng quá không dám trình bày thêm, chỉ biết khóc và mong thầy tự hiểu.", nextScene: "mai_2_3_sai_b" },
            { text: "👉 Bình tĩnh nhờ thầy Giám thị đối chiếu tin nhắn ép nộp tiền mà Mai đã sao lưu với hình ảnh trên camera.", nextScene: "mai_2_thanh_cong" }
        ]
    },
    "mai_2_3_sai_a": {
        charName: "MAI (Cảnh 2.3: Mất bình tĩnh)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GIẢM HIỆU QUẢ BUỔI LÀM VIỆC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Việc lớn tiếng đôi co trong phòng làm việc khiến buổi giải quyết bị gián đoạn và làm Mai mất đi sự điềm tĩnh cần thiết. Khi đã có mặt thầy cô và phụ huynh, hãy trình bày sự việc một cách rõ ràng, lịch sự.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_2_3", isUndo: true }]
    },
    "mai_2_3_sai_b": {
        charName: "MAI (Cảnh 2.3: Thiếu thông tin)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - CẦN TRÌNH BÀY RÕ BẰNG CHỨNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Nếu Mai không đưa ra các tin nhắn đã lưu, nhà trường sẽ khó bác bỏ ngay lời biện minh của Vy. Hãy mạnh dạn cung cấp đầy đủ thông tin khi có sự bảo vệ của thầy cô và gia đình.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_2_3", isUndo: true }]
    },
    "mai_2_thanh_cong": {
        charName: "MAI (Kết Quả Màn 2)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "victory",
        bgTheme: "border-emerald-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - AN TOÀN & ĐÚNG HƯỚNG",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_1_Scene_4.webp",
        story: "Hình ảnh từ camera nhà xe kết hợp với tin nhắn đòi tiền đã giúp nhà trường làm rõ toàn bộ sự việc mà Mai không cần phải mạo hiểm đối đầu. Gia đình Vy phải cam kết giáo dục và nhà trường áp dụng biện pháp kỷ luật nghiêm khắc để bảo vệ sự an toàn cho Mai!",
        choices: [{ text: "➔ Chuyển sang Màn 3: Ứng phó nguy cơ xô xát", nextScene: "mai_man_3" }]
    },

    // ------------------------------------------
    // MÀN 3: BẠO LỰC THỂ CHẤT (HÀNH LANG)
    // ------------------------------------------
    "mai_man_3": {
        charName: "MAI (Cảnh 3: Tình Huống Ở Hành Lang)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "worried",
        sfx: "sfx_heartbeat",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Trên đường đi qua dãy hành lang vắng, Mai bị nhóm của Thảo chặn đường. Một bạn giữ balo của Mai lại, trong khi Thảo tiến tới lớn tiếng bắt ép Mai phải xin lỗi vì một hiểu lầm trước đó để bạn khác quay video.",
        choices: [
            { text: "👉 Đứng im tại góc khuất chịu đựng và không tìm cách gọi người hỗ trợ.", nextScene: "mai_3_sai_a" },
            { text: "👉 Lớn tiếng thách thức, dùng lời lẽ nặng nề để đôi co với cả nhóm.", nextScene: "mai_3_sai_b" },
            { text: "👉 Dứt khoát tuột quai balo ra để thoát khỏi tay bạn kia, vừa lùi nhanh về hướng cầu thang đông người vừa hô lớn.", nextScene: "mai_3_1" }
        ]
    },
    "mai_3_sai_a": {
        charName: "MAI (Cảnh 3: Ở lại điểm nguy hiểm)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - KÉO DÀI TÌNH HUỐNG RỦI RO",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_5.webp",
        story: "Việc đứng yên chịu đựng ở khu vực vắng người khiến nhóm của Thảo tiếp tục lấn tới và quay lại hình ảnh không hay. Trong tình huống có nguy cơ bị xâm hại thể chất, ưu tiên số một là nhanh chóng thoát ra khu vực có đông người hoặc có thầy cô.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_3", isUndo: true }]
    },
    "mai_3_sai_b": {
        charName: "MAI (Cảnh 3: Khiêu khích trực diện)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - LÀM TĂNG NGUY CƠ XÔ XÁT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_5.webp",
        story: "Khi đang ở thế bất lợi và vắng người, lời lẽ thách thức sẽ kích động đối phương hành động mất kiểm soát. Giữ an toàn cho bản thân bằng cách thoát khỏi hiện trường luôn quan trọng hơn việc hơn thua bằng lời nói.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_3", isUndo: true }]
    },

    // [MINI-GAME 3: TAP-TAP - DI CHUYỂN NHANH VỀ NƠI AN TOÀN]
    "mai_3_1": {
        charName: "MAI (Cảnh 3.1: Thoát Khỏi Góc Khuất)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        sfx: "sfx_heartbeat",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Nhờ tháo balo bất ngờ, Mai thoát ra được và chạy về phía đầu hành lang nhưng không may bị vấp chân. Nhóm của Thảo vẫn đang bước nhanh đuổi theo phía sau.",
        
        minigame: {
            type: "taptap",
            duration: 5,
            target: 30,
            title: "DI CHUYỂN VỀ NƠI AN TOÀN",
            description: "Nhấp liên tục tốc độ cao vào nút hành động để nhanh chóng đứng dậy và chạy ra khu vực sảnh chính có thầy cô!",
            successScene: "mai_3_2",
            failScene: "mai_3_1_sai_a"
        },

        choices: [
            { text: "👉 Ngồi im tại chỗ chờ đợi mà không hô hoán tìm người giúp.", nextScene: "mai_3_1_sai_a" },
            { text: "👉 Nhặt vật cứng gần đó ném lại về phía nhóm của Thảo.", nextScene: "mai_3_1_sai_b" },
            { text: "👉 Nhanh chóng đứng dậy chạy ra lan can cầu thang chính (nơi có camera) và hô to gọi thầy Giám thị.", nextScene: "mai_3_2" }
        ]
    },
    "mai_3_1_sai_a": {
        charName: "MAI (Cảnh 3.1: Chậm trễ)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - CẦN HÔ HOÁN TRỢ GIÚP",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_5.webp",
        story: "Khi gặp nguy hiểm trong khuôn viên trường học, việc im lặng sẽ làm mất đi cơ hội được thầy cô và các bạn xung quanh phát hiện, giải vây kịp thời.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_3_1", isUndo: true }]
    },
    "mai_3_1_sai_b": {
        charName: "MAI (Cảnh 3.1: Hành động gây nguy hiểm)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "NGUY HIỂM - GÂY THƯƠNG TÍCH VÀ VI PHẠM KỶ LUẬT",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Sử dụng vật cứng ném vào người khác có thể gây chấn thương nghiêm trọng và biến sự việc thành hành vi bạo lực từ cả hai phía. Hãy luôn ưu tiên rút lui về nơi có người lớn để được bảo vệ.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_3_1", isUndo: true }]
    },

    "mai_3_2": {
        charName: "MAI (Cảnh 3.2: Tìm Đến Nơi An Toàn)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "normal",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Tiếng hô lớn của Mai khiến học sinh từ các lớp gần đó chạy ra hành lang quan sát. Thấy có đông người và khu vực có gắn camera, nhóm của Thảo lập tức khựng lại và tản ra.",
        choices: [
            { text: "👉 Thấy nhóm Thảo đã dừng lại nên tự đi về lớp và giấu kín chuyện vừa xảy ra.", nextScene: "mai_3_2_sai_a" },
            { text: "👉 Đứng lại ở hành lang tiếp tục to tiếng cãi nhau với nhóm Thảo trước đám đông.", nextScene: "mai_3_2_sai_b" },
            { text: "👉 Đi thẳng vào phòng Giám thị ngay gần đó để trình báo sự việc và nhờ thầy cô bảo vệ.", nextScene: "mai_3_3" }
        ]
    },
    "mai_3_2_sai_a": {
        charName: "MAI (Cảnh 3.2: Chưa báo cáo)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRIỆT ĐỂ - NGUY CƠ TÁI DIỄN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_1.webp",
        story: "Việc bỏ qua và không báo cáo cho thầy cô khiến hành vi chặn đường của nhóm Thảo không được ngăn chặn kịp thời, làm tăng nguy cơ sự việc lặp lại sau giờ học.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_3_2", isUndo: true }]
    },
    "mai_3_2_sai_b": {
        charName: "MAI (Cảnh 3.2: Đôi co trước đám đông)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY MẤT TRẬT TỰ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Đứng lại cãi vã giữa đám đông không giúp giải quyết vấn đề mà còn dễ dẫn đến xô xát tập thể. Đi thẳng đến phòng Giám thị là lựa chọn an toàn và đúng đắn nhất.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_3_2", isUndo: true }]
    },

    "mai_3_3": {
        charName: "MAI (Cảnh 3.3: Trình Báo Sự Việc)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Trong phòng Giám thị, thầy ân cần hỏi: 'Em bình tĩnh kể lại cho thầy nghe có chuyện gì vừa xảy ra ngoài hành lang vậy?'.",
        choices: [
            { text: "👉 Ngại rắc rối nên trả lời: 'Dạ không có gì đâu ạ, em chỉ vô tình vấp ngã thôi'.", nextScene: "mai_3_3_sai_a" },
            { text: "👉 Phóng đại thêm các chi tiết không có thật để thầy phạt nhóm Thảo nặng hơn.", nextScene: "mai_3_3_sai_b" },
            { text: "👉 Trình bày trung thực sự việc, nêu rõ vị trí hành lang B và thời gian để thầy kiểm tra camera.", nextScene: "mai_3_thanh_cong" }
        ]
    },
    "mai_3_3_sai_a": {
        charName: "MAI (Cảnh 3.3: Giấu thông tin)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - BỎ LỠ SỰ BẢO VỆ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Khi bạn giấu kín sự việc, thầy cô sẽ không có cơ sở để can thiệp và bảo vệ bạn. Chia sẻ trung thực với giáo viên là quyền lợi chính đáng để giữ an toàn cho bản thân.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_3_3", isUndo: true }]
    },
    "mai_3_3_sai_b": {
        charName: "MAI (Cảnh 3.3: Thông tin sai lệch)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - CẦN TRUNG THỰC KHI TRÌNH BÁO",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Khi thầy Giám thị kiểm tra camera sẽ nhận ra những chi tiết được thổi phồng, làm giảm đi độ tin cậy trong lời nói của Mai. Sự thật khách quan luôn là bằng chứng có sức thuyết phục cao nhất.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_3_3", isUndo: true }]
    },
    "mai_3_thanh_cong": {
        charName: "MAI (Kết Quả Màn 3)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "victory",
        bgTheme: "border-emerald-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - KỸ NĂNG THOÁT HIỂM AN TOÀN",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_1_Scene_6.webp",
        story: "Camera hành lang đã ghi lại rõ cảnh nhóm Thảo chặn đường và giữ cặp của Mai. Nhờ kỹ năng thoát khỏi góc khuất về nơi đông người và báo cáo trung thực, kịp thời cho thầy Giám thị, sự việc đã được nhà trường xử lý nghiêm minh!",
        choices: [{ text: "➔ Chuyển sang Màn 4: Ứng phó cô lập nhóm", nextScene: "mai_man_4" }]
    },

    // ------------------------------------------
    // MÀN 4: TẨY CHAY (BÀI TẬP NHÓM)
    // ------------------------------------------
    "mai_man_4": {
        charName: "MAI (Cảnh 4: Bị Cô Lập Trong Nhóm)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "worried",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Môn Ngữ văn yêu cầu làm bài tập nhóm 5 người. Cô giáo phân công Mai vào nhóm của My. Tuy nhiên, tối đó My tự lập một nhóm trao đổi riêng trên mạng mà cố tình không thêm Mai vào để bàn bạc công việc.",
        choices: [
            { text: "👉 Tự ái bỏ cuộc, không hỏi han gì và mặc kệ bài tập của nhóm.", nextScene: "mai_4_sai_a" },
            { text: "👉 Đăng bài lên mạng xã hội trách móc nhóm của My làm việc thiếu công bằng.", nextScene: "mai_4_sai_b" },
            { text: "👉 Chủ động nhắn tin lịch sự cho My: 'Mình được cô phân vào nhóm, bạn gửi phân công nhiệm vụ để mình hoàn thành phần việc nhé'.", nextScene: "mai_4_1" }
        ]
    },
    "mai_4_sai_a": {
        charName: "MAI (Cảnh 4: Tự tách biệt)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ẢNH HƯỞNG KẾT QUẢ HỌC TẬP",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_7.webp",
        story: "Nếu Mai im lặng bỏ cuộc, đến hạn nộp bài cô giáo sẽ đánh giá Mai không tham gia hoạt động nhóm. Chủ động liên hệ bằng văn bản sẽ giúp Mai bảo vệ quyền lợi học tập của mình.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_4", isUndo: true }]
    },
    "mai_4_sai_b": {
        charName: "MAI (Cảnh 4: Phản ứng trên mạng)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY BẤT LỢI CHO BẢN THÂN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_7.webp",
        story: "Việc đăng bài chỉ trích trên mạng xã hội không giúp giải quyết việc chia bài mà còn bị My chụp lại để báo với cô giáo rằng Mai thiếu tinh thần hợp tác.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_4", isUndo: true }]
    },

    "mai_4_1": {
        charName: "MAI (Cảnh 4.1: Sự Phân Công Bất Hợp Lý)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "normal",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "My xem tin nhắn khá lâu rồi trả lời: 'Nhóm làm xong hết nội dung rồi, cậu không cần viết gì đâu, hôm thuyết trình lên đứng bấm chuyển slide là được'.",
        choices: [
            { text: "👉 Đồng ý luôn mà không chuẩn bị nội dung gì thêm cho buổi báo cáo.", nextScene: "mai_4_1_sai_a" },
            { text: "👉 Nhắn tin cãi nhau gay gắt với My vì thái độ coi thường thành viên.", nextScene: "mai_4_1_sai_b" },
            { text: "👉 Phản hồi lịch sự: 'Mình vẫn sẽ soạn phần phân tích theo đúng sườn bài của cô và gửi qua email cho nhóm để đảm bảo trách nhiệm học tập'.", nextScene: "mai_4_2" }
        ]
    },
    "mai_4_1_sai_a": {
        charName: "MAI (Cảnh 4.1: Thiếu chủ động)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - RỦI RO MẤT ĐIỂM ĐÁNH GIÁ",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Đến buổi thuyết trình, My báo cáo với cô giáo rằng Mai không đóng góp nội dung nào. Vì không có sản phẩm lưu lại, Mai bị đánh giá điểm thấp một cách đáng tiếc.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_4_1", isUndo: true }]
    },
    "mai_4_1_sai_b": {
        charName: "MAI (Cảnh 4.1: Tranh cãi qua tin nhắn)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - LÀM CĂNG THẲNG MỐI QUAN HỆ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Tranh cãi nặng lời qua tin nhắn chỉ làm mất thời gian và khiến Mai bị cuốn vào mâu thuẫn cá nhân thay vì hoàn thành tốt nhiệm vụ học tập của mình.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_4_1", isUndo: true }]
    },

    "mai_4_2": {
        charName: "MAI (Cảnh 4.2: Tình Huống Bất Ngờ)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Mai hoàn thành phần phân tích rất kỹ lưỡng, gửi qua email cho nhóm và cẩn thận in sẵn một bản giấy. Đến ngày báo cáo, khi mở bài chiếu lên, Mai nhận thấy My đã không đưa phần nội dung và tên của Mai vào slide chung.",
        choices: [
            { text: "👉 Quá tủi thân nên bật khóc và tự ý bỏ ra khỏi lớp giữa tiết học.", nextScene: "mai_4_2_sai_a" },
            { text: "👉 Im lặng chịu thiệt thòi, không dám báo với cô giáo về phần bài mình đã làm.", nextScene: "mai_4_2_sai_b" },
            { text: "👉 Giữ bình tĩnh chờ nhóm trình bày xong, sau đó lễ phép giơ tay xin phép cô giáo trình bày phần chuẩn bị của mình.", nextScene: "mai_4_3" }
        ]
    },
    "mai_4_2_sai_a": {
        charName: "MAI (Cảnh 4.2: Bỏ tiết học)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - VI PHẠM NỘI QUY LỚP HỌC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_1.webp",
        story: "Tự ý chạy ra khỏi lớp khi chưa xin phép giáo viên vừa không giải quyết được nỗi ấm ức, vừa làm gián đoạn tiết học. Hãy bình tĩnh nhờ cô giáo lắng nghe và phân xử.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_4_2", isUndo: true }]
    },
    "mai_4_2_sai_b": {
        charName: "MAI (Cảnh 4.2: Tự bỏ quyền lợi)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ĐÁNH MẤT CÔNG SỨC HỌC TẬP",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Nếu Mai im lặng, cô giáo sẽ không biết được những nỗ lực nghiên cứu bài học mà Mai đã chuẩn bị. Bảo vệ thành quả lao động chính đáng của mình một cách lịch sự là điều rất cần thiết.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_4_2", isUndo: true }]
    },

    "mai_4_3": {
        charName: "MAI (Cảnh 4.3: Bảo Vệ Thành Quả Học Tập)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "normal",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Cô giáo ngạc nhiên hỏi: 'Sao phần của Mai cô chưa thấy trong slide tổng hợp của nhóm?'. My đứng bên cạnh tỏ vẻ lúng túng.",
        choices: [
            { text: "👉 Lớn tiếng trách móc My cố tình chơi xấu mình ngay giữa lớp.", nextScene: "mai_4_3_sai_a" },
            { text: "👉 Ngại va chạm nên nói dối cô là do mình quên chưa làm bài.", nextScene: "mai_4_3_sai_b" },
            { text: "👉 Lễ phép thưa cô: 'Dạ em đã gửi bài qua email từ tối qua, có thể khi tổng hợp các bạn bị sót. Em có chuẩn bị sẵn bản in gửi cô đánh giá ạ'.", nextScene: "mai_4_thanh_cong" }
        ]
    },
    "mai_4_3_sai_a": {
        charName: "MAI (Cảnh 4.3: Tranh cãi trên bục giảng)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - ẢNH HƯỞNG KHÔNG KHÍ LỚP HỌC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Việc lớn tiếng chỉ trích cá nhân trong giờ thuyết trình làm mất thời gian chung của lớp. Đưa ra minh chứng lịch sử gửi bài và bản in một cách điềm đạm sẽ thuyết phục hơn rất nhiều.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_4_3", isUndo: true }]
    },
    "mai_4_3_sai_b": {
        charName: "MAI (Cảnh 4.3: Nhận lỗi thay)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - KHÔNG PHẢN ÁNH ĐÚNG SỰ THẬT",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Nhận lỗi khi mình không làm sai vừa khiến Mai bị điểm kém oan uổng, vừa làm các bạn trong nhóm không nhận ra được trách nhiệm hợp tác công bằng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_4_3", isUndo: true }]
    },
    "mai_4_thanh_cong": {
        charName: "MAI (Kết Quả Màn 4)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "victory",
        bgTheme: "border-emerald-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - BẢN LĨNH VÀ CHU ĐÁO",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_1_Scene_8.webp",
        story: "Cách ứng xử lịch sự, có chuẩn bị sẵn bản in và minh chứng gửi email của Mai được cô giáo đánh giá rất cao. Mai nhận được điểm số xứng đáng, đồng thời cô giáo cũng nghiêm khắc nhắc nhở My về tinh thần tôn trọng thành viên khi làm việc nhóm!",
        choices: [{ text: "➔ Chuyển sang Màn 5: Ứng phó trêu chọc ngoại hình", nextScene: "mai_man_5" }]
    },

    // ------------------------------------------
    // MÀN 5: BODY SHAMING (TRÊU CHỌC NGOẠI HÌNH)
    // ------------------------------------------
    "mai_man_5": {
        charName: "MAI (Cảnh 5: Trò Đùa Quá Trớn)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Mai có vóc dáng hơi mũm mĩm. Gần đây, một vài bạn nam trong lớp hay đặt biệt danh trêu chọc ngoại hình của Mai. Sáng nay vào lớp, Mai thấy trên góc bảng phụ có dán một tờ giấy vẽ hình minh họa kèm biệt danh trêu chọc mình.",
        choices: [
            { text: "👉 Âm thầm gỡ tờ giấy vứt đi, tự buồn bã rồi nhịn ăn sáng dẫn đến mệt mỏi.", nextScene: "mai_5_sai_a" },
            { text: "👉 Viết lại những lời lẽ chê bai ngoại hình các bạn nam đó lên bảng để trả đũa.", nextScene: "mai_5_sai_b" },
            { text: "👉 Chụp ảnh lại tờ giấy trên bảng làm minh chứng, sau đó gỡ xuống và báo cho Cô chủ nhiệm.", nextScene: "mai_5_1" }
        ]
    },
    "mai_5_sai_a": {
        charName: "MAI (Cảnh 5: Tự làm hại sức khỏe)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - ẢNH HƯỞNG SỨC KHỎE BẢN THÂN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_9.webp",
        story: "Việc âm thầm chịu đựng và nhịn ăn tiêu cực chỉ làm ảnh hưởng xấu đến sức khỏe của Mai, trong khi các bạn trêu chọc vẫn chưa nhận thức được hành vi sai của mình. Hãy trân trọng cơ thể và nhờ thầy cô can thiệp.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_5", isUndo: true }]
    },
    "mai_5_sai_b": {
        charName: "MAI (Cảnh 5: Trả đũa tương tự)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - LẶP LẠI HÀNH VI TRÊU CHỌC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Dùng lời lẽ chê bai ngoại hình để đáp trả lại người khác khiến cả hai bên cùng vi phạm nội quy tôn trọng bạn bè và làm không khí lớp học thêm căng thẳng.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_5", isUndo: true }]
    },

    // [MINI-GAME 4: HOLD - GIỮ BÌNH TĨNH VÀ TỰ TIN]
    "mai_5_1": {
        charName: "MAI (Cảnh 5.1: Tiết Sinh Hoạt Chuyên Đề)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        sfx: "sfx_heartbeat",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Sau khi tiếp nhận phản ánh của Mai, cô giáo đã kết hợp lồng ghép chuyên đề 'Tôn trọng sự khác biệt' vào tiết Giáo dục Công dân hôm sau và khuyến khích Mai lên chia sẻ góc nhìn. Khi Mai bước lên bục giảng, nhóm bạn nam ở dưới vẫn còn xì xào bàn tán.",
        
        minigame: {
            type: "hold",
            duration: 7,
            target: 100,
            title: "GIỮ BÌNH TĨNH",
            description: "Nhấn GIỮ CHẶT nút hành động để điều hòa nhịp thở lên 100%, giữ vững sự tự tin trước khi bắt đầu bài chia sẻ!",
            successScene: "mai_5_2",
            failScene: "mai_5_1_sai_a"
        },

        choices: [
            { text: "👉 Mất tự tin, xin phép cô bỏ dở phần trình bày để đi về chỗ ngồi.", nextScene: "mai_5_1_sai_a" },
            { text: "👉 Nóng giận đập tay xuống bàn, lớn tiếng trách mắng các bạn đang xì xào ở dưới.", nextScene: "mai_5_1_sai_b" },
            { text: "👉 Hít thở sâu, giữ phong thái đĩnh đạc và bắt đầu bài thuyết trình về tác hại của việc miệt thị ngoại hình.", nextScene: "mai_5_2" }
        ]
    },
    "mai_5_1_sai_a": {
        charName: "MAI (Cảnh 5.1: Bỏ lỡ cơ hội)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "ĐÁNG TIẾC - CHƯA THỂ HIỆN ĐƯỢC TIẾNG NÓI",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Sự e ngại làm Mai bỏ lỡ cơ hội tốt để nói lên suy nghĩ chính đáng của mình dưới sự đồng hành của cô giáo. Hãy hít thở sâu và tin tưởng vào sự chuẩn bị của bản thân nhé.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_5_1", isUndo: true }]
    },
    "mai_5_1_sai_b": {
        charName: "MAI (Cảnh 5.1: Mất kiểm soát cảm xúc)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - LÀM GIÁN ĐOẠN TIẾT HỌC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Việc lớn tiếng quát tháo trên bục giảng làm mất đi tính thuyết phục của bài chia sẻ. Sự điềm tĩnh và lập luận rõ ràng luôn có sức mạnh cảm hóa lớn hơn sự tức giận.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_5_1", isUndo: true }]
    },

    "mai_5_2": {
        charName: "MAI (Cảnh 5.2: Lan Tỏa Thông Điệp)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "normal",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Phong thái bình tĩnh và tự tin của Mai khiến cả lớp dần im lặng lắng nghe. Không khí lớp học trở nên nghiêm túc hơn.",
        choices: [
            { text: "👉 Chuyển sang tự trách bản thân về ngoại hình để mong các bạn thương cảm.", nextScene: "mai_5_2_sai_a" },
            { text: "👉 Chỉ đích danh bạn Tuấn giữa lớp và tự ý yêu cầu bạn phải chịu kỷ luật ngay.", nextScene: "mai_5_2_sai_b" },
            { text: "👉 Phân tích rõ: 'Việc lấy ngoại hình người khác ra trêu chọc gây tổn thương tâm lý nặng nề và vi phạm nội quy học đường cũng như quy định pháp luật về bảo vệ danh dự cá nhân'.", nextScene: "mai_5_3" }
        ]
    },
    "mai_5_2_sai_a": {
        charName: "MAI (Cảnh 5.2: Tự ti)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - CẦN Tôn TRỌNG GIÁ TRỊ BẢN THÂN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_9.webp",
        story: "Mỗi người đều có nét đẹp và giá trị riêng. Bạn không có lỗi gì về ngoại hình của mình nên không cần phải tự trách bản thân trước mặt người khác.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_5_2", isUndo: true }]
    },
    "mai_5_2_sai_b": {
        charName: "MAI (Cảnh 5.2: Công kích cá nhân)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - BIẾN BÀI HỌC THÀNH TRANH CÃI",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Việc công kích đích danh trong lúc thuyết trình dễ kích động tâm lý chống đối của bạn học. Phần xử lý vi phạm cụ thể đã có cô giáo chủ nhiệm đảm nhận sau khi nhận bằng chứng của bạn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_5_2", isUndo: true }]
    },

    "mai_5_3": {
        charName: "MAI (Cảnh 5.3: Thông Điệp Cốt Lõi)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Nghe xong phần trình bày và lời nhắc nhở nghiêm khắc của cô giáo, Tuấn (bạn đã vẽ hình trêu chọc) đứng dậy ấp úng phân trần: 'Thưa cô và các bạn, lúc đó mình chỉ nghĩ là đùa cho vui thôi chứ không cố ý làm bạn buồn'.",
        choices: [
            { text: "👉 Đáp trả gay gắt bằng lời lẽ thiếu lịch sự trước mặt cô giáo và cả lớp.", nextScene: "mai_5_3_sai_a" },
            { text: "👉 Im lặng không nói rõ ranh giới của mình để các bạn hiểu.", nextScene: "mai_5_3_sai_b" },
            { text: "👉 Điềm đạm chia sẻ: 'Một trò đùa chỉ thực sự vui khi tất cả mọi người cùng thấy thoải mái. Khi người khác cảm thấy tổn thương, chúng ta cần dừng lại và tôn trọng nhau'.", nextScene: "mai_5_thanh_cong" }
        ]
    },
    "mai_5_3_sai_a": {
        charName: "MAI (Cảnh 5.3: Lời lẽ gay gắt)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - LÀM GIẢM GIÁ TRỊ BÀI CHIA SẺ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_7.webp",
        story: "Khi bạn học đã bắt đầu nhận ra lỗi, việc dùng ngôn từ gay gắt để mắng lại sẽ làm mất đi ý nghĩa giáo dục và sự chín chắn mà Mai vừa thể hiện.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_5_3", isUndo: true }]
    },
    "mai_5_3_sai_b": {
        charName: "MAI (Cảnh 5.3: Chưa rõ thông điệp)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRỌN VẸN - CẦN XÁC LẬP RANH GIỚI TÔN TRỌNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Đây là thời điểm rất tốt để Mai khẳng định ranh giới giữa 'trêu đùa vô tư' và 'làm tổn thương người khác', giúp cả lớp rút ra bài học chung sâu sắc hơn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_5_3", isUndo: true }]
    },
    "mai_5_thanh_cong": {
        charName: "MAI (Kết Quả Màn 5)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "victory",
        bgTheme: "border-emerald-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - TỰ TIN XÁC LẬP RANH GIỚI",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_1_Scene_10.webp",
        story: "Cả lớp vỗ tay đồng tình với chia sẻ văn minh, sâu sắc của Mai. Dưới sự hướng dẫn của cô giáo, Tuấn và nhóm bạn đã nhận lỗi và chân thành xin lỗi Mai. Sự tự tin cùng sự đồng hành của giáo viên đã giúp hóa giải định kiến một cách tích cực!",
        choices: [{ text: "➔ Chuyển sang Màn 6: Ứng phó hiểu lầm mất đồ", nextScene: "mai_man_6" }]
    },

    // ------------------------------------------
    // MÀN 6: VU KHỐNG ĂN CẮP (GÀI BẪY)
    // ------------------------------------------
    "mai_man_6": {
        charName: "MAI (Cảnh 6: Hiểu Lầm Sau Giờ Thể Dục)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "worried",
        sfx: "sfx_heartbeat",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Hết giờ Thể dục, cả lớp quay lại phòng học. Một bạn nữ hô lớn: 'Mình bị mất điện thoại rồi!'. Nhóm bạn đó đi thẳng xuống bàn của Mai và lớn tiếng: 'Lúc nãy thấy Mai lên lớp lấy bình nước, mở balo ra cho tụi này kiểm tra ngay!'.",
        choices: [
            { text: "👉 Lo lắng quá nên tự mở balo cho nhóm bạn tự ý lục soát đồ đạc.", nextScene: "mai_6_sai_a" },
            { text: "👉 Xô đẩy, cãi vã kịch liệt với nhóm bạn ngay tại chỗ.", nextScene: "mai_6_sai_b" },
            { text: "👉 Giữ khoảng cách an toàn và nói rõ: 'Các bạn không được tự ý lục đồ cá nhân. Hãy báo thầy Giám thị và cô chủ nhiệm lên giải quyết theo đúng quy định'.", nextScene: "mai_6_1" }
        ]
    },
    "mai_6_sai_a": {
        charName: "MAI (Cảnh 6: Thiếu sự giám sát)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - THIẾU NGƯỜI LỚN CHỨNG KIẾN",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Khi mở cặp mà không có sự chứng kiến và giám sát của giáo viên, chiếc điện thoại bị ai đó lén bỏ vào từ trước rơi ra ngoài, khiến đám đông ồn ào quy chụp và Mai rất khó giải thích ngay lúc đó.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_6", isUndo: true }]
    },
    "mai_6_sai_b": {
        charName: "MAI (Cảnh 6: Xô xát mất trật tự)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - DỄ GÂY HIỂU LẦM",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Việc giằng co, to tiếng khi chưa có mặt thầy cô làm tình hình lớp học hỗn loạn và dễ khiến các bạn xung quanh hiểu lầm. Hãy luôn yêu cầu sự có mặt của giáo viên trong các vụ việc mất đồ.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_6", isUndo: true }]
    },

    // [MINI-GAME 5: QTE - GIỮ NGUYÊN HIỆN TRƯỜNG CHỜ GIÁO VIÊN]
    "mai_6_1": {
        charName: "MAI (Cảnh 6.1: Giữ Nguyên Hiện Trường)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        sfx: "sfx_heartbeat",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Dù Mai đã yêu cầu chờ thầy cô, một bạn vẫn cố tình kéo mạnh làm chiếc balo trên bàn rơi xuống đất. Khóa kéo bung ra và chiếc điện thoại bị mất bất ngờ trượt ra ngoài sàn lớp học. Cả lớp xôn xao bàn tán.",
        
        minigame: {
            type: "qte",
            duration: 2.5,
            title: "BẢO VỆ HIỆN TRƯỜNG",
            description: "Chiếc điện thoại rơi ra khỏi cặp! Phản xạ nhanh bấm ngay vào hành động ĐÚNG QUY TRÌNH NHẤT để chờ thầy cô xác minh!",
            qteOptions: [
              { text: "VỘI VÀNG NHẶT LÊN ĐƯA CHO BẠN", correct: false },
              { text: "LÙI LẠI GIỮ NGUYÊN HIỆN TRƯỜNG CHỜ THẦY CÔ", correct: true },
              { text: "HOẢNG SỢ CHẠY RA KHỎI LỚP", correct: false }
            ],
            successScene: "mai_6_2",
            failScene: "mai_6_1_sai_b"
        },

        choices: [
            { text: "👉 Quá hoảng loạn nên tự ý chạy ra khỏi lớp học.", nextScene: "mai_6_1_sai_a" },
            { text: "👉 Vội vàng cầm chiếc điện thoại lên để giải thích với đám đông.", nextScene: "mai_6_1_sai_b" },
            { text: "👉 Lùi lại giữ nguyên vị trí đồ vật trên sàn và yêu cầu lớp trưởng đi mời thầy Giám thị lên ngay.", nextScene: "mai_6_2" }
        ]
    },
    "mai_6_1_sai_a": {
        charName: "MAI (Cảnh 6.1: Rời khỏi lớp)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - GÂY BẤT LỢI KHI XÁC MINH",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Việc bỏ chạy khỏi lớp học lúc này khiến mọi người càng thêm hiểu lầm và làm Mai mất cơ hội trực tiếp trình bày sự việc với thầy Giám thị.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_6_1", isUndo: true }]
    },
    "mai_6_1_sai_b": {
        charName: "MAI (Cảnh 6.1: Làm xáo trộn hiện trường)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HỢP LÝ - XÁO TRỘN HIỆN TRƯỜNG",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Việc vội vàng cầm chiếc điện thoại lên giữa lúc đám đông đang kích động dễ dẫn đến giằng co làm hỏng tài sản và gây khó khăn cho thầy cô khi làm rõ nguyên nhân.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_6_1", isUndo: true }]
    },

    "mai_6_2": {
        charName: "MAI (Cảnh 6.2: Trình Bày Với Giáo Viên)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "normal",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Thầy Giám thị bước vào lớp và yêu cầu mọi người giữ trật tự. Nhóm bạn kia liền nói: 'Thưa thầy, điện thoại bị mất rơi từ trong cặp của bạn Mai ra ạ!'. Thầy Giám thị quay sang nhìn Mai để lắng nghe ý kiến.",
        choices: [
            { text: "👉 Chỉ biết khóc nức nở mà không trình bày được các mốc thời gian của mình.", nextScene: "mai_6_2_sai_a" },
            { text: "👉 Nóng nảy chỉ trích lại cả nhóm bạn mà không đưa ra đề xuất xác minh cụ thể.", nextScene: "mai_6_2_sai_b" },
            { text: "👉 Bình tĩnh thưa với thầy: 'Thưa thầy, em không hề cầm chiếc máy này. Xin thầy kiểm tra camera lớp học trong giờ Thể dục để xem ai đã đến gần bàn của em ạ'.", nextScene: "mai_6_3" }
        ]
    },
    "mai_6_2_sai_a": {
        charName: "MAI (Cảnh 6.2: Lúng túng)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - CẦN CUNG CẤP THÔNG TIN RÕ RÀNG",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Nếu chỉ khóc mà không trình bày rõ các chi tiết và yêu cầu kiểm tra camera, thầy Giám thị sẽ mất nhiều thời gian hơn để tìm ra manh mối minh oan cho bạn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_6_2", isUndo: true }]
    },
    "mai_6_2_sai_b": {
        charName: "MAI (Cảnh 6.2: Tranh cãi thiếu căn cứ)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - CẦN DỰA TRÊN XÁC MINH THỰC TẾ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Việc cãi vã qua lại giữa các học sinh không giúp làm sáng tỏ sự thật. Đề nghị thầy Giám thị trích xuất hệ thống camera và kiểm tra lịch sử ra vào lớp là cách làm khách quan nhất.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_6_2", isUndo: true }]
    },

    "mai_6_3": {
        charName: "MAI (Cảnh 6.3: Làm Rõ Minh Bạch)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Nghe thầy Giám thị đồng ý đưa sự việc lên văn phòng để trích xuất camera góc lớp và mời phụ huynh làm việc, bạn học sinh bày trò gài bẫy bắt đầu lo lắng, ấp úng nói: 'Dạ thôi thầy ơi... chắc lúc nãy em để quên nhầm vào cặp bạn Mai, em xin nhận lại máy không kiện cáo gì nữa đâu ạ'.",
        choices: [
            { text: "👉 Đồng ý bỏ qua ngay tại chỗ mà không cần thầy Giám thị làm rõ trước lớp.", nextScene: "mai_6_3_sai_a" },
            { text: "👉 Dùng lời lẽ mỉa mai, chế giễu lại bạn đó trước mặt thầy Giám thị.", nextScene: "mai_6_3_sai_b" },
            { text: "👉 Lễ phép đề nghị thầy Giám thị vẫn lập biên bản làm rõ sự việc để trả lại sự trong sạch cho mình trước tập thể lớp.", nextScene: "mai_6_thanh_cong" }
        ]
    },
    "mai_6_3_sai_a": {
        charName: "MAI (Cảnh 6.3: Chưa làm rõ hiểu lầm)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA TRIỆT ĐỂ - DỄ ĐỂ LẠI TIN ĐỒN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Nếu sự việc dừng lại một cách mập mờ, nhiều bạn trong lớp vẫn có thể hiểu lầm về sự trung thực của Mai. Việc nhờ thầy cô xác minh rõ ràng là cần thiết để bảo vệ danh dự cá nhân.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_6_3", isUndo: true }]
    },
    "mai_6_3_sai_b": {
        charName: "MAI (Cảnh 6.3: Thái độ thiếu kiềm chế)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - CẦN GIỮ THÁI ĐỘ ĐÚNG MỰC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_7.webp",
        story: "Dùng lời lẽ chế giễu trước mặt thầy giáo làm giảm đi hình ảnh lịch sự của Mai. Hãy để thầy cô thực hiện quy trình xử lý kỷ luật đối với người làm sai.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_6_3", isUndo: true }]
    },
    "mai_6_thanh_cong": {
        charName: "MAI (Kết Quả Màn 6)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "victory",
        bgTheme: "border-emerald-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "THÀNH CÔNG - MINH BẠCH VÀ ĐÚNG QUY TRÌNH",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_1_Scene_12.webp",
        story: "Qua kiểm tra camera hành lang và làm việc với thầy Giám thị, nhóm bạn kia đã phải thừa nhận hành vi tự bỏ điện thoại vào cặp Mai để gây hiểu lầm. Sự bình tĩnh giữ nguyên hiện trường và tin tưởng vào sự phân xử của nhà trường đã giúp Mai bảo vệ trọn vẹn danh dự!",
        choices: [{ text: "➔ Chuyển sang Màn 7 (Cảnh Cuối): Bảo vệ an toàn trên mạng", nextScene: "mai_man_7" }]
    },

    // ------------------------------------------
    // MÀN 7: ẢNH CẮT GHÉP & ĐE DỌA TRÊN MẠNG (TRẬN CHIẾN CUỐI CÙNG)
    // ------------------------------------------
    "mai_man_7": {
        charName: "MAI (Cảnh 7: Đe Dọa Từ Tài Khoản Lạ)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        sfx: "sfx_heartbeat",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Một tài khoản nặc danh bất ngờ gửi cho Mai bức ảnh khuôn mặt của Mai bị công cụ chỉnh sửa cắt ghép vào một hình ảnh phản cảm nhằm bôi nhọ danh dự. Kẻ ẩn danh đe dọa: 'Phải chuyển tiền theo yêu cầu, nếu không sẽ phát tán bức ảnh giả mạo này cho mọi người'.",
        choices: [
            { text: "👉 Sợ hãi làm theo yêu cầu, tự tìm cách gom tiền chuyển cho tài khoản lạ.", nextScene: "mai_7_sai_a" },
            { text: "👉 Hoảng loạn khóa kín cửa phòng, tắt điện thoại và tự chịu đựng một mình mà không dám nói với ai.", nextScene: "mai_7_sai_b" },
            { text: "👉 Giữ nguyên tin nhắn làm bằng chứng, lập tức sang phòng báo cho Bố Mẹ biết toàn bộ sự việc để cùng giải quyết.", nextScene: "mai_7_1" }
        ]
    },
    "mai_7_sai_a": {
        charName: "MAI (Cảnh 7: Thỏa hiệp với kẻ xấu)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA AN TOÀN - KHÔNG THỂ TỰ GIẢI QUYẾT BẰNG TIỀN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_3.webp",
        story: "Việc tự ý chuyển tiền không làm kẻ xấu xóa ảnh mà còn khiến chúng tiếp tục uy hiếp nhiều lần hơn. Khi gặp sự cố đe dọa trên không gian mạng, học sinh tuyệt đối không tự thỏa hiệp mà cần báo ngay cho gia đình.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_man_7", isUndo: true }]
    },
    "mai_7_sai_b": {
        charName: "MAI (Cảnh 7: Cô lập bản thân)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CẦN TÌM KIẾM SỰ HỖ TRỢ NGAY LẬP TỨC",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Bức ảnh cắt ghép là giả mạo và người làm ra nó mới là người vi phạm pháp luật, Mai hoàn toàn không có lỗi. Việc im lặng chịu đựng một mình chỉ làm bạn thêm lo âu. Hãy mở lòng chia sẻ với Bố Mẹ, Thầy Cô hoặc gọi Tổng đài 111 để được bảo vệ ngay nhé!",
        choices: [{ text: "↺ Quay lại lựa chọn tìm người lớn hỗ trợ", nextScene: "mai_man_7", isUndo: true }]
    },

    "mai_7_1": {
        charName: "MAI (Cảnh 7.1: Điểm Tựa Gia Đình)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Khi mới nhìn thấy bức ảnh và tin nhắn từ số lạ gửi tới, Bố Mẹ Mai vô cùng bất ngờ và lo lắng hỏi: 'Chuyện này là thế nào hả con? Sao lại có những hình ảnh và tin nhắn như vậy?'.",
        choices: [
            { text: "👉 Tủi thân bật khóc lớn tiếng và chạy về phòng đóng cửa lại, không giải thích rõ.", nextScene: "mai_7_1_sai_a" },
            { text: "👉 Sợ bố mẹ mắng nên im lặng cúi đầu không dám nói rõ sự thật.", nextScene: "mai_7_1_sai_b" },
            { text: "👉 Bình tĩnh nắm tay Mẹ và giải thích rõ: 'Bố mẹ nhìn kỹ các chi tiết bị làm mờ nhé, đây là ảnh bị kẻ xấu cắt ghép để đe dọa con. Con rất cần bố mẹ giúp đỡ!'.", nextScene: "mai_7_2" }
        ]
    },
    "mai_7_1_sai_a": {
        charName: "MAI (Cảnh 7.1: Ngắt kết nối với bố mẹ)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - CẦN BÌNH TĨNH GIẢI THÍCH",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Bố mẹ hỏi vì đang rất lo lắng cho sự an toàn của con. Việc bỏ về phòng đóng cửa khiến bố mẹ chưa hiểu rõ đầu đuôi sự việc để kịp thời bảo vệ Mai.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_7_1", isUndo: true }]
    },
    "mai_7_1_sai_b": {
        charName: "MAI (Cảnh 7.1: Thiếu sự chia sẻ)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - ĐỪNG NGẠI NÓI RÕ SỰ THẬT",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_5.webp",
        story: "Sự im lặng dễ làm bố mẹ hiểu lầm và mất thời gian xác minh. Hãy trình bày rõ rằng hình ảnh đó là sản phẩm cắt ghép để gia đình cùng đưa ra phương án xử lý nhanh nhất.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_7_1", isUndo: true }]
    },

    // [MINI-GAME 6: HOLD - GIỮ BÌNH TĨNH LẬP HỒ SƠ TRÌNH BÁO]
    "mai_7_2": {
        charName: "MAI (Cảnh 7.2: Trình Báo Cơ Quan Chức Năng)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "think",
        sfx: "sfx_heartbeat",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Bố Mẹ lập tức hiểu ra vấn đề, động viên Mai và đưa con đến trình báo tại cơ quan Công an, đồng thời thông báo cho Ban Giám Hiệu nhà trường. Cán bộ tiếp nhận hướng dẫn Mai và gia đình giữ nguyên trạng thái tài khoản, sao lưu toàn bộ đường dẫn (link) và lịch sử tin nhắn để bộ phận chuyên môn xác minh.",
        
        minigame: {
            type: "hold",
            duration: 6,
            target: 100,
            title: "SAO LƯU HỒ SƠ SỐ",
            description: "Nhấn GIỮ CHẶT nút hành động để hoàn tất trích xuất toàn bộ đường dẫn tài khoản và lịch sử tin nhắn bàn giao cho cơ quan chức năng!",
            successScene: "mai_7_3",
            failScene: "mai_7_2_sai_a"
        },

        choices: [
            { text: "👉 Lo lắng quá nên tự tay xóa tài khoản và toàn bộ tin nhắn trước khi trích xuất dữ liệu.", nextScene: "mai_7_2_sai_a" },
            { text: "👉 Tự ý nhắn tin khiêu khích lại kẻ ẩn danh trên mạng.", nextScene: "mai_7_2_sai_b" },
            { text: "👉 Thực hiện đúng hướng dẫn: Bàn giao đầy đủ dữ liệu tin nhắn cho cơ quan chức năng và ngắt liên lạc với kẻ xấu.", nextScene: "mai_7_3" }
        ]
    },
    "mai_7_2_sai_a": {
        charName: "MAI (Cảnh 7.2: Mất dữ liệu số)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - LÀM MẤT DẤU VẾT ĐIỀU TRA",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Việc xóa tin nhắn và tài khoản quá sớm sẽ làm mất các thông tin kỹ thuật quan trọng giúp cơ quan chức năng xác minh danh tính người gửi.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_7_2", isUndo: true }]
    },
    "mai_7_2_sai_b": {
        charName: "MAI (Cảnh 7.2: Tự ý liên lạc)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "CHƯA PHÙ HỢP - CẢN TRỞ QUÁ TRÌNH XỬ LÝ",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_7.webp",
        story: "Tự ý nhắn tin đôi co với đối tượng ẩn danh có thể khiến chúng xóa dấu vết hoặc có hành động tiêu cực hơn. Hãy để người lớn và cơ quan có thẩm quyền xử lý hoàn toàn.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_7_2", isUndo: true }]
    },

    "mai_7_3": {
        charName: "MAI (Cảnh 7.3: Bảo Vệ An Toàn Tuyệt Đối)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "normal",
        bgTheme: "border-emerald-500/30 bg-slate-900/95",
        story: "Trong lúc cơ quan chức năng và nhà trường đang phối hợp xác minh, tài khoản ẩn danh kia vẫn gửi thêm một tin nhắn yêu cầu Mai chiều nay phải tự ra khu vực cổng sau trường để nói chuyện riêng.",
        choices: [
            { text: "👉 Tự mình đi ra cổng sau trường gặp người đó để nói chuyện cho rõ.", nextScene: "mai_7_3_sai_a" },
            { text: "👉 Giấu Bố Mẹ về tin nhắn hẹn gặp mới này vì sợ mọi người lo lắng thêm.", nextScene: "mai_7_3_sai_b" },
            { text: "👉 Tuyệt đối không tự đi gặp, chuyển ngay tin nhắn mới này cho Bố Mẹ và cơ quan chức năng để người lớn trực tiếp xử lý.", nextScene: "mai_7_thanh_cong" }
        ]
    },
    "mai_7_3_sai_a": {
        charName: "MAI (Cảnh 7.3: Hành động nguy hiểm)",
        charColor: "text-rose-500",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "angry",
        bgTheme: "border-rose-500/80 bg-rose-950/90 animate__shakeX",
        isResult: true,
        resultTitle: "RẤT NGUY HIỂM - TUYỆT ĐỐI KHÔNG TỰ ĐI GẶP",
        resultColor: "text-rose-500",
        illustration: "assets/scenes/Char_1_Scene_13.webp",
        story: "Học sinh tuyệt đối không được tự mình đi đến điểm hẹn của kẻ đe dọa dưới bất kỳ hình thức nào. Sự an toàn của bản thân luôn phải đặt lên trên hết.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_7_3", isUndo: true }]
    },
    "mai_7_3_sai_b": {
        charName: "MAI (Cảnh 7.3: Giấu thông tin mới)",
        charColor: "text-amber-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "cry",
        bgTheme: "border-amber-500/50 bg-slate-900/95",
        isResult: true,
        resultTitle: "CHƯA HIỆU QUẢ - CẦN CẬP NHẬT CHO NGƯỜI LỚN",
        resultColor: "text-amber-400",
        illustration: "assets/scenes/Char_1_Scene_11.webp",
        story: "Mọi tin nhắn phát sinh từ đối tượng đe dọa đều là thông tin quan trọng giúp cơ quan chức năng nhanh chóng xác định và ngăn chặn hành vi sai trái. Đừng giấu Bố Mẹ bất kỳ chi tiết nào nhé.",
        choices: [{ text: "↺ Làm lại bước này", nextScene: "mai_7_3", isUndo: true }]
    },
    "mai_7_thanh_cong": {
        charName: "MAI (Kết Quả Cuối Cùng)",
        charColor: "text-emerald-400",
        charSprite: "assets/characters/Char_1.webp",
        charEmotion: "victory",
        bgTheme: "border-emerald-500/80 bg-teal-950/90 animate__pulse",
        isResult: true,
        resultTitle: "HOÀN THÀNH XUẤT SẮC - AN TOÀN VÀ VỮNG VÀNG!",
        resultColor: "text-emerald-400",
        illustration: "assets/scenes/Char_1_Scene_14.webp",
        story: "Nhờ sự tin tưởng chia sẻ kịp thời với Bố Mẹ và cung cấp đầy đủ bằng chứng cho nhà trường cùng cơ quan chức năng, danh tính người tạo tài khoản ẩn danh đã được làm rõ và xử lý nghiêm theo quy định pháp luật. Toàn bộ hình ảnh giả mạo bị buộc gỡ bỏ. Mai luôn được bảo vệ an toàn khi biết dựa vào gia đình, thầy cô và pháp luật!",
        choices: [{ text: "🏆 Chúc mừng bạn hoàn thành Tuyến MAI", nextScene: "RESET_GAME" }]
    }
};