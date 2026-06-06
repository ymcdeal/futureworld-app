/**
 * 未来世界 — 创作模块 v1.0
 */
const Create = {
    init() {},

    render() {
        // 占位，功能待开发
    }
};

function openAI() {
    const userAgent = navigator.userAgent;
    // 尝试调起用户手机 AI 助手
    if (window.WeixinJSBridge || /MicroMessenger/i.test(userAgent)) {
        showToast('请在微信外打开使用 AI 助手');
    } else {
        // 通过 deep link / universal link 调起 AI
        const urls = [
            'doubao://',          // 豆包
            'tongyi://',          // 通义千问
            'chatglm://',         // 智谱清言
        ];
        window.open(urls[0], '_blank');
        showToast('正在打开 AI 助手...');
    }
}
