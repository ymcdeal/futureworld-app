/**
 * 未来世界 — 个人中心模块 v1.0
 */
const Profile = {
    init() {
        this.render();
    },

    render() {
        const user = Storage.getUser();
        document.getElementById('profileAvatar').textContent = user.avatar;
        document.getElementById('profileName').textContent = user.name;
        document.getElementById('profileLevel').textContent =
            `L${user.heroLevel} · ${user.heroTitle}`;
        document.getElementById('goldDisplay').textContent = user.gold;
        document.getElementById('diamondDisplay').textContent = user.diamond;
        document.getElementById('starDisplay').textContent = user.starGem;
    }
};

function showHeroDetail() {
    const user = Storage.getUser();
    const modal = document.getElementById('modalContent');
    modal.innerHTML = `
        <div class="word-detail">
            <div style="font-size:64px">${user.heroAvatar}</div>
            <h3>${user.name}</h3>
            <p>${user.heroTitle} · Lv.${user.heroLevel}</p>
            <div style="margin-top:16px">
                <p>💰 金币: ${user.gold}</p>
                <p>💎 钻石: ${user.diamond}</p>
                <p>⭐ 星钻: ${user.starGem}</p>
                <p>📖 已学单词: ${user.totalWords}</p>
                <p>🔥 连续学习: ${user.streak}天</p>
            </div>
        </div>`;
    openModal();
}

function showBadges() {
    const modal = document.getElementById('modalContent');
    modal.innerHTML = `
        <div style="text-align:center;padding:20px">
            <div class="empty-icon">🏅</div>
            <h3>徽章收藏</h3>
            <p style="color:var(--text-sub);margin-top:12px">还没获得徽章哦~<br>坚持学习解锁更多！</p>
        </div>`;
    openModal();
}

function showShop() {
    const modal = document.getElementById('modalContent');
    modal.innerHTML = `
        <div style="text-align:center;padding:20px">
            <div class="empty-icon">🛒</div>
            <h3>英雄商城</h3>
            <p style="color:var(--text-sub);margin-top:12px">商城即将开放，敬请期待</p>
        </div>`;
    openModal();
}

function showSettings() {
    const modal = document.getElementById('modalContent');
    modal.innerHTML = `
        <div style="padding:10px 0">
            <h3 style="margin-bottom:16px">⚙️ 设置</h3>
            <div class="menu-list" style="box-shadow:none">
                <div class="menu-item" style="cursor:default">版本: v1.0.0</div>
                <div class="menu-item" onclick="Storage.clearAll();closeModal();location.reload()" style="color:var(--danger)">
                    🗑️ 清空所有数据
                </div>
            </div>
        </div>`;
    openModal();
}

document.addEventListener('DOMContentLoaded', () => Profile.init());
