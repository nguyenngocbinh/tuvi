/**
 * Tử Vi Constants - All lookup tables and constant data
 */

const TuViConst = (function () {

    // 10 Thiên Can (Heavenly Stems)
    const THIEN_CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];

    // 12 Địa Chi (Earthly Branches)
    const DIA_CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

    // 12 Con Giáp
    const CON_GIAP = ['🐀 Chuột', '🐂 Trâu', '🐅 Hổ', '🐇 Mèo', '🐉 Rồng', '🐍 Rắn', '🐴 Ngựa', '🐐 Dê', '🐒 Khỉ', '🐓 Gà', '🐕 Chó', '🐖 Heo'];

    // Ngũ Hành
    const NGU_HANH = ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'];
    const NGU_HANH_EMOJI = { 'Kim': '⚔️', 'Mộc': '🌳', 'Thủy': '💧', 'Hỏa': '🔥', 'Thổ': '🏔️' };
    const NGU_HANH_COLOR = { 'Kim': '#FFD700', 'Mộc': '#4CAF50', 'Thủy': '#2196F3', 'Hỏa': '#F44336', 'Thổ': '#8D6E63' };

    // Cục names and numbers
    const CUC_NAME = {
        2: 'Thủy Nhị Cục 💧',
        3: 'Mộc Tam Cục 🌳',
        4: 'Kim Tứ Cục ⚔️',
        5: 'Thổ Ngũ Cục 🏔️',
        6: 'Hỏa Lục Cục 🔥'
    };

    const CUC_HANH = {
        2: 'Thủy', 3: 'Mộc', 4: 'Kim', 5: 'Thổ', 6: 'Hỏa'
    };

    // Cục lookup table
    // Row: canNam % 5 (0=Giáp/Kỷ, 1=Ất/Canh, 2=Bính/Tân, 3=Đinh/Nhâm, 4=Mậu/Quý)
    // Col: floor(mệnh position / 2) (0=Tý-Sửu, 1=Dần-Mão, 2=Thìn-Tỵ, 3=Ngọ-Mùi, 4=Thân-Dậu, 5=Tuất-Hợi)
    const CUC_TABLE = [
        [2, 6, 5, 3, 4, 2], // Giáp/Kỷ
        [4, 2, 6, 5, 3, 4], // Ất/Canh
        [3, 4, 2, 6, 5, 3], // Bính/Tân
        [5, 3, 4, 2, 6, 5], // Đinh/Nhâm
        [6, 5, 3, 4, 2, 6], // Mậu/Quý
    ];

    // 12 Cung (Palaces) names - order from Mệnh going counterclockwise
    const CUNG_NAMES = [
        'Mệnh', 'Huynh Đệ', 'Phu Thê', 'Tử Tức', 'Tài Bạch', 'Tật Ách',
        'Thiên Di', 'Nô Bộc', 'Quan Lộc', 'Điền Trạch', 'Phúc Đức', 'Phụ Mẫu'
    ];

    const CUNG_EMOJI = {
        'Mệnh': '👤', 'Huynh Đệ': '👫', 'Phu Thê': '💑', 'Tử Tức': '👶',
        'Tài Bạch': '💰', 'Tật Ách': '🏥', 'Thiên Di': '✈️', 'Nô Bộc': '🤝',
        'Quan Lộc': '🏛️', 'Điền Trạch': '🏠', 'Phúc Đức': '🍀', 'Phụ Mẫu': '👨‍👩‍👧'
    };

    // Giờ sinh (12 double-hours)
    const GIO_SINH = [
        { name: 'Tý', range: '23:00 - 00:59', emoji: '🐀' },
        { name: 'Sửu', range: '01:00 - 02:59', emoji: '🐂' },
        { name: 'Dần', range: '03:00 - 04:59', emoji: '🐅' },
        { name: 'Mão', range: '05:00 - 06:59', emoji: '🐇' },
        { name: 'Thìn', range: '07:00 - 08:59', emoji: '🐉' },
        { name: 'Tỵ', range: '09:00 - 10:59', emoji: '🐍' },
        { name: 'Ngọ', range: '11:00 - 12:59', emoji: '🐴' },
        { name: 'Mùi', range: '13:00 - 14:59', emoji: '🐐' },
        { name: 'Thân', range: '15:00 - 16:59', emoji: '🐒' },
        { name: 'Dậu', range: '17:00 - 18:59', emoji: '🐓' },
        { name: 'Tuất', range: '19:00 - 20:59', emoji: '🐕' },
        { name: 'Hợi', range: '21:00 - 22:59', emoji: '🐖' },
    ];

    // Nạp Âm (60 năm Giáp Tý) - Each pair of years has a Nạp Âm
    const NAP_AM = [
        'Hải Trung Kim', 'Hải Trung Kim', // Giáp Tý, Ất Sửu
        'Lư Trung Hỏa', 'Lư Trung Hỏa', // Bính Dần, Đinh Mão
        'Đại Lâm Mộc', 'Đại Lâm Mộc', // Mậu Thìn, Kỷ Tỵ
        'Lộ Bàng Thổ', 'Lộ Bàng Thổ', // Canh Ngọ, Tân Mùi
        'Kiếm Phong Kim', 'Kiếm Phong Kim', // Nhâm Thân, Quý Dậu
        'Sơn Đầu Hỏa', 'Sơn Đầu Hỏa', // Giáp Tuất, Ất Hợi
        'Giản Hạ Thủy', 'Giản Hạ Thủy', // Bính Tý, Đinh Sửu
        'Thành Đầu Thổ', 'Thành Đầu Thổ', // Mậu Dần, Kỷ Mão
        'Bạch Lạp Kim', 'Bạch Lạp Kim', // Canh Thìn, Tân Tỵ
        'Dương Liễu Mộc', 'Dương Liễu Mộc', // Nhâm Ngọ, Quý Mùi
        'Tuyền Trung Thủy', 'Tuyền Trung Thủy', // Giáp Thân, Ất Dậu
        'Ốc Thượng Thổ', 'Ốc Thượng Thổ', // Bính Tuất, Đinh Hợi
        'Tích Lịch Hỏa', 'Tích Lịch Hỏa', // Mậu Tý, Kỷ Sửu
        'Tùng Bách Mộc', 'Tùng Bách Mộc', // Canh Dần, Tân Mão
        'Trường Lưu Thủy', 'Trường Lưu Thủy', // Nhâm Thìn, Quý Tỵ
        'Sa Trung Kim', 'Sa Trung Kim', // Giáp Ngọ, Ất Mùi
        'Sơn Hạ Hỏa', 'Sơn Hạ Hỏa', // Bính Thân, Đinh Dậu
        'Bình Địa Mộc', 'Bình Địa Mộc', // Mậu Tuất, Kỷ Hợi
        'Bích Thượng Thổ', 'Bích Thượng Thổ', // Canh Tý, Tân Sửu
        'Kim Bạch Kim', 'Kim Bạch Kim', // Nhâm Dần, Quý Mão
        'Phúc Đăng Hỏa', 'Phúc Đăng Hỏa', // Giáp Thìn, Ất Tỵ
        'Thiên Hà Thủy', 'Thiên Hà Thủy', // Bính Ngọ, Đinh Mùi
        'Đại Dịch Thổ', 'Đại Dịch Thổ', // Mậu Thân, Kỷ Dậu
        'Thoa Xuyến Kim', 'Thoa Xuyến Kim', // Canh Tuất, Tân Hợi
        'Tang Đố Mộc', 'Tang Đố Mộc', // Nhâm Tý, Quý Sửu
        'Đại Khê Thủy', 'Đại Khê Thủy', // Giáp Dần, Ất Mão
        'Sa Trung Thổ', 'Sa Trung Thổ', // Bính Thìn, Đinh Tỵ
        'Thiên Thượng Hỏa', 'Thiên Thượng Hỏa', // Mậu Ngọ, Kỷ Mùi
        'Thạch Lựu Mộc', 'Thạch Lựu Mộc', // Canh Thân, Tân Dậu
        'Đại Hải Thủy', 'Đại Hải Thủy', // Nhâm Tuất, Quý Hợi
    ];

    // Lộc Tồn positions by Can năm index
    const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
    // Giáp→Dần, Ất→Mão, Bính→Tỵ, Đinh→Ngọ, Mậu→Tỵ, Kỷ→Ngọ, Canh→Thân, Tân→Dậu, Nhâm→Hợi, Quý→Tý

    // Thiên Khôi & Thiên Việt positions by Can năm
    const THIEN_KHOI = [1, 0, 11, 11, 1, 0, 7, 7, 3, 3];
    const THIEN_VIET = [7, 8, 9, 9, 7, 8, 1, 1, 5, 5];

    // Tử Vi group offsets (nghịch bố from Tử Vi position)
    const TU_VI_GROUP_OFFSETS = [0, -1, -3, -4, -6, -9];
    const TU_VI_GROUP_NAMES = ['Tử Vi', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh'];

    // Thiên Phủ group offsets (thuận bố from Thiên Phủ position)
    const THIEN_PHU_GROUP_OFFSETS = [0, 1, 2, 3, 4, 5, 6, 10];
    const THIEN_PHU_GROUP_NAMES = ['Thiên Phủ', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Phá Quân'];

    // All 14 main stars
    const CHINH_TINH = [
        'Tử Vi', 'Thiên Cơ', 'Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Liêm Trinh',
        'Thiên Phủ', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Phá Quân'
    ];

    // Star ratings/nature: Cát (lucky), Hung (unlucky), Trung tính (neutral)
    const SAO_TINH = {
        // Chính tinh
        'Tử Vi': 'cat', 'Thiên Cơ': 'cat', 'Thái Dương': 'cat', 'Vũ Khúc': 'cat',
        'Thiên Đồng': 'cat', 'Liêm Trinh': 'hung',
        'Thiên Phủ': 'cat', 'Thái Âm': 'cat', 'Tham Lang': 'trung', 'Cự Môn': 'hung',
        'Thiên Tướng': 'cat', 'Thiên Lương': 'cat', 'Thất Sát': 'hung', 'Phá Quân': 'hung',
        // Phụ tinh
        'Tả Phù': 'cat', 'Hữu Bật': 'cat', 'Văn Xương': 'cat', 'Văn Khúc': 'cat',
        'Lộc Tồn': 'cat', 'Thiên Mã': 'cat',
        'Kình Dương': 'hung', 'Đà La': 'hung',
        'Hỏa Tinh': 'hung', 'Linh Tinh': 'hung',
        'Địa Không': 'hung', 'Địa Kiếp': 'hung',
        'Thiên Khôi': 'cat', 'Thiên Việt': 'cat',
        'Thiên Khốc': 'hung', 'Thiên Hư': 'hung',
        // Hóa tinh
        'Hóa Lộc': 'cat', 'Hóa Quyền': 'cat', 'Hóa Khoa': 'cat', 'Hóa Kỵ': 'hung',
        // Tràng Sinh group
        'Tràng Sinh': 'cat', 'Mộc Dục': 'trung', 'Quan Đới': 'cat', 'Lâm Quan': 'cat',
        'Đế Vượng': 'cat', 'Suy': 'hung', 'Bệnh': 'hung', 'Tử Vi Tinh': 'hung',
        'Mộ': 'trung', 'Tuyệt': 'hung', 'Thai': 'trung', 'Dưỡng': 'cat',
    };

    // Hóa Tinh table - maps Can năm to which main star gets each Hóa
    // Format: [Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ]
    const HOA_TINH_TABLE = [
        ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'],     // Giáp
        ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],           // Ất
        ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'],     // Bính
        ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],           // Đinh
        ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'],           // Mậu
        ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],        // Kỷ
        ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'],        // Canh
        ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],          // Tân
        ['Thiên Lương', 'Tử Vi', 'Tả Phù', 'Vũ Khúc'],             // Nhâm
        ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang'],             // Quý
    ];

    // Thai Tuế group (12 stars) - placed starting from Chi năm position, going thuận
    const THAI_TUE_GROUP = [
        'Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm',
        'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức',
        'Bạch Hổ', 'Phúc Đức Tinh', 'Điếu Khách', 'Trực Phù'
    ];

    // Tràng Sinh group (12 stars)
    const TRANG_SINH_GROUP = [
        'Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan',
        'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'
    ];

    // Tràng Sinh starting positions by Cục hành
    const TRANG_SINH_START = {
        2: 8,  // Thủy: Thân
        3: 11, // Mộc: Hợi
        4: 5,  // Kim: Tỵ
        5: 8,  // Thổ: Thân
        6: 2,  // Hỏa: Dần
    };

    // Thiên Mã positions by Chi năm
    const THIEN_MA = [2, 11, 8, 5, 2, 11, 8, 5, 2, 11, 8, 5];
    // Tý→Dần, Sửu→Hợi, Dần→Thân, Mão→Tỵ, cycle repeats

    // Hỏa Tinh starting position by Chi năm group
    // Dần Ngọ Tuất → Sửu, Thân Tý Thìn → Dần, Tỵ Dậu Sửu → Mão, Hợi Mão Mùi → Dậu
    const HOA_TINH_START = {
        0: 2, 1: 3, 2: 1, 3: 9, 4: 2, 5: 3, 6: 1, 7: 9, 8: 2, 9: 3, 10: 1, 11: 9
    };

    // Linh Tinh starting position by Chi năm group
    // Dần Ngọ Tuất (2,6,10) → Mão (3)
    // Thân Tý Thìn (8,0,4) → Tuất (10)
    // Tỵ Dậu Sửu (5,9,1)   → Hợi (11)
    // Hợi Mão Mùi (11,3,7) → Thìn (4)
    const LINH_TINH_START = {
        0: 10, // Tý  → Tuất
        1: 11, // Sửu → Hợi
        2: 3,  // Dần → Mão
        3: 4,  // Mão → Thìn
        4: 10, // Thìn → Tuất
        5: 11, // Tỵ  → Hợi
        6: 3,  // Ngọ → Mão
        7: 4,  // Mùi → Thìn
        8: 10, // Thân → Tuất
        9: 11, // Dậu → Hợi
        10: 3, // Tuất → Mão
        11: 4, // Hợi → Thìn
    };

    // Grid positions for the 4x4 chart layout
    // Maps Địa Chi index to [row, col] in a 4x4 grid
    const GRID_POS = {
        0: [3, 2],  // Tý
        1: [3, 1],  // Sửu
        2: [3, 0],  // Dần
        3: [2, 0],  // Mão
        4: [1, 0],  // Thìn
        5: [0, 0],  // Tỵ
        6: [0, 1],  // Ngọ
        7: [0, 2],  // Mùi
        8: [0, 3],  // Thân
        9: [1, 3],  // Dậu
        10: [2, 3], // Tuất
        11: [3, 3], // Hợi
    };

    return {
        THIEN_CAN,
        DIA_CHI,
        CON_GIAP,
        NGU_HANH,
        NGU_HANH_EMOJI,
        NGU_HANH_COLOR,
        CUC_NAME,
        CUC_HANH,
        CUC_TABLE,
        CUNG_NAMES,
        CUNG_EMOJI,
        GIO_SINH,
        NAP_AM,
        LOC_TON,
        THIEN_KHOI,
        THIEN_VIET,
        TU_VI_GROUP_OFFSETS,
        TU_VI_GROUP_NAMES,
        THIEN_PHU_GROUP_OFFSETS,
        THIEN_PHU_GROUP_NAMES,
        CHINH_TINH,
        SAO_TINH,
        HOA_TINH_TABLE,
        THAI_TUE_GROUP,
        TRANG_SINH_GROUP,
        TRANG_SINH_START,
        THIEN_MA,
        HOA_TINH_START,
        LINH_TINH_START,
        GRID_POS,
    };
})();
