/**
 * Tử Vi Data - Star meanings, palace interpretations, and encyclopedia
 */

const TuViData = (function () {

    // Star descriptions and meanings
    const SAO_INFO = {
        // === 14 CHÍNH TINH ===
        'Tử Vi': {
            emoji: '👑',
            type: 'Chính Tinh',
            group: 'Tử Vi',
            meaning: 'Đế Vương chi tinh - Sao chủ về quyền lực, uy nghiêm, lãnh đạo',
            detail: 'Tử Vi là sao chủ trong hệ thống tử vi, tượng trưng cho vua chúa. Người có Tử Vi tọa Mệnh thường có phong thái đĩnh đạc, khí chất lãnh đạo, được mọi người kính trọng. Tử Vi cần có phụ tinh hỗ trợ mới phát huy hết sức mạnh.',
            catHung: 'Cát tinh (⭐⭐⭐⭐⭐)',
        },
        'Thiên Cơ': {
            emoji: '🧠',
            type: 'Chính Tinh',
            group: 'Tử Vi',
            meaning: 'Trí tuệ chi tinh - Sao chủ về thông minh, mưu lược',
            detail: 'Thiên Cơ chủ về trí tuệ, sự khéo léo và khả năng tính toán. Người có Thiên Cơ thường thông minh lanh lợi, giỏi phân tích, thích nghiên cứu khoa học kỹ thuật.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Thái Dương': {
            emoji: '☀️',
            type: 'Chính Tinh',
            group: 'Tử Vi',
            meaning: 'Quang minh chi tinh - Sao mặt trời, chủ về quang minh chính đại',
            detail: 'Thái Dương tượng trưng cho mặt trời, chủ về sự sáng suốt, quang minh lỗi lạc. Ban ngày sinh mạnh hơn, ban đêm sinh yếu hơn. Có lợi cho nam giới, đại diện cho người cha.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Vũ Khúc': {
            emoji: '⚔️',
            type: 'Chính Tinh',
            group: 'Tử Vi',
            meaning: 'Tài tinh - Sao chủ về tài lộc, quyết đoán',
            detail: 'Vũ Khúc là sao tài tinh, chủ về tiền bạc và tài chính. Người có Vũ Khúc thường cương trực, quyết đoán, giỏi kinh doanh buôn bán, có khả năng quản lý tài chính tốt.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Thiên Đồng': {
            emoji: '😊',
            type: 'Chính Tinh',
            group: 'Tử Vi',
            meaning: 'Phúc tinh - Sao chủ về phúc đức, an nhàn',
            detail: 'Thiên Đồng là sao phúc tinh, mang lại cuộc sống an nhàn, vui vẻ. Người có Thiên Đồng thường hiền lành, hòa nhã, thích hưởng thụ, có tâm hồn nghệ sĩ.',
            catHung: 'Cát tinh (⭐⭐⭐)',
        },
        'Liêm Trinh': {
            emoji: '🗡️',
            type: 'Chính Tinh',
            group: 'Tử Vi',
            meaning: 'Đào Hoa chi tinh - Sao vừa cát vừa hung, chủ về tình cảm',
            detail: 'Liêm Trinh có tính nửa cát nửa hung. Ở vị trí tốt thì mang đến quyền lực và tình duyên. Ở vị trí xấu thì gây thị phi, kiện tụng. Người có Liêm Trinh thường đa tình, có sức hút.',
            catHung: 'Hung tinh (⚡⚡⚡)',
        },
        'Thiên Phủ': {
            emoji: '🏛️',
            type: 'Chính Tinh',
            group: 'Thiên Phủ',
            meaning: 'Tài khố chi tinh - Sao chủ về kho tàng, ổn định',
            detail: 'Thiên Phủ là sao kho tàng, chủ về sự phú quý, ổn định. Người có Thiên Phủ thường có cuộc sống sung túc, biết cách tích lũy, tính tình đôn hậu, được lòng mọi người.',
            catHung: 'Đại cát tinh (⭐⭐⭐⭐⭐)',
        },
        'Thái Âm': {
            emoji: '🌙',
            type: 'Chính Tinh',
            group: 'Thiên Phủ',
            meaning: 'Nguyệt tinh - Sao mặt trăng, chủ về tình cảm, nghệ thuật',
            detail: 'Thái Âm tượng trưng cho mặt trăng, chủ về tình cảm, nghệ thuật, sự dịu dàng. Ban đêm sinh mạnh hơn. Có lợi cho nữ giới, đại diện cho người mẹ.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Tham Lang': {
            emoji: '🎭',
            type: 'Chính Tinh',
            group: 'Thiên Phủ',
            meaning: 'Đào Hoa chi tinh - Sao chủ về tình duyên, khao khát',
            detail: 'Tham Lang là sao đào hoa lớn nhất, chủ về tình cảm, ham muốn và sự đa tài đa nghệ. Người có Tham Lang thường đa tài, giao tiếp giỏi nhưng cũng dễ sa đà vào tửu sắc.',
            catHung: 'Trung tính (⭐⭐⭐)',
        },
        'Cự Môn': {
            emoji: '🗣️',
            type: 'Chính Tinh',
            group: 'Thiên Phủ',
            meaning: 'Thị phi chi tinh - Sao chủ về lời nói, tranh cãi',
            detail: 'Cự Môn chủ về lời nói, sự tranh luận. Người có Cự Môn thường ăn nói giỏi, có tài hùng biện nhưng cũng dễ gặp thị phi, kiện tụng. Nếu đắc cách thì rất giỏi giao tiếp.',
            catHung: 'Hung tinh (⚡⚡⚡)',
        },
        'Thiên Tướng': {
            emoji: '🎖️',
            type: 'Chính Tinh',
            group: 'Thiên Phủ',
            meaning: 'Ấn tinh - Sao chủ về chức vụ, danh tiếng',
            detail: 'Thiên Tướng là sao ấn tinh, chủ về danh vọng, chức vụ và uy tín. Người có Thiên Tướng thường có phong thái đường hoàng, được mọi người tin tưởng, thích làm từ thiện.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Thiên Lương': {
            emoji: '📚',
            type: 'Chính Tinh',
            group: 'Thiên Phủ',
            meaning: 'Ấm tinh - Sao chủ về học vấn, che chở',
            detail: 'Thiên Lương là sao ấm tinh, chủ về sự che chở, học vấn và nhân đức. Người có Thiên Lương thường hiền lành, có lòng nhân ái, giỏi y học hoặc giáo dục.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Thất Sát': {
            emoji: '⚡',
            type: 'Chính Tinh',
            group: 'Thiên Phủ',
            meaning: 'Tướng tinh - Sao chủ về quyền lực, xung đột',
            detail: 'Thất Sát là sao tướng tinh, mang tính chiến đấu cao. Người có Thất Sát thường cương trực, quyết đoán, có chí tiến thủ nhưng cũng hay gặp khó khăn. Đắc cách thì rất thành công.',
            catHung: 'Hung tinh (⚡⚡⚡⚡)',
        },
        'Phá Quân': {
            emoji: '💥',
            type: 'Chính Tinh',
            group: 'Thiên Phủ',
            meaning: 'Hao tinh - Sao chủ về phá cách, đổi mới',
            detail: 'Phá Quân là sao hao tinh, chủ về sự thay đổi, phá vỡ cái cũ để xây dựng cái mới. Người có Phá Quân thường táo bạo, dám nghĩ dám làm, cuộc đời nhiều biến động.',
            catHung: 'Hung tinh (⚡⚡⚡⚡)',
        },

        // === PHỤ TINH ===
        'Tả Phù': {
            emoji: '🤲',
            type: 'Phụ Tinh',
            meaning: 'Trợ lực tinh - Sao chủ về sự giúp đỡ, quý nhân bên trái',
            detail: 'Tả Phù mang lại sự hỗ trợ từ quý nhân, cấp dưới trung thành, bạn bè tốt.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Hữu Bật': {
            emoji: '🤝',
            type: 'Phụ Tinh',
            meaning: 'Trợ lực tinh - Sao chủ về sự giúp đỡ, quý nhân bên phải',
            detail: 'Hữu Bật cũng mang lại sự hỗ trợ, phối hợp cùng Tả Phù tạo thành cặp phụ tinh đắc lực.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Văn Xương': {
            emoji: '📝',
            type: 'Phụ Tinh',
            meaning: 'Văn tinh - Sao chủ về học vấn, thi cử, văn chương',
            detail: 'Văn Xương chủ về sự học hành, thi cử thuận lợi, có tài văn chương, nghệ thuật.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Văn Khúc': {
            emoji: '🎵',
            type: 'Phụ Tinh',
            meaning: 'Văn tinh - Sao chủ về nghệ thuật, âm nhạc',
            detail: 'Văn Khúc chủ về năng khiếu nghệ thuật, âm nhạc, sự khéo léo trong giao tiếp.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Lộc Tồn': {
            emoji: '💎',
            type: 'Phụ Tinh',
            meaning: 'Tài tinh - Sao chủ về tài lộc, of cải',
            detail: 'Lộc Tồn là sao tài lộc, mang đến sự giàu có, phú quý nhưng đôi khi cũng keo kiệt.',
            catHung: 'Đại cát tinh (⭐⭐⭐⭐⭐)',
        },
        'Thiên Mã': {
            emoji: '🐎',
            type: 'Phụ Tinh',
            meaning: 'Di chuyển tinh - Sao chủ về đi lại, thay đổi',
            detail: 'Thiên Mã chủ về sự di chuyển, công tác xa, thay đổi nơi ở. Gặp Lộc Tồn thành "Lộc Mã" rất quý.',
            catHung: 'Cát tinh (⭐⭐⭐)',
        },
        'Kình Dương': {
            emoji: '🔪',
            type: 'Phụ Tinh',
            meaning: 'Can qua chi tinh - Sao chủ về xung đột, tai nạn',
            detail: 'Kình Dương là hung tinh, chủ về xung đột, tranh chấp, dễ gặp tai nạn. Tuy nhiên nếu đắc cách có thể mang lại sức mạnh phi thường.',
            catHung: 'Hung tinh (⚡⚡⚡⚡)',
        },
        'Đà La': {
            emoji: '🌀',
            type: 'Phụ Tinh',
            meaning: 'Trì trệ tinh - Sao chủ về chậm trễ, khó khăn',
            detail: 'Đà La là hung tinh, gây ra sự chậm trễ, trở ngại, do dự. Người gặp Đà La thường phải nỗ lực gấp đôi.',
            catHung: 'Hung tinh (⚡⚡⚡)',
        },
        'Hỏa Tinh': {
            emoji: '🔥',
            type: 'Phụ Tinh',
            meaning: 'Bạo phát tinh - Sao chủ về nóng nảy, bạo phát',
            detail: 'Hỏa Tinh gây tính nóng nảy, bốc đồng nhưng cũng có thể mang lại thành công bạo phát nếu gặp cát tinh.',
            catHung: 'Hung tinh (⚡⚡⚡)',
        },
        'Linh Tinh': {
            emoji: '⚡',
            type: 'Phụ Tinh',
            meaning: 'Bạo phát tinh - Sao chủ về nhanh nhạy, bạo phát',
            detail: 'Linh Tinh tương tự Hỏa Tinh, gây tính nóng nảy, vội vàng nhưng cũng có cơ hội bạo phát.',
            catHung: 'Hung tinh (⚡⚡⚡)',
        },
        'Địa Không': {
            emoji: '🕳️',
            type: 'Phụ Tinh',
            meaning: 'Không vong tinh - Sao chủ về mất mát, trống rỗng',
            detail: 'Địa Không gây ra sự mất mát, thất bại, tay trắng. Nhưng cũng có thể giúp tư duy sáng tạo, thoát tục.',
            catHung: 'Hung tinh (⚡⚡⚡⚡)',
        },
        'Địa Kiếp': {
            emoji: '☠️',
            type: 'Phụ Tinh',
            meaning: 'Kiếp sát tinh - Sao chủ về tai họa, mất mát',
            detail: 'Địa Kiếp cũng gây mất mát, tai họa tương tự Địa Không. Hai sao này đi cùng nhau rất nguy.',
            catHung: 'Hung tinh (⚡⚡⚡⚡)',
        },
        'Thiên Khôi': {
            emoji: '🌟',
            type: 'Phụ Tinh',
            meaning: 'Quý nhân tinh - Sao quý nhân phò trợ (dương)',
            detail: 'Thiên Khôi là sao quý nhân dương, mang đến sự giúp đỡ từ bề trên, cấp trên, người có uy quyền.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Thiên Việt': {
            emoji: '✨',
            type: 'Phụ Tinh',
            meaning: 'Quý nhân tinh - Sao quý nhân phò trợ (âm)',
            detail: 'Thiên Việt là sao quý nhân âm, mang đến sự giúp đỡ âm thầm, may mắn bất ngờ.',
            catHung: 'Cát tinh (⭐⭐⭐⭐)',
        },
        'Thiên Khốc': {
            emoji: '😢',
            type: 'Phụ Tinh',
            meaning: 'Bi ai tinh - Sao chủ về buồn bã, khóc lóc',
            detail: 'Thiên Khốc gây ra sự buồn bã, tang thương. Tuy nhiên trong nghệ thuật lại mang đến sự cảm xúc sâu sắc.',
            catHung: 'Hung tinh (⚡⚡)',
        },
        'Thiên Hư': {
            emoji: '💨',
            type: 'Phụ Tinh',
            meaning: 'Hư hao tinh - Sao chủ về hao hụt, mơ mộng',
            detail: 'Thiên Hư gây ra sự hao tổn, mất mát, hay mơ mộng viển vông.',
            catHung: 'Hung tinh (⚡⚡)',
        },

        // === HÓA TINH ===
        'Hóa Lộc': {
            emoji: '💰',
            type: 'Hóa Tinh',
            meaning: 'Tài lộc, may mắn - Biến sao gốc thành tài lộc',
            detail: 'Hóa Lộc mang đến tài lộc, may mắn, thuận lợi cho sao mà nó biến hóa.',
            catHung: 'Đại cát (⭐⭐⭐⭐⭐)',
        },
        'Hóa Quyền': {
            emoji: '👊',
            type: 'Hóa Tinh',
            meaning: 'Quyền lực - Biến sao gốc thành quyền uy',
            detail: 'Hóa Quyền mang đến quyền lực, uy thế, khả năng lãnh đạo và kiểm soát.',
            catHung: 'Cát (⭐⭐⭐⭐)',
        },
        'Hóa Khoa': {
            emoji: '🎓',
            type: 'Hóa Tinh',
            meaning: 'Danh tiếng, học vấn - Biến sao gốc thành danh tiếng',
            detail: 'Hóa Khoa mang đến danh tiếng, sự nổi tiếng, thành công trong học vấn và khoa cử.',
            catHung: 'Cát (⭐⭐⭐⭐)',
        },
        'Hóa Kỵ': {
            emoji: '⛔',
            type: 'Hóa Tinh',
            meaning: 'Thị phi, trở ngại - Gây khó khăn cho sao gốc',
            detail: 'Hóa Kỵ gây ra trở ngại, thị phi, khó khăn cho sao mà nó biến hóa.',
            catHung: 'Hung (⚡⚡⚡⚡)',
        },
    };

    // Palace interpretations
    const CUNG_INFO = {
        'Mệnh': {
            emoji: '👤',
            meaning: 'Cung quan trọng nhất, phản ánh tính cách, số mệnh và cuộc đời tổng quát',
            areas: 'Tính cách, ngoại hình, số phận, vận mệnh'
        },
        'Huynh Đệ': {
            emoji: '👫',
            meaning: 'Cung anh chị em, bạn bè thân thiết',
            areas: 'Anh chị em, bạn bè, người ngang hàng, đồng nghiệp'
        },
        'Phu Thê': {
            emoji: '💑',
            meaning: 'Cung hôn nhân, vợ chồng, tình duyên',
            areas: 'Hôn nhân, vợ/chồng, tình yêu, đối tác'
        },
        'Tử Tức': {
            emoji: '👶',
            meaning: 'Cung con cái, sinh đẻ',
            areas: 'Con cái, khả năng sinh sản, mối quan hệ với con'
        },
        'Tài Bạch': {
            emoji: '💰',
            meaning: 'Cung tài chính, tiền bạc',
            areas: 'Thu nhập, tài sản, khả năng kiếm tiền, đầu tư'
        },
        'Tật Ách': {
            emoji: '🏥',
            meaning: 'Cung sức khỏe, bệnh tật',
            areas: 'Sức khỏe, bệnh tật, tai nạn, thể chất'
        },
        'Thiên Di': {
            emoji: '✈️',
            meaning: 'Cung di chuyển, xuất ngoại, môi trường bên ngoài',
            areas: 'Đi lại, xuất ngoại, giao tiếp xã hội, hoạt động ngoài nhà'
        },
        'Nô Bộc': {
            emoji: '🤝',
            meaning: 'Cung giao hữu, cấp dưới, người giúp việc',
            areas: 'Cấp dưới, nhân viên, bạn bè, mối quan hệ xã hội'
        },
        'Quan Lộc': {
            emoji: '🏛️',
            meaning: 'Cung sự nghiệp, công danh',
            areas: 'Sự nghiệp, công việc, chức vụ, thăng tiến'
        },
        'Điền Trạch': {
            emoji: '🏠',
            meaning: 'Cung nhà cửa, bất động sản',
            areas: 'Nhà cửa, đất đai, bất động sản, gia cư'
        },
        'Phúc Đức': {
            emoji: '🍀',
            meaning: 'Cung phúc đức, phước báo từ tổ tiên',
            areas: 'Phúc đức, gia đạo, di sản tinh thần, phước báo'
        },
        'Phụ Mẫu': {
            emoji: '👨‍👩‍👧',
            meaning: 'Cung cha mẹ, trưởng bối',
            areas: 'Cha mẹ, quan hệ với bề trên, gia đình gốc'
        },
    };

    // Interpretation generator based on stars in each palace
    function luanGiaiCung(cungName, stars, canCung) {
        let interpretations = [];

        if (!stars || stars.length === 0) {
            return [{
                type: 'info',
                text: `Cung ${cungName} không có chính tinh - Chịu ảnh hưởng từ cung đối diện.`
            }];
        }

        // Check for main stars
        let chinhTinh = stars.filter(s => TuViConst.CHINH_TINH.includes(s));
        let phuTinh = stars.filter(s => !TuViConst.CHINH_TINH.includes(s) && SAO_INFO[s]);

        // Count lucky vs unlucky stars
        let catCount = 0, hungCount = 0;
        stars.forEach(s => {
            let tinh = TuViConst.SAO_TINH[s];
            if (tinh === 'cat') catCount++;
            else if (tinh === 'hung') hungCount++;
        });

        // Overall assessment
        if (catCount > hungCount + 1) {
            interpretations.push({
                type: 'great',
                text: `🌟 Cung ${cungName} rất tốt! Nhiều cát tinh hội tụ, vận may trong lĩnh vực ${CUNG_INFO[cungName]?.areas || cungName}.`
            });
        } else if (catCount > hungCount) {
            interpretations.push({
                type: 'good',
                text: `✨ Cung ${cungName} khá tốt. Cát tinh nhiều hơn hung tinh, thuận lợi cho ${CUNG_INFO[cungName]?.areas || cungName}.`
            });
        } else if (hungCount > catCount + 1) {
            interpretations.push({
                type: 'bad',
                text: `⚡ Cung ${cungName} gặp nhiều hung tinh, cần cẩn thận trong lĩnh vực ${CUNG_INFO[cungName]?.areas || cungName}.`
            });
        } else if (hungCount > catCount) {
            interpretations.push({
                type: 'warning',
                text: `⚠️ Cung ${cungName} có hung tinh nhiều hơn, nên chú ý về ${CUNG_INFO[cungName]?.areas || cungName}.`
            });
        } else {
            interpretations.push({
                type: 'neutral',
                text: `😊 Cung ${cungName} cát hung tương đương, cuộc sống cân bằng trong ${CUNG_INFO[cungName]?.areas || cungName}.`
            });
        }

        // Main star interpretations
        chinhTinh.forEach(star => {
            let info = SAO_INFO[star];
            if (info) {
                interpretations.push({
                    type: 'star',
                    text: `${info.emoji} ${star} tọa ${cungName}: ${info.meaning}`,
                    detail: info.detail
                });
            }
        });

        // Special combinations
        if (stars.includes('Tử Vi') && stars.includes('Thiên Phủ')) {
            interpretations.push({
                type: 'great',
                text: '👑🏛️ Tử Phủ đồng cung - Cách cục sang quý, phú quý song toàn!'
            });
        }
        if (stars.includes('Thái Dương') && stars.includes('Thái Âm')) {
            interpretations.push({
                type: 'great',
                text: '☀️🌙 Nhật Nguyệt đồng cung - Cách cục sáng đẹp, quang minh!'
            });
        }
        if (stars.includes('Tả Phù') && stars.includes('Hữu Bật')) {
            interpretations.push({
                type: 'good',
                text: '🤲🤝 Tả Hữu đồng cung - Quý nhân phù trợ, được giúp đỡ nhiều!'
            });
        }
        if (stars.includes('Văn Xương') && stars.includes('Văn Khúc')) {
            interpretations.push({
                type: 'good',
                text: '📝🎵 Xương Khúc đồng cung - Tài hoa xuất chúng, học giỏi!'
            });
        }
        if (stars.includes('Kình Dương') && stars.includes('Đà La')) {
            interpretations.push({
                type: 'bad',
                text: '🔪🌀 Kình Đà hội - Nhiều trở ngại, xung đột!'
            });
        }
        if (stars.includes('Địa Không') && stars.includes('Địa Kiếp')) {
            interpretations.push({
                type: 'bad',
                text: '🕳️☠️ Không Kiếp hội - Cẩn thận mất mát, tay trắng!'
            });
        }
        if (stars.includes('Hỏa Tinh') && stars.includes('Linh Tinh')) {
            interpretations.push({
                type: 'warning',
                text: '🔥⚡ Hỏa Linh hội - Tính nóng nảy, bạo phát bạo tàn!'
            });
        }
        if (stars.includes('Lộc Tồn') && stars.includes('Thiên Mã')) {
            interpretations.push({
                type: 'great',
                text: '💎🐎 Lộc Mã đồng cung - Tài lộc nơi xa, kinh doanh phát đạt!'
            });
        }

        // Hóa tinh effects
        if (stars.includes('Hóa Lộc')) {
            interpretations.push({
                type: 'good',
                text: '💰 Có Hóa Lộc - Tài lộc dồi dào, may mắn!'
            });
        }
        if (stars.includes('Hóa Kỵ')) {
            interpretations.push({
                type: 'warning',
                text: '⛔ Có Hóa Kỵ - Cần cẩn thận, dễ gặp thị phi trở ngại!'
            });
        }

        return interpretations;
    }

    /**
     * Generate overall chart interpretation
     */
    function luanGiaiTongQuan(laSo) {
        let results = [];
        let menhStars = laSo.allStars[laSo.menhPos] || [];
        let thanStars = laSo.allStars[laSo.thanPos] || [];

        // Header
        results.push({
            type: 'header',
            text: `🌟 Luận giải tổng quan cho người sinh năm ${laSo.canChi.name}`
        });

        // Năm sinh info
        results.push({
            type: 'info',
            text: `📅 Tuổi: ${laSo.conGiap} | Nạp Âm: ${laSo.napAm} | ${laSo.cucName}`
        });

        // Mệnh cung
        results.push({
            type: 'header',
            text: `👤 Cung Mệnh tại ${TuViConst.DIA_CHI[laSo.menhPos]}:`
        });
        let menhInterpret = luanGiaiCung('Mệnh', menhStars, laSo.canCung[laSo.menhPos]);
        results.push(...menhInterpret);

        // Thân cung
        if (laSo.menhPos !== laSo.thanPos) {
            results.push({
                type: 'header',
                text: `🎯 Cung Thân tại ${TuViConst.DIA_CHI[laSo.thanPos]} (cung ${laSo.cungMap[laSo.thanPos]}):`
            });
            let thanInterpret = luanGiaiCung(laSo.cungMap[laSo.thanPos], thanStars, laSo.canCung[laSo.thanPos]);
            results.push(...thanInterpret);
        } else {
            results.push({
                type: 'good',
                text: '🎯 Mệnh Thân đồng cung - Vận mệnh tập trung, nhất quán!'
            });
        }

        // Important palaces
        let importantCungs = ['Tài Bạch', 'Quan Lộc', 'Phu Thê', 'Phúc Đức'];
        importantCungs.forEach(cungName => {
            let pos = Object.keys(laSo.cungMap).find(k => laSo.cungMap[k] === cungName);
            if (pos !== undefined) {
                pos = parseInt(pos);
                let stars = laSo.allStars[pos] || [];
                results.push({
                    type: 'header',
                    text: `${TuViConst.CUNG_EMOJI[cungName] || '📌'} ${cungName}:`
                });
                let interpret = luanGiaiCung(cungName, stars, laSo.canCung[pos]);
                results.push(...interpret.slice(0, 3)); // Limit to first 3 interpretations
            }
        });

        return results;
    }

    return {
        SAO_INFO,
        CUNG_INFO,
        luanGiaiCung,
        luanGiaiTongQuan,
    };
})();
