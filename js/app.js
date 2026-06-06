/**
 * 未来世界 v6.3 — Douyin Clone
 * 首页视频流 | 侧边抽屉 | 底部5Tab | 搜索 | 子页面
 */

// ====== 全局 ======
function $(id) { return document.getElementById(id); }

// HTML escape helper
function escapeHtml(s) {
    if (!s) return "";
    return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function $$(sel) { return document.querySelectorAll(sel); }
// 彩色元音字母
var VOWEL_COLORS = {a:"#E74C3C",e:"#27AE60",i:"#3498DB",o:"#E67E22",u:"#8E44AD",A:"#E74C3C",E:"#27AE60",I:"#3498DB",O:"#E67E22",U:"#8E44AD"};
function colorVowels(word) {
    if (!word) return "";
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


// 页面状态追踪
var _tabState = { page: null, subPage: null };
function saveTabState(page, sub) {
    _tabState.page = page || _tabState.page;
    _tabState.subPage = sub !== undefined ? sub : _tabState.subPage;
}

// Toast
function showToast(msg) {
    const c = $('toastContainer');
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
    c.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s';
        setTimeout(() => t.remove(), 300); }, 2000);
}

// ====== 侧边抽屉 ======
function toggleDrawer() {
    const d = $('drawerMenu'), o = $('drawerOverlay');
    const isOpen = !d.classList.contains('hidden');
    if (isOpen) closeDrawer();
    else { d.classList.remove('hidden'); o.classList.remove('hidden'); }
}
function closeDrawer() {
    $('drawerMenu').classList.add('hidden');
    $('drawerOverlay').classList.add('hidden');
}

// ====== 搜索 ======
function showSearch() {
    $('searchPage').classList.remove('hidden');
    setTimeout(() => $('searchInput').focus(), 100);
}
function hideSearch() { $('searchPage').classList.add('hidden'); }
function clearSearch() { $('searchInput').value = ''; $('searchClear').classList.add('hidden'); }
$('searchInput').addEventListener('input', function() {
    $('searchClear').classList.toggle('hidden', !this.value);
});

// ====== 顶部标签 ======
document.querySelectorAll('.top-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        $$('.top-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        // 滚动标签到可见位置
        this.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        // 切换Feed内容
        renderFeed(this.dataset.feed);
    });
});

// ====== 底部导航 ======
document.querySelectorAll('.bottom-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const page = this.dataset.page;
        if (page === 'home') {
            switchToFeed();
        } else {
            openPage(page);
        }
        updateBottomActive(page);
    });
});

function updateBottomActive(page) {
    $$('.bottom-btn').forEach(b => b.classList.remove('active'));
    const btn = document.querySelector(`.bottom-btn[data-page="${page}"]`);
    if (btn) btn.classList.add('active');
}

function switchToFeed() {
    $('pageOverlay').classList.add('hidden');
    $('englishPageOverlay').classList.add('hidden');
    closeWordDetail();
    updateBottomActive('home');
    EnglishPages.current = null;
    EnglishPages.expandedUnit = null;
}

// ====== 子页面 ======
function openPage(page) {
    $('pageOverlay').classList.remove('hidden');
    updateBottomActive(page);
    var content = $('pageContent');

    switch (page) {
        case 'friends': renderFriends(content); break;
        case 'messages': renderMessages(content); break;
        case 'profile': renderProfile(content); break;
        case 'create': renderCreate(content); break;
        case 'learn': renderLearn(content); break;
    }

    // 添加返回按钮
    const header = content.querySelector('.page-header');
    if (!header) {
        const h = document.createElement('div');
        h.className = 'page-header';
        h.innerHTML = `<button class="page-back" onclick="switchToFeed()">←</button>
            <div class="page-title">${pageTitles[page]||''}</div><div style="width:40px"></div>`;
        content.prepend(h);
    }
}

const pageTitles = {
    friends: '朋友', messages: '消息', profile: '我', create: '创作中心', learn: '学习中心'
};

// ====== Feed 渲染 (首页视频流) ======
const feedData = {
    recommend: [
        { author:'英语达人', avatar:'👩‍🏫', badge:'达人', desc:'每天5个词汇，30天轻松记住600词！跟着我一起打卡吧~', tags:['英语','打卡','词汇'], likes:12800, comments:856, shares:2300, bg:'#1a1a3e', emoji:'📖' },
        { author:'编程小天才', avatar:'🧑‍💻', badge:'Lv.3', desc:'用代码创造属于自己的世界！今天教你写第一个游戏', tags:['编程','游戏','Python'], likes:9600, comments:420, shares:1800, bg:'#1a2e1a', emoji:'💻' },
        { author:'拍摄达人', avatar:'📸', badge:'创作者', desc:'教你拍出大片感！手机就能拍，零基础也能学会', tags:['拍摄','教程','手机摄影'], likes:15600, comments:1200, shares:3400, bg:'#2e1a1a', emoji:'🎬' },
        { author:'闯关王者', avatar:'🦸', badge:'Lv.5', desc:'英语闯关第38关通关攻略！这关有陷阱要小心', tags:['闯关','攻略','英语'], likes:7200, comments:380, shares:1500, bg:'#1e1a2e', emoji:'🏰' },
        { author:'AI探索者', avatar:'🤖', badge:'AI', desc:'如何用AI帮你学英语？3个超实用技巧分享给你', tags:['AI','英语','技巧'], likes:18300, comments:980, shares:4200, bg:'#2e1a2e', emoji:'🤖' }
    ],
    follow: [
        { author:'我关注的老师', avatar:'👨‍🏫', badge:'好友', desc:'今天给大家讲一个特别有趣的故事来学单词', tags:['故事','单词'], likes:3400, comments:180, shares:800, bg:'#1a2a2e', emoji:'📚' }
    ],
    hot: [
        { author:'热搜榜第一', avatar:'🔥', badge:'热门', desc:'这个记忆法火了！不用死记硬背也能轻松记词汇', tags:['热门','方法','英语'], likes:56000, comments:3200, shares:12000, bg:'#2e2a1a', emoji:'🔥' }
    ],
    english: [
        { author:'词汇达人', avatar:'📝', badge:'Lv.7', desc:'最容易混淆的50组词汇，一篇帮你全部理清', tags:['词汇','易混淆'], likes:9800, comments:560, shares:2100, bg:'#1a1a3e', emoji:'📝' },
        { author:'配音达人', avatar:'🎤', badge:'配音', desc:'配音挑战第10天：如何练出地道发音？', tags:['配音','发音','技巧'], likes:6500, comments:420, shares:1600, bg:'#1e2e1a', emoji:'🎤' }
    ],
    coding: [
        { author:'代码魔法师', avatar:'🧙', badge:'Lv.4', desc:'从零开始探索Python：关卡一——Hello World！', tags:['Python','入门','编程'], likes:4500, comments:280, shares:900, bg:'#1a2e1a', emoji:'💻' }
    ],
    video: [
        { author:'创意导演', avatar:'🎥', badge:'导演', desc:'手机拍大片技巧：构图三要素，让你的视频变高级', tags:['拍摄','构图','技巧'], likes:11200, comments:680, shares:2800, bg:'#2e1a1a', emoji:'🎥' }
    ],
    challenge: [
        { author:'关卡设计师', avatar:'🏗️', badge:'官方', desc:'新关卡上线！第40关你能通关吗？来挑战吧', tags:['新关卡','挑战','闯关'], likes:8900, comments:520, shares:1900, bg:'#1e1a2e', emoji:'🏰' }
    ]
};

function renderFeed(category) {
    category = category || 'recommend';
    const items = feedData[category] || feedData.recommend;
    const container = $('feedList');

    container.innerHTML = items.map((item, i) => `
        <div class="feed-item" id="feed-${i}">
            <div class="feed-media" style="background:linear-gradient(135deg,${item.bg},#111)" onclick="togglePlay(${i})">
                <div class="feed-gradient-top"></div>
                <div class="feed-gradient-bottom"></div>
                <div style="font-size:100px;opacity:0.15;pointer-events:none">${item.emoji}</div>
                <div class="feed-play-btn">▶</div>
            </div>

            <div class="feed-actions">
                <div class="feed-action" onclick="likePost(${i})" id="like-${i}">
                    <div class="feed-action-icon">❤️</div>
                    <div class="feed-action-count">${fmtNum(item.likes)}</div>
                </div>
                <div class="feed-action" onclick="showToast('💬 评论功能开发中')">
                    <div class="feed-action-icon">💬</div>
                    <div class="feed-action-count">${fmtNum(item.comments)}</div>
                </div>
                <div class="feed-action" onclick="showToast('🔄 已分享')">
                    <div class="feed-action-icon">🔄</div>
                    <div class="feed-action-count">${fmtNum(item.shares)}</div>
                </div>
                <div class="feed-action" onclick="showToast('⭐ 已收藏')">
                    <div class="feed-action-icon">⭐</div>
                </div>
            </div>

            <div class="feed-info">
                <div class="feed-author">
                    <span class="feed-author-avatar">${item.avatar}</span>
                    <span class="feed-author-name">${item.author}</span>
                    <span class="feed-author-badge">${item.badge}</span>
                </div>
                <div class="feed-desc">${item.desc}</div>
                <div class="feed-tags">${item.tags.map(t => `<span class="feed-tag">#${t}</span>`).join('')}</div>
            </div>

            <!-- 底部进进度指示 -->
            <div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:rgba(255,255,255,0.06)">
                <div style="height:100%;width:${i===0?'30%':'0%'};background:rgba(255,255,255,0.3);border-radius:1px" class="feed-progress" id="progress-${i}"></div>
            </div>
        </div>
    `).join('');

    // 滚动到顶部
    $('feedContainer').scrollTop = 0;
}

function fmtNum(n) {
    if (n >= 10000) return (n/10000).toFixed(1) + 'w';
    if (n >= 1000) return (n/1000).toFixed(1) + 'k';
    return String(n);
}

function togglePlay(idx) {
    showToast('▶ 播放预览 (视频功能开发中)');
}

function likePost(idx) {
    const btn = $('like-' + idx);
    btn.classList.toggle('liked');
    if (btn.classList.contains('liked')) {
        btn.querySelector('.feed-action-icon').textContent = '❤️';
        showToast('❤️ 已点赞');
    }
}

// Feed滚动时更新进度条
$('feedContainer').addEventListener('scroll', function() {
    const items = $$('.feed-item');
    const containerH = this.clientHeight;
    items.forEach((item, i) => {
        const rect = item.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (containerH - rect.top) / containerH));
        const bar = $('progress-' + i);
        if (bar) bar.style.width = (progress * 100) + '%';
    });
});

// ====== 子页面渲染 ======

// 朋友页
function renderFriends(content) {
    content.innerHTML = `
        <div class="empty-state" style="padding-top:80px">
            <span class="empty-icon">🌍</span>
            <h3>国际交友</h3>
            <p>与全球小伙伴一起学习成长</p>
            <div style="display:flex;gap:14px;justify-content:center;font-size:32px;margin:20px 0">
                🇨🇳🇺🇸🇬🇧🇯🇵🇰🇷🇫🇷
            </div>
            <p class="empty-hint">功能即将开放，敬请期待</p>
        </div>`;
}

// 消息页
function renderMessages(content) {
    content.innerHTML = `
        <div class="empty-state" style="padding-top:80px">
            <span class="empty-icon">💬</span>
            <h3>消息中心</h3>
            <p>暂无新消息</p>
            <p class="empty-hint">互动消息、系统通知将在这里显示</p>
        </div>`;
}

// 个人页
function renderProfile(content) {
    const user = Storage.getUser();
    content.innerHTML = `
        <div style="text-align:center;padding:24px 0">
            <span style="font-size:60px;display:block;margin-bottom:12px">${user.avatar}</span>
            <div style="font-size:20px;font-weight:800">${user.name}</div>
            <div style="font-size:13px;color:var(--text-tertiary);margin-top:4px">L${user.heroLevel} · ${user.heroTitle}</div>
        </div>
        <div class="card">
            <div style="display:flex;justify-content:space-around;text-align:center">
                <div><div style="font-size:20px;font-weight:800">💰 ${user.gold}</div><div style="font-size:11px;color:var(--text-tertiary)">金币</div></div>
                <div><div style="font-size:20px;font-weight:800">💎 ${user.diamond}</div><div style="font-size:11px;color:var(--text-tertiary)">钻石</div></div>
                <div><div style="font-size:20px;font-weight:800">⭐ ${user.starGem}</div><div style="font-size:11px;color:var(--text-tertiary)">星钻</div></div>
            </div>
        </div>
        <div class="card">
            <div style="display:flex;justify-content:space-around;text-align:center">
                <div><div style="font-size:20px;font-weight:800">${user.totalWords}</div><div style="font-size:11px;color:var(--text-tertiary)">已学单词</div></div>
                <div><div style="font-size:20px;font-weight:800">${user.streak}天</div><div style="font-size:11px;color:var(--text-tertiary)">连续学习</div></div>
                <div><div style="font-size:20px;font-weight:800">${user.accuracy}%</div><div style="font-size:11px;color:var(--text-tertiary)">正确率</div></div>
            </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:1px;background:var(--border);border-radius:12px;overflow:hidden">
            ${['🦸 英雄详情','🏅 徽章收藏','🛒 英雄商城','⚙️ 设置'].map((item,i) => `
                <div class="item-row" style="border-radius:0" onclick="showToast('${item}开发中')">
                    <span class="item-title">${item}</span><span class="item-arrow">›</span>
                </div>`).join('')}
        </div>`;
}

// 创作页
function renderCreate(content) {
    content.innerHTML = `
        <div style="text-align:center;padding:16px 0">
            <p style="color:var(--text-secondary);font-size:14px;margin-bottom:20px">选择创作类型</p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">
            ${[
                {icon:'🎬',label:'视频拍摄',desc:'拍摄学习视频',action:"showToast('视频拍摄功能开发中')"},
                {icon:'📝',label:'词汇闪卡',desc:'创建词汇内容',action:"openLearnPage()"},
                {icon:'💻',label:'编程世界',desc:'从零开始学编程',action:"openCodingPage()"},
                {icon:'🗺️',label:'世界编辑器',desc:'建设你的世界',action:"showToast('世界编辑器开发中')"},
                {icon:'🤖',label:'AI助手',desc:'智能学习伙伴',action:"openAI()"},
                {icon:'📤',label:'上传作品',desc:'分享你的创作',action:"showToast('上传功能开发中')"}
            ].map(item => `
                <div class="card" style="text-align:center;cursor:pointer" onclick="${item.action}">
                    <span style="font-size:36px;display:block;margin-bottom:10px">${item.icon}</span>
                    <div style="font-size:15px;font-weight:700;margin-bottom:4px">${item.label}</div>
                    <div style="font-size:11px;color:var(--text-tertiary)">${item.desc}</div>
                </div>`).join('')}
        </div>`;
}

// ====== 学习页面 (从创作进入) ======
function openLearnPage() {
    switchToFeed();
    var overlay = $('pageOverlay');
    var content = $('pageContent');
    overlay.classList.remove('hidden');
    updateBottomActive('english');
    renderLearn(content);

    if (!content.querySelector('.page-header')) {
        const h = document.createElement('div');
        h.className = 'page-header';
        h.innerHTML = `<button class="page-back" onclick="switchToFeed()">←</button>
            <div class="page-title">📖 英语闯关</div><div style="width:40px"></div>`;
        content.prepend(h);
    }
}

function renderLearn(content) {
    // 先渲染基础框架
    content.innerHTML = `
        <div class="learn-tabs" id="learnTabs">
            <button class="learn-tab active" onclick="switchLearnSection('words')">📚 词汇</button>
            <button class="learn-tab" onclick="switchLearnSection('oral')">🎤 配音</button>
            <button class="learn-tab" onclick="switchLearnSection('challenge')">🏰 闯关</button>
            <button class="learn-tab" onclick="switchLearnSection('wrong')">📝 修炼</button>
        </div>
        <div class="quick-actions" style="margin-bottom:14px">
            <div class="quick-action" onclick="startPK()"><span class="qa-icon">⚔️</span><div class="qa-label">词汇对决</div></div>
            <div class="quick-action" onclick="openSchoolSelect()"><span class="qa-icon">📦</span><div class="qa-label">内容包</div></div>
            <div class="quick-action" onclick="showDailyPlan()"><span class="qa-icon">📋</span><div class="qa-label">每日挑战</div></div>
        </div>
        <div class="learn-section active" id="ls-words"></div>
        <div class="learn-section" id="ls-oral"></div>
        <div class="learn-section" id="ls-challenge"></div>
        <div class="learn-section" id="ls-wrong"></div>`;

    renderWordsSection();
}

function switchLearnSection(section) {
    $$('#learnTabs .learn-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`#learnTabs .learn-tab[onclick*="${section}"]`)?.classList.add('active');
    $$('.learn-section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('ls-' + section);
    if (target) target.classList.add('active');

    switch(section) {
        case 'words': renderWordsSection(); break;
        case 'oral': renderOralSection(); break;
        case 'challenge': renderChallengeSection(); break;
        case 'wrong': renderWrongSection(); break;
    }
}

function renderWordsSection() {
    const words = Storage.getWords();
    const el = $('ls-words');
    if (!el) return;

    if (words.length === 0) {
        el.innerHTML = `<div class="empty-state">
            <span class="empty-icon">📭</span><p>暂无词汇数据</p><p class="empty-hint">通过内容包导入词汇</p>
            <span class="btn-primary" onclick="importWords()">📥 导入词汇</span></div>`;
        return;
    }

    const stages = [...new Set(words.map(w => w.stage||0))].sort();
    const filter = `<select class="grade-filter" onchange="filterWordsByStage(this.value)" style="margin-bottom:12px">
        <option value="all">全阶段</option>
        ${['入门','基础','进阶','挑战','传说'].map((g,i) => `<option value="${i+1}">阶段${i+1}·${g}</option>`).join('')}
    </select>`;

    el.innerHTML = filter + `<div class="item-list" id="wordList">${renderWordItems(words)}</div>`;
}

function renderWordItems(words) {
    return words.map(w => `
        <div class="item-row" onclick="showWordDetail('${escapeHtml(w.word)}')">
            <div><div class="item-title">${colorVowels(escapeHtml(w.word))}</div>
            <div class="item-sub">${escapeHtml(w.meaning||'暂无释义')}</div></div>
            <span class="item-arrow">›</span>
        </div>`).join('');
}

function filterWordsByStage(stage) {
    const words = Storage.getWords();
    const filtered = stage === 'all' ? words : words.filter(w => (w.stage||0) == stage);
    const el = document.getElementById('wordList');
    if (el) el.innerHTML = renderWordItems(filtered);
}

function showWordDetail(word) {
    const w = Storage.getWords().find(item => item.word === word);
    if (!w) return;
    showModal(`
        <div style="text-align:center;padding:8px 0">
            <div style="font-size:40px;font-weight:800;margin-bottom:8px">${colorVowels(escapeHtml(w.word))}</div>
            <div style="font-size:16px;color:var(--text-tertiary);margin-bottom:12px">${escapeHtml(w.phonetic||'')}</div>
            <div style="font-size:24px;font-weight:700;color:var(--accent);margin-bottom:16px">${escapeHtml(w.meaning||'')}</div>
            <div style="font-size:14px;color:var(--text-secondary);font-style:italic;margin-bottom:20px">${escapeHtml(w.example||'')}</div>
            <div style="display:flex;gap:8px;justify-content:center">
                <span class="btn-primary" onclick="speakWord('${escapeHtml(w.word)}')">🔊 发音</span>
                <span class="btn-secondary" onclick="addToWrong('${escapeHtml(w.word)}')">📝 加错题</span>
            </div>
        </div>`);
}

function addToWrong(word) {
    Storage.addWrongWord({ word });
    showToast('📝 已加入错题本');
    closeModal();
}

function speakWord(word) {
    if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(word);
        u.lang='en-US'; u.rate=0.8;
        speechSynthesis.speak(u);
    }
}

function renderOralSection() {
    const words = Storage.getWords();
    const el = $('ls-oral');
    if (!el) return;

    const today = Storage.getTodayRecord();
    const w = words.length > 0 ? words[Math.floor(Math.random()*words.length)] : null;

    el.innerHTML = `<div class="card" style="text-align:center;padding:40px 24px">
        <div style="margin-bottom:24px;font-size:12px;color:var(--text-tertiary)">今日配音 ${today.oral}/10 次</div>
        ${w ? `
        <div style="font-size:42px;font-weight:800;margin-bottom:8px">${colorVowels(escapeHtml(w.word))}</div>
        <div style="font-size:16px;color:var(--text-tertiary);margin-bottom:6px">${escapeHtml(w.phonetic||'')}</div>
        <div style="font-size:20px;color:var(--accent);font-weight:600;margin-bottom:28px">${escapeHtml(w.meaning||'')}</div>` : '<p>先导入词汇吧</p>'}
        <button class="btn-secondary" onclick="speakWord('${w?escapeHtml(w.word):''}')" style="width:100%;margin-bottom:8px">🔊 听发音</button>
        <button class="btn-primary" onclick="simulateRecording()" style="width:100%">🎙️ 开始配音</button>
        <div class="hidden" id="oralResult" style="margin-top:24px;padding-top:24px;border-top:0.5px solid var(--border)">
            <div style="font-size:52px;font-weight:800" id="oralScore">0分</div>
            <p style="color:var(--text-secondary);margin-top:8px" id="oralFeedback"></p>
        </div>
    </div>`;
}

function simulateRecording() {
    const today = Storage.getTodayRecord();
    if (today.oral >= 10) { showToast('今日跟读次数已用完'); return; }
    const score = 70 + Math.floor(Math.random()*30);
    const result = $('oralResult');
    if (result) {
        result.classList.remove('hidden');
        $('oralScore').textContent = score + '分';
        $('oralFeedback').textContent = score>=90?'🌟 太棒了！发音非常标准！':score>=70?'👍 不错哦！继续加油！':'💪 再试一次会更好！';
    }
    Storage.updateToday({ oral: today.oral+1 });
}

function renderChallengeSection() {
    const words = Storage.getWords();
    const el = $('ls-challenge');
    if (!el) return;

    if (words.length===0) {
        el.innerHTML = `<div class="empty-state"><span class="empty-icon">🏰</span><p>导入词汇后可解锁关卡</p></div>`;
        return;
    }

    const stages = {};
    words.forEach(w => { const s = w.stage||0; if(!stages[s]) stages[s]=[]; stages[s].push(w); });
    const stageNames = ['','入门','基础','进阶','挑战','传说'];

    el.innerHTML = `<div class="item-list">${Object.entries(stages).sort((a,b)=>a[0]-b[0]).map(([stage,wds])=>{
        const learned = wds.filter(w=>w.learned).length;
        const pct = Math.round((learned/wds.length)*100);
        return `<div class="item-row"><div><div class="item-title">${stageNames[stage]||stage} · ${wds.length}词</div>
        <div class="item-sub">已征服 ${learned}/${wds.length} (${pct}%)</div></div>
        <span>${pct>=80?'⭐':pct>=50?'📖':'🔒'}</span></div>`;
    }).join('')}</div>`;
}

function renderWrongSection() {
    const wrongs = Storage.getWrongWords().filter(w=>!w.mastered);
    const el = $('ls-wrong');
    if (!el) return;

    if (wrongs.length===0) {
        el.innerHTML = `<div class="empty-state"><span class="empty-icon">🎉</span><p>全征服！暂时没有需要修炼的词~</p></div>`;
        return;
    }

    el.innerHTML = `<div class="item-list">${wrongs.map(w=>`
        <div class="item-row"><div><span class="item-title">${colorVowels(escapeHtml(w.word))}</span>
        <span style="font-size:11px;color:var(--accent);margin-left:8px">×${w.times}</span></div>
        <span class="btn-secondary" style="padding:4px 12px;font-size:11px" onclick="markMastered('${escapeHtml(w.word)}')">已征服</span></div>`).join('')}</div>`;
}

function markMastered(word) {
    Storage.markMastered(word);
    renderWrongSection();
    showToast('✅ 标记已征服');
}

// ====== Modal ======
function showModal(html) {
    const existing = document.querySelector('.modal-mask');
    if (existing) existing.remove();
    const mask = document.createElement('div');
    mask.className = 'modal-mask';
    mask.innerHTML = `<div class="modal-sheet">
        <button class="modal-close" onclick="closeModal()">✕</button>
        ${html}</div>`;
    mask.addEventListener('click', function(e) { if (e.target===mask) closeModal(); });
    document.body.appendChild(mask);
}

function closeModal() {
    const mask = document.querySelector('.modal-mask');
    if (mask) mask.remove();
}

// ====== CSV导入 ======
function importWords() {
    const input = document.createElement('input');
    input.type='file';input.accept='.csv,.json';
    input.onchange = e => {
        const file = e.target.files[0];
        if (!file) return;
        const r = new FileReader();
        r.onload = ev => {
            try {
                let words;
                if (file.name.endsWith('.json')) {
                    words = JSON.parse(ev.target.result);
                } else {
                    const lines = ev.target.result.split('\n').filter(l=>l.trim());
                    const header = lines[0].toLowerCase().replace(/\r/g,'');
                    const hasHeader = header.includes('word')||header.includes('单词')||header.includes('词汇');
                    const dataLines = hasHeader?lines.slice(1):lines;
                    words = dataLines.map((line,idx) => {
                        const p = line.replace(/\r/g,'').split(',');
                        return { id:'w_'+Date.now()+'_'+idx, word:(p[0]||'').trim(), phonetic:(p[1]||'').trim(), meaning:(p[2]||'').trim(), example:(p[3]||'').trim(), grade:parseInt(p[5])||0, unit:parseInt(p[6])||1, learned:false };
                    });
                }
                const count = Storage.addWords(words);
                showToast(`✅ 导入成功！新增 ${count} 个词汇`);
                renderWordsSection();
                renderChallengeSection();
            } catch(err) { showToast('❌ 文件格式错误'); }
        };
        r.readAsText(file);
    };
    input.click();
}

// ====== AI入口 ======
function openAI() { openLLMConnect(); }

// ====== LLM连接面板 ======
function openLLMConnect() {
    var dialog = document.createElement('div');
    dialog.className = 'llm-connect-overlay';
    dialog.id = 'llmConnectOverlay';
    dialog.addEventListener('click', function(e) { if (e.target === dialog) closeLLMConnect(); });
    
    dialog.innerHTML = '<div class="llm-connect-card">' +
        '<button class="llm-close" onclick="closeLLMConnect()">\u2715</button>' +
        '<div class="llm-title">\uD83E\uDD16 \u8FDE\u63A5\u4F60\u7684AI\u52A9\u624B</div>' +
        '<div class="llm-subtitle">\u8DDF\u8BFB\u540E\u81EA\u52A8\u53D1\u9001\u5230\u624B\u673A\u5927\u6A21\u578B\u8BC4\u5206\u7EA0\u6B63</div>' +
        
        '<div class="llm-section">' +
        '<label class="llm-label">\uD83E\uDD14 \u5927\u6A21\u578B\u7C7B\u578B</label>' +
        '<div class="llm-model-grid">' +
        '<button class="llm-model-btn active" data-model="doubao" onclick="selectLLMModel(this,\'doubao\')">\u8C46\u5305</button>' +
        '<button class="llm-model-btn" data-model="tongyi" onclick="selectLLMModel(this,\'tongyi\')">\u901A\u4E49\u5343\u95EE</button>' +
        '<button class="llm-model-btn" data-model="wenxin" onclick="selectLLMModel(this,\'wenxin\')">\u6587\u5FC3\u4E00\u8A00</button>' +
        '<button class="llm-model-btn" data-model="custom" onclick="selectLLMModel(this,\'custom\')">\u81EA\u5B9A\u4E49</button>' +
        '</div></div>' +
        
        '<div class="llm-section">' +
        '<label class="llm-label" for="llmEndpoint">\uD83D\uDD17 API\u5730\u5740</label>' +
        '<input type="text" id="llmEndpoint" class="llm-input" ' +
        'placeholder="http://192.168.1.100:8080/score" ' +
        'value="' + (LLM_FOLLOW_CONFIG ? LLM_FOLLOW_CONFIG.endpoint : '') + '">' +
        '<div class="llm-hint">\u5728\u624B\u673A\u8C46\u5305App\u4E2D\u5F00\u542FAPI\u670D\u52A1\uFF0C\u8F93\u5165\u5730\u5740\u5373\u53EF\u8FDE\u63A5</div>' +
        '</div>' +
        
        '<div class="llm-section llm-qr">' +
        '<div class="llm-qr-title">\uD83D\uDCF1 \u4E09\u6B65\u8FDE\u63A5</div>' +
        '<div class="llm-steps">' +
        '<div class="llm-step"><span>1</span>\u6253\u5F00\u624B\u673A\u8C46\u5305/\u901A\u4E49/\u6587\u5FC3App</div>' +
        '<div class="llm-step"><span>2</span>\u542F\u7528\"API\u670D\u52A1\"\u6216\"\u5F00\u653E\u5E73\u53F0\"</div>' +
        '<div class="llm-step"><span>3</span>\u5728\u4E0A\u65B9\u8F93\u5165API\u5730\u5740\u5E76\u70B9\u51FB\u8FDE\u63A5</div>' +
        '</div></div>' +
        
        '<button class="llm-connect-btn" onclick="doLLMConnect()">\uD83D\uDD17 \u8FDE\u63A5</button>' +
        '</div>';
    
    document.body.appendChild(dialog);
}

function selectLLMModel(btn, model) {
    var btns = document.querySelectorAll('.llm-model-btn');
    for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
    btn.classList.add('active');
    llmSelectedModel = model;
}
var llmSelectedModel = 'doubao';

function doLLMConnect() {
    var url = document.getElementById('llmEndpoint').value.trim();
    if (!url) { showToast('\u8BF7\u8F93\u5165 API \u5730\u5740'); return; }
    setLLMEndpoint(url, llmSelectedModel);
    closeLLMConnect();
}

function closeLLMConnect() {
    var d = document.getElementById('llmConnectOverlay');
    if (d) d.remove();
}

// ====== 编程页面 ======
function openCodingPage() {
    $('englishPageOverlay').classList.add('hidden');
    closeWordDetail();
    var overlay = $('pageOverlay');
    var content = $('pageContent');
    overlay.classList.remove('hidden');
    updateBottomActive('coding');
    renderCodingPage(content);

    if (!content.querySelector('.page-header')) {
        var h = document.createElement('div');
        h.className = 'page-header';
        h.innerHTML = '<button class="page-back" onclick="switchToFeed()">←</button>' +
            '<div class="page-title">💻 编程冒险</div><div style="width:40px"></div>';
        content.prepend(h);
    }
}

// Page navigator (for drawer/other UI)
function navigateTo(page) {
    if (page === 'coding') { openCodingPage(); return; }
    if (page === 'english') { enterEnglishOrSelect(); return; }
    openPage(page);
}

// ====== 搜索标签 ======
document.querySelectorAll('.search-tag').forEach(tag => {
    tag.addEventListener('click', function() {
        showToast(`🔍 搜索: ${this.textContent}`);
        hideSearch();
    });
});

// ====== 初始化 ======
function init() {
    Storage.initSampleData();
    renderFeed('recommend');

    // 更新抽屉用户信息
    const user = Storage.getUser();
    $('drawerAvatar').textContent = user.avatar;
    $('drawerName').textContent = user.name;
    $('drawerLevel').textContent = `L${user.heroLevel} · ${user.heroTitle}`;
    $('drawerFollow').textContent = user.totalWords;
    $('drawerFans').textContent = user.streak;
    $('drawerLikes').textContent = user.gold;

    console.log('🚀 未来世界 v6.3 · Douyin Clone · 已启动');
}

document.addEventListener('DOMContentLoaded', init);
document.addEventListener('keydown', e => { if (e.key==='Escape') { closeDrawer(); hideSearch(); closeModal(); }});
