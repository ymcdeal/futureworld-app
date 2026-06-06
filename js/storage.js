/**
 * 未来世界 — 数据存储引擎 (v3.2 娱乐化改造)
 * 基于 localStorage + 预置样本数据
 */

// ====== 预置英语词汇 (模拟，非真实教材) ======
const SAMPLE_WORDS = [
    // 阶段1 — 基础词汇
    { id:'sw_001', word:'hello', phonetic:'/həˈloʊ/', meaning:'你好', example:'Hello! How are you?', stage:1, level:1, learned:false },
    { id:'sw_002', word:'hi', phonetic:'/haɪ/', meaning:'嗨', example:'Hi! Nice to meet you.', stage:1, level:1, learned:false },
    { id:'sw_003', word:'goodbye', phonetic:'/ɡʊdˈbaɪ/', meaning:'再见', example:'Goodbye! See you tomorrow.', stage:1, level:1, learned:false },
    { id:'sw_004', word:'yes', phonetic:'/jes/', meaning:'是的', example:'Yes, I can do it.', stage:1, level:1, learned:false },
    { id:'sw_005', word:'no', phonetic:'/noʊ/', meaning:'不', example:'No, thank you.', stage:1, level:1, learned:false },
    { id:'sw_006', word:'I', phonetic:'/aɪ/', meaning:'我', example:'I am a student.', stage:1, level:1, learned:false },
    { id:'sw_007', word:'you', phonetic:'/juː/', meaning:'你', example:'You are great!', stage:1, level:1, learned:false },
    { id:'sw_008', word:'am', phonetic:'/æm/', meaning:'是', example:'I am happy.', stage:1, level:1, learned:false },
    // 阶段2 — 颜色动物
    { id:'sw_009', word:'red', phonetic:'/red/', meaning:'红色', example:'The apple is red.', stage:2, level:1, learned:false },
    { id:'sw_010', word:'blue', phonetic:'/bluː/', meaning:'蓝色', example:'The sky is blue.', stage:2, level:1, learned:false },
    { id:'sw_011', word:'green', phonetic:'/ɡriːn/', meaning:'绿色', example:'The grass is green.', stage:2, level:1, learned:false },
    { id:'sw_012', word:'cat', phonetic:'/kæt/', meaning:'猫', example:'I have a black cat.', stage:2, level:1, learned:false },
    { id:'sw_013', word:'dog', phonetic:'/dɔːɡ/', meaning:'狗', example:'The dog is running.', stage:2, level:1, learned:false },
    { id:'sw_014', word:'fish', phonetic:'/fɪʃ/', meaning:'鱼', example:'I caught a fish!', stage:2, level:1, learned:false },
    { id:'sw_015', word:'bird', phonetic:'/bɜːrd/', meaning:'鸟', example:'A bird can fly.', stage:2, level:1, learned:false },
    // 阶段3 — 日常生活
    { id:'sw_016', word:'water', phonetic:'/ˈwɔːtər/', meaning:'水', example:'I need some water.', stage:3, level:2, learned:false },
    { id:'sw_017', word:'food', phonetic:'/fuːd/', meaning:'食物', example:'The food is delicious.', stage:3, level:2, learned:false },
    { id:'sw_018', word:'school', phonetic:'/skuːl/', meaning:'学校', example:'I go to school.', stage:3, level:2, learned:false },
    { id:'sw_019', word:'friend', phonetic:'/frend/', meaning:'朋友', example:'She is my best friend.', stage:3, level:2, learned:false },
    { id:'sw_020', word:'family', phonetic:'/ˈfæməli/', meaning:'家庭', example:'I love my family.', stage:3, level:2, learned:false },
    { id:'sw_021', word:'happy', phonetic:'/ˈhæpi/', meaning:'开心的', example:'I am so happy today!', stage:3, level:2, learned:false },
    { id:'sw_022', word:'big', phonetic:'/bɪɡ/', meaning:'大的', example:'That is a big house.', stage:3, level:2, learned:false },
    { id:'sw_023', word:'small', phonetic:'/smɔːl/', meaning:'小的', example:'A small bird is singing.', stage:3, level:2, learned:false },
    // 阶段4 — 进阶
    { id:'sw_024', word:'computer', phonetic:'/kəmˈpjuːtər/', meaning:'电脑', example:'I use a computer every day.', stage:4, level:3, learned:false },
    { id:'sw_025', word:'internet', phonetic:'/ˈɪntərnet/', meaning:'互联网', example:'The internet connects the world.', stage:4, level:3, learned:false },
    { id:'sw_026', word:'world', phonetic:'/wɜːrld/', meaning:'世界', example:'The world is beautiful.', stage:4, level:3, learned:false },
    { id:'sw_027', word:'dream', phonetic:'/driːm/', meaning:'梦想', example:'I have a big dream.', stage:4, level:3, learned:false },
    { id:'sw_028', word:'hero', phonetic:'/ˈhɪroʊ/', meaning:'英雄', example:'Be your own hero!', stage:4, level:3, learned:false },
    { id:'sw_029', word:'create', phonetic:'/kriˈeɪt/', meaning:'创造', example:'We can create new things.', stage:4, level:3, learned:false },
    { id:'sw_030', word:'magic', phonetic:'/ˈmædʒɪk/', meaning:'魔法', example:'Coding is like magic.', stage:4, level:3, learned:false },
    // 阶段5 — 挑战
    { id:'sw_031', word:'adventure', phonetic:'/ədˈventʃər/', meaning:'冒险', example:'Let us go on an adventure!', stage:5, level:4, learned:false },
    { id:'sw_032', word:'challenge', phonetic:'/ˈtʃælɪndʒ/', meaning:'挑战', example:'I accept the challenge.', stage:5, level:4, learned:false },
    { id:'sw_033', word:'explore', phonetic:'/ɪkˈsplɔːr/', meaning:'探索', example:'Explore the unknown world.', stage:5, level:4, learned:false },
    { id:'sw_034', word:'future', phonetic:'/ˈfjuːtʃər/', meaning:'未来', example:'The future is ours.', stage:5, level:4, learned:false },
    { id:'sw_035', word:'power', phonetic:'/ˈpaʊər/', meaning:'力量', example:'Knowledge is power.', stage:5, level:4, learned:false },
    { id:'sw_036', word:'victory', phonetic:'/ˈvɪktəri/', meaning:'胜利', example:'Victory belongs to us!', stage:5, level:4, learned:false },
    { id:'sw_037', word:'kingdom', phonetic:'/ˈkɪŋdəm/', meaning:'王国', example:'Build your own kingdom.', stage:5, level:4, learned:false },
    { id:'sw_038', word:'legend', phonetic:'/ˈledʒənd/', meaning:'传奇', example:'You will become a legend.', stage:5, level:4, learned:false },
];

// ====== 预置编程进度 (模拟) ======
const SAMPLE_CODING_PROGRESS = {
    L0: { completed: ['l0_1','l0_2'], current: 'l0_3', xp: 20 },
};

const Storage = {
    PREFIX: 'fw_',

    // ====== 初始化样本数据 ======
    initSampleData() {
        // 只初始化一次
        if (this.get('_initialized')) return;

        // 初始化词汇
        this.setWords(SAMPLE_WORDS);

        // 初始化编程进度
        this.set('codingProgress', SAMPLE_CODING_PROGRESS);

        // 预设少量错词做演示
        this.set('wrongWords', [
            { word:'adventure', times:2, lastWrong:Date.now(), mastered:false },
            { word:'future', times:1, lastWrong:Date.now(), mastered:false },
        ]);

        // 预设今日记录
        this.set('todayRecord', {
            date: new Date().toDateString(),
            words: 12,
            oral: 3,
            pk: 2,
            checked: false
        });

        // 预设用户进度
        this.updateUser({ totalWords: 12, accuracy: 78, xp: 45, streak: 3 });

        this.set('_initialized', true);
        console.log('🎮 样本数据已就绪');
    },

    get(key, fallback = null) {
        try {
            const val = localStorage.getItem(this.PREFIX + key);
            return val ? JSON.parse(val) : fallback;
        } catch (e) { return fallback; }
    },

    set(key, value) {
        try {
            localStorage.setItem(this.PREFIX + key, JSON.stringify(value));
        } catch (e) { console.warn('Storage full:', e); }
    },

    remove(key) {
        localStorage.removeItem(this.PREFIX + key);
    },

    // ====== 玩家数据 ======
    getUser() {
        return this.get('user', {
            name: '小明',
            avatar: '👦',
            level: 1,
            xp: 0,
            xpNeeded: 100,
            heroLevel: 0,
            heroTitle: '启蒙勇者',
            heroAvatar: '🥚',
            gold: 0,
            diamond: 0,
            starGem: 0,
            streak: 0,
            lastCheckin: null,
            totalWords: 0,
            accuracy: 0,
            stamina: 5,
            maxStamina: 5
        });
    },

    updateUser(updates) {
        const user = this.getUser();
        Object.assign(user, updates);
        this.set('user', user);
        return user;
    },

    // ====== 词汇数据 ======
    getWords() {
        return this.get('words', []);
    },

    setWords(words) {
        this.set('words', words);
    },

    addWords(words) {
        const existing = this.getWords();
        const existingKeys = new Set(existing.map(w => `${w.word}_${w.stage||0}_${w.level||1}`));
        const newWords = words.filter(w => !existingKeys.has(`${w.word}_${w.stage||0}_${w.level||1}`));
        this.setWords([...existing, ...newWords]);

        // 更新总词数
        const user = this.getUser();
        this.updateUser({ totalWords: (existing.length + newWords.length) });

        return newWords.length;
    },

    // ====== 错词 ======
    getWrongWords() {
        return this.get('wrongWords', []);
    },

    addWrongWord(wordData) {
        const wrongs = this.getWrongWords();
        const idx = wrongs.findIndex(w => w.word === wordData.word);
        if (idx >= 0) {
            wrongs[idx].times = (wrongs[idx].times || 1) + 1;
            wrongs[idx].lastWrong = Date.now();
        } else {
            wrongs.push({ ...wordData, times: 1, lastWrong: Date.now(), mastered: false });
        }
        this.set('wrongWords', wrongs);
    },

    markMastered(word) {
        const wrongs = this.getWrongWords();
        const idx = wrongs.findIndex(w => w.word === word);
        if (idx >= 0) wrongs[idx].mastered = true;
        this.set('wrongWords', wrongs);
    },

    // ====== 今日记录 ======
    getTodayRecord() {
        const today = new Date().toDateString();
        const record = this.get('todayRecord', {});
        if (record.date !== today) {
            return { date: today, words: 0, oral: 0, pk: 0, checked: false };
        }
        return record;
    },

    updateToday(updates) {
        const record = this.getTodayRecord();
        Object.assign(record, updates);
        this.set('todayRecord', record);
    },

    // ====== 编程进度 ======
    getCodingProgress() {
        return this.get('codingProgress', {});
    },

    completeCodingLesson(lv, lessonId) {
        const progress = this.getCodingProgress();
        if (!progress[lv]) progress[lv] = { completed:[], current:'', xp:0 };
        if (!progress[lv].completed.includes(lessonId)) {
            progress[lv].completed.push(lessonId);
            progress[lv].xp += 10;
            const data = CODING_LEVELS?.[lv];
            if (data) {
                const idx = data.lessons.findIndex(l => l.id === lessonId);
                if (idx >= 0 && idx + 1 < data.lessons.length) {
                    progress[lv].current = data.lessons[idx + 1].id;
                }
            }
            this.set('codingProgress', progress);
        }
    },

    // ====== 打卡 ======
    doCheckIn() {
        const user = this.getUser();
        const today = new Date().toDateString();
        const lastDate = user.lastCheckin ? new Date(user.lastCheckin).toDateString() : null;

        if (lastDate === today) {
            return { success: false, message: '已经签过了！' };
        }

        const yesterday = new Date(Date.now() - 86400000).toDateString();
        const streak = lastDate === yesterday ? user.streak + 1 : 1;
        const xpGain = 10 + (streak > 7 ? 5 : 0);
        const goldGain = 5 + Math.min(streak, 30);

        this.updateUser({
            lastCheckin: today,
            streak: streak,
            xp: user.xp + xpGain,
            gold: user.gold + goldGain
        });
        this.updateToday({ checked: true });
        return { success: true, streak, xpGain, goldGain };
    },

    addXP(amount) {
        const user = this.getUser();
        user.xp += amount;
        while (user.xp >= user.xpNeeded) {
            user.xp -= user.xpNeeded;
            user.level++;
            user.xpNeeded = Math.floor(user.xpNeeded * 1.5);
            user.heroLevel = Math.max(user.heroLevel, user.level - 1);
            user.heroTitle = ['启蒙勇者','冒险新星','探索骑士','王国守卫','传说英雄','创世之神'][Math.min(user.heroLevel, 5)];
        }
        this.set('user', user);
    },

    // ====== 重置 ======
    clearAll() {
        const keys = Object.keys(localStorage).filter(k => k.startsWith(this.PREFIX));
        keys.forEach(k => localStorage.removeItem(k));
    }
};
