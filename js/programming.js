/**
 * 未来世界 v6.3 — 编程冒险模块
 * L0-L4梯度 | 英雄系统 | 世界编辑器 | 零基础友好
 * 页面渲染由 app.js 中的 openCodingPage() 驱动
 */

// ====== 编程梯度数据 ======
const CODING_LEVELS = {
    L0: {
        name: '启蒙',
        icon: '🧩',
        age: '6-8岁',
        desc: '像玩积木一样指挥电脑！点一点、拖一拖，你就能控制一切～',
        color: '#FF9500',
        bg: 'linear-gradient(135deg, #2a1a0a, #1a1208)',
        lessons: [
            {id:'l0_1',title:'第1关：什么是编程？',icon:'🤔',desc:'用生活中例子理解编程：刷牙、穿衣服都是"程序"',type:'story'},
            {id:'l0_2',title:'第2关：指挥行动',icon:'⬆️',desc:'拖拽箭头指挥小英雄走到终点',type:'drag'},
            {id:'l0_3',title:'第3关：顺序魔法',icon:'🔢',desc:'理解步骤顺序——不按顺序就会出错哦',type:'story'},
            {id:'l0_4',title:'第4关：因果迷宫',icon:'🤷',desc:'简单的因果关系："如果碰到金币，就收集它"',type:'click'},
            {id:'l0_5',title:'第5关：循环力量',icon:'🔁',desc:'让英雄反复跳跃5次——这就是循环',type:'drag'},
        ]
    },
    L1: {
        name: '入门',
        icon: '🧱',
        age: '8-10岁',
        desc: '积木就是魔法咒语！拼出你的第一个程序，让角色听你的话～',
        color: '#30D158',
        bg: 'linear-gradient(135deg, #0a2a1a, #081a12)',
        lessons: [
            {id:'l1_1',title:'第1关：积木世界',icon:'🧱',desc:'运动积木、外观积木、声音积木...积木就是代码',type:'tutorial'},
            {id:'l1_2',title:'第2关：英雄出动',icon:'🏃',desc:'用"移动10步"+"等待1秒"让英雄走路',type:'drag'},
            {id:'l1_3',title:'第3关：无限循环',icon:'🔄',desc:'用"重复10次"让英雄跳起舞来',type:'drag'},
            {id:'l1_4',title:'第4关：聪明选择',icon:'❓',desc:'"如果碰到墙壁→转身"——让英雄变聪明',type:'drag'},
            {id:'l1_5',title:'第5关：神秘盒子',icon:'📦',desc:'用变量记录分数！每吃一个金币+10分',type:'tutorial'},
            {id:'l1_6',title:'第6关：团队协作',icon:'📡',desc:'"当收到【开始游戏】"→让所有角色一起动',type:'drag'},
        ]
    },
    L2: {
        name: '基础',
        icon: '🐍',
        age: '10-12岁',
        desc: '进入真的代码世界！像写秘密暗号一样，让电脑做你想要的～',
        color: '#0A84FF',
        bg: 'linear-gradient(135deg, #0a1a2a, #08121a)',
        lessons: [
            {id:'l2_1',title:'第1关：Hello Python!',icon:'👋',desc:'写下人生第一行代码：print("Hello World!")',type:'code'},
            {id:'l2_2',title:'第2关：数字与文字',icon:'🔢',desc:'变量就像带标签的盒子，可以放数字和文字',type:'code'},
            {id:'l2_3',title:'第3关：英雄开口',icon:'💬',desc:'hero.say("我来守护这个世界！")',type:'code'},
            {id:'l2_4',title:'第4关：是非之门',icon:'✅',desc:'if score > 100: print("升级了！")',type:'code'},
            {id:'l2_5',title:'第5关：星辰之舞',icon:'🌀',desc:'用for循环让英雄走出一颗星星的图案',type:'code'},
        ]
    },
    L3: {
        name: '进阶',
        icon: '⚡',
        age: '12-15岁',
        desc: '真正的Python编程！制作小游戏，调用AI接口',
        color: '#BF5AF2',
        bg: 'linear-gradient(135deg, #1a0a2a, #12081a)',
        lessons: [
            {id:'l3_1',title:'第1关：装备宝库',icon:'📋',desc:'管理英雄的装备库——列表存武器，字典存属性',type:'code'},
            {id:'l3_2',title:'第2关：技能卷轴',icon:'📦',desc:'把常用操作打包成函数 hero.attack(target)',type:'code'},
            {id:'l3_3',title:'第3关：掌控之力',icon:'👂',desc:'键盘控制英雄移动：按→向右，按↑跳跃',type:'code'},
            {id:'l3_4',title:'第4关：创世之作',icon:'🎮',desc:'从零写一个「金币收集」小游戏',type:'project'},
            {id:'l3_5',title:'第5关：觉醒AI',icon:'🤖',desc:'让英雄拥有AI！调用API回答你的问题',type:'code'},
        ]
    },
    L4: {
        name: '高阶',
        icon: '👑',
        age: '15岁+',
        desc: '开发完整项目！用自己的代码创建游戏世界',
        color: '#FF2D55',
        bg: 'linear-gradient(135deg, #2a0a1a, #1a0812)',
        lessons: [
            {id:'l4_1',title:'第1关：英雄蓝图',icon:'🏗️',desc:'用class创建英雄类——所有英雄的蓝图',type:'code'},
            {id:'l4_2',title:'第2关：世界锻造',icon:'🗺️',desc:'用tile系统搭建自己的游戏地图',type:'project'},
            {id:'l4_3',title:'第3关：万物对话',icon:'💬',desc:'给NPC编写对话树——像真正的RPG游戏',type:'code'},
            {id:'l4_4',title:'第4关：竞技场',icon:'⚔️',desc:'回合制战斗：攻击、防御、技能、血量',type:'project'},
            {id:'l4_5',title:'第5关：创世发布',icon:'🚀',desc:'打包发布，让全世界的人来玩你创造的游戏！',type:'project'},
        ]
    }
};

// ====== 渲染编程主页面 ======
function handleLevelClick(lv) {
    const user = Storage.getUser();
    const unlocked = parseInt(lv.replace('L','')) <= (user.heroLevel||0)+1;
    if (unlocked) {
        enterCodingLevel(lv);
    } else {
        showToast('🔒 完成前一阶段解锁');
    }
}

function renderCodingPage(container) {
    const user = Storage.getUser();
    const currentLv = `L${Math.min(user.heroLevel||0, 4)}`;

    container.innerHTML = `
        <!-- 当前进度 -->
        <div style="text-align:center;padding:20px 0 16px">
            <span style="font-size:48px;display:block;margin-bottom:8px">💻</span>
            <div style="font-size:12px;color:var(--text-tertiary);margin-bottom:4px">当前编程等级</div>
            <div style="font-size:28px;font-weight:800;background:linear-gradient(135deg,#0A84FF,#BF5AF2);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">
                ${currentLv} · ${CODING_LEVELS[currentLv]?.name||'未解锁'}
            </div>
            <div style="font-size:12px;color:var(--text-tertiary);margin-top:4px">
                ${CODING_LEVELS[currentLv]?.desc||'开始编程之旅吧！'}
            </div>
        </div>

        <!-- 英雄预览卡片 -->
        <div class="card" style="background:linear-gradient(135deg,#0a1a2a,#12081a);text-align:center;cursor:pointer" onclick="showHeroSystem()">
            <div style="font-size:64px;margin-bottom:8px">🦸</div>
            <div style="font-size:16px;font-weight:700;margin-bottom:4px">我的英雄</div>
            <div style="font-size:12px;color:var(--text-tertiary)">${user.heroTitle||'未激活'} · 点击查看详情</div>
        </div>

        <!-- L0-L4 梯度选择 -->
        <div style="margin-top:16px">
            ${Object.entries(CODING_LEVELS).map(([lv,data]) => {
                const unlocked = parseInt(lv.replace('L','')) <= (user.heroLevel||0)+1;
                return `
                <div class="card" style="background:${data.bg};cursor:${unlocked?'pointer':'default'};opacity:${unlocked?'1':'0.5'}" 
                    onclick="handleLevelClick('${lv}')">
                    <div style="display:flex;align-items:center;justify-content:space-between">
                        <div style="display:flex;align-items:center;gap:14px">
                            <span style="font-size:32px">${data.icon}</span>
                            <div>
                                <div style="font-size:16px;font-weight:700;color:${data.color}">
                                    L${lv.replace('L','')} · ${data.name}
                                    <span style="font-size:11px;color:var(--text-tertiary);font-weight:400">${data.age}</span>
                                </div>
                                <div style="font-size:12px;color:var(--text-tertiary);margin-top:2px">${data.desc}</div>
                            </div>
                        </div>
                        <span style="font-size:18px;color:var(--text-quaternary)">${unlocked?'›':'🔒'}</span>
                    </div>
                </div>`;
            }).join('')}
        </div>`;
}

// ====== 进入具体梯度 ======
function enterCodingLevel(lv) {
    const data = CODING_LEVELS[lv];
    if (!data) return;

    showModal(`
        <div class="modal-title" style="color:${data.color}">${data.icon} L${lv.replace('L','')} · ${data.name}</div>
        <div style="font-size:13px;color:var(--text-secondary);text-align:center;margin-bottom:16px">
            ${data.desc} | 适合 ${data.age}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
            ${data.lessons.map((lesson,i) => `
                <div class="item-row" style="cursor:pointer" onclick="startLesson('${lv}','${lesson.id}')">
                    <div style="display:flex;align-items:center;gap:10px">
                        <span style="font-size:22px">${lesson.icon}</span>
                        <div>
                            <div class="item-title" style="font-size:14px">${lesson.title}</div>
                            <div class="item-sub">${lesson.desc}</div>
                        </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px">
                        <span style="font-size:10px;color:var(--text-tertiary);background:var(--bg-elevated);padding:2px 8px;border-radius:8px">
                            ${lesson.type==='code'?'⌨️ 代码':lesson.type==='drag'?'🖱️ 拖拽':lesson.type==='story'?'📖 故事':lesson.type==='project'?'🎯 项目':'📝 指引'}
                        </span>
                        <span class="item-arrow">›</span>
                    </div>
                </div>`).join('')}
        </div>
    `);
}

// ====== 开始课时 ======
function startLesson(lv, lessonId) {
    const data = CODING_LEVELS[lv];
    const lesson = data?.lessons.find(l=>l.id===lessonId);
    if (!lesson) return;
    closeModal();

    // 根据类型展示不同界面
    switch(lesson.type) {
        case 'story':
            showStoryLesson(lv, lesson);
            break;
        case 'drag':
        case 'click':
            showDragLesson(lv, lesson);
            break;
        case 'code':
            showCodeLesson(lv, lesson);
            break;
        case 'project':
            showProjectLesson(lv, lesson);
            break;
        case 'tutorial':
            showStoryLesson(lv, lesson);
            break;
        default:
            showStoryLesson(lv, lesson);
    }
}

function showStoryLesson(lv, lesson) {
    showModal(`
        <div class="modal-title">${lesson.icon} ${lesson.title}</div>
        <div style="background:${CODING_LEVELS[lv]?.bg||'var(--bg-elevated)'};border-radius:12px;padding:20px;margin:12px 0;text-align:center;min-height:120px;display:flex;align-items:center;justify-content:center;flex-direction:column">
            <span style="font-size:48px;margin-bottom:12px">${lesson.icon}</span>
            <div style="font-size:14px;color:var(--text-secondary);line-height:1.6">${lesson.desc}</div>
        </div>
        <div style="color:var(--text-tertiary);font-size:12px;text-align:center;margin-bottom:16px">
            📖 故事阅读模式 — 理解概念后进入实操
        </div>
        <button class="btn-primary" style="width:100%;margin-bottom:8px" onclick="completeLesson('${lv}','${lesson.id}')">
            ✅ 我理解了，进入练习
        </button>
        <button class="btn-secondary" style="width:100%" onclick="closeModal()">稍后再学</button>
    `);
}

function showCodeLesson(lv, lesson) {
    const codeExamples = {
        'l2_1': {code:'print("Hello World!")',output:'Hello World!',tip:'试试把引号里的文字改成你的名字'},
        'l2_3': {code:'hero.say("我来守护这个世界！")',output:'🦸: 我来守护这个世界！',tip:'把引号里的文字改成你想让英雄说的话'},
        'l2_4': {code:'score = 150\nif score > 100:\n    print("升级了！")',output:'升级了！',tip:'试试把100改成200，看看会不会升级'},
        'l2_5': {code:'for i in range(5):\n    hero.move_forward()\n    hero.turn_right()',output:'英雄走出了五角星图案！',tip:'改变range里的数字，英雄会走更多步'},
        'l3_1': {code:'weapons = ["🗡️铁剑","🏹弓箭","🪄魔杖"]\nprint(weapons[0])',output:'🗡️铁剑',tip:'试试把[0]改成[1]或[2]'},
        'l3_3': {code:'def on_key_press(key):\n    if key == "right":\n        hero.move_right()\n    if key == "up":\n        hero.jump()',output:'用方向键控制英雄移动！',tip:'添加按下"down"键时蹲下的逻辑'},
        'l3_5': {code:'import ai\nanswer = ai.ask("What is Python?")\nprint(answer)',output:'Python is a programming language...',tip:'试试问AI其他编程问题'},
        'l4_1': {code:'class Hero:\n    def __init__(self, name):\n        self.name = name\n        self.hp = 100\n    def attack(self, target):\n        target.hp -= 10',output:'创建了一个英雄类！',tip:'给英雄添加更多属性：攻击力、防御力'},
        'l4_3': {code:'dialog_tree = {\n    "hello": "欢迎来到我的世界！",\n    "bye": "再见，冒险者！"\n}\nprint(dialog_tree["hello"])',output:'欢迎来到我的世界！',tip:'给NPC添加更多对话选项'},
    };

    const ex = codeExamples[lesson.id] || {code:'# 你的代码\nprint("开始挑战吧！")',output:'开始挑战吧！',tip:'在代码区域输入你的第一行代码'};

    showModal(`
        <div class="modal-title">${lesson.icon} ${lesson.title}</div>
        <div style="background:#0d1117;border-radius:12px;padding:16px;margin:12px 0;font-family:'Courier New',monospace">
            <div style="font-size:11px;color:var(--text-quaternary);margin-bottom:8px">⌨️ 代码编辑器</div>
            <pre style="font-size:14px;color:#58a6ff;white-space:pre-wrap;margin:0">${ex.code}</pre>
        </div>
        <div style="background:var(--bg-elevated);border-radius:8px;padding:12px;margin-bottom:12px">
            <span style="font-size:11px;color:var(--text-quaternary)">▶ 运行结果</span>
            <div style="font-size:14px;color:var(--accent-green);margin-top:4px;font-family:monospace">${ex.output}</div>
        </div>
        <div style="font-size:12px;color:var(--text-tertiary);text-align:center;margin-bottom:16px;padding:8px;background:rgba(255,255,255,0.03);border-radius:8px">
            💡 ${ex.tip}
        </div>
        <button class="btn-primary" style="width:100%;margin-bottom:8px" onclick="completeLesson('${lv}','${lesson.id}')">
            ✅ 完成任务
        </button>
        <button class="btn-secondary" style="width:100%" onclick="closeModal()">关闭</button>
    `);
}

function showDragLesson(lv, lesson) {
    const dragExamples = {
        'l0_2': {blocks:['⬆️上','⬇️下','⬅️左','➡️右'],goal:'指挥英雄: ⬆️⬆️➡️⬆️ 走到旗子🚩',tip:'按顺序拖拽方向块'},
        'l1_2': {blocks:['移动10步','等待1秒','左转90°','右转90°'],goal:'让英雄走出正方形',tip:'把积木拖到右边组合起来'},
    };

    const ex = dragExamples[lesson.id] || {blocks:['积木1','积木2','积木3'],goal:'完成挑战',tip:'拖拽积木到工作区'};

    showModal(`
        <div class="modal-title">${lesson.icon} ${lesson.title}</div>
        <div style="display:flex;gap:10px;margin:16px 0">
            <div style="flex:1;background:var(--bg-elevated);border-radius:12px;padding:12px;min-height:100px">
                <div style="font-size:11px;color:var(--text-quaternary);margin-bottom:8px">🧩 积木库</div>
                ${ex.blocks.map(b=>`<div style="background:rgba(255,255,255,0.06);padding:8px 12px;border-radius:8px;margin-bottom:6px;font-size:14px;cursor:grab">${b}</div>`).join('')}
            </div>
            <div style="flex:1;background:var(--bg-elevated);border-radius:12px;padding:12px;min-height:100px;border:1px dashed var(--border)">
                <div style="font-size:11px;color:var(--text-quaternary);margin-bottom:8px">📋 工作区</div>
                <div style="font-size:12px;color:var(--text-tertiary);text-align:center;padding-top:30px">拖拽积木到这里</div>
            </div>
        </div>
        <div style="background:rgba(255,255,255,0.03);border-radius:8px;padding:10px;margin-bottom:16px;font-size:12px;color:var(--text-tertiary);text-align:center">
            🎯 ${ex.goal}<br>💡 ${ex.tip}
        </div>
        <button class="btn-primary" style="width:100%" onclick="completeLesson('${lv}','${lesson.id}')">
            ✅ 完成任务 (模拟)
        </button>
    `);
}

function showProjectLesson(lv, lesson) {
    showModal(`
        <div class="modal-title">${lesson.icon} ${lesson.title}</div>
        <div style="background:${CODING_LEVELS[lv]?.bg||'var(--bg-elevated)'};border-radius:12px;padding:24px;margin:12px 0;text-align:center">
            <span style="font-size:48px;margin-bottom:12px;display:block">${lesson.icon}</span>
            <div style="font-size:14px;color:var(--text-secondary);line-height:1.6">${lesson.desc}</div>
        </div>
        <div style="color:var(--text-tertiary);font-size:12px;margin-bottom:16px;text-align:center">
            🎯 项目模式 — 跟随指引完成一个完整作品
        </div>
        <div style="background:var(--bg-elevated);border-radius:10px;padding:12px;margin-bottom:16px">
            <div style="font-size:13px;font-weight:700;margin-bottom:8px">📋 项目检查清单</div>
            <div style="font-size:12px;color:var(--text-secondary);line-height:2">
                ☐ 创建项目文件夹<br>
                ☐ 编写核心代码<br>
                ☐ 测试功能<br>
                ☐ 优化体验<br>
                ☐ 发布分享
            </div>
        </div>
        <button class="btn-primary" style="width:100%" onclick="showToast('🎉 项目功能开发中，敬请期待！');closeModal()">
            开始项目
        </button>
    `);
}

// ====== 完成课时 ======
function completeLesson(lv, lessonId) {
    Storage.addXP(10);
    showToast(`✅ 任务完成！+10 XP`);
    closeModal();
}

// ====== 英雄系统 ======
function showHeroSystem() {
    var user = Storage.getUser();
    showModal(`
        <div class="modal-title">🦸 我的英雄</div>
        <div style="text-align:center;padding:20px 0">
            <div style="font-size:72px;margin-bottom:12px">🦸</div>
            <div style="font-size:20px;font-weight:800">${user.heroTitle||'未激活'}</div>
            <div style="font-size:13px;color:var(--text-tertiary)">Lv.${user.heroLevel||0} · XP: ${user.xp||0}</div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px">
            <div class="card" style="text-align:center"><div style="font-size:24px">⚔️</div><div style="font-size:12px;color:var(--text-tertiary)">攻击力</div><div style="font-weight:700">${(user.heroLevel||0)*10+10}</div></div>
            <div class="card" style="text-align:center"><div style="font-size:24px">🛡️</div><div style="font-size:12px;color:var(--text-tertiary)">防御力</div><div style="font-weight:700">${(user.heroLevel||0)*8+5}</div></div>
            <div class="card" style="text-align:center"><div style="font-size:24px">❤️</div><div style="font-size:12px;color:var(--text-tertiary)">生命值</div><div style="font-weight:700">${(user.heroLevel||0)*20+100}</div></div>
            <div class="card" style="text-align:center"><div style="font-size:24px">✨</div><div style="font-size:12px;color:var(--text-tertiary)">技能数</div><div style="font-weight:700">${Math.min(user.heroLevel||0,5)}</div></div>
        </div>
        <div style="font-size:12px;color:var(--text-tertiary);text-align:center;margin-bottom:8px">
            💡 英雄随英语闯关和编程冒险自动成长<br>
            学会一个新编程概念 = 英雄解锁一个新技能
        </div>
    `);
}