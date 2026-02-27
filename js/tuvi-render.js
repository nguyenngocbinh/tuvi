/**
 * Tử Vi Chart Renderer
 * Renders the Lá Số as a visual 4x4 grid chart
 */

const TuViRender = (function () {
    const C = TuViConst;

    /**
     * Create the 4x4 grid chart HTML
     */
    function renderChart(laSo) {
        let html = '<div class="tuvi-chart">';

        // Build 4x4 grid
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                // Check if this is cung (border cell) or center
                if ((row === 1 || row === 2) && (col === 1 || col === 2)) {
                    // Center cells
                    if (row === 1 && col === 1) {
                        html += renderCenterInfo(laSo);
                    }
                    // Other center cells are merged, skip
                    continue;
                }

                // Find which Địa Chi is at this grid position
                let diaChiIdx = -1;
                for (let dc = 0; dc < 12; dc++) {
                    let [r, c] = C.GRID_POS[dc];
                    if (r === row && c === col) {
                        diaChiIdx = dc;
                        break;
                    }
                }

                if (diaChiIdx >= 0) {
                    html += renderCung(laSo, diaChiIdx);
                }
            }
        }

        html += '</div>';
        return html;
    }

    /**
     * Render center info panel
     */
    function renderCenterInfo(laSo) {
        let gioName = C.GIO_SINH[laSo.gioIndex];
        let genderText = laSo.gender === 'nam' ? '👦 Nam' : '👧 Nữ';
        let thuanText = laSo.thuan ? '☯️ Thuận Cục' : '☯️ Nghịch Cục';

        return `
        <div class="chart-center" style="grid-row: 2 / 4; grid-column: 2 / 4;">
            <div class="center-title">🔮 Lá Số Tử Vi</div>
            <div class="center-info">
                <div class="info-row">${genderText} | ${laSo.canChi.name}</div>
                <div class="info-row">${laSo.conGiap}</div>
                <div class="info-row">📅 ${laSo.ngayAm}/${laSo.thangAm}${laSo.isLeapMonth ? ' (nhuận)' : ''} ÂL</div>
                <div class="info-row">⏰ Giờ ${gioName.emoji} ${gioName.name} (${gioName.range})</div>
                <div class="info-row">📜 ${laSo.napAm}</div>
                <div class="info-row">${laSo.cucName}</div>
                <div class="info-row">${thuanText}</div>
                <div class="info-row menh-than">
                    <span class="badge badge-menh">Mệnh: ${C.DIA_CHI[laSo.menhPos]}</span>
                    <span class="badge badge-than">Thân: ${C.DIA_CHI[laSo.thanPos]}</span>
                </div>
            </div>
        </div>`;
    }

    /**
     * Render a single cung (palace) cell
     */
    function renderCung(laSo, diaChiIdx) {
        let [row, col] = C.GRID_POS[diaChiIdx];
        let cungName = laSo.cungMap[diaChiIdx] || '';
        let canIdx = laSo.canCung[diaChiIdx];
        let canName = C.THIEN_CAN[canIdx];
        let chiName = C.DIA_CHI[diaChiIdx];
        let stars = laSo.allStars[diaChiIdx] || [];

        let isMenh = diaChiIdx === laSo.menhPos;
        let isThan = diaChiIdx === laSo.thanPos;

        let cungClass = 'cung-cell';
        if (isMenh) cungClass += ' cung-menh';
        if (isThan) cungClass += ' cung-than';

        // Separate stars by type
        let chinhTinhList = stars.filter(s => C.CHINH_TINH.includes(s));
        let hoaTinhList = stars.filter(s => ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].includes(s));
        let phuTinhCat = stars.filter(s => !C.CHINH_TINH.includes(s) && !['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].includes(s) && C.SAO_TINH[s] === 'cat');
        let phuTinhHung = stars.filter(s => !C.CHINH_TINH.includes(s) && !['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].includes(s) && C.SAO_TINH[s] === 'hung');
        let phuTinhTrung = stars.filter(s => !C.CHINH_TINH.includes(s) && !['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].includes(s) && C.SAO_TINH[s] === 'trung');

        // Cung emoji
        let cungEmoji = C.CUNG_EMOJI[cungName] || '';

        let html = `
        <div class="${cungClass}" data-pos="${diaChiIdx}" style="grid-row: ${row + 1}; grid-column: ${col + 1};"
             onclick="App.showCungDetail(${diaChiIdx})">
            <div class="cung-header">
                <span class="cung-canchi">${canName} ${chiName}</span>
                <span class="cung-name">${cungEmoji} ${cungName}</span>
                ${isMenh ? '<span class="tag tag-menh">Mệnh</span>' : ''}
                ${isThan ? '<span class="tag tag-than">Thân</span>' : ''}
            </div>
            <div class="cung-stars">`;

        // Chính tinh
        chinhTinhList.forEach(star => {
            let info = TuViData.SAO_INFO[star];
            let emoji = info ? info.emoji : '⭐';
            let tinh = C.SAO_TINH[star];
            html += `<span class="star star-chinh star-${tinh}" title="${star}">${emoji}${star}</span>`;
        });

        // Hóa tinh
        hoaTinhList.forEach(star => {
            let info = TuViData.SAO_INFO[star];
            let emoji = info ? info.emoji : '🔄';
            let tinh = C.SAO_TINH[star];
            html += `<span class="star star-hoa star-${tinh}" title="${star}">${emoji}${star}</span>`;
        });

        // Phụ tinh cát
        phuTinhCat.forEach(star => {
            let info = TuViData.SAO_INFO[star];
            let emoji = info ? info.emoji : '✨';
            html += `<span class="star star-phu star-cat" title="${star}">${emoji}${star}</span>`;
        });

        // Phụ tinh hung
        phuTinhHung.forEach(star => {
            let info = TuViData.SAO_INFO[star];
            let emoji = info ? info.emoji : '⚡';
            html += `<span class="star star-phu star-hung" title="${star}">${emoji}${star}</span>`;
        });

        // Phụ tinh trung tính & minor stars (Thái Tuế group, Tràng Sinh group)
        let otherStars = stars.filter(s =>
            !C.CHINH_TINH.includes(s) &&
            !['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].includes(s) &&
            !phuTinhCat.includes(s) &&
            !phuTinhHung.includes(s)
        );
        if (otherStars.length > 0) {
            html += `<div class="star-minor">`;
            otherStars.forEach(star => {
                html += `<span class="star star-minor-item" title="${star}">${star}</span>`;
            });
            html += `</div>`;
        }

        html += `</div></div>`;
        return html;
    }

    /**
     * Render Đại Hạn overlay
     */
    function renderDaiHan(laSo) {
        let daiHan = TuViCalc.tinhDaiHan(laSo);
        let html = '<div class="dai-han-list">';

        daiHan.forEach(dh => {
            let canName = C.THIEN_CAN[dh.canCung];
            let chiName = C.DIA_CHI[dh.pos];
            html += `
            <div class="dai-han-item" data-pos="${dh.pos}">
                <div class="dh-age">${dh.startAge} - ${dh.endAge} tuổi</div>
                <div class="dh-cung">${dh.cungName} (${canName} ${chiName})</div>
            </div>`;
        });

        html += '</div>';
        return html;
    }

    /**
     * Render Vận Hạn Năm (Annual Fortune)
     */
    function renderVanHanNam(laSo, year) {
        let currentAge = year - laSo.namAm;
        if (currentAge < 0) currentAge = 0;

        let canChiNam = TuViCalc.getCanChiNam(year);
        let tieuHan = TuViCalc.tinhTieuHan(laSo, year);
        let daiHan = TuViCalc.tinhDaiHan(laSo);

        // Find current đại hạn
        let currentDH = daiHan.find(dh => currentAge >= dh.startAge && currentAge <= dh.endAge);

        let html = `
        <div class="van-han">
            <div class="van-han-header">
                <h3>📅 Vận Hạn Năm ${year}</h3>
                <div class="vh-info">
                    <span>🎂 ${currentAge} tuổi</span>
                    <span>🐲 Năm ${canChiNam.name}</span>
                </div>
            </div>

            <div class="vh-section">
                <h4>🔮 Đại Hạn (10 năm)</h4>
                ${currentDH ? `
                <div class="vh-card vh-dai-han">
                    <div class="vh-card-title">${currentDH.cungName} (${currentDH.startAge}-${currentDH.endAge} tuổi)</div>
                    <div class="vh-card-detail">
                        ${renderVanHanStars(laSo, currentDH.pos)}
                    </div>
                </div>
                ` : '<p>Chưa vào đại hạn</p>'}
            </div>

            <div class="vh-section">
                <h4>📍 Tiểu Hạn Năm ${year}</h4>
                <div class="vh-card vh-tieu-han">
                    <div class="vh-card-title">Cung ${tieuHan.cungName} (${C.DIA_CHI[tieuHan.pos]})</div>
                    <div class="vh-card-detail">
                        ${renderVanHanStars(laSo, tieuHan.pos)}
                    </div>
                </div>
            </div>

            <div class="vh-section">
                <h4>🌟 Lưu Niên ${year}</h4>
                <div class="vh-card vh-luu-nien">
                    ${renderLuuNien(laSo, year)}
                </div>
            </div>
        </div>`;

        return html;
    }

    function renderVanHanStars(laSo, pos) {
        let stars = laSo.allStars[pos] || [];
        let catCount = 0, hungCount = 0;

        stars.forEach(s => {
            let tinh = C.SAO_TINH[s];
            if (tinh === 'cat') catCount++;
            else if (tinh === 'hung') hungCount++;
        });

        let assessment;
        if (catCount > hungCount + 2) assessment = { text: 'Rất tốt! 🌈', class: 'great' };
        else if (catCount > hungCount) assessment = { text: 'Khá tốt! 😊', class: 'good' };
        else if (hungCount > catCount + 2) assessment = { text: 'Cần cẩn thận! ⚡', class: 'bad' };
        else if (hungCount > catCount) assessment = { text: 'Hơi khó khăn 😐', class: 'warning' };
        else assessment = { text: 'Bình thường 🙂', class: 'neutral' };

        let mainStars = stars.filter(s => C.CHINH_TINH.includes(s));
        let starHtml = mainStars.map(s => {
            let info = TuViData.SAO_INFO[s];
            return `<span class="star-badge star-${C.SAO_TINH[s]}">${info?.emoji || '⭐'}${s}</span>`;
        }).join('');

        return `
            <div class="vh-assessment ${assessment.class}">${assessment.text}</div>
            <div class="vh-stars">${starHtml || 'Không có chính tinh'}</div>
            <div class="vh-counts">
                <span class="cat-count">⭐ Cát: ${catCount}</span>
                <span class="hung-count">⚡ Hung: ${hungCount}</span>
            </div>`;
    }

    function renderLuuNien(laSo, year) {
        let chiYear = (year + 8) % 12;
        let canYear = (year + 6) % 10;

        // Lưu niên Thái Tuế falls on the Chi of the current year
        let luuNienPos = chiYear;
        let stars = laSo.allStars[luuNienPos] || [];
        let cungName = laSo.cungMap[luuNienPos] || '';

        let mainStars = stars.filter(s => C.CHINH_TINH.includes(s));

        return `
            <div class="vh-card-title">Thái Tuế lưu niên tại cung ${cungName} (${C.DIA_CHI[luuNienPos]})</div>
            <div class="vh-card-detail">
                <div class="vh-stars">${mainStars.map(s => {
            let info = TuViData.SAO_INFO[s];
            return `<span class="star-badge star-${C.SAO_TINH[s]}">${info?.emoji || '⭐'}${s}</span>`;
        }).join('') || 'Không có chính tinh'}</div>
            </div>`;
    }

    /**
     * Render star encyclopedia
     */
    function renderTraCuuSao(starName) {
        let info = TuViData.SAO_INFO[starName];
        if (!info) return '<p>Không tìm thấy thông tin sao này.</p>';

        return `
        <div class="sao-detail">
            <div class="sao-header-big">
                <span class="sao-emoji-big">${info.emoji}</span>
                <h3>${starName}</h3>
                <span class="sao-type">${info.type}</span>
            </div>
            <div class="sao-cathung">${info.catHung}</div>
            <div class="sao-meaning">${info.meaning}</div>
            <div class="sao-detail-text">${info.detail}</div>
        </div>`;
    }

    /**
     * Render star list for encyclopedia
     */
    function renderStarList() {
        let html = '<div class="star-list">';

        // Group by type
        let groups = {
            'Chính Tinh - Nhóm Tử Vi': C.TU_VI_GROUP_NAMES,
            'Chính Tinh - Nhóm Thiên Phủ': C.THIEN_PHU_GROUP_NAMES,
            'Phụ Tinh': ['Tả Phù', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Lộc Tồn', 'Thiên Mã', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thiên Khôi', 'Thiên Việt', 'Thiên Khốc', 'Thiên Hư'],
            'Hóa Tinh': ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'],
        };

        for (let groupName in groups) {
            html += `<div class="star-group">
                <h4>${groupName}</h4>
                <div class="star-group-list">`;

            groups[groupName].forEach(starName => {
                let info = TuViData.SAO_INFO[starName];
                if (info) {
                    let tinh = C.SAO_TINH[starName] || 'trung';
                    html += `
                    <div class="star-card star-${tinh}" onclick="App.showStarDetail('${starName}')">
                        <span class="star-card-emoji">${info.emoji}</span>
                        <span class="star-card-name">${starName}</span>
                        <span class="star-card-type">${tinh === 'cat' ? '⭐ Cát' : tinh === 'hung' ? '⚡ Hung' : '○ Trung'}</span>
                    </div>`;
                }
            });

            html += `</div></div>`;
        }

        html += '</div>';
        return html;
    }

    /**
     * Render compatibility result
     */
    function renderTuongHop(result, info1, info2) {
        let scoreClass = result.score >= 70 ? 'great' : result.score >= 50 ? 'good' : result.score >= 30 ? 'neutral' : 'bad';

        let html = `
        <div class="tuong-hop-result">
            <div class="th-header">
                <h3>💕 Kết Quả Tương Hợp</h3>
            </div>

            <div class="th-persons">
                <div class="th-person">
                    <div class="th-person-emoji">${info1.gender === 'nam' ? '👦' : '👧'}</div>
                    <div class="th-person-name">Người 1</div>
                    <div class="th-person-info">${info1.canChi} | ${TuViConst.CUC_HANH[info1.cuc]}</div>
                </div>
                <div class="th-heart">💕</div>
                <div class="th-person">
                    <div class="th-person-emoji">${info2.gender === 'nam' ? '👦' : '👧'}</div>
                    <div class="th-person-name">Người 2</div>
                    <div class="th-person-info">${info2.canChi} | ${TuViConst.CUC_HANH[info2.cuc]}</div>
                </div>
            </div>

            <div class="th-score-section">
                <div class="th-score ${scoreClass}">
                    <div class="th-score-number">${result.score}</div>
                    <div class="th-score-label">điểm</div>
                </div>
                <div class="th-rating">
                    <span class="th-rating-emoji">${result.rating.emoji}</span>
                    <span class="th-rating-text">${result.rating.text}</span>
                </div>
            </div>

            <div class="th-meter">
                <div class="th-meter-fill" style="width: ${result.score}%"></div>
            </div>

            <div class="th-details">
                <h4>📋 Chi tiết phân tích:</h4>
                ${result.details.map(d => `
                    <div class="th-detail-item th-${d.type}">
                        ${d.text}
                    </div>
                `).join('')}
            </div>
        </div>`;

        return html;
    }

    return {
        renderChart,
        renderDaiHan,
        renderVanHanNam,
        renderTraCuuSao,
        renderStarList,
        renderTuongHop,
    };
})();
