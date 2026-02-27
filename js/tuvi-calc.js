/**
 * Tử Vi Calculation Engine
 * Core algorithms for creating a Tử Vi chart (Lá Số Tử Vi)
 */

const TuViCalc = (function () {
    const C = TuViConst;

    /**
     * Get Can Chi of a lunar year
     */
    function getCanChiNam(lunarYear) {
        let canIndex = (lunarYear + 6) % 10;
        let chiIndex = (lunarYear + 8) % 12;
        return { canIndex, chiIndex, name: C.THIEN_CAN[canIndex] + ' ' + C.DIA_CHI[chiIndex] };
    }

    /**
     * Get Can of a lunar month
     * Rule: Năm Giáp/Kỷ khởi tháng Giêng là Bính Dần
     */
    function getCanThang(canNam, thangAm) {
        // canNam: 0-9, thangAm: 1-12
        let startCan = (canNam % 5) * 2 + 2;
        let canThang = (startCan + thangAm - 1) % 10;
        return canThang;
    }

    /**
     * Get Can of a day (simplified - uses Julian Day)
     */
    function getCanNgay(jd) {
        return (jd + 9) % 10;
    }

    /**
     * Get Chi of a day
     */
    function getChiNgay(jd) {
        return (jd + 1) % 12;
    }

    /**
     * Get Nạp Âm of a year
     * Uses the 60-year Giáp Tý cycle
     */
    function getNapAm(lunarYear) {
        let cycleIdx = ((lunarYear - 4) % 60 + 60) % 60;
        let napAmIdx = Math.floor(cycleIdx / 2) % 30;
        return C.NAP_AM[napAmIdx] || 'Không xác định';
    }

    /**
     * Calculate Mệnh cung position
     * Start from Dần (2), count thuận by month, then nghịch by giờ
     */
    function anMenh(thangAm, gioIndex) {
        // thangAm: 1-12, gioIndex: 0-11 (Tý=0, Sửu=1, ...)
        let pos = ((thangAm + 1 - gioIndex) % 12 + 12) % 12;
        return pos;
    }

    /**
     * Calculate Thân cung position
     * Start from Dần (2), count thuận by month, then thuận by giờ
     */
    function anThan(thangAm, gioIndex) {
        let pos = ((thangAm + 1 + gioIndex) % 12 + 12) % 12;
        return pos;
    }

    /**
     * Place 12 palaces starting from Mệnh position
     * Going counter-clockwise (decreasing index) from Mệnh
     */
    function an12Cung(menhPos) {
        let cung = {};
        for (let i = 0; i < 12; i++) {
            let pos = ((menhPos - i) % 12 + 12) % 12;
            cung[pos] = C.CUNG_NAMES[i];
        }
        return cung;
    }

    /**
     * Determine Can of each palace
     * Based on Can năm and the Địa Chi of the palace
     */
    function getCanCung(canNam, chiCung) {
        // Rule: Based on Can năm, Dần cung has specific Can
        // Giáp/Kỷ → Dần starts with Bính
        // Ất/Canh → Dần starts with Mậu
        // Bính/Tân → Dần starts with Canh
        // Đinh/Nhâm → Dần starts with Nhâm
        // Mậu/Quý → Dần starts with Giáp
        const danCan = ((canNam % 5) * 2 + 2) % 10;
        const offset = (chiCung - 2 + 12) % 12;
        return (danCan + offset) % 10;
    }

    /**
     * Determine Cục number
     */
    function xacDinhCuc(canNam, menhPos) {
        let canGroup = canNam % 5;
        let chiGroup = Math.floor(menhPos / 2);
        return C.CUC_TABLE[canGroup][chiGroup];
    }

    /**
     * Place Tử Vi star
     * Based on lunar day (ngày âm) and Cục number (cục số)
     * Uses standard formula
     */
    function anTuVi(ngayAm, cuc) {
        // Tử Vi position = Dần (2) + steps based on ngayAm and cục
        // Formula: divide ngayAm by cuc
        // If divisible: pos = Dần + quotient - 1 (thuận)
        // If remainder: pos = Dần - quotient (nghịch) + remainder - 1 (thuận from there)

        let dv = Math.floor((ngayAm - 1) / cuc);
        let du = (ngayAm - 1) % cuc;

        // For even quotient: start from Dần+(dv) thuận, then go thuận by du
        // For odd quotient: start from Dần+(dv) thuận, then go nghịch by du
        let basePos;
        if (du === 0) {
            basePos = (2 + dv) % 12;
        } else {
            if (dv % 2 === 0) {
                // Even: go thuận from Dần+dv+1
                basePos = (2 + dv + 1 + du - 1) % 12;
            } else {
                // Odd: go nghịch from Dần+dv+1
                basePos = ((2 + dv + 1 - du + 1) % 12 + 12) % 12;
            }
        }

        return basePos;
    }

    /**
     * Place Thiên Phủ (mirror of Tử Vi across Dần-Thân axis)
     */
    function anThienPhu(tuViPos) {
        return ((4 - tuViPos) % 12 + 12) % 12;
    }

    /**
     * Place all 14 main stars (Chính Tinh)
     * Returns object mapping position -> array of star names
     */
    function anChinhTinh(tuViPos) {
        let stars = {};
        for (let i = 0; i < 12; i++) stars[i] = [];

        // Tử Vi group (nghịch bố)
        for (let i = 0; i < C.TU_VI_GROUP_NAMES.length; i++) {
            let pos = ((tuViPos + C.TU_VI_GROUP_OFFSETS[i]) % 12 + 12) % 12;
            stars[pos].push(C.TU_VI_GROUP_NAMES[i]);
        }

        // Thiên Phủ group (thuận bố)
        let thienPhuPos = anThienPhu(tuViPos);
        for (let i = 0; i < C.THIEN_PHU_GROUP_NAMES.length; i++) {
            let pos = (thienPhuPos + C.THIEN_PHU_GROUP_OFFSETS[i]) % 12;
            stars[pos].push(C.THIEN_PHU_GROUP_NAMES[i]);
        }

        return stars;
    }

    /**
     * Place auxiliary stars (Phụ Tinh)
     */
    function anPhuTinh(canNam, chiNam, thangAm, gioIndex, cuc, gender) {
        let stars = {};
        for (let i = 0; i < 12; i++) stars[i] = [];

        // Tả Phù: khởi Thìn (4), thuận hành theo tháng
        let taPhu = (thangAm + 3) % 12;
        stars[taPhu].push('Tả Phù');

        // Hữu Bật: khởi Tuất (10), nghịch hành theo tháng
        let huuBat = ((11 - thangAm) % 12 + 12) % 12;
        stars[huuBat].push('Hữu Bật');

        // Văn Xương: khởi Tuất (10), nghịch hành theo giờ
        let vanXuong = ((10 - gioIndex) % 12 + 12) % 12;
        stars[vanXuong].push('Văn Xương');

        // Văn Khúc: khởi Thìn (4), thuận hành theo giờ
        let vanKhuc = (4 + gioIndex) % 12;
        stars[vanKhuc].push('Văn Khúc');

        // Lộc Tồn
        let locTon = C.LOC_TON[canNam];
        stars[locTon].push('Lộc Tồn');

        // Kình Dương (Lộc Tồn + 1)
        let kinhDuong = (locTon + 1) % 12;
        stars[kinhDuong].push('Kình Dương');

        // Đà La (Lộc Tồn - 1)
        let daLa = (locTon - 1 + 12) % 12;
        stars[daLa].push('Đà La');

        // Thiên Khôi
        stars[C.THIEN_KHOI[canNam]].push('Thiên Khôi');

        // Thiên Việt
        stars[C.THIEN_VIET[canNam]].push('Thiên Việt');

        // Địa Không: khởi Hợi (11), nghịch hành theo giờ
        let diaKhong = ((11 - gioIndex) % 12 + 12) % 12;
        stars[diaKhong].push('Địa Không');

        // Địa Kiếp: khởi Hợi (11), thuận hành theo giờ
        let diaKiep = (11 + gioIndex) % 12;
        stars[diaKiep].push('Địa Kiếp');

        // Thiên Mã
        let thienMa = C.THIEN_MA[chiNam];
        stars[thienMa].push('Thiên Mã');

        // Hỏa Tinh: based on Chi năm, count thuận from start by giờ
        let hoaTinhStart = C.HOA_TINH_START[chiNam];
        let hoaTinh = (hoaTinhStart + gioIndex) % 12;
        stars[hoaTinh].push('Hỏa Tinh');

        // Linh Tinh
        let linhTinhStart = C.LINH_TINH_START[chiNam];
        let linhTinh = (linhTinhStart + gioIndex) % 12;
        stars[linhTinh].push('Linh Tinh');

        // Thiên Khốc: Chi năm + 6 nghịch
        let thienKhoc = ((6 + chiNam) % 12 + 12) % 12;
        stars[thienKhoc].push('Thiên Khốc');

        // Thiên Hư: Chi năm + 6 thuận
        let thienHu = ((6 - chiNam) % 12 + 12) % 12;
        stars[thienHu].push('Thiên Hư');

        return stars;
    }

    /**
     * Place Hóa Tinh (Transforming Stars)
     * These modify existing main stars
     */
    function anHoaTinh(canNam, allStars) {
        let hoaNames = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
        let targets = C.HOA_TINH_TABLE[canNam];
        let result = {};

        for (let i = 0; i < 4; i++) {
            let targetStar = targets[i];
            // Find which position has this star
            for (let pos = 0; pos < 12; pos++) {
                if (allStars[pos] && allStars[pos].includes(targetStar)) {
                    if (!result[pos]) result[pos] = [];
                    result[pos].push(hoaNames[i]);
                    break;
                }
            }
        }

        return result;
    }

    /**
     * Place Thái Tuế group (12 stars based on Chi năm)
     */
    function anThaiTue(chiNam) {
        let stars = {};
        for (let i = 0; i < 12; i++) stars[i] = [];

        for (let i = 0; i < 12; i++) {
            let pos = (chiNam + i) % 12;
            stars[pos].push(C.THAI_TUE_GROUP[i]);
        }

        return stars;
    }

    /**
     * Place Tràng Sinh group (12 stars based on Cục and gender/âm dương)
     */
    function anTrangSinh(cuc, canNam, gender) {
        let stars = {};
        for (let i = 0; i < 12; i++) stars[i] = [];

        let startPos = C.TRANG_SINH_START[cuc];

        // Determine direction: thuận or nghịch
        let isDuong = canNam % 2 === 0;
        let isMale = gender === 'nam';
        let isThuan = (isDuong && isMale) || (!isDuong && !isMale);

        for (let i = 0; i < 12; i++) {
            let pos;
            if (isThuan) {
                pos = (startPos + i) % 12;
            } else {
                pos = ((startPos - i) % 12 + 12) % 12;
            }
            stars[pos].push(C.TRANG_SINH_GROUP[i]);
        }

        return stars;
    }

    /**
     * Determine thuận/nghịch cục (direction)
     */
    function isThuan(canNam, gender) {
        let isDuong = canNam % 2 === 0;
        let isMale = gender === 'nam';
        return (isDuong && isMale) || (!isDuong && !isMale);
    }

    /**
     * Main function: Create complete Tử Vi chart
     * @param {Object} info - Birth information
     * @param {number} info.ngayAm - Lunar day (1-30)
     * @param {number} info.thangAm - Lunar month (1-12)
     * @param {number} info.namAm - Lunar year
     * @param {number} info.gioIndex - Hour index (0-11, Tý=0)
     * @param {string} info.gender - 'nam' or 'nu'
     * @param {boolean} info.isLeapMonth - Is leap month
     * @returns {Object} Complete chart data
     */
    function lapLaSo(info) {
        let { ngayAm, thangAm, namAm, gioIndex, gender, isLeapMonth } = info;

        // 1. Can Chi năm
        let canChi = getCanChiNam(namAm);
        let canNam = canChi.canIndex;
        let chiNam = canChi.chiIndex;

        // 2. Nạp Âm
        let napAm = getNapAm(namAm);

        // 3. An Mệnh & Thân
        let menhPos = anMenh(thangAm, gioIndex);
        let thanPos = anThan(thangAm, gioIndex);

        // 4. An 12 cung
        let cungMap = an12Cung(menhPos);

        // 5. Can of each palace
        let canCung = {};
        for (let pos = 0; pos < 12; pos++) {
            canCung[pos] = getCanCung(canNam, pos);
        }

        // 6. Determine Cục
        let cuc = xacDinhCuc(canNam, menhPos);
        let cucName = C.CUC_NAME[cuc];

        // 7. An Tử Vi
        let tuViPos = anTuVi(ngayAm, cuc);

        // 8. An all 14 main stars
        let chinhTinh = anChinhTinh(tuViPos);

        // 9. An auxiliary stars
        let phuTinh = anPhuTinh(canNam, chiNam, thangAm, gioIndex, cuc, gender);

        // 10. Merge all stars
        let allStars = {};
        for (let i = 0; i < 12; i++) {
            allStars[i] = [...(chinhTinh[i] || []), ...(phuTinh[i] || [])];
        }

        // 11. An Hóa Tinh
        let hoaTinh = anHoaTinh(canNam, allStars);
        for (let pos in hoaTinh) {
            allStars[pos] = [...allStars[pos], ...hoaTinh[pos]];
        }

        // 12. An Thái Tuế group
        let thaiTue = anThaiTue(chiNam);
        for (let pos in thaiTue) {
            allStars[pos] = [...allStars[pos], ...thaiTue[pos]];
        }

        // 13. An Tràng Sinh group
        let trangSinh = anTrangSinh(cuc, canNam, gender);
        for (let pos in trangSinh) {
            allStars[pos] = [...allStars[pos], ...trangSinh[pos]];
        }

        // 14. Build result
        let result = {
            // Birth info
            ngayAm, thangAm, namAm, gioIndex, gender, isLeapMonth,
            // Calculated info
            canChi,
            napAm,
            conGiap: C.CON_GIAP[chiNam],
            menhPos,
            thanPos,
            cuc,
            cucName,
            tuViPos,
            thienPhuPos: anThienPhu(tuViPos),
            thuan: isThuan(canNam, gender),
            // Palace data
            cungMap,
            canCung,
            // Stars
            chinhTinh,
            phuTinh,
            hoaTinh,
            thaiTue,
            trangSinh,
            allStars,
            // Lookup helpers
            canNam,
            chiNam,
        };

        return result;
    }

    /**
     * Calculate Đại Hạn (Major Period) for a given chart
     * Each Đại Hạn lasts as many years as the Cục number
     */
    function tinhDaiHan(laSo) {
        let results = [];
        let cuc = laSo.cuc;
        let startAge = cuc; // Đại hạn starts at age = Cục number
        let isThuan = laSo.thuan;

        for (let i = 0; i < 12; i++) {
            let pos;
            if (isThuan) {
                pos = (laSo.menhPos + i) % 12;
            } else {
                pos = ((laSo.menhPos - i) % 12 + 12) % 12;
            }

            let startYear = laSo.namAm + startAge + i * 10;
            let endYear = startYear + 9;
            let startAge2 = startAge + i * 10;
            let endAge = startAge2 + 9;

            results.push({
                pos,
                cungName: laSo.cungMap[pos],
                startAge: startAge2,
                endAge: endAge,
                startYear,
                endYear,
                canCung: laSo.canCung[pos],
            });
        }

        return results;
    }

    /**
     * Calculate Tiểu Hạn for a given year
     */
    function tinhTieuHan(laSo, year) {
        let age = year - laSo.namAm;
        if (age < 0) age = 0;
        let chiYear = (year + 8) % 12;

        // Tiểu hạn based on gender and chi of current year
        let isMale = laSo.gender === 'nam';
        let startPos;

        if (isMale) {
            // Nam: Tiểu hạn khởi from specific position based on Chi năm sinh
            let chiSinh = laSo.chiNam;
            // Simplified: Tiểu hạn position relates to the current year's Chi
            startPos = chiYear;
        } else {
            // Nữ: different starting point
            startPos = ((12 - chiYear + 2 * laSo.chiNam) % 12 + 12) % 12;
        }

        return {
            pos: startPos,
            cungName: laSo.cungMap[startPos],
            year,
            age,
        };
    }

    /**
     * Check compatibility between two charts
     */
    function xemTuongHop(chart1, chart2) {
        let score = 0;
        let details = [];

        // 1. Ngũ Hành tương sinh/khắc
        let hanh1 = C.CUC_HANH[chart1.cuc];
        let hanh2 = C.CUC_HANH[chart2.cuc];

        const tuongSinh = [
            ['Kim', 'Thủy'], ['Thủy', 'Mộc'], ['Mộc', 'Hỏa'],
            ['Hỏa', 'Thổ'], ['Thổ', 'Kim']
        ];
        const tuongKhac = [
            ['Kim', 'Mộc'], ['Mộc', 'Thổ'], ['Thổ', 'Thủy'],
            ['Thủy', 'Hỏa'], ['Hỏa', 'Kim']
        ];

        let isSinh = tuongSinh.some(([a, b]) => (a === hanh1 && b === hanh2) || (a === hanh2 && b === hanh1));
        let isKhac = tuongKhac.some(([a, b]) => (a === hanh1 && b === hanh2) || (a === hanh2 && b === hanh1));

        if (hanh1 === hanh2) {
            score += 20;
            details.push({ type: 'good', text: `🤝 Cùng mệnh ${hanh1} - Hòa hợp tốt!` });
        } else if (isSinh) {
            score += 25;
            details.push({ type: 'great', text: `💕 ${hanh1} và ${hanh2} tương sinh - Rất hợp!` });
        } else if (isKhac) {
            score -= 15;
            details.push({ type: 'bad', text: `⚡ ${hanh1} và ${hanh2} tương khắc - Cần cẩn thận!` });
        } else {
            score += 10;
            details.push({ type: 'neutral', text: `😊 ${hanh1} và ${hanh2} - Bình thường` });
        }

        // 2. Tam hợp / Lục hợp Chi năm
        let chi1 = chart1.chiNam;
        let chi2 = chart2.chiNam;

        const tamHop = [[0, 4, 8], [1, 5, 9], [2, 6, 10], [3, 7, 11]];
        const lucHop = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
        const lucXung = [[0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]];

        let isTamHop = tamHop.some(group => group.includes(chi1) && group.includes(chi2));
        let isLucHop = lucHop.some(([a, b]) => (a === chi1 && b === chi2) || (a === chi2 && b === chi1));
        let isLucXung = lucXung.some(([a, b]) => (a === chi1 && b === chi2) || (a === chi2 && b === chi1));

        if (isLucHop) {
            score += 25;
            details.push({ type: 'great', text: `💑 Tuổi ${C.DIA_CHI[chi1]} và ${C.DIA_CHI[chi2]} Lục Hợp - Cực kỳ hợp!` });
        } else if (isTamHop) {
            score += 20;
            details.push({ type: 'good', text: `👫 Tuổi ${C.DIA_CHI[chi1]} và ${C.DIA_CHI[chi2]} Tam Hợp - Rất tốt!` });
        } else if (isLucXung) {
            score -= 20;
            details.push({ type: 'bad', text: `💔 Tuổi ${C.DIA_CHI[chi1]} và ${C.DIA_CHI[chi2]} Lục Xung - Xung khắc!` });
        }

        // 3. Check Mệnh cung interaction
        let menhDiff = Math.abs(chart1.menhPos - chart2.menhPos);
        if (menhDiff === 0) {
            score += 15;
            details.push({ type: 'good', text: '🏠 Cùng cung Mệnh - Đồng cảm tốt!' });
        } else if (menhDiff === 4 || menhDiff === 8) {
            score += 10;
            details.push({ type: 'good', text: '🌟 Mệnh cung tam hợp - Hỗ trợ nhau!' });
        } else if (menhDiff === 6) {
            score -= 10;
            details.push({ type: 'bad', text: '😰 Mệnh cung đối xung - Dễ mâu thuẫn!' });
        }

        // 4. Star compatibility check
        let catCount1 = 0, catCount2 = 0;
        let menhStars1 = chart1.allStars[chart1.menhPos] || [];
        let menhStars2 = chart2.allStars[chart2.menhPos] || [];

        menhStars1.forEach(star => {
            if (C.SAO_TINH[star] === 'cat') catCount1++;
        });
        menhStars2.forEach(star => {
            if (C.SAO_TINH[star] === 'cat') catCount2++;
        });

        if (catCount1 >= 2 && catCount2 >= 2) {
            score += 15;
            details.push({ type: 'great', text: '✨ Cả hai đều có nhiều cát tinh ở Mệnh - Tương hỗ tuyệt vời!' });
        }

        // Normalize score to 0-100
        score = Math.max(0, Math.min(100, score + 50));

        let rating;
        if (score >= 85) rating = { text: 'Thiên Tác Chi Hợp! 💖', emoji: '💖', level: 'perfect' };
        else if (score >= 70) rating = { text: 'Rất hợp nhau! 💕', emoji: '💕', level: 'great' };
        else if (score >= 55) rating = { text: 'Khá tốt! 😊', emoji: '😊', level: 'good' };
        else if (score >= 40) rating = { text: 'Bình thường 😐', emoji: '😐', level: 'neutral' };
        else if (score >= 25) rating = { text: 'Hơi khắc 😟', emoji: '😟', level: 'bad' };
        else rating = { text: 'Xung khắc nhiều 😰', emoji: '😰', level: 'terrible' };

        return { score, rating, details, hanh1, hanh2 };
    }

    return {
        getCanChiNam,
        getCanThang,
        getNapAm,
        anMenh,
        anThan,
        an12Cung,
        xacDinhCuc,
        anTuVi,
        anThienPhu,
        anChinhTinh,
        anPhuTinh,
        anHoaTinh,
        anThaiTue,
        anTrangSinh,
        isThuan,
        lapLaSo,
        tinhDaiHan,
        tinhTieuHan,
        xemTuongHop,
        getCanCung,
    };
})();
