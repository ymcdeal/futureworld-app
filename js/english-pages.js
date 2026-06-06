/**
 * 未来世界 v6.3 — 英语沉浸式学习页面
 * 改进:
 *   1. 学校搜索增强：全量预载自定义下拉（废弃datalist）
 *   2. 选学校后自动匹配教材版本，紧凑显示（默认+6版本）
 *   3. 单元点击→向下展开单词（非右侧），单词行含音标+美/英发音
 *   4. 单词详情面板（音标/释义/例句+朗读/2视频位/相关视频）
 *   5. localStorage 持久化：一次填写，下次直接进单元列表
 */

// ====== 页面状态 ======
var EnglishPages = {
    current: null,
    selectedGrade: null,
    selectedSemester: '上',
    selectedSchool: null,
    selectedVersion: null,
    expandedUnit: null,
};

// ====== 持久化 ======
var ENG_STORAGE_KEY = 'futureworld_english_selection';
function saveEnglishSelection() {
    var data = {
        grade: EnglishPages.selectedGrade,
        semester: EnglishPages.selectedSemester,
        version: EnglishPages.selectedVersion,
        school: EnglishPages.selectedSchool
    };
    try { localStorage.setItem(ENG_STORAGE_KEY, JSON.stringify(data)); } catch(e) {}
}
function loadEnglishSelection() {
    try {
        var raw = localStorage.getItem(ENG_STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch(e) {}
    return null;
}
function hasEnglishSelection() {
    var saved = loadEnglishSelection();
    return !!(saved && saved.version && saved.grade);
}
function restoreEnglishSelection() {
    var saved = loadEnglishSelection();
    if (!saved) return false;
    if (saved.grade) EnglishPages.selectedGrade = saved.grade;
    if (saved.semester) EnglishPages.selectedSemester = saved.semester;
    if (saved.version) EnglishPages.selectedVersion = saved.version;
    if (saved.school) EnglishPages.selectedSchool = saved.school;
    return !!(saved.version && saved.grade);
}

// ====== 智能入口：有历史记录直接进单元列表 ======
function enterEnglishOrSelect() {
    if (restoreEnglishSelection()) {
        // 已有选择，直接进单元列表
        openEnglishOverlay();
        openUnitList();
    } else {
        // 首次使用，进入 content pack 选择
        openLearnPage();
    }
}

function openEnglishOverlay() {
    var overlay = document.getElementById('englishPageOverlay');
    overlay.classList.remove('hidden');
}

// ====== 版本定义 ======
var VERSIONS = [
    { key: 'pep', name: 'PEP 人教版', desc: '全国通用', emoji: '\uD83D\uDCD8', regions: ['北京','天津','河北','山西','内蒙古','辽宁','吉林','黑龙江','河南','湖北','湖南','广西','海南','重庆','四川','贵州','云南','西藏','陕西','甘肃','青海','宁夏','新疆','江西','安徽'] },
    { key: 'waiyan', name: '外研版', desc: '广东/福建', emoji: '\uD83D\uDCD7', regions: ['广东','福建'] },
    { key: 'oxford', name: '牛津版', desc: '上海/江苏', emoji: '\uD83D\uDCD9', regions: ['上海','江苏'] },
    { key: 'beijing', name: '北京版', desc: '北京专用', emoji: '\uD83D\uDCD5', regions: ['北京'] },
    { key: 'sujiao', name: '苏教版', desc: '江苏通用', emoji: '\uD83D\uDCD3', regions: ['江苏'] },
    { key: 'lujiao', name: '鲁教版', desc: '山东', emoji: '\uD83D\uDCD4', regions: ['山东'] },
    { key: 'yilin', name: '译林版', desc: '江苏/安徽', emoji: '\uD83D\uDCD2', regions: ['江苏','安徽'] },
];

function getVersionByKey(key) {
    for (var i = 0; i < VERSIONS.length; i++) {
        if (VERSIONS[i].key === key) return VERSIONS[i];
    }
    return null;
}

function getVersionName(key) {
    var v = getVersionByKey(key);
    return v ? v.name : key;
}

function matchVersionByProvince(province) {
    for (var i = 0; i < VERSIONS.length; i++) {
        for (var j = 0; j < VERSIONS[i].regions.length; j++) {
            if (province.indexOf(VERSIONS[i].regions[j]) !== -1) return VERSIONS[i].key;
        }
    }
    return 'pep';
}

// ====== 打开教材选择页 ======
function openSchoolSelect() {
    EnglishPages.current = 'school-select';
    EnglishPages.expandedUnit = null;

    var overlay = document.getElementById('englishPageOverlay');
    var content = document.getElementById('englishPageContent');
    overlay.classList.remove('hidden');
    content.innerHTML = '';

    // Header
    var header = document.createElement('div');
    header.className = 'ep-header';
    header.innerHTML = '<button class="ep-back" onclick="closeEnglishPage()">\u2190</button>' +
        '<div class="ep-title">\uD83D\uDCDA \u9009\u62E9\u6559\u6750</div>' +
        '<div style="width:40px"></div>';
    content.appendChild(header);

    // Search area with custom dropdown (no datalist)
    var searchArea = document.createElement('div');
    searchArea.className = 'ep-search';
    searchArea.innerHTML = '<div class="ep-search-box" style="border-radius:12px 12px 0 0">' +
        '<span class="ep-search-icon">\uD83D\uDD0D</span>' +
        '<input type="text" id="schoolSearchInput" ' +
        'placeholder="\u8F93\u5165\u5B66\u6821\u540D\u79F0..." ' +
        'oninput="handleSchoolSearch(this.value)" ' +
        'onfocus="handleSchoolSearch(\'\')" ' +
        'autocomplete="off">' +
        '</div><div class="ep-search-dropdown" id="schoolSearchDropdown"></div>';
    content.appendChild(searchArea);

    // Selected school info card
    var info = document.createElement('div');
    info.className = 'ep-selected-info hidden';
    info.id = 'selectedSchoolInfo';
    info.innerHTML = '<div class="ep-si-card"><span class="ep-si-check">\u2705</span>' +
        '<div><div class="ep-si-school-name" id="selectedSchoolName"></div>' +
        '<div class="ep-si-school-ver" id="selectedSchoolVer"></div></div>' +
        '<button class="ep-si-clear" onclick="clearSchoolSelection()">\u2715</button></div>';
    content.appendChild(info);

    // Version area
    var verArea = document.createElement('div');
    verArea.className = 'ep-section';
    verArea.id = 'versionArea';
    verArea.innerHTML = '<div class="ep-section-title">\uD83D\uDCD6 \u6559\u6750\u7248\u672C ' +
        '<span class="ep-section-hint" id="versionHint"></span></div>' +
        '<div class="ep-version-compact" id="versionCompact"></div>';
    content.appendChild(verArea);

    // Grade
    var gradeArea = document.createElement('div');
    gradeArea.className = 'ep-section';
    var gradesHtml = '';
    for (var g = 1; g <= 6; g++) {
        gradesHtml += '<button class="ep-grade-btn" onclick="selectGrade(' + g + ', this)" data-grade="' + g + '">' +
            '<span class="ep-grade-num">' + g + '\u9636</span></button>';
    }
    gradeArea.innerHTML = '<div class="ep-section-title">\uD83C\uDF93 \u9009\u62E9\u9636</div>' +
        '<div class="ep-grade-grid" id="gradeGrid">' + gradesHtml + '</div>';
    content.appendChild(gradeArea);

    // Semester
    var semArea = document.createElement('div');
    semArea.className = 'ep-section';
    semArea.innerHTML = '<div class="ep-section-title">\uD83D\uDCC5 \u4E0A\u4E0B</div>' +
        '<div class="ep-semester-toggle">' +
        '<button class="ep-sem-btn active" onclick="selectSemesterFlow(\'\u4E0A\', this)">\u4E0A</button>' +
        '<button class="ep-sem-btn" onclick="selectSemesterFlow(\'\u4E0B\', this)">\u4E0B</button></div>';
    content.appendChild(semArea);

    // Confirm
    var footer = document.createElement('div');
    footer.className = 'ep-footer';
    footer.innerHTML = '<button class="ep-confirm-btn disabled" id="confirmSchoolBtn" onclick="confirmAndEnter()">' +
        '\u9009\u62E9\u5B66\u6821\u548C\u9636\u5F00\u59CB</button>';
    content.appendChild(footer);

    // Init
    renderCompactVersions(null);

    // Restore previous state
    if (EnglishPages.selectedSchool) {
        var inp = document.getElementById('schoolSearchInput');
        if (inp) inp.value = EnglishPages.selectedSchool.name;
        EnglishPages.selectedVersion = EnglishPages.selectedSchool.version;
        var selName = document.getElementById('selectedSchoolName');
        var selVer = document.getElementById('selectedSchoolVer');
        if (selName) selName.textContent = EnglishPages.selectedSchool.name;
        if (selVer) selVer.textContent = (EnglishPages.selectedSchool.province || '') + ' ' +
            (EnglishPages.selectedSchool.city || '') + ' \u00B7 ' + getVersionName(EnglishPages.selectedSchool.version);
        document.getElementById('selectedSchoolInfo').classList.remove('hidden');
        renderCompactVersions(EnglishPages.selectedSchool.version);
        selectVersionUI(EnglishPages.selectedSchool.version);
        if (EnglishPages.selectedGrade) {
            setTimeout(function () {
                var btns = document.querySelectorAll('.ep-grade-btn');
                for (var i = 0; i < btns.length; i++) {
                    if (parseInt(btns[i].dataset.grade) === EnglishPages.selectedGrade) {
                        selectGrade(EnglishPages.selectedGrade, btns[i]);
                    }
                }
            }, 50);
        }
        updateConfirmButton();
    }
}

function buildSchoolDatalist(content) { /* deprecated: using custom dropdown */ }

// ====== 紧凑版本显示 ======
function renderCompactVersions(defaultVer) {
    var container = document.getElementById('versionCompact');
    var hint = document.getElementById('versionHint');
    if (!container) return;

    if (defaultVer) {
        if (hint) hint.textContent = '\uFF08\u5DF2\u81EA\u52A8\u5339\u914D\uFF09';
        var defV = getVersionByKey(defaultVer);
        var html = '<button class="ep-ver-default" onclick="selectVersion(\'' + defaultVer + '\', this)" data-version="' + defaultVer + '">' +
            '<span>' + (defV ? defV.emoji : '') + ' ' + (defV ? defV.name : defaultVer) + '</span>' +
            '<span class="ep-ver-def-tag">\u63A8\u8350</span></button>';
        html += '<div class="ep-ver-others-label">\u5176\u4ED6\u7248\u672C</div><div class="ep-ver-others">';
        for (var i = 0; i < VERSIONS.length; i++) {
            if (VERSIONS[i].key !== defaultVer) {
                html += '<button class="ep-ver-chip" onclick="selectVersion(\'' + VERSIONS[i].key + '\', this)" data-version="' + VERSIONS[i].key + '">' +
                    VERSIONS[i].emoji + ' ' + VERSIONS[i].name + '</button>';
            }
        }
        html += '</div>';
        container.innerHTML = html;
    } else {
        if (hint) hint.textContent = '';
        var allHtml = '<div class="ep-ver-others">';
        for (var j = 0; j < VERSIONS.length; j++) {
            allHtml += '<button class="ep-ver-chip" onclick="selectVersion(\'' + VERSIONS[j].key + '\', this)" data-version="' + VERSIONS[j].key + '">' +
                VERSIONS[j].emoji + ' ' + VERSIONS[j].name + '</button>';
        }
        allHtml += '</div>';
        container.innerHTML = allHtml;
    }

    if (EnglishPages.selectedVersion) {
        selectVersionUI(EnglishPages.selectedVersion);
    }
}

// ====== 学校搜索 ======
// ====== 学校搜索（增强自定义下拉，全量预载）=====
var _searchMatches = [];
function handleSchoolSearch(query) {
    var dropdown = document.getElementById('schoolSearchDropdown');
    if (!dropdown) return;

    if (typeof SCHOOL_LIST === 'undefined') {
        dropdown.innerHTML = '<div class="ep-search-noresult">\u5B66\u6821\u6570\u636E\u52A0\u8F7D\u4E2D...</div>';
        dropdown.classList.add('visible');
        return;
    }

    var matches;
    if (!query || query.length < 1) {
        // Show first 40 unique schools (default view)
        var seen = {};
        matches = [];
        for (var i = 0; i < SCHOOL_LIST.length && matches.length < 1600; i++) {
            var s = SCHOOL_LIST[i];
            if (!seen[s.name]) {
                seen[s.name] = true;
                matches.push(s);
            }
        }
    } else {
        var q = query.toLowerCase();
        var seen2 = {};
        matches = [];
        for (var j = 0; j < SCHOOL_LIST.length && matches.length < 50; j++) {
            var s2 = SCHOOL_LIST[j];
            if (!seen2[s2.name]) {
                if (s2.name.toLowerCase().indexOf(q) !== -1 ||
                    s2.city.toLowerCase().indexOf(q) !== -1 ||
                    s2.province.toLowerCase().indexOf(q) !== -1) {
                    seen2[s2.name] = true;
                    matches.push(s2);
                }
            }
        }
        matches = matches.slice(0, 20);
    }

    _searchMatches = matches;

    if (matches.length === 0) {
        dropdown.innerHTML = '<div class="ep-search-noresult">\u672A\u627E\u5230\u5339\u914D\u5B66\u6821\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD</div>';
    } else {
        var html = '';
        for (var k = 0; k < matches.length; k++) {
            var ms = matches[k];
            var sName = ms.name || ms.school || '未知';
            var sProv = ms.province || '';
            var sCity = ms.city || '';
            var verTag = getVersionName(ms.version);
            html += '<div class="ep-search-dropdown-item" onclick="selectSchoolFromSearch(' + k + ')">' +
                '<span>\uD83C\uDFEB</span>' +
                '<span class="ep-sd-name">' + sName + '</span>' +
                '<span class="ep-sd-meta">' + sProv + ' ' + sCity + ' \u00B7 ' + verTag + '</span>' +
                '</div>';
        }
        dropdown.innerHTML = html;

        // Attach click handlers
        var items = dropdown.querySelectorAll('.ep-search-dropdown-item');
        for (var m = 0; m < items.length; m++) {
            (function (idx) {
                items[idx].addEventListener('click', function (e) {
                    e.stopPropagation();
                    var sch = _searchMatches[idx];
                    selectSchoolFromSearch(sch.name, sch.version, sch.city, sch.province);
                });
            })(m);
        }
    }
    dropdown.classList.add('visible');

    // Close on outside click
    setTimeout(function () {
        document.addEventListener('click', function closeResults(e) {
            if (!e.target.closest('#schoolSearchDropdown') && !e.target.closest('#schoolSearchInput')) {
                dropdown.classList.remove('visible');
                document.removeEventListener('click', closeResults);
            }
        }, { once: true });
    }, 100);
}

function selectSchoolFromSearch(name, version, city, province) {
    EnglishPages.selectedSchool = { name: name, version: version, city: city, province: province };
    EnglishPages.selectedVersion = version;
    document.getElementById('schoolSearchInput').value = name;
    document.getElementById('schoolSearchDropdown').classList.remove('visible');

    var info = document.getElementById('selectedSchoolInfo');
    info.classList.remove('hidden');
    document.getElementById('selectedSchoolName').textContent = name;
    document.getElementById('selectedSchoolVer').textContent = province + ' ' + city + ' \u00B7 ' + getVersionName(version);

    renderCompactVersions(version);
    selectVersionUI(version);
    updateConfirmButton();
    if (typeof showToast === 'function') showToast('\u2705 \u5DF2\u9009\u62E9: ' + name);
}

function clearSchoolSelection() {
    EnglishPages.selectedSchool = null;
    EnglishPages.selectedVersion = null;
    document.getElementById('schoolSearchInput').value = '';
    document.getElementById('selectedSchoolInfo').classList.add('hidden');
    document.getElementById('schoolSearchDropdown').classList.remove('visible');
    renderCompactVersions(null);
    var chips = document.querySelectorAll('.ep-ver-chip, .ep-ver-default');
    for (var i = 0; i < chips.length; i++) chips[i].classList.remove('active');
    updateConfirmButton();
}

function selectVersion(key, btn) {
    EnglishPages.selectedVersion = key;
    selectVersionUI(key);
    updateConfirmButton();
}

function selectVersionUI(key) {
    var container = document.getElementById('versionCompact');
    if (!container) return;
    var btns = container.querySelectorAll('.ep-ver-chip, .ep-ver-default');
    for (var i = 0; i < btns.length; i++) {
        if (btns[i].dataset.version === key) {
            btns[i].classList.add('active');
        } else {
            btns[i].classList.remove('active');
        }
    }
}

function selectGrade(grade, btn) {
    var btns = document.querySelectorAll('.ep-grade-btn');
    for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
    btn.classList.add('active');
    EnglishPages.selectedGrade = grade;
    updateConfirmButton();
}

function selectSemesterFlow(sem, btn) {
    var btns = document.querySelectorAll('.ep-sem-btn');
    for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
    btn.classList.add('active');
    EnglishPages.selectedSemester = sem;
}

function updateConfirmButton() {
    var btn = document.getElementById('confirmSchoolBtn');
    if (!btn) return;
    if (EnglishPages.selectedVersion && EnglishPages.selectedGrade) {
        btn.classList.remove('disabled');
        var v = getVersionByKey(EnglishPages.selectedVersion);
        btn.textContent = '\u2705 \u8FDB\u5165 ' + (v ? v.name : '') + ' \u00B7 ' +
            EnglishPages.selectedGrade + '\u9636' + EnglishPages.selectedSemester + '\u518C';
    } else {
        btn.classList.add('disabled');
        btn.textContent = '\u9009\u62E9\u5B66\u6821\u548C\u9636\u5F00\u59CB';
    }
}

function confirmAndEnter() {
    if (!EnglishPages.selectedVersion || !EnglishPages.selectedGrade) {
        if (typeof showToast === 'function') showToast('\u8BF7\u5148\u9009\u62E9\u6559\u6750\u7248\u672C\u548C\u9636');
        return;
    }
    saveEnglishSelection();
    openUnitList();
}

// ====== 单元列表页 ======
function openUnitList() {
    EnglishPages.current = 'unit-list';
    EnglishPages.expandedUnit = null;

    var content = document.getElementById('englishPageContent');
    content.innerHTML = '';

    var verName = getVersionName(EnglishPages.selectedVersion);
    var grade = EnglishPages.selectedGrade;
    var sem = EnglishPages.selectedSemester;

    // Header
    var header = document.createElement('div');
    header.className = 'ep-header';
    header.innerHTML = '<button class="ep-back" onclick="openSchoolSelect()">\u2190 \u6559\u6750</button>' +
        '<div class="ep-title">\uD83D\uDCD6 \u5355\u5143\u5217\u8868</div>' +
        '<div style="width:40px"></div>';
    content.appendChild(header);

    // Tags
    var tags = document.createElement('div');
    tags.className = 'ep-tags';
    tags.innerHTML = '<span class="ep-tag ver">' + verName + '</span>' +
        '<span class="ep-tag grade">' + grade + '\u9636</span>' +
        '<span class="ep-tag sem">' + sem + '\u518C</span>';
    content.appendChild(tags);

    // Unit list
    var list = document.createElement('div');
    list.className = 'ep-unit-list';
    list.id = 'unitList';

    var units = groupWordsByUnit(verName, grade, sem);
    var unitKeys = Object.keys(units);

    if (unitKeys.length === 0) {
        list.innerHTML = '<div class="empty-state"><span class="empty-icon">\uD83D\uDCED</span>' +
            '<h3>\u6682\u65E0\u8BCD\u6C47\u6570\u636E</h3>' +
            '<p>\u8BE5\u6559\u6750\u7248\u672C\u6682\u65E0\u6536\u5F55\u8BCD\u6C47</p>' +
            '<p class="empty-hint">\u8BF7\u9009\u62E9\u5176\u4ED6\u6559\u6750\u6216\u7B49\u5F85\u6570\u636E\u5F55\u5165</p>' +
            '<span class="btn-primary" onclick="openSchoolSelect()">\u8FD4\u56DE\u9009\u62E9</span></div>';
    } else {
        var totalWords = 0;
        var cardsHtml = '';
        for (var i = 0; i < unitKeys.length; i++) {
            var unitName = unitKeys[i];
            var words = units[unitName];
            totalWords += words.length;
            var safeUnit = unitName.replace(/[^a-zA-Z0-9\u4e00-\u9fff]/g, '_');
            cardsHtml += '<div class="ep-unit-card" id="unit-card-' + safeUnit + '">' +
                '<div class="ep-unit-header" onclick="toggleUnitWordsWrapper(\'' + safeUnit + '\', \'' + unitName.replace(/'/g, "\\'") + '\')">' +
                '<div class="ep-uc-left"><div class="ep-uc-icon">\uD83D\uDCDA</div>' +
                '<div class="ep-uc-info"><div class="ep-uc-name">' + unitName + '</div>' +
                '<div class="ep-uc-meta">' + words.length + ' \u4E2A\u8BCD\u6C47</div></div></div>' +
                '<div class="ep-uc-arrow" id="arrow-' + safeUnit + '">\u203A</div></div>' +
                '<div class="ep-unit-words hidden" id="words-' + safeUnit + '"></div></div>';
        }
        list.innerHTML = '<div class="ep-unit-summary">\u5171 <strong>' + unitKeys.length +
            '</strong> \u4E2A\u5355\u5143 \u00B7 <strong>' + totalWords + '</strong> \u4E2A\u8BCD\u6C47</div>' + cardsHtml;
    }
    content.appendChild(list);

    // Footer
    var footer = document.createElement('div');
    footer.className = 'ep-footer';
    footer.innerHTML = '<button class="ep-footer-btn" onclick="openSchoolSelect()">\uD83D\uDD04 \u5207\u6362\u6559\u6750</button>' +
        '<button class="ep-footer-btn primary" onclick="startDailyChallengeFromUnit()">\u26A1 \u6BCF\u65E5\u6311\u6218</button>';
    content.appendChild(footer);
}

// Wrapper to pass safe unit ID + actual unit name
function toggleUnitWordsWrapper(safeId, unitName) {
    toggleUnitWords(unitName, safeId);
}

// ====== 展开/折叠单元 ======
function toggleUnitWords(unitName, safeId) {
    if (!safeId) safeId = unitName.replace(/[^a-zA-Z0-9\u4e00-\u9fff]/g, '_');
    var wordsDiv = document.getElementById('words-' + safeId);
    var arrow = document.getElementById('arrow-' + safeId);
    var card = document.getElementById('unit-card-' + safeId);
    if (!wordsDiv) return;

    var isHidden = wordsDiv.classList.contains('hidden');

    // Collapse all others
    var allWords = document.querySelectorAll('.ep-unit-words');
    for (var i = 0; i < allWords.length; i++) allWords[i].classList.add('hidden');
    var allArrows = document.querySelectorAll('.ep-uc-arrow');
    for (var j = 0; j < allArrows.length; j++) allArrows[j].style.transform = '';
    var allCards = document.querySelectorAll('.ep-unit-card');
    for (var k = 0; k < allCards.length; k++) allCards[k].classList.remove('expanded');

    if (isHidden) {
        wordsDiv.classList.remove('hidden');
        if (arrow) arrow.style.transform = 'rotate(90deg)';
        if (card) card.classList.add('expanded');
        EnglishPages.expandedUnit = unitName;

        // Lazy render
        if (wordsDiv.children.length === 0) {
            renderUnitWords(unitName, wordsDiv);
        }

        setTimeout(function () {
            if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    } else {
        EnglishPages.expandedUnit = null;
    }
}

function renderUnitWords(unitName, container) {
    var verName = getVersionName(EnglishPages.selectedVersion);
    var units = groupWordsByUnit(verName, EnglishPages.selectedGrade, EnglishPages.selectedSemester);
    var words = units[unitName] || [];

    if (words.length === 0) {
        container.innerHTML = '<div class="ep-no-result">\u6682\u65E0\u8BCD\u6C47</div>';
        return;
    }

    var html = '';
    for (var i = 0; i < words.length; i++) {
        var w = words[i];
        var word = w.word || '';
        var phonetic = w.phonetic || '';
        var meaning = w.meaning || '';
        // Escape single quotes in word for JS string
        var escWord = word.replace(/'/g, "\\'").replace(/\\/g, "\\\\");
        html += '<div class="ep-word-row">' +
            '<div class="ep-word-main" onclick="showWordDetailPanel(\'' + escWord + '\')">' +
            '<div class="ep-word-text">' + colorVowels(word) + '</div>' +
            '<div class="ep-word-phonetic">' +
            '<span class="ep-phonetic-text">' + (phonetic ? '/' + phonetic + '/' : '') + '</span>' +
            (phonetic ? '<button class="ep-pron-btn" onclick="event.stopPropagation();speakWordAccent(\'' + escWord + '\',\'us\')" title="\u7F8E\u5F0F\u53D1\u97F3">\uD83C\uDDFA\uD83C\uDDF8</button>' +
            '<button class="ep-pron-btn" onclick="event.stopPropagation();speakWordAccent(\'' + escWord + '\',\'uk\')" title="\u82F1\u5F0F\u53D1\u97F3">\uD83C\uDDEC\uD83C\uDDE7</button>' : '') +
            '</div><div class="ep-word-meaning">' + meaning + '</div></div>' +
            '<span class="ep-word-arrow">\u203A</span></div>';
    }
    container.innerHTML = html;
}


// ====== 彩色元音字母 ======
var VOWEL_COLORS = {a:"#E74C3C",e:"#27AE60",i:"#3498DB",o:"#E67E22",u:"#8E44AD",A:"#E74C3C",E:"#27AE60",I:"#3498DB",O:"#E67E22",U:"#8E44AD"};
function colorVowels(word) {
    var result = "";
    for (var i = 0; i < word.length; i++) {
        var ch = word[i];
        var c = VOWEL_COLORS[ch];
        if (c) {
            result += '<span class="ep-vowel" style="color:' + c + ';text-shadow:0 0 1px rgba(0,0,0,0.15)">' + ch + '</span>';
        } else {
            result += ch;
        }
    }
    return result;
}
// ====== 发音 ======
function speakWordAccent(word, accent) {
    if (!('speechSynthesis' in window)) {
        if (typeof showToast === 'function') showToast('\u60A8\u7684\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u5408\u6210');
        return;
    }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(word);

    if (accent === 'us') {
        u.lang = 'en-US';
        var voices = speechSynthesis.getVoices();
        for (var i = 0; i < voices.length; i++) {
            if (voices[i].lang === 'en-US') { u.voice = voices[i]; break; }
        }
    } else if (accent === 'uk') {
        u.lang = 'en-GB';
        var v2 = speechSynthesis.getVoices();
        for (var j = 0; j < v2.length; j++) {
            if (v2[j].lang === 'en-GB') { u.voice = v2[j]; break; }
        }
    }
    u.rate = 0.75;
    u.pitch = 1;
    speechSynthesis.speak(u);
}

// Also register as speakWord for backward compat
function speakWord(word, accent) {
    speakWordAccent(word, accent || 'us');
}
// ====== 跟读功能 + 大模型端口 ======
var LLM_FOLLOW_CONFIG = {
    endpoint: '', // 用户手机大模型API地址，如 http://192.168.1.x:8080/score
    model: 'doubao', // doubao / tongyi / custom
    enabled: false
};

function setLLMEndpoint(url, model) {
    LLM_FOLLOW_CONFIG.endpoint = url;
    if (model) LLM_FOLLOW_CONFIG.model = model;
    LLM_FOLLOW_CONFIG.enabled = true;
    try { localStorage.setItem('fw_llm_config', JSON.stringify({url:url, model:model || 'doubao'})); } catch(e) {}
    if (typeof showToast === 'function') showToast('\u2705 LLM\u8FDE\u63A5\u6210\u529F: ' + (model || 'doubao'));
}

function loadLLMConfig() {
    try { var c=JSON.parse(localStorage.getItem('fw_llm_config')); if(c&&c.url){LLM_FOLLOW_CONFIG.endpoint=c.url;LLM_FOLLOW_CONFIG.model=c.model||'doubao';LLM_FOLLOW_CONFIG.enabled=true;} } catch(e){}
}

function startFollowReading(text) {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        if (typeof showToast === 'function') showToast('\u60A8\u7684\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u8BC6\u522B\uFF0C\u8BF7\u7528\u624B\u673A\u6253\u5F00');
        return;
    }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var recognition = new SR();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    if (typeof showToast === 'function') showToast('\uD83C\uDFA4 \u8BF7\u8DDF\u8BFB: ' + text);

    recognition.onresult = function(event) {
        var spoken = event.results[0][0].transcript;
        var confidence = event.results[0][0].confidence;
        var score = Math.round(confidence * 100);
        var resultMsg = '\uD83C\uDFA4 \u4F60\u8BFB\u7684: "' + spoken + '"\n\u5206\u6570: ' + score + '/100';
        if (typeof showToast === 'function') showToast(resultMsg);

        // Send to LLM if configured
        if (LLM_FOLLOW_CONFIG.enabled && LLM_FOLLOW_CONFIG.endpoint) {
            sendToLLM(text, spoken, score);
        }
    };
    recognition.onerror = function(event) {
        if (typeof showToast === 'function') showToast('\uD83D\uDE15 \u8BC6\u522B\u5931\u8D25: ' + event.error);
    };
    recognition.start();
}

function sendToLLM(target, spoken, score) {
    var payload = {
        target_text: target,
        spoken_text: spoken,
        score: score,
        model: LLM_FOLLOW_CONFIG.model,
        timestamp: new Date().toISOString()
    };
    try {
        var xhr = new XMLHttpRequest();
        xhr.open('POST', LLM_FOLLOW_CONFIG.endpoint, true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send(JSON.stringify(payload));
        if (typeof showToast === 'function') showToast('\uD83E\uDD16 \u5DF2\u53D1\u9001\u5230' + LLM_FOLLOW_CONFIG.model + '\u8BC4\u5206...');
    } catch(e) {}
}

// Load saved LLM config on init
loadLLMConfig();


// ====== 单词详情面板 ======
function showWordDetailPanel(word) {
    // Find word data
    var wordData = null;
    if (typeof WORD_META !== 'undefined') {
        wordData = WORD_META[word] || WORD_META[word.toLowerCase()] || null;
    }
    if (!wordData && typeof Storage !== 'undefined') {
        var storageWords = Storage.getWords();
        for (var i = 0; i < storageWords.length; i++) {
            if (storageWords[i].word === word) { wordData = storageWords[i]; break; }
        }
    }
    if (!wordData) wordData = {};

    var phonetic = wordData.phonetic || '';
    var meaning = wordData.meaning || '(释义待补充)';
    var example = wordData.example || '';
    var exampleCn = wordData.example_cn || '';

    // Close existing
    closeWordDetail();

    var escWord = word.replace(/'/g, "\\'").replace(/\\/g, "\\\\");
    var escExample = example.replace(/'/g, "\\'").replace(/\\/g, "\\\\").replace(/`/g, "\\`");
    var coloredWord = colorVowels(word);

    var panel = document.createElement('div');
    panel.className = 'ep-word-detail-overlay';
    panel.id = 'wordDetailOverlay';
    panel.addEventListener('click', function (e) { if (e.target === panel) closeWordDetail(); });

    panel.innerHTML = '<div class="ep-wd-sheet">' +
        '<button class="ep-wd-close" onclick="closeWordDetail()">✕</button>' +
        '<div class="ep-wd-header">' +
        // Row 1: 彩色单词 + 音标 + 英美喇叭 同排
        '<div class="ep-wd-head-row">' +
        '<span class="ep-wd-word">' + coloredWord + '</span>' +
        (phonetic ? '<span class="ep-wd-phonetic-inline">/' + phonetic + '/' + '</span>' : '') +
        '<button class="ep-wd-pron-inline" onclick="speakWordAccent(\'' + escWord + '\',\'uk\')">🇬🇧🔊英</button>' +
        '<button class="ep-wd-pron-inline" onclick="speakWordAccent(\'' + escWord + '\',\'us\')">🇺🇸🔊美</button>' +
        '<button class="ep-wd-follow-btn" onclick="startFollowReading(\'' + escWord + '\')">🎤跟读</button>' +
        '</div></div>' +
        // Row 2: 释义内联
        '<div class="ep-wd-section"><div class="ep-wd-label-inline">📖 释义</div>' +
        '<span class="ep-wd-meaning-inline">' + meaning + '</span></div>' +
        (example ? '<div class="ep-wd-section"><div class="ep-wd-label">📝 例句</div>' +
        '<div class="ep-wd-example"><div class="ep-wd-ex-en">' + example + '</div>' +
        (exampleCn ? '<div class="ep-wd-ex-cn">' + exampleCn + '</div>' : '') +
        '<button class="ep-wd-ex-pron" onclick="speakWordAccent(\'' + escExample + '\',\'us\')">🔊 朗读例句</button>' +
        '<button class="ep-wd-follow-btn" onclick="startFollowReading(\'' + escExample + '\')">🎤跟读例句</button>' +
        '</div></div>' : '') +
        '<div class="ep-wd-section"><div class="ep-wd-label">🎬 视频讲解</div>' +
        '<div class="ep-wd-videos">' +
        '<div class="ep-wd-video-card"><div class="ep-wd-video-thumb">🎵</div>' +
        '<div class="ep-wd-video-title">发音规则讲解</div>' +
        '<div class="ep-wd-video-hint">即将上线</div></div>' +
        '<div class="ep-wd-video-card"><div class="ep-wd-video-thumb">💡</div>' +
        '<div class="ep-wd-video-title">单词意思讲解</div>' +
        '<div class="ep-wd-video-hint">即将上线</div></div></div></div>' +
        '<div class="ep-wd-section"><div class="ep-wd-label">🎥 同学和老师们的相关视频</div>' +
        '<div class="ep-wd-related">' +
        '<div class="ep-wd-related-item"><span>🎬</span>' +
        '<span class="ep-wd-related-text">相关学习视频将在这里展示...</span></div>' +
        '</div></div></div>';

    document.body.appendChild(panel);
    document.body.style.overflow = 'hidden';
}
function closeWordDetail() {
    var panel = document.getElementById('wordDetailOverlay');
    if (panel) panel.remove();
    document.body.style.overflow = '';
}

// ====== 词汇分组 ======
function groupWordsByUnit(verName, grade, sem) {
    var units = {};
    if (typeof WORD_META === 'undefined') return units;
    if (typeof UNIT_MAP === 'undefined') {
        units['\u5168\u90E8\u8BCD\u6C47'] = [];
        var keys = Object.keys(WORD_META);
        for (var i = 0; i < keys.length; i++) {
            units['\u5168\u90E8\u8BCD\u6C47'].push({ word: keys[i], phonetic: WORD_META[keys[i]].phonetic, meaning: WORD_META[keys[i]].meaning, example: WORD_META[keys[i]].example, example_cn: WORD_META[keys[i]].example_cn });
        }
        return units;
    }

    var entries = Object.entries ? Object.entries(WORD_META) : [];
    if (entries.length === 0) {
        var kk = Object.keys(WORD_META);
        for (var j = 0; j < kk.length; j++) {
            entries.push([kk[j], WORD_META[kk[j]]]);
        }
    }

    for (var k = 0; k < entries.length; k++) {
        var key = entries[k][0];
        var wordData = entries[k][1];
        var unitName = UNIT_MAP[key.toLowerCase()] || '\u672A\u5206\u7C7B';
        if (!units[unitName]) units[unitName] = [];
        units[unitName].push({ word: key, phonetic: wordData.phonetic, meaning: wordData.meaning, example: wordData.example, example_cn: wordData.example_cn });
    }
    return units;
}

// ====== 关闭英语页面，返回首页 ======
function closeEnglishPage() {
    document.getElementById('englishPageOverlay').classList.add('hidden');
    EnglishPages.current = null;
    EnglishPages.expandedUnit = null;
    closeWordDetail();
    if (typeof switchToFeed === 'function') switchToFeed();
}

// ====== 每日挑战 ======
function startDailyChallengeFromUnit() {
    if (typeof showToast === 'function') showToast('\u26A1 \u6BCF\u65E5\u6311\u6218\u529F\u80FD\u5373\u5C06\u4E0A\u7EBF');
}
