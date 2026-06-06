/**
 * 未来世界 — 首页模块 v1.0
 */
const Home = {
    init() {
        this.render();
        updateHeroDisplay();
    },

    render() {
        const user = Storage.getUser();
        const today = Storage.getTodayRecord();

        // 更新英雄卡片
        document.getElementById('heroAvatar').textContent = user.heroAvatar || '🥚';
        document.getElementById('heroName').textContent = user.name;
        document.getElementById('heroTitle').textContent =
            `L${user.heroLevel} · ${user.heroTitle}`;
        document.getElementById('wordsLearned').textContent = user.totalWords;
        document.getElementById('accuracy').textContent = user.accuracy > 0 ? user.accuracy + '%' : '--%';
        document.getElementById('streak').textContent = user.streak + '天';

        // XP进度
        const xpPct = Math.min(100, Math.round((user.xp / user.xpNeeded) * 100));
        document.getElementById('xpBar').style.width = xpPct + '%';
        document.getElementById('xpCurrent').textContent = user.xp + ' XP';
        document.getElementById('xpNeeded').textContent =
            xpPct >= 100 ? '🎉 可升级！' : `→ ${user.xpNeeded} XP 升级`;

        // 打卡
        const btn = document.getElementById('checkinBtn');
        if (today.checked) {
            btn.classList.add('done');
            btn.textContent = '✅ 已打卡';
        } else {
            btn.classList.remove('done');
            btn.textContent = '📅 打卡';
        }
        document.getElementById('checkinDays').textContent = user.streak + '天';

        // 今日概况
        document.getElementById('todayWords').textContent = today.words;
        document.getElementById('todayOral').textContent = today.oral;
        document.getElementById('todayPK').textContent = today.pk;

        // 顶栏
        document.getElementById('headerAvatar').textContent = user.avatar;
        document.getElementById('headerLevel').textContent = 'Lv.' + user.level;
    }
};

function doCheckIn() {
    const result = Storage.doCheckIn();
    if (result.success) {
        showToast(`🔥 打卡成功！连续 ${result.streak} 天\n+${result.xpGain} XP  +${result.goldGain} 金币`);
        Home.render();
    } else {
        showToast(result.message);
    }
}

function updateHeroDisplay() {
    const user = Storage.getUser();
    const heroCards = document.querySelectorAll('.hero-card');
    heroCards.forEach(card => {
        const level = user.heroLevel;
        const gradients = [
            'linear-gradient(135deg, #C8F0C8, #8FCF8F)',
            'linear-gradient(135deg, #FFF3B0, #FFD700)',
            'linear-gradient(135deg, #FFB880, #FF8C42)',
            'linear-gradient(135deg, #9BAED6, #5A6A9E)',
            'linear-gradient(135deg, #F5D76E, #C0972E)'
        ];
        const idx = Math.min(level, gradients.length - 1);
        card.style.background = gradients[idx];
    });
}
