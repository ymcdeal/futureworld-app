/**
 * 未来世界 — 英语学习模块 v1.0 (核心)
 */
const Learn = {
    currentSection: 'words',

    init() {
        this.render();
    },

    show(section) {
        this.currentSection = section;
        // 更新页签
        document.querySelectorAll('.learn-tab').forEach(tab => tab.classList.remove('active'));
        const activeTab = document.querySelector(`.learn-tab[onclick*="${section}"]`);
        if (activeTab) activeTab.classList.add('active');
        // 更新内容区
        document.querySelectorAll('.learn-section').forEach(sec => sec.classList.remove('active'));
        const target = document.getElementById('section-' + section);
        if (target) target.classList.add('active');
        // 渲染
        this.renderSection(section);
    },

    render() {
        this.renderSection(this.currentSection);
    },

    renderSection(section) {
        switch (section) {
            case 'words': this.renderWords(); break;
            case 'oral': this.renderOral(); break;
            case 'challenge': this.renderChallenge(); break;
            case 'wrongbook': this.renderWrongBook(); break;
        }
    },

    // ====== 单词列表 ======
    renderWords() {
        const words = Storage.getWords();
        const filter = document.getElementById('gradeFilter')?.value || 'all';
        const filtered = filter === 'all' ? words : words.filter(w => w.grade == filter);

        const container = document.getElementById('wordList');
        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📭</div>
                    <p>暂无单词数据</p>
                    <p class="empty-hint">通过 Excel 导入单词内容</p>
                    <button class="import-btn" onclick="importWords()">📥 导入单词</button>
                </div>`;
            return;
        }

        container.innerHTML = filtered.map(w => `
            <div class="word-item" onclick="Learn.showWordDetail('${escapeHtml(w.word)}')">
                <div class="word-item-left">
                    <span class="word-en">${escapeHtml(w.word)}</span>
                    <span class="word-zh">${escapeHtml(w.meaning || '暂无释义')}</span>
                </div>
                <span class="word-arrow">▶</span>
            </div>`).join('');
    },

    filterWords() {
        this.renderWords();
    },

    showWordDetail(word) {
        const words = Storage.getWords();
        const w = words.find(item => item.word === word);
        if (!w) return;

        const modal = document.getElementById('modalContent');
        modal.innerHTML = `
            <div class="word-detail">
                <div class="wd-word">${escapeHtml(w.word)}</div>
                ${w.phonetic ? `<div class="wd-phonetic">${escapeHtml(w.phonetic)}</div>` : ''}
                <div class="wd-meaning">${escapeHtml(w.meaning || '暂无释义')}</div>
                ${w.example ? `<div class="wd-example">"${escapeHtml(w.example)}"</div>` : ''}
                <div class="wd-actions">
                    <button class="wd-btn primary" onclick="Learn.speakWord('${escapeHtml(w.word)}')">🔊 发音</button>
                    <button class="wd-btn outline" onclick="Learn.markWrong('${escapeHtml(w.word)}');closeModal()">📝 加入错题</button>
                </div>
            </div>`;
        openModal();
    },

    speakWord(word) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.lang = 'en-US';
            utterance.rate = 0.8;
            speechSynthesis.speak(utterance);
        } else {
            showToast('浏览器不支持语音合成');
        }
    },

    markWrong(word) {
        Storage.addWrongWord({ word });
        showToast('📝 已加入错题本');
        this.renderWrongBook();
    },

    // ====== 闯关 ======
    renderChallenge() {
        const words = Storage.getWords();
        const container = document.getElementById('chapterList');

        if (words.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🏰</div>
                    <p>单词内容导入后可解锁关卡</p>
                </div>`;
            return;
        }

        // 按年级分组
        const grades = {};
        words.forEach(w => {
            const g = w.grade || 0;
            if (!grades[g]) grades[g] = [];
            grades[g].push(w);
        });

        container.innerHTML = Object.entries(grades)
            .sort((a, b) => a[0] - b[0])
            .map(([grade, wds]) => {
                const gName = ['预备', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级'][grade] || grade;
                const learned = wds.filter(w => w.learned).length;
                const pct = Math.round((learned / wds.length) * 100);
                const unlocked = grade == 0 || (parseInt(grade) > 1 ?
                    (grades[parseInt(grade) - 1] || [])
                        .filter(w => w.learned).length > 0 : true);

                return `
                <div class="chapter-item ${unlocked ? '' : 'locked'}">
                    <div>
                        <div class="chapter-name">${gName} · 共${wds.length}词</div>
                        <div class="chapter-progress">已掌握 ${learned}/${wds.length} (${pct}%)</div>
                    </div>
                    <div class="chapter-badge">${unlocked ? '🔓' : '🔒'}</div>
                </div>`;
            }).join('');
    },

    // ====== 跟读 ======
    renderOral() {
        const words = Storage.getWords();
        const today = Storage.getTodayRecord();

        document.getElementById('oralQuota').textContent = `今日 ${today.oral}/10`;

        if (words.length > 0) {
            const rand = words[Math.floor(Math.random() * words.length)];
            document.getElementById('oralWord').textContent = rand.word;
            document.getElementById('oralPhonetic').textContent = rand.phonetic || '';
            document.getElementById('oralMeaning').textContent = rand.meaning || '';
        }

        document.getElementById('oralDemoBtn').onclick = () => {
            const word = document.getElementById('oralWord').textContent;
            if (word) Learn.speakWord(word);
        };

        document.getElementById('oralRecordBtn').onclick = () => {
            const today = Storage.getTodayRecord();
            if (today.oral >= 10) {
                showToast('今日跟读次数已用完');
                return;
            }
            // 模拟录音评分
            const btn = document.getElementById('oralRecordBtn');
            btn.classList.add('recording');
            btn.textContent = '🔴 录音中...';
            setTimeout(() => {
                btn.classList.remove('recording');
                btn.textContent = '🎙️ 开始录音';
                const score = 70 + Math.floor(Math.random() * 30);
                document.getElementById('oralResult').classList.remove('hidden');
                document.getElementById('oralScore').textContent = score + '分';
                document.getElementById('oralFeedback').textContent =
                    score >= 90 ? '🌟 太棒了！发音非常标准！' :
                    score >= 70 ? '👍 不错哦！继续加油！' :
                    '💪 再试一次会更好！';

                Storage.updateToday({ oral: today.oral + 1 });
                document.getElementById('oralQuota').textContent =
                    `今日 ${today.oral + 1}/10`;
            }, 2000);
        };
    },

    // ====== 错题本 ======
    renderWrongBook() {
        const wrongs = Storage.getWrongWords().filter(w => !w.mastered);
        const container = document.getElementById('wrongList');
        document.getElementById('wrongCount').textContent = wrongs.length + '个错词';

        if (wrongs.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🎉</div>
                    <p>太棒了！还没有错词~</p>
                </div>`;
            return;
        }

        container.innerHTML = wrongs.map(w => `
            <div class="wrong-item">
                <div>
                    <span class="wrong-word">${escapeHtml(w.word)}</span>
                    <span class="wrong-times">×${w.times}</span>
                </div>
                <button class="wd-btn primary" style="padding:4px 12px;font-size:12px" onclick="Learn.markMastered('${escapeHtml(w.word)}')">已掌握</button>
            </div>`).join('');
    },

    markMastered(word) {
        Storage.markMastered(word);
        this.renderWrongBook();
        showToast('✅ 标记已掌握');
    }
};

// 初始化时渲染
document.addEventListener('DOMContentLoaded', () => Learn.init());

function filterWords() { Learn.renderWords(); }
function showSection(section) { Learn.show(section); }

function importWords() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv,.txt,.json';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (ev) => {
            const text = ev.target.result;
            try {
                let words;
                if (file.name.endsWith('.json')) {
                    words = JSON.parse(text);
                } else {
                    // CSV格式: word,phonetic,meaning,example,pos,grade,unit
                    const lines = text.split('\n').filter(l => l.trim());
                    const header = lines[0].toLowerCase().replace(/\r/g, '');
                    const hasHeader = header.includes('word') || header.includes('单词');
                    const dataLines = hasHeader ? lines.slice(1) : lines;

                    words = dataLines.map((line, idx) => {
                        const parts = line.replace(/\r/g, '').split(',');
                        return {
                            id: `w_${Date.now()}_${idx}`,
                            word: (parts[0] || '').trim(),
                            phonetic: (parts[1] || '').trim(),
                            meaning: (parts[2] || '').trim(),
                            example: (parts[3] || '').trim(),
                            pos: (parts[4] || '').trim(),
                            grade: parseInt(parts[5]) || 0,
                            unit: parseInt(parts[6]) || 1,
                            learned: false
                        };
                    });
                }
                const count = Storage.addWords(words);
                showToast(`✅ 导入成功！新增 ${count} 个单词`);
                Learn.renderWords();
                Learn.renderChallenge();
            } catch (err) {
                showToast('❌ 文件格式错误，请检查文件');
                console.error(err);
            }
        };
        reader.readAsText(file);
    };
    input.click();
}
