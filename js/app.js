/**
 * Main Application Logic
 * Handles UI interactions, tab navigation, form submissions
 */

const App = (function () {
    let currentLaSo = null;
    let currentTab = 'lap-la-so';

    function init() {
        // Set up event listeners
        setupTabs();
        setupForms();
        setupCalendarToggle();
        populateYearSelects();

        // Show welcome animation
        showWelcome();
    }

    function showWelcome() {
        const stars = document.querySelector('.welcome-stars');
        if (stars) {
            for (let i = 0; i < 20; i++) {
                let star = document.createElement('span');
                star.className = 'floating-star';
                star.textContent = ['⭐', '🌟', '✨', '💫', '🔮'][Math.floor(Math.random() * 5)];
                star.style.left = Math.random() * 100 + '%';
                star.style.animationDelay = Math.random() * 3 + 's';
                star.style.animationDuration = (3 + Math.random() * 4) + 's';
                stars.appendChild(star);
            }
        }
    }

    function setupTabs() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                let tabId = this.dataset.tab;
                switchTab(tabId);
            });
        });
    }

    function switchTab(tabId) {
        currentTab = tabId;

        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabId);
        });

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === tabId);
        });

        // Special initialization for some tabs
        if (tabId === 'tra-cuu' && !document.querySelector('.star-list')?.children.length) {
            document.getElementById('star-list-container').innerHTML = TuViRender.renderStarList();
        }
    }

    function setupCalendarToggle() {
        const toggleBtns = document.querySelectorAll('.calendar-toggle-btn');
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                let calType = this.dataset.calType;
                let formGroup = this.closest('.form-section');

                // Handle main form
                toggleBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                let solarFields = document.getElementById('solar-fields');
                let lunarFields = document.getElementById('lunar-fields');

                if (calType === 'solar') {
                    solarFields.style.display = '';
                    lunarFields.style.display = 'none';
                } else {
                    solarFields.style.display = 'none';
                    lunarFields.style.display = '';
                }
            });
        });

        // Compatibility form toggles
        const toggleBtns2 = document.querySelectorAll('.calendar-toggle-btn-2');
        toggleBtns2.forEach(btn => {
            btn.addEventListener('click', function () {
                let calType = this.dataset.calType;
                let container = this.closest('.person-form');

                container.querySelectorAll('.calendar-toggle-btn-2').forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                let solar = container.querySelector('.solar-fields-2');
                let lunar = container.querySelector('.lunar-fields-2');

                if (calType === 'solar') {
                    solar.style.display = '';
                    lunar.style.display = 'none';
                } else {
                    solar.style.display = 'none';
                    lunar.style.display = '';
                }
            });
        });
    }

    function setupForms() {
        // Main form
        document.getElementById('tuvi-form').addEventListener('submit', function (e) {
            e.preventDefault();
            lapLaSo();
        });

        // Compatibility form
        document.getElementById('tuonghop-form')?.addEventListener('submit', function (e) {
            e.preventDefault();
            xemTuongHop();
        });

        // Van han year
        document.getElementById('van-han-year')?.addEventListener('change', function () {
            if (currentLaSo) {
                showVanHan(parseInt(this.value));
            }
        });
    }

    function populateYearSelects() {
        let currentYear = new Date().getFullYear();
        let yearSelects = document.querySelectorAll('.year-select');

        yearSelects.forEach(select => {
            for (let y = currentYear + 10; y >= 1940; y--) {
                let opt = document.createElement('option');
                opt.value = y;
                opt.textContent = y;
                if (y === 1990) opt.selected = true;
                select.appendChild(opt);
            }
        });

        // Van han year select
        let vhSelect = document.getElementById('van-han-year');
        if (vhSelect) {
            for (let y = currentYear + 5; y >= currentYear - 5; y--) {
                let opt = document.createElement('option');
                opt.value = y;
                opt.textContent = y;
                if (y === currentYear) opt.selected = true;
                vhSelect.appendChild(opt);
            }
        }
    }

    function getBirthInfo() {
        let isSolar = document.querySelector('.calendar-toggle-btn.active')?.dataset.calType === 'solar';
        let gender = document.getElementById('gender').value;
        let gioIndex = parseInt(document.getElementById('gio-sinh').value);

        let ngayAm, thangAm, namAm, isLeapMonth = false;

        if (isSolar) {
            let solarDate = document.getElementById('solar-date').value;
            if (!solarDate) {
                alert('Vui lòng nhập ngày sinh dương lịch! 📅');
                return null;
            }
            let [yyyy, mm, dd] = solarDate.split('-').map(Number);
            let lunar = AmLich.convertSolar2Lunar(dd, mm, yyyy);
            ngayAm = lunar[0];
            thangAm = lunar[1];
            namAm = lunar[2];
            isLeapMonth = lunar[3] === 1;
        } else {
            ngayAm = parseInt(document.getElementById('lunar-day').value);
            thangAm = parseInt(document.getElementById('lunar-month').value);
            namAm = parseInt(document.getElementById('lunar-year').value);
            isLeapMonth = document.getElementById('lunar-leap')?.checked || false;

            if (!ngayAm || !thangAm || !namAm) {
                alert('Vui lòng nhập đầy đủ ngày tháng năm âm lịch! 📅');
                return null;
            }
        }

        return { ngayAm, thangAm, namAm, gioIndex, gender, isLeapMonth };
    }

    function lapLaSo() {
        let info = getBirthInfo();
        if (!info) return;

        try {
            currentLaSo = TuViCalc.lapLaSo(info);

            // Show results
            let resultSection = document.getElementById('result-section');
            resultSection.style.display = 'block';
            resultSection.classList.add('fade-in');

            // Render chart
            document.getElementById('chart-container').innerHTML = TuViRender.renderChart(currentLaSo);

            // Render Đại Hạn
            document.getElementById('dai-han-container').innerHTML = TuViRender.renderDaiHan(currentLaSo);

            // Render interpretation
            let interpretations = TuViData.luanGiaiTongQuan(currentLaSo);
            renderInterpretations(interpretations);

            // Enable van han tab
            document.querySelector('[data-tab="van-han"]').classList.remove('disabled');

            // Scroll to results
            resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

            // Add sparkle effect
            addSparkle();
        } catch (e) {
            console.error('Error creating chart:', e);
            alert('Có lỗi xảy ra khi lập lá số. Vui lòng kiểm tra lại thông tin! 😅');
        }
    }

    function renderInterpretations(interpretations) {
        let container = document.getElementById('interpretation-container');
        let html = '<div class="interpretations">';

        interpretations.forEach(item => {
            let className = 'interp-item';
            if (item.type === 'header') className += ' interp-header';
            else if (item.type === 'great') className += ' interp-great';
            else if (item.type === 'good') className += ' interp-good';
            else if (item.type === 'bad') className += ' interp-bad';
            else if (item.type === 'warning') className += ' interp-warning';
            else if (item.type === 'star') className += ' interp-star';
            else className += ' interp-neutral';

            html += `<div class="${className}">
                <div class="interp-text">${item.text}</div>
                ${item.detail ? `<div class="interp-detail">${item.detail}</div>` : ''}
            </div>`;
        });

        html += '</div>';
        container.innerHTML = html;
    }

    function showCungDetail(pos) {
        if (!currentLaSo) return;

        let cungName = currentLaSo.cungMap[pos] || 'Không xác định';
        let stars = currentLaSo.allStars[pos] || [];
        let interpretations = TuViData.luanGiaiCung(cungName, stars, currentLaSo.canCung[pos]);

        let cungInfo = TuViData.CUNG_INFO[cungName];

        let modal = document.getElementById('detail-modal');
        let modalBody = document.getElementById('modal-body');

        let html = `
        <div class="modal-header-content">
            <h3>${TuViConst.CUNG_EMOJI[cungName] || '📌'} Cung ${cungName}</h3>
            <p class="modal-subtitle">${TuViConst.THIEN_CAN[currentLaSo.canCung[pos]]} ${TuViConst.DIA_CHI[pos]}</p>
        </div>

        ${cungInfo ? `
        <div class="cung-info-box">
            <div class="cung-info-meaning">${cungInfo.meaning}</div>
            <div class="cung-info-areas"><strong>Lĩnh vực:</strong> ${cungInfo.areas}</div>
        </div>
        ` : ''}

        <div class="modal-stars">
            <h4>⭐ Các sao trong cung:</h4>
            <div class="modal-star-list">
                ${stars.map(s => {
            let info = TuViData.SAO_INFO[s];
            let tinh = TuViConst.SAO_TINH[s] || 'trung';
            return `<span class="modal-star star-${tinh}">${info?.emoji || '•'} ${s}</span>`;
        }).join('')}
            </div>
        </div>

        <div class="modal-interpretations">
            <h4>🔮 Luận giải:</h4>
            ${interpretations.map(item => `
                <div class="interp-item interp-${item.type}">
                    <div class="interp-text">${item.text}</div>
                    ${item.detail ? `<div class="interp-detail">${item.detail}</div>` : ''}
                </div>
            `).join('')}
        </div>`;

        modalBody.innerHTML = html;
        modal.style.display = 'flex';
        modal.classList.add('modal-show');
    }

    function closeModal() {
        let modal = document.getElementById('detail-modal');
        modal.classList.remove('modal-show');
        setTimeout(() => { modal.style.display = 'none'; }, 300);
    }

    function showVanHan(year) {
        if (!currentLaSo) {
            alert('Vui lòng lập lá số trước! 🔮');
            return;
        }

        if (!year) year = new Date().getFullYear();
        let container = document.getElementById('van-han-container');
        container.innerHTML = TuViRender.renderVanHanNam(currentLaSo, year);
    }

    function showStarDetail(starName) {
        let modal = document.getElementById('detail-modal');
        let modalBody = document.getElementById('modal-body');
        modalBody.innerHTML = TuViRender.renderTraCuuSao(starName);
        modal.style.display = 'flex';
        modal.classList.add('modal-show');
    }

    function xemTuongHop() {
        // Get info for person 1
        let info1 = getPersonInfo(1);
        let info2 = getPersonInfo(2);

        if (!info1 || !info2) return;

        try {
            let chart1 = TuViCalc.lapLaSo(info1);
            let chart2 = TuViCalc.lapLaSo(info2);
            let result = TuViCalc.xemTuongHop(chart1, chart2);

            let container = document.getElementById('tuonghop-result-card');
            container.innerHTML = TuViRender.renderTuongHop(result, {
                gender: info1.gender,
                canChi: chart1.canChi.name,
                cuc: chart1.cuc
            }, {
                gender: info2.gender,
                canChi: chart2.canChi.name,
                cuc: chart2.cuc
            });

            document.getElementById('tuonghop-result').style.display = 'block';
            container.scrollIntoView({ behavior: 'smooth' });

            // Animate meter
            setTimeout(() => {
                let meter = container.querySelector('.th-meter-fill');
                if (meter) meter.style.width = result.score + '%';
            }, 100);
        } catch (e) {
            console.error('Error:', e);
            alert('Có lỗi xảy ra! Vui lòng kiểm tra lại thông tin. 😅');
        }
    }

    function getPersonInfo(personNum) {
        let prefix = `p${personNum}`;
        let container = document.querySelector(`#person-${personNum}`);
        if (!container) return null;

        let isSolar = container.querySelector('.calendar-toggle-btn-2.active')?.dataset.calType === 'solar';
        let gender = container.querySelector(`[name="${prefix}-gender"]`).value;
        let gioIndex = parseInt(container.querySelector(`[name="${prefix}-gio"]`).value);

        let ngayAm, thangAm, namAm, isLeapMonth = false;

        if (isSolar) {
            let solarDate = container.querySelector(`[name="${prefix}-solar-date"]`).value;
            if (!solarDate) {
                alert(`Vui lòng nhập ngày sinh người ${personNum}! 📅`);
                return null;
            }
            let [yyyy, mm, dd] = solarDate.split('-').map(Number);
            let lunar = AmLich.convertSolar2Lunar(dd, mm, yyyy);
            ngayAm = lunar[0];
            thangAm = lunar[1];
            namAm = lunar[2];
            isLeapMonth = lunar[3] === 1;
        } else {
            ngayAm = parseInt(container.querySelector(`[name="${prefix}-lunar-day"]`).value);
            thangAm = parseInt(container.querySelector(`[name="${prefix}-lunar-month"]`).value);
            namAm = parseInt(container.querySelector(`[name="${prefix}-lunar-year"]`).value);

            if (!ngayAm || !thangAm || !namAm) {
                alert(`Vui lòng nhập đầy đủ thông tin người ${personNum}! 📅`);
                return null;
            }
        }

        return { ngayAm, thangAm, namAm, gioIndex, gender, isLeapMonth };
    }

    function addSparkle() {
        let chart = document.querySelector('.tuvi-chart');
        if (!chart) return;

        for (let i = 0; i < 10; i++) {
            let sparkle = document.createElement('span');
            sparkle.className = 'sparkle';
            sparkle.textContent = '✨';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            chart.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 3000);
        }
    }

    // Public API
    return {
        init,
        switchTab,
        showCungDetail,
        closeModal,
        showVanHan,
        showStarDetail,
        lapLaSo,
        xemTuongHop,
    };
})();

// Init on DOM ready
document.addEventListener('DOMContentLoaded', App.init);
