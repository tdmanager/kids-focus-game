/* ==========================================================
   静林专注 · 儿童专注力科学培养站 (4-9岁低多巴胺护眼体系)
   Complete Client Engine — 8 Games, Assessment Cabin, Time Timer,
   Growth Archive & Parent Checklist, Local + Portable Sync
   ========================================================== */

(function () {
  'use strict';

  // ==========================================
  // 1. Gentle Low-Dopamine Audio & Speech Engine
  // ==========================================
  class GentleAudioEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }
    init() {
      if (!this.ctx && typeof window !== 'undefined') {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }
    playTone(freq = 523.25, duration = 0.14, type = 'sine', gainVal = 0.08) {
      if (this.muted) return;
      try {
        this.init();
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(gainVal, this.ctx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration + 0.02);
      } catch (e) {}
    }
    playTap() {
      this.playTone(587.33, 0.09, 'sine', 0.06);
    }
    playSuccess() {
      this.playTone(523.25, 0.12, 'sine', 0.07);
      setTimeout(() => this.playTone(659.25, 0.15, 'sine', 0.07), 100);
      setTimeout(() => this.playTone(783.99, 0.24, 'sine', 0.08), 210);
    }
    playGentleError() {
      this.playTone(293.66, 0.18, 'triangle', 0.06);
    }
    playChime() {
      this.playTone(440, 0.6, 'sine', 0.09);
      setTimeout(() => this.playTone(659.25, 0.9, 'sine', 0.07), 280);
    }
    speak(text, rate = 0.9, onEnd = null) {
      if (this.muted || typeof window === 'undefined' || !window.speechSynthesis) {
        if (onEnd) setTimeout(onEnd, 900);
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'zh-CN';
        utter.rate = rate;
        utter.pitch = 1.05;
        let done = false;
        const finish = () => {
          if (!done) {
            done = true;
            if (onEnd) onEnd();
          }
        };
        utter.onend = finish;
        utter.onerror = finish;
        window.speechSynthesis.speak(utter);
        // Fallback timeout in case browser speechSynthesis stalls
        setTimeout(finish, Math.max(2500, text.length * 260));
      } catch (e) {
        if (onEnd) setTimeout(onEnd, 900);
      }
    }
    stopSpeech() {
      try {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {}
    }
  }

  const sound = new GentleAudioEngine();

  // ==========================================
  // 2. Static Catalog & Educational Content
  // ==========================================
  const GAMES_CATALOG = [
    {
      id: 'schulte',
      title: '百变舒尔特方格',
      category: 'visual',
      categoryShort: '视觉搜索',
      categoryName: '视觉搜索与防粗心',
      icon: '🔢',
      desc4to6: '3×3 动物萌宠排序与大字号寻踪，锻炼视线平稳移动',
      desc7to9: '4×4 / 5×5 数字顺序与奇偶跳点，诊断中途卡壳走神',
      benefit: '改善看书跳行、抄写漏字、找东西视而不见'
    },
    {
      id: 'cancellation',
      title: '森林寻宝划消乐',
      category: 'visual',
      categoryShort: '视觉搜索',
      categoryName: '视觉搜索与防粗心',
      icon: '🍄',
      desc4to6: '在整齐森林阵列中找出指定小蘑菇或松果',
      desc7to9: '相似符号矩阵双目标按行划消，严防漏看错选',
      benefit: '直接对应小学审题、检查计算符号的细致度'
    },
    {
      id: 'gonogo',
      title: '红绿灯小交警',
      category: 'inhibition',
      categoryShort: '抑制控制',
      categoryName: '抑制控制与大脑刹车',
      icon: '🚦',
      desc4to6: '看到散步小兔轻点放行，遇到冬眠小熊忍住不点',
      desc7to9: '快节奏信号拦截挑战，克制手指抢答惯性',
      benefit: '减少上课插嘴、手脚小动作多、没看完题就下笔'
    },
    {
      id: 'stroop',
      title: '反差萌抗干扰挑战',
      category: 'inhibition',
      categoryShort: '抑制控制',
      categoryName: '抑制控制与大脑刹车',
      icon: '🎨',
      desc4to6: '给奇怪颜色的水果找回“真实颜色”，抵抗视觉迷惑',
      desc7to9: '经典 Stroop 色词冲突：认准墨水颜色，忽略汉字字义',
      benefit: '提升嘈杂或干扰环境下的前额叶抗干扰屏蔽力'
    },
    {
      id: 'corsi',
      title: '萤火虫记忆矩阵',
      category: 'memory',
      categoryShort: '工作记忆',
      categoryName: '视听工作记忆',
      icon: '✨',
      desc4to6: '记住草丛里萤火虫依次闪烁的位置，按顺序点亮',
      desc7to9: '支持“倒序回溯”高阶模式，挑战大脑工作记忆跨度',
      benefit: '改善算术进位忘记、抄写看一笔写一笔'
    },
    {
      id: 'auditory',
      title: '小耳朵指令实验室',
      category: 'memory',
      categoryShort: '听觉记忆',
      categoryName: '视听工作记忆',
      icon: '🎧',
      desc4to6: '听语音播报，按顺序点击对应颜色与小动物卡片',
      desc7to9: '多步复合课堂指令执行 + 听觉数字倒背训练',
      benefit: '专治老师布置三件事只记住一件、“左耳进右耳出”'
    },
    {
      id: 'mot',
      title: '魔法树桩移位追踪',
      category: 'sustained',
      categoryShort: '持续追踪',
      categoryName: '持续注意与动态追踪',
      icon: '🌰',
      desc4to6: '盯紧藏着松果的2个小树桩，平缓交换后找出来',
      desc7to9: '3目标多轮交叉平缓移位，锻炼目光持续锁定',
      benefit: '提升板书视线追随、球类运动与持续紧盯目标能力'
    },
    {
      id: 'cpt',
      title: '静心星空守望者',
      category: 'sustained',
      categoryShort: '持续注意',
      categoryName: '持续注意与动态追踪',
      icon: '🌙',
      desc4to6: '耐心守候夜空，每次看见“小星星”出现才轻点收集',
      desc7to9: '双条件守望：仅当“月亮后面紧跟星星”时才按键',
      benefit: '锻炼对平淡、低刺激枯燥任务的耐受力与后半程稳定度'
    }
  ];

  const PARENT_SURVEY_QUESTIONS = [
    {
      id: 'sleep',
      q: '孩子的日常夜间睡眠时长是否充足？（4-6岁≥10小时，7-9岁≥9小时）',
      options: [
        { label: '充足且规律', score: 100 },
        { label: '偶尔晚睡不足', score: 70 },
        { label: '经常晚睡/睡眠偏少', score: 40 }
      ]
    },
    {
      id: 'screen',
      q: '孩子每天观看快节奏短视频、高刺激动画或游戏的时长？',
      options: [
        { label: '几乎不看或≤20分钟', score: 100 },
        { label: '每天30~60分钟', score: 68 },
        { label: '每天超过1小时', score: 35 }
      ]
    },
    {
      id: 'desk',
      q: '孩子看书、画画或写作业时，桌面环境如何？',
      options: [
        { label: '干净极简，仅放当前物品', score: 100 },
        { label: '有少量无关文具或书本', score: 72 },
        { label: '堆满玩具、零食或杂物', score: 40 }
      ]
    },
    {
      id: 'interrupt',
      q: '当孩子独自专注玩积木、画画或做题时，家人的常见做法是？',
      options: [
        { label: '安静守候，绝不中途打断', score: 100 },
        { label: '偶尔提醒喝水或纠正姿势', score: 65 },
        { label: '经常端水果、问话或直接指点', score: 35 }
      ]
    },
    {
      id: 'sport',
      q: '孩子每天是否有30分钟以上户外活动或拍球、跳绳等协调运动？',
      options: [
        { label: '几乎每天坚持', score: 100 },
        { label: '每周2~3次', score: 70 },
        { label: '较少户外运动', score: 45 }
      ]
    },
    {
      id: 'sustain',
      q: '面对不太刺激的任务（如听故事、拼图、写字），孩子通常表现？',
      options: [
        { label: '能安稳坚持15~25分钟', score: 100 },
        { label: '前5分钟认真，后面容易扭动走神', score: 65 },
        { label: '很难坐住，频繁找借口离开', score: 40 }
      ]
    }
  ];

  const HOME_CHECKLIST_ITEMS = [
    {
      id: 'c1',
      title: '书桌“极简清零”行动',
      desc: '写作业或看绘本前，桌面上除了当前这一本书和一支笔，收走所有橡皮泥、花哨文具盒与玩具。',
      science: '儿童前额叶抑制无关视觉干扰的能力尚未成熟，视线内每多一件物品都在消耗工作记忆带宽。'
    },
    {
      id: 'c2',
      title: '守护“心流”，不端水果不搭话',
      desc: '孩子专注拼搭、画画或思考时，大人不推门送水送水果、不在旁边频繁指出小错误。',
      science: '主动注意的建立需要连续不被切断的神经回路巩固，频繁善意打断会养成“浅层碎片化注意”。'
    },
    {
      id: 'c3',
      title: '每日30分钟有氧/球类协调运动',
      desc: '安排拍球、跳绳、骑车、羽毛球或户外奔跑，而非久坐室内。',
      science: '中高强度协调运动能自然促进大脑分泌BDNF（脑源性神经营养因子）与适度多巴胺，直接滋养前额叶执行功能。'
    },
    {
      id: 'c4',
      title: '远离快节奏短视频，睡前1小时无屏化',
      desc: '严控十几秒切换一次画面的短视频，睡前改为亲子共读或温和听故事。',
      science: '超高频声光刺激会拉高大脑奖赏阈值，导致孩子面对黑白书本和老师常态讲课时觉得极度乏味。'
    },
    {
      id: 'c5',
      title: '一次只交代1~2件具体清晰指令',
      desc: '看着孩子的眼睛说：“请把蓝色绘本放回书架，然后去洗手”，让孩子复述一遍再行动。',
      science: '4-9岁儿童听觉工作记忆容量有限，笼统唠叨会让大脑自动开启听觉屏蔽。'
    },
    {
      id: 'c6',
      title: '用“可视化时间”代替催促唠叨',
      desc: '使用本平台的线下护航番茄钟，约定“绿色扇形走完我们就休息5分钟”。',
      science: '儿童对抽象数字时间无概念，具象面积递减能显著缓解畏难磨蹭情绪。'
    }
  ];

  const OFFLINE_TASKS = [
    { id: 'reading', name: '绘本/课外阅读', icon: '📖' },
    { id: 'homework', name: '静心写作业', icon: '✏️' },
    { id: 'lego', name: '拼搭积木/拼图', icon: '🧩' },
    { id: 'art', name: '画画与手工', icon: '🎨' },
    { id: 'tidy', name: '自主整理玩具书包', icon: '🧺' },
    { id: 'music', name: '练琴/听故事', icon: '🎵' }
  ];

  const ANIMAL_LIST = ['🐣', '🐰', '🐿️', '🦌', '🦊', '🐼', '🐨', '🦉', '🐢', '🐳', '🐘', '🦒', '🦔', '🐧', '🦭', '🦦'];

  const STROOP_COLORS = [
    { key: 'red', name: '红色', hex: '#C85A4B' },
    { key: 'green', name: '绿色', hex: '#4D8B68' },
    { key: 'blue', name: '蓝色', hex: '#4B79A6' },
    { key: 'yellow', name: '黄色', hex: '#D49B38' }
  ];

  const FRUIT_REAL = [
    { name: '香蕉', icon: '🍌', realKey: 'yellow', shapeHint: '弯弯的香蕉原本是什么颜色？' },
    { name: '草莓', icon: '🍓', realKey: 'red', shapeHint: '甜甜的草莓原本是什么颜色？' },
    { name: '树叶', icon: '🍃', realKey: 'green', shapeHint: '春天的树叶原本是什么颜色？' },
    { name: '晴空水滴', icon: '💧', realKey: 'blue', shapeHint: '小水滴代表的天空蓝是哪个？' }
  ];

  const AUDIO_CARDS = [
    { id: 'red_apple', label: '红苹果', speech: '红色的苹果', icon: '🍎', bg: '#F9E6E2' },
    { id: 'yellow_duck', label: '小黄鸭', speech: '黄色的小鸭子', icon: '🐥', bg: '#FAF3DC' },
    { id: 'blue_star', label: '蓝星星', speech: '蓝色的星星', icon: '💠', bg: '#E3EEF8' },
    { id: 'green_frog', label: '绿青蛙', speech: '绿色的青蛙', icon: '🐸', bg: '#E4F2E9' },
    { id: 'orange_fox', label: '小狐狸', speech: '橙色的小狐狸', icon: '🦊', bg: '#F9ECDF' },
    { id: 'purple_grape', label: '紫葡萄', speech: '紫色的葡萄', icon: '🍇', bg: '#EFE8F6' },
    { id: 'white_rabbit', label: '小白兔', speech: '白色的小兔子', icon: '🐰', bg: '#F3F2EE' },
    { id: 'brown_bear', label: '棕小熊', speech: '棕色的小熊', icon: '🧸', bg: '#EFE9E1' }
  ];

  const STUMP_SLOTS = [
    { x: 18, y: 24 },
    { x: 50, y: 20 },
    { x: 82, y: 24 },
    { x: 24, y: 74 },
    { x: 54, y: 76 },
    { x: 82, y: 70 }
  ];

  // ==========================================
  // 3. Inline Crisp SVG Icons (Zero External Font Dependency)
  // ==========================================
  const ICONS = {
    pine: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"/><path d="M12 22v-3"/></svg>`,
    sun: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    volumeOn: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    volumeOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`,
    cloud: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    eye: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    leafLarge: `<svg width="130" height="130" viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z"/></svg>`,
    award: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    checkSquare: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="4"/><path d="m9 12 2 2 4-4"/></svg>`,
    square: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="4"/></svg>`,
    compass: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    brain: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/></svg>`,
    clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    chart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`
  };

  // ==========================================
  // 4. Persistent State (LocalStorage + Sync Snapshot)
  // ==========================================
  const STORAGE_KEY = 'jinglin_focus_state_v2';

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          nickname: parsed.nickname || '小树苗',
          ageGroup: parsed.ageGroup === '7-9' ? '7-9' : '4-6',
          checklist: parsed.checklist || {},
          latestReport: parsed.latestReport || null,
          gameLogs: Array.isArray(parsed.gameLogs) ? parsed.gameLogs : [],
          pomodoroLogs: Array.isArray(parsed.pomodoroLogs) ? parsed.pomodoroLogs : []
        };
      }
    } catch (e) {}
    return {
      nickname: '小树苗',
      ageGroup: '4-6',
      checklist: {},
      latestReport: null,
      gameLogs: [],
      pomodoroLogs: []
    };
  }

  const persisted = loadPersisted();

  function savePersisted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        nickname: state.nickname,
        ageGroup: state.ageGroup,
        checklist: state.checklist,
        latestReport: state.latestReport,
        gameLogs: state.gameLogs.slice(0, 120),
        pomodoroLogs: state.pomodoroLogs.slice(0, 120)
      }));
    } catch (e) {}
  }

  const state = {
    ...persisted,
    activeTab: 'training', // training | assessment | pomodoro | archive
    categoryFilter: 'all',
    muted: false,
    onlineUsageSec: 0,
    eyeRestDismissed: false,
    showProfileModal: false,
    infoModal: null, // 'eyecare' | 'montessori' | 'privacy' | null
    syncTip: '',

    // Active Game Modal State
    gameModal: null,

    // Assessment Cabin State
    assess: {
      step: persisted.latestReport ? 'report' : 'welcome',
      t1Cells: [],
      t1Target: 1,
      t1Start: 0,
      t1Errors: 0,
      t1Score: 76,
      t2Idx: 0,
      t2Stim: null,
      t2FA: 0,
      t2Hits: 0,
      t2Clicked: false,
      t2Score: 76,
      t3Seq: [],
      t3Flash: -1,
      t3Locked: true,
      t3UserIdx: 0,
      t3Round: 1,
      t3PassedSpan: 2,
      surveyAns: {}
    },

    // Pomodoro State
    pomo: {
      taskId: OFFLINE_TASKS[0].id,
      durationMin: 15,
      remainingSec: 15 * 60,
      isRunning: false,
      completedBanner: false
    }
  };

  // Timers Registry
  let gameInterval = null;
  let gameTimeout = null;
  let assessTimeout = null;
  let pomoInterval = null;

  function clearGameTimers() {
    if (gameInterval) { clearInterval(gameInterval); gameInterval = null; }
    if (gameTimeout) { clearTimeout(gameTimeout); gameTimeout = null; }
    sound.stopSpeech();
  }

  function clearAssessTimers() {
    if (assessTimeout) { clearTimeout(assessTimeout); assessTimeout = null; }
    sound.stopSpeech();
  }

  // 15-minute Eye Care Timer
  setInterval(() => {
    state.onlineUsageSec += 1;
    if (state.onlineUsageSec === 15 * 60 && !state.eyeRestDismissed) {
      render();
    }
  }, 1000);

  // ==========================================
  // 5. Helper Computations
  // ==========================================
  function getDailyRecommendedThree() {
    const d = new Date();
    const seed = d.getDate() + d.getMonth() * 31;
    const vGame = GAMES_CATALOG.filter((g) => g.category === 'visual')[seed % 2];
    const iGame = GAMES_CATALOG.filter((g) => g.category === 'inhibition')[(seed + 1) % 2];
    const msPool = GAMES_CATALOG.filter((g) => g.category === 'memory' || g.category === 'sustained');
    const mGame = msPool[seed % msPool.length];
    return [vGame, iGame, mGame];
  }

  function getTodayDoneIds() {
    const todayStr = new Date().toDateString();
    return new Set(
      state.gameLogs
        .filter((l) => new Date(l.createdAt).toDateString() === todayStr)
        .map((l) => l.gameId)
    );
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==========================================
  // 6. SVG Charts (Radar Chart & Trend Line)
  // ==========================================
  function renderRadarSVG(scores, ageGroup) {
    const size = 260;
    const center = size / 2;
    const radius = 84;
    const normVal = ageGroup === '4-6' ? 72 : 76;
    const dims = [
      { key: 'visual', label: '视觉搜索广度', angle: -Math.PI / 2 },
      { key: 'inhibition', label: '抗干扰抑制力', angle: 0 },
      { key: 'sustained', label: '持续专注稳定', angle: Math.PI / 2 },
      { key: 'memory', label: '视听工作记忆', angle: Math.PI }
    ];
    const getPt = (val, ang) => {
      const r = (Math.max(15, Math.min(100, val)) / 100) * radius;
      return [center + r * Math.cos(ang), center + r * Math.sin(ang)];
    };
    const poly = (fn) => dims.map((d) => getPt(fn(d), d.angle).join(',')).join(' ');

    return `
      <div style="display:flex;flex-direction:column;align-items:center;">
        <svg viewBox="0 0 ${size} ${size}" style="width:260px;height:260px;overflow:visible;">
          ${[0.25, 0.5, 0.75, 1].map((lvl, idx) => `
            <polygon points="${poly(() => lvl * 100)}"
              fill="${idx === 3 ? '#f0eee6' : 'none'}" fill-opacity="${idx === 3 ? '0.6' : '0'}"
              stroke="#d6d3c9" stroke-width="1" />
          `).join('')}
          ${dims.map((d) => {
            const [x, y] = getPt(100, d.angle);
            return `<line x1="${center}" y1="${center}" x2="${x}" y2="${y}" stroke="#d6d3c9" stroke-width="1"/>`;
          }).join('')}
          <polygon points="${poly(() => normVal)}" fill="none" stroke="#d98b52" stroke-width="1.8" stroke-dasharray="5 3"/>
          <polygon points="${poly((d) => scores[d.key] || 65)}" fill="#4f7d63" fill-opacity="0.28" stroke="#36644b" stroke-width="2.5"/>
          ${dims.map((d) => {
            const [px, py] = getPt(scores[d.key] || 65, d.angle);
            const [lx, ly] = getPt(125, d.angle);
            return `
              <circle cx="${px}" cy="${py}" r="4.5" fill="#36644b" stroke="#fff" stroke-width="1.5"/>
              <text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle"
                style="font-size:11px;fill:#414943;font-weight:600;">
                ${d.label} (${Math.round(scores[d.key] || 65)})
              </text>
            `;
          }).join('')}
        </svg>
        <div style="display:flex;gap:18px;font-size:12px;color:var(--ink-muted);margin-top:4px;">
          <span style="display:inline-flex;align-items:center;gap:6px;">
            <span style="width:12px;height:12px;border-radius:3px;background:rgba(79,125,99,0.35);border:1.5px solid #36644b;"></span>
            当前能力画像
          </span>
          <span style="display:inline-flex;align-items:center;gap:6px;">
            <span style="width:16px;border-top:2px dashed #d98b52;"></span>
            ${ageGroup}岁同龄温和参考线
          </span>
        </div>
      </div>
    `;
  }

  function renderTrendSVG(recent) {
    if (recent.length < 2) {
      return `
        <div class="soft-box flex-center" style="height:180px;color:var(--ink-subtle);font-size:0.84rem;">
          完成 2 次以上认知微训练后，这里将自动绘制专注表现曲线
        </div>
      `;
    }
    const pts = recent.map((item, idx) => {
      const x = 36 + (idx / Math.max(1, recent.length - 1)) * 304;
      const y = 122 - ((Math.max(35, item.score) - 30) / 70) * 104;
      return { x, y, score: item.score };
    });
    return `
      <div style="height:190px;padding:12px 6px 0;">
        <svg viewBox="0 0 360 140" style="width:100%;height:100%;overflow:visible;">
          ${[40, 60, 80, 100].map((v) => {
            const y = 122 - ((v - 30) / 70) * 104;
            return `
              <line x1="26" y1="${y}" x2="348" y2="${y}" stroke="#e8e5dc" stroke-width="1"/>
              <text x="4" y="${y + 3}" style="font-size:10px;fill:#7c8982;">${v}</text>
            `;
          }).join('')}
          <polyline fill="none" stroke="#36644b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"
            points="${pts.map((p) => `${p.x},${p.y}`).join(' ')}"/>
          ${pts.map((p) => `
            <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#4f7d63" stroke="#fff" stroke-width="1.8"/>
            <text x="${p.x}" y="${p.y - 9}" text-anchor="middle" style="font-size:10px;fill:#28352e;font-weight:700;">${p.score}</text>
          `).join('')}
        </svg>
      </div>
    `;
  }

  // ==========================================
  // 7. Eight Cognitive Games Engine
  // ==========================================
  function openGame(gameId) {
    const game = GAMES_CATALOG.find((g) => g.id === gameId);
    if (!game) return;
    sound.playTap();
    clearGameTimers();
    const isYoung = state.ageGroup === '4-6';
    state.gameModal = {
      game,
      phase: 'intro', // intro | playing | result
      difficulty: 1,
      schulteVariant: isYoung ? 'animal' : 'number',
      schulteCenterDot: !isYoung,
      schulteWrongIdx: -1,
      fullscreen: false,
      audioMode: 'command',
      startTime: 0,
      elapsedSec: '0.0',
      mistakes: 0,
      tapTimestamps: [],
      resultSummary: null,
      // Game specific fields
      gridItems: [],
      expectedSequence: [],
      nextExpectedIdx: 0,
      cancelTargets: [],
      cancelCells: [],
      trialIndex: 0,
      totalTrials: 12,
      currentStimulus: null,
      hits: 0,
      falseAlarms: 0,
      reactionTimes: [],
      respondedThisTrial: false,
      corsiSeq: [],
      corsiHighlight: -1,
      corsiUserStep: 0,
      corsiReverse: false,
      corsiRound: 1,
      corsiScore: 0,
      corsiLocked: true,
      audioTargets: [],
      audioPool: [],
      audioPicked: [],
      audioSpeaking: false,
      audioRound: 1,
      audioCorrectRounds: 0,
      motStumps: [],
      motStage: 'reveal',
      motRound: 1,
      motHits: 0,
      cptSeq: []
    };
    render();
  }

  function closeGame() {
    clearGameTimers();
    state.gameModal = null;
    render();
  }

  function finishGame(scoreVal, accuracyVal, avgRtMs, detailNote) {
    clearGameTimers();
    const gm = state.gameModal;
    if (!gm) return;
    const cleanScore = Math.max(35, Math.min(100, Math.round(scoreVal)));
    const cleanAcc = Math.max(0, Math.min(100, Math.round(accuracyVal)));
    sound.playSuccess();
    const summary = {
      gameId: gm.game.id,
      gameTitle: gm.game.title,
      category: gm.game.category,
      ageGroup: state.ageGroup,
      difficulty: gm.difficulty,
      score: cleanScore,
      accuracy: cleanAcc,
      avgRtMs: Math.round(avgRtMs || 0),
      detailNote,
      createdAt: Date.now()
    };
    gm.resultSummary = summary;
    gm.phase = 'result';
    state.gameLogs.unshift(summary);
    savePersisted();
    render();
  }

  function startActiveGame() {
    const gm = state.gameModal;
    if (!gm) return;
    clearGameTimers();
    sound.playTap();
    gm.mistakes = 0;
    gm.tapTimestamps = [Date.now()];
    gm.startTime = Date.now();
    gm.elapsedSec = '0.0';
    gm.phase = 'playing';
    gm.hits = 0;
    gm.falseAlarms = 0;
    gm.reactionTimes = [];

    const id = gm.game.id;
    if (id === 'schulte' || id === 'cancellation') {
      gameInterval = setInterval(() => {
        if (!state.gameModal || state.gameModal.phase !== 'playing') return;
        state.gameModal.elapsedSec = ((Date.now() - state.gameModal.startTime) / 1000).toFixed(1);
        const timerEl = document.getElementById('game-timer-val');
        if (timerEl) timerEl.textContent = state.gameModal.elapsedSec + 's';
      }, 100);
    }

    if (id === 'schulte') initSchulte();
    else if (id === 'cancellation') initCancellation();
    else if (id === 'gonogo') initGoNoGo();
    else if (id === 'stroop') initStroop();
    else if (id === 'corsi') initCorsi(1, 0);
    else if (id === 'auditory') initAuditory(1, 0);
    else if (id === 'mot') initMot(1, 0);
    else if (id === 'cpt') initCpt();
  }

  // --- 1. Schulte ---
  function initSchulte() {
    const gm = state.gameModal;
    const isYoung = state.ageGroup === '4-6';
    const size = isYoung ? (gm.difficulty === 1 ? 3 : 4) : (gm.difficulty === 1 ? 4 : 5);
    const count = size * size;
    const items = [];
    for (let i = 1; i <= count; i++) {
      items.push({
        num: i,
        label: gm.schulteVariant === 'animal' && i <= 16 ? `${i} ${ANIMAL_LIST[i - 1]}` : `${i}`,
        done: false
      });
    }
    gm.gridItems = items.sort(() => Math.random() - 0.5);
    const seq = [];
    if (gm.schulteVariant === 'oddEven') {
      for (let i = 1; i <= count; i += 2) seq.push(i);
      for (let i = 2; i <= count; i += 2) seq.push(i);
    } else {
      for (let i = 1; i <= count; i++) seq.push(i);
    }
    gm.expectedSequence = seq;
    gm.nextExpectedIdx = 0;
    if (isYoung) sound.speak('请按从小到大的顺序，依次点亮每一个小格子吧');
    render();
  }

  function handleSchulteTap(idx) {
    const gm = state.gameModal;
    if (!gm || gm.phase !== 'playing') return;
    const item = gm.gridItems[idx];
    const targetNum = gm.expectedSequence[gm.nextExpectedIdx];
    if (item.num === targetNum) {
      sound.playTap();
      const now = Date.now();
      gm.tapTimestamps.push(now);
      item.done = true;
      if (gm.nextExpectedIdx + 1 >= gm.expectedSequence.length) {
        const totalSec = (now - gm.startTime) / 1000;
        const intervals = [];
        for (let i = 1; i < gm.tapTimestamps.length; i++) {
          intervals.push((gm.tapTimestamps[i] - gm.tapTimestamps[i - 1]) / 1000);
        }
        const avgInt = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        const maxPause = Math.max(...intervals);
        const pauseCount = intervals.filter((v) => v > avgInt * 2.1 && v > 2.2).length;
        const isYoung = state.ageGroup === '4-6';
        const benchmark = gm.expectedSequence.length * (isYoung ? 1.5 : 1.05);
        const speedScore = Math.min(100, Math.round((benchmark / Math.max(totalSec, benchmark * 0.6)) * 92));
        const acc = Math.round((gm.expectedSequence.length / (gm.expectedSequence.length + gm.mistakes)) * 100);
        const finalScore = Math.round(speedScore * 0.7 + acc * 0.3);
        const note = pauseCount === 0
          ? `总用时 ${totalSec.toFixed(1)} 秒，点击节奏非常均匀稳定，没有中途卡壳走神！`
          : `总用时 ${totalSec.toFixed(1)} 秒，中途出现 ${pauseCount} 次超过 ${maxPause.toFixed(1)} 秒的停顿，可多练习视线余光搜索。`;
        finishGame(finalScore, acc, avgInt * 1000, note);
      } else {
        gm.nextExpectedIdx += 1;
        render();
      }
    } else {
      sound.playGentleError();
      gm.mistakes += 1;
      gm.schulteWrongIdx = idx;
      render();
      setTimeout(() => {
        if (state.gameModal && state.gameModal.schulteWrongIdx === idx) {
          state.gameModal.schulteWrongIdx = -1;
          render();
        }
      }, 300);
    }
  }

  // --- 2. Cancellation ---
  function initCancellation() {
    const gm = state.gameModal;
    const isYoung = state.ageGroup === '4-6';
    const pool = isYoung ? ['🍄', '🌰', '🍀', '🌼', '🍂'] : ['◈', '◇', '◉', '◎', '❖', '✧'];
    const targetCount = !isYoung && gm.difficulty === 2 ? 2 : 1;
    const targets = pool.slice(0, targetCount);
    const totalCells = isYoung ? (gm.difficulty === 1 ? 20 : 25) : (gm.difficulty === 1 ? 30 : 36);
    const cells = [];
    let guaranteed = 0;
    for (let i = 0; i < totalCells; i++) {
      const isT = Math.random() < 0.32;
      const sym = isT
        ? targets[Math.floor(Math.random() * targets.length)]
        : pool[targetCount + Math.floor(Math.random() * (pool.length - targetCount))];
      if (targets.includes(sym)) guaranteed++;
      cells.push({ id: i, sym, isTarget: targets.includes(sym), selected: false });
    }
    if (guaranteed < 4) {
      for (let i = 0; i < 4; i++) {
        cells[i * 3].sym = targets[0];
        cells[i * 3].isTarget = true;
      }
    }
    gm.cancelTargets = targets;
    gm.cancelCells = cells;
    if (isYoung) sound.speak('请从左往右一行一行看，找出所有指定的小宝贝吧');
    render();
  }

  function handleCancelToggle(idx) {
    const gm = state.gameModal;
    if (!gm) return;
    sound.playTap();
    gm.cancelCells[idx].selected = !gm.cancelCells[idx].selected;
    render();
  }

  function submitCancellation() {
    const gm = state.gameModal;
    if (!gm) return;
    const totalSec = (Date.now() - gm.startTime) / 1000;
    const allTargets = gm.cancelCells.filter((c) => c.isTarget).length;
    const foundTargets = gm.cancelCells.filter((c) => c.isTarget && c.selected).length;
    const wrongPicks = gm.cancelCells.filter((c) => !c.isTarget && c.selected).length;
    const missed = allTargets - foundTargets;
    const acc = Math.max(0, Math.round(((foundTargets - wrongPicks * 0.5) / Math.max(1, allTargets)) * 100));
    const score = Math.round(acc * 0.8 + Math.min(20, (30 / Math.max(8, totalSec)) * 16));
    const note = missed === 0 && wrongPicks === 0
      ? `太细致啦！用时 ${totalSec.toFixed(1)} 秒，全部 ${allTargets} 个目标零遗漏、零错选！`
      : `用时 ${totalSec.toFixed(1)} 秒，找到 ${foundTargets}/${allTargets} 个目标（漏看 ${missed} 个，误点 ${wrongPicks} 个）。建议手指指读按行扫描。`;
    finishGame(score, acc, (totalSec / Math.max(1, foundTargets)) * 1000, note);
  }

  // --- 3. Go/No-Go ---
  function initGoNoGo() {
    const gm = state.gameModal;
    gm.totalTrials = state.ageGroup === '4-6' ? 12 : 16;
    runNextGoNoGo(0);
  }

  function runNextGoNoGo(idx) {
    const gm = state.gameModal;
    if (!gm || gm.phase !== 'playing') return;
    if (idx >= gm.totalTrials) {
      const goTotal = Math.round(gm.totalTrials * 0.7);
      const noGoTotal = gm.totalTrials - goTotal;
      const avgRt = gm.reactionTimes.length
        ? gm.reactionTimes.reduce((a, b) => a + b, 0) / gm.reactionTimes.length
        : 750;
      const brakeRate = Math.max(0, 100 - (gm.falseAlarms / Math.max(1, noGoTotal)) * 100);
      const hitRate = Math.min(100, (gm.hits / Math.max(1, goTotal)) * 100);
      const acc = Math.round(brakeRate * 0.6 + hitRate * 0.4);
      const note = gm.falseAlarms === 0
        ? `完美踩住大脑刹车！所有停止信号全部稳稳忍住，平均反应 ${Math.round(avgRt)} 毫秒。`
        : `成功拦截反应中出现 ${gm.falseAlarms} 次冲动抢点，平均反应 ${Math.round(avgRt)} 毫秒。看见信号先看清再动手指哦！`;
      finishGame(acc, acc, avgRt, note);
      return;
    }

    const isYoung = state.ageGroup === '4-6';
    gm.trialIndex = idx + 1;
    gm.respondedThisTrial = false;
    const isGo = Math.random() < 0.68;
    const goIcons = isYoung
      ? [
          { icon: '🐰', text: '小兔散步 · 请点击通行', isGo: true },
          { icon: '🦆', text: '小鸭过河 · 请点击通行', isGo: true }
        ]
      : [
          { icon: '🟢', text: '绿灯安全通行 · 立即点击', isGo: true },
          { icon: '🚲', text: '绿色车道畅通 · 立即点击', isGo: true }
        ];
    const stopIcon = isYoung
      ? { icon: '🐻', text: '小熊冬眠红灯 · 忍住别点！', isGo: false }
      : { icon: '🛑', text: '红灯禁行信号 · 忍住不点！', isGo: false };
    const picked = isGo ? goIcons[Math.floor(Math.random() * goIcons.length)] : stopIcon;
    gm.currentStimulus = { ...picked, shownAt: Date.now(), feedback: null };
    render();

    const duration = isYoung ? (gm.difficulty === 1 ? 1850 : 1450) : (gm.difficulty === 1 ? 1350 : 1050);
    gameTimeout = setTimeout(() => {
      if (!state.gameModal || state.gameModal.phase !== 'playing') return;
      state.gameModal.currentStimulus = null;
      render();
      gameTimeout = setTimeout(() => runNextGoNoGo(idx + 1), 340);
    }, duration);
  }

  function handleGoNoGoTap() {
    const gm = state.gameModal;
    if (!gm || !gm.currentStimulus || gm.respondedThisTrial) return;
    gm.respondedThisTrial = true;
    if (gameTimeout) clearTimeout(gameTimeout);
    const rt = Date.now() - gm.currentStimulus.shownAt;
    if (gm.currentStimulus.isGo) {
      sound.playTap();
      gm.reactionTimes.push(rt);
      gm.hits += 1;
      gm.currentStimulus.feedback = 'ok';
    } else {
      sound.playGentleError();
      gm.falseAlarms += 1;
      gm.currentStimulus.feedback = 'oops';
    }
    render();
    const nextIdx = gm.trialIndex;
    gameTimeout = setTimeout(() => {
      if (!state.gameModal || state.gameModal.phase !== 'playing') return;
      state.gameModal.currentStimulus = null;
      render();
      gameTimeout = setTimeout(() => runNextGoNoGo(nextIdx), 300);
    }, 360);
  }

  // --- 4. Stroop ---
  function initStroop() {
    const gm = state.gameModal;
    gm.totalTrials = state.ageGroup === '4-6' ? 8 : 12;
    generateStroopQuestion(1);
  }

  function generateStroopQuestion(idx) {
    const gm = state.gameModal;
    gm.trialIndex = idx;
    const isYoung = state.ageGroup === '4-6';
    if (isYoung) {
      const fruit = FRUIT_REAL[Math.floor(Math.random() * FRUIT_REAL.length)];
      const wrongColors = STROOP_COLORS.filter((c) => c.key !== fruit.realKey);
      const fake = wrongColors[Math.floor(Math.random() * wrongColors.length)];
      gm.currentStimulus = { mode: 'fruit', fruit, fakeHex: fake.hex, answerKey: fruit.realKey, shownAt: Date.now() };
    } else {
      const wordItem = STROOP_COLORS[Math.floor(Math.random() * STROOP_COLORS.length)];
      const otherColors = STROOP_COLORS.filter((c) => c.key !== wordItem.key);
      const inkItem = otherColors[Math.floor(Math.random() * otherColors.length)];
      gm.currentStimulus = {
        mode: 'word',
        wordText: wordItem.name.replace('色', ''),
        inkHex: inkItem.hex,
        answerKey: inkItem.key,
        shownAt: Date.now()
      };
    }
    render();
  }

  function handleStroopAnswer(colorKey) {
    const gm = state.gameModal;
    if (!gm || !gm.currentStimulus) return;
    const rt = Date.now() - gm.currentStimulus.shownAt;
    const ok = colorKey === gm.currentStimulus.answerKey;
    if (ok) { sound.playTap(); gm.hits += 1; }
    else { sound.playGentleError(); gm.mistakes += 1; }
    gm.reactionTimes.push(rt);
    if (gm.trialIndex >= gm.totalTrials) {
      const acc = Math.round((gm.hits / gm.totalTrials) * 100);
      const avgRt = gm.reactionTimes.reduce((a, b) => a + b, 0) / gm.reactionTimes.length;
      const speedBonus = Math.min(15, Math.round((2200 / Math.max(800, avgRt)) * 10));
      const score = Math.min(100, Math.round(acc * 0.88 + speedBonus));
      finishGame(score, acc, avgRt, `完成 ${gm.totalTrials} 题冲突抗干扰挑战，正确 ${gm.hits} 题，平均思考反应 ${Math.round(avgRt)} 毫秒。`);
    } else {
      generateStroopQuestion(gm.trialIndex + 1);
    }
  }

  // --- 5. Corsi ---
  function initCorsi(round, accScore) {
    const gm = state.gameModal;
    if (!gm || gm.phase !== 'playing') return;
    const isYoung = state.ageGroup === '4-6';
    gm.corsiReverse = !isYoung && gm.difficulty === 2;
    gm.corsiRound = round;
    gm.corsiScore = accScore;
    gm.corsiUserStep = 0;
    gm.corsiLocked = true;
    gm.corsiHighlight = -1;

    const gridLen = isYoung ? 9 : 16;
    const spanLen = isYoung ? Math.min(5, 2 + Math.floor((round + 1) / 2)) : Math.min(7, 3 + Math.floor(round / 2));
    const chosen = [];
    while (chosen.length < spanLen) {
      const r = Math.floor(Math.random() * gridLen);
      if (!chosen.includes(r)) chosen.push(r);
    }
    gm.corsiSeq = chosen;
    render();

    let step = 0;
    const flashNext = () => {
      if (!state.gameModal || state.gameModal.phase !== 'playing') return;
      if (step < chosen.length) {
        state.gameModal.corsiHighlight = chosen[step];
        sound.playTone(480 + step * 55, 0.14, 'sine', 0.06);
        render();
        gameTimeout = setTimeout(() => {
          if (!state.gameModal) return;
          state.gameModal.corsiHighlight = -1;
          render();
          step++;
          gameTimeout = setTimeout(flashNext, 260);
        }, 620);
      } else {
        state.gameModal.corsiHighlight = -1;
        state.gameModal.corsiLocked = false;
        render();
      }
    };
    gameTimeout = setTimeout(flashNext, 480);
  }

  function handleCorsiTap(idx) {
    const gm = state.gameModal;
    if (!gm || gm.corsiLocked) return;
    const targetOrder = gm.corsiReverse ? [...gm.corsiSeq].reverse() : gm.corsiSeq;
    if (idx === targetOrder[gm.corsiUserStep]) {
      sound.playTap();
      gm.corsiHighlight = idx;
      render();
      setTimeout(() => {
        if (state.gameModal && state.gameModal.corsiHighlight === idx) {
          state.gameModal.corsiHighlight = -1;
          render();
        }
      }, 170);
      if (gm.corsiUserStep + 1 >= targetOrder.length) {
        gm.corsiLocked = true;
        const newScore = gm.corsiScore + 1;
        if (gm.corsiRound >= 4) {
          const acc = Math.round((newScore / 4) * 100);
          finishGame(
            Math.min(100, 65 + newScore * 9),
            acc,
            0,
            `顺利通关第 4 阶记忆矩阵！最大稳定${gm.corsiReverse ? '倒序' : '顺序'}记忆跨度达到 ${gm.corsiSeq.length} 格。`
          );
        } else {
          gameTimeout = setTimeout(() => initCorsi(gm.corsiRound + 1, newScore), 620);
        }
      } else {
        gm.corsiUserStep += 1;
      }
    } else {
      sound.playGentleError();
      gm.corsiLocked = true;
      gm.mistakes += 1;
      if (gm.corsiRound >= 4) {
        const acc = Math.round((gm.corsiScore / 4) * 100);
        finishGame(
          Math.max(55, 52 + gm.corsiScore * 12),
          acc,
          0,
          `完成 4 轮空间记忆训练，成功点亮 ${gm.corsiScore} 轮，当前舒适记忆跨度约 ${Math.max(2, gm.corsiSeq.length - 1)} 格。`
        );
      } else {
        gameTimeout = setTimeout(() => initCorsi(gm.corsiRound + 1, gm.corsiScore), 760);
      }
    }
  }

  // --- 6. Auditory ---
  function initAuditory(round, okCount) {
    const gm = state.gameModal;
    if (!gm || gm.phase !== 'playing') return;
    const isYoung = state.ageGroup === '4-6';
    gm.audioRound = round;
    gm.audioCorrectRounds = okCount;
    gm.audioPicked = [];
    gm.audioSpeaking = true;

    if (gm.audioMode === 'digits') {
      const len = isYoung ? 3 : (gm.difficulty === 1 ? 4 : 5);
      const digits = [];
      const poolNums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      while (digits.length < len) {
        const d = poolNums[Math.floor(Math.random() * poolNums.length)];
        if (!digits.includes(d)) digits.push(d);
      }
      const isRev = !isYoung;
      gm.audioTargets = (isRev ? [...digits].reverse() : digits).map(String);
      gm.audioPool = poolNums.map((n) => ({ id: String(n), label: String(n), icon: String(n), bg: '#fffdf8' }));
      render();
      const text = isRev
        ? `请仔细听数字，播完后倒着点出来：${digits.join('，')}`
        : `请仔细听数字，播完后按顺序点出来：${digits.join('，')}`;
      sound.speak(text, 0.84, () => {
        if (state.gameModal) { state.gameModal.audioSpeaking = false; render(); }
      });
    } else {
      const stepCount = isYoung ? (gm.difficulty === 1 ? 2 : 3) : (gm.difficulty === 1 ? 3 : 4);
      const shuffled = [...AUDIO_CARDS].sort(() => Math.random() - 0.5);
      const chosen = shuffled.slice(0, stepCount);
      gm.audioTargets = chosen.map((c) => c.id);
      gm.audioPool = shuffled.slice(0, Math.min(8, stepCount + 3)).sort(() => Math.random() - 0.5);
      render();
      const connectors = ['请先点击', '然后找到', '接着点击', '最后点击'];
      const sentence = chosen.map((c, idx) => `${connectors[Math.min(idx, 3)]}${c.speech}`).join('，');
      sound.speak(`${sentence}。听清楚后再动手哦。`, 0.88, () => {
        if (state.gameModal) { state.gameModal.audioSpeaking = false; render(); }
      });
    }
  }

  function replayAudioPrompt() {
    const gm = state.gameModal;
    if (!gm || gm.audioSpeaking) return;
    gm.audioSpeaking = true;
    render();
    const isYoung = state.ageGroup === '4-6';
    if (gm.audioMode === 'digits') {
      const raw = !isYoung ? [...gm.audioTargets].reverse() : gm.audioTargets;
      sound.speak(`再听一次：${raw.join('，')}`, 0.84, () => {
        if (state.gameModal) { state.gameModal.audioSpeaking = false; render(); }
      });
    } else {
      const items = gm.audioTargets.map((id) => (AUDIO_CARDS.find((c) => c.id === id) || {}).speech || '');
      sound.speak(`再听一次指令：依次点击 ${items.join('，')}`, 0.88, () => {
        if (state.gameModal) { state.gameModal.audioSpeaking = false; render(); }
      });
    }
  }

  function handleAudioCardTap(cardId) {
    const gm = state.gameModal;
    if (!gm || gm.audioSpeaking) return;
    const step = gm.audioPicked.length;
    if (cardId === gm.audioTargets[step]) {
      sound.playTap();
      gm.audioPicked.push(cardId);
      render();
      if (gm.audioPicked.length >= gm.audioTargets.length) {
        const nextOk = gm.audioCorrectRounds + 1;
        if (gm.audioRound >= 3) {
          const acc = Math.round((nextOk / 3) * 100);
          finishGame(
            Math.min(100, 68 + nextOk * 11),
            acc,
            0,
            `完成 3 组听觉专注指令测试，完整记住并执行 ${nextOk} 组（单次指令长度 ${gm.audioTargets.length} 步）！`
          );
        } else {
          gameTimeout = setTimeout(() => initAuditory(gm.audioRound + 1, nextOk), 680);
        }
      }
    } else {
      sound.playGentleError();
      gm.mistakes += 1;
      if (gm.audioRound >= 3) {
        const acc = Math.round((gm.audioCorrectRounds / 3) * 100);
        finishGame(
          Math.max(55, 55 + gm.audioCorrectRounds * 14),
          acc,
          0,
          `完成 3 组听觉专注指令，完整准确 ${gm.audioCorrectRounds} 组。平时可多玩“听一句话做两件事”亲子小互动。`
        );
      } else {
        gameTimeout = setTimeout(() => initAuditory(gm.audioRound + 1, gm.audioCorrectRounds), 760);
      }
    }
  }

  // --- 7. MOT Moving Stumps ---
  function initMot(round, curHits) {
    const gm = state.gameModal;
    if (!gm || gm.phase !== 'playing') return;
    const isYoung = state.ageGroup === '4-6';
    gm.motRound = round;
    gm.motHits = curHits;
    const totalStumps = isYoung ? 5 : 6;
    const nutCount = isYoung ? 2 : (gm.difficulty === 1 ? 2 : 3);
    gm.motStumps = STUMP_SLOTS.slice(0, totalStumps).map((pos, idx) => ({
      id: idx, x: pos.x, y: pos.y, hasNut: idx < nutCount, picked: false
    }));
    gm.motStage = 'reveal';
    render();

    gameTimeout = setTimeout(() => {
      if (!state.gameModal || state.gameModal.phase !== 'playing') return;
      state.gameModal.motStage = 'moving';
      render();
      let swaps = 0;
      const maxSwaps = isYoung ? 4 : (gm.difficulty === 1 ? 5 : 7);
      const doSwap = () => {
        if (!state.gameModal || state.gameModal.phase !== 'playing') return;
        if (swaps >= maxSwaps) {
          state.gameModal.motStage = 'pick';
          render();
          return;
        }
        const arr = state.gameModal.motStumps;
        const a = Math.floor(Math.random() * arr.length);
        let b = Math.floor(Math.random() * arr.length);
        while (b === a) b = Math.floor(Math.random() * arr.length);
        const tx = arr[a].x, ty = arr[a].y;
        arr[a].x = arr[b].x; arr[a].y = arr[b].y;
        arr[b].x = tx; arr[b].y = ty;
        // Update positions directly in DOM for silky smooth CSS transition
        arr.forEach((s) => {
          const el = document.getElementById(`mot-stump-${s.id}`);
          if (el) { el.style.left = s.x + '%'; el.style.top = s.y + '%'; }
        });
        swaps++;
        gameTimeout = setTimeout(doSwap, isYoung ? 820 : 660);
      };
      doSwap();
    }, 1850);
  }

  function handleMotPick(stumpId) {
    const gm = state.gameModal;
    if (!gm || gm.motStage !== 'pick') return;
    const stump = gm.motStumps.find((s) => s.id === stumpId);
    if (!stump || stump.picked) return;
    stump.picked = true;
    if (stump.hasNut) sound.playTap();
    else sound.playGentleError();
    const targetCount = gm.motStumps.filter((s) => s.hasNut).length;
    const pickedCount = gm.motStumps.filter((s) => s.picked).length;
    if (pickedCount >= targetCount) {
      const allRight = gm.motStumps.filter((s) => s.picked && s.hasNut).length === targetCount;
      const nextHits = allRight ? gm.motHits + 1 : gm.motHits;
      gm.motStage = 'reveal';
      render();
      if (gm.motRound >= 3) {
        const acc = Math.round((nextHits / 3) * 100);
        gameTimeout = setTimeout(() => {
          finishGame(
            Math.min(100, 65 + nextHits * 12),
            acc,
            0,
            `完成 3 轮动态目标追踪，成功锁定全部松果 ${nextHits} 轮！眼球平稳追随能力很棒。`
          );
        }, 700);
      } else {
        gameTimeout = setTimeout(() => initMot(gm.motRound + 1, nextHits), 950);
      }
    } else {
      render();
    }
  }

  // --- 8. CPT Starry Sky ---
  function initCpt() {
    const gm = state.gameModal;
    const isYoung = state.ageGroup === '4-6';
    const len = isYoung ? 14 : 18;
    const seq = [];
    const icons = ['☁️', '🌙', '🪐', '☄️'];
    let targetTotal = 0;

    for (let i = 0; i < len; i++) {
      if (isYoung) {
        if (Math.random() < 0.32) { seq.push({ sym: '⭐', isTarget: true }); targetTotal++; }
        else seq.push({ sym: icons[Math.floor(Math.random() * icons.length)], isTarget: false });
      } else {
        if (i > 0 && seq[i - 1].sym === '🌙' && Math.random() < 0.65) {
          seq.push({ sym: '⭐', isTarget: true }); targetTotal++;
        } else if (Math.random() < 0.38) {
          seq.push({ sym: '🌙', isTarget: false });
        } else if (Math.random() < 0.22 && (i === 0 || seq[i - 1].sym !== '🌙')) {
          seq.push({ sym: '⭐', isTarget: false });
        } else {
          seq.push({ sym: icons[Math.floor(Math.random() * icons.length)], isTarget: false });
        }
      }
    }
    if (targetTotal < 3) {
      if (isYoung) {
        seq[2] = { sym: '⭐', isTarget: true };
        seq[7] = { sym: '⭐', isTarget: true };
        seq[11] = { sym: '⭐', isTarget: true };
      } else {
        seq[2] = { sym: '🌙', isTarget: false };
        seq[3] = { sym: '⭐', isTarget: true };
        seq[8] = { sym: '🌙', isTarget: false };
        seq[9] = { sym: '⭐', isTarget: true };
      }
    }
    gm.cptSeq = seq;
    gm.totalTrials = seq.length;
    runCptStep(0);
  }

  function runCptStep(idx) {
    const gm = state.gameModal;
    if (!gm || gm.phase !== 'playing') return;
    const seq = gm.cptSeq;
    const allTargets = seq.filter((s) => s.isTarget).length;
    if (idx >= seq.length) {
      const hitRate = (gm.hits / Math.max(1, allTargets)) * 100;
      const acc = Math.max(40, Math.round(hitRate - gm.falseAlarms * 12));
      const avgRt = gm.reactionTimes.length
        ? gm.reactionTimes.reduce((a, b) => a + b, 0) / gm.reactionTimes.length
        : 680;
      finishGame(acc, Math.min(100, Math.round(hitRate)), avgRt, `静心守望完成！成功捕捉 ${gm.hits}/${allTargets} 次目标星空信号，误按 ${gm.falseAlarms} 次。`);
      return;
    }
    gm.trialIndex = idx + 1;
    gm.respondedThisTrial = false;
    gm.currentStimulus = { ...seq[idx], shownAt: Date.now(), feedback: null };
    render();

    const isYoung = state.ageGroup === '4-6';
    gameTimeout = setTimeout(() => {
      if (!state.gameModal || state.gameModal.phase !== 'playing') return;
      state.gameModal.currentStimulus = null;
      render();
      gameTimeout = setTimeout(() => runCptStep(idx + 1), 280);
    }, isYoung ? 1500 : 1250);
  }

  function handleCptTap() {
    const gm = state.gameModal;
    if (!gm || !gm.currentStimulus || gm.respondedThisTrial) return;
    gm.respondedThisTrial = true;
    const rt = Date.now() - gm.currentStimulus.shownAt;
    if (gm.currentStimulus.isTarget) {
      sound.playTap();
      gm.hits += 1;
      gm.reactionTimes.push(rt);
      gm.currentStimulus.feedback = 'ok';
    } else {
      sound.playGentleError();
      gm.falseAlarms += 1;
      gm.currentStimulus.feedback = 'oops';
    }
    render();
  }

  // ==========================================
  // 8. Assessment Cabin Engine
  // ==========================================
  function startFullAssessment() {
    clearAssessTimers();
    sound.playTap();
    const nums = Array.from({ length: 9 }, (_, i) => i + 1).sort(() => Math.random() - 0.5);
    const a = state.assess;
    a.t1Cells = nums.map((n) => ({ n, done: false }));
    a.t1Target = 1;
    a.t1Errors = 0;
    a.t1Start = Date.now();
    a.surveyAns = {};
    a.step = 'test1_visual';
    if (state.ageGroup === '4-6') sound.speak('第一关，请从一到九按顺序点击小数字');
    render();
  }

  function handleAssessT1(idx) {
    const a = state.assess;
    const cell = a.t1Cells[idx];
    if (cell.n === a.t1Target) {
      sound.playTap();
      cell.done = true;
      if (a.t1Target >= 9) {
        const dur = (Date.now() - a.t1Start) / 1000;
        const stdSec = state.ageGroup === '4-6' ? 14 : 9.5;
        const raw = Math.round(Math.min(98, (stdSec / Math.max(stdSec * 0.65, dur)) * 86) - a.t1Errors * 5);
        a.t1Score = Math.max(48, raw);
        startAssessT2();
      } else {
        a.t1Target += 1;
        render();
      }
    } else {
      sound.playGentleError();
      a.t1Errors += 1;
    }
  }

  function startAssessT2() {
    const a = state.assess;
    a.step = 'test2_gonogo';
    a.t2FA = 0;
    a.t2Hits = 0;
    runAssessT2Step(0);
  }

  function runAssessT2Step(idx) {
    const a = state.assess;
    if (a.step !== 'test2_gonogo') return;
    if (idx >= 8) {
      a.t2Score = Math.max(45, Math.min(98, Math.round(88 - a.t2FA * 18 + a.t2Hits * 2)));
      startAssessT3(1, 2);
      return;
    }
    a.t2Idx = idx + 1;
    a.t2Clicked = false;
    const isGo = idx !== 2 && idx !== 5 && idx !== 7;
    a.t2Stim = {
      isGo,
      icon: isGo ? '🐰' : '🐻',
      label: isGo ? '绿色小兔 · 点击！' : '红灯冬眠熊 · 忍住别点！'
    };
    render();
    assessTimeout = setTimeout(() => {
      a.t2Stim = null;
      render();
      assessTimeout = setTimeout(() => runAssessT2Step(idx + 1), 300);
    }, state.ageGroup === '4-6' ? 1600 : 1200);
  }

  function handleAssessT2Tap() {
    const a = state.assess;
    if (!a.t2Stim || a.t2Clicked) return;
    a.t2Clicked = true;
    if (a.t2Stim.isGo) { sound.playTap(); a.t2Hits += 1; }
    else { sound.playGentleError(); a.t2FA += 1; }
  }

  function startAssessT3(round, prevSpan) {
    const a = state.assess;
    const isYoung = state.ageGroup === '4-6';
    a.step = 'test3_memory';
    a.t3Round = round;
    a.t3PassedSpan = prevSpan;
    a.t3UserIdx = 0;
    a.t3Locked = true;
    a.t3Flash = -1;
    const span = round === 1 ? (isYoung ? 3 : 4) : (isYoung ? 4 : 5);
    const seq = [];
    while (seq.length < span) {
      const r = Math.floor(Math.random() * 9);
      if (!seq.includes(r)) seq.push(r);
    }
    a.t3Seq = seq;
    render();
    let i = 0;
    const showNext = () => {
      if (state.assess.step !== 'test3_memory') return;
      if (i < seq.length) {
        a.t3Flash = seq[i];
        sound.playTone(500 + i * 50, 0.12);
        render();
        assessTimeout = setTimeout(() => {
          a.t3Flash = -1;
          render();
          i++;
          assessTimeout = setTimeout(showNext, 250);
        }, 600);
      } else {
        a.t3Flash = -1;
        a.t3Locked = false;
        render();
      }
    };
    assessTimeout = setTimeout(showNext, 480);
  }

  function handleAssessT3Tap(idx) {
    const a = state.assess;
    if (a.t3Locked) return;
    if (idx === a.t3Seq[a.t3UserIdx]) {
      sound.playTap();
      a.t3Flash = idx;
      render();
      setTimeout(() => { if (a.t3Flash === idx) { a.t3Flash = -1; render(); } }, 160);
      if (a.t3UserIdx + 1 >= a.t3Seq.length) {
        a.t3Locked = true;
        if (a.t3Round === 1) {
          assessTimeout = setTimeout(() => startAssessT3(2, a.t3Seq.length), 580);
        } else {
          a.t3PassedSpan = a.t3Seq.length;
          a.step = 'survey';
          render();
        }
      } else {
        a.t3UserIdx += 1;
      }
    } else {
      sound.playGentleError();
      a.t3Locked = true;
      if (a.t3Round === 1) {
        assessTimeout = setTimeout(() => startAssessT3(2, state.ageGroup === '4-6' ? 2 : 3), 580);
      } else {
        a.step = 'survey';
        render();
      }
    }
  }

  function finalizeAssessment() {
    const a = state.assess;
    const isYoung = state.ageGroup === '4-6';
    const ansVals = PARENT_SURVEY_QUESTIONS.map((q) => a.surveyAns[q.id] !== undefined ? a.surveyAns[q.id] : 75);
    const envAvg = ansVals.reduce((x, y) => x + y, 0) / ansVals.length;
    const memScore = isYoung
      ? (a.t3PassedSpan >= 4 ? 92 : a.t3PassedSpan === 3 ? 78 : 62)
      : (a.t3PassedSpan >= 5 ? 92 : a.t3PassedSpan === 4 ? 79 : 63);
    const sustainedScore = Math.round(envAvg * 0.55 + (a.t1Score + a.t2Score) * 0.225);
    const scores = {
      visual: a.t1Score,
      inhibition: a.t2Score,
      memory: memScore,
      sustained: Math.min(96, Math.max(48, sustainedScore))
    };
    const minEntry = Object.entries(scores).sort((x, y) => x[1] - y[1])[0];
    let profileType = '均衡稳步发展型';
    let gentleAdvice = '孩子的视觉广度、大脑刹车与工作记忆发展比较协调。保持规律睡眠与户外运动，每日进行10分钟趣味微训练即可稳步进阶。';
    let recommendedGames = ['schulte', 'auditory', 'mot'];

    if (minEntry[1] < 72) {
      if (minEntry[0] === 'visual') {
        profileType = '视觉跳跃易漏看型';
        gentleAdvice = '孩子思维活跃，但视线平移扫描时偶尔会出现跳跃，现实中可能表现为看书跳行、抄写漏题。无需批评“粗心”，用舒尔特与按行划消温和锻炼眼动控制即可。';
        recommendedGames = ['schulte', 'cancellation', 'mot'];
      } else if (minEntry[0] === 'inhibition') {
        profileType = '快反应急躁冲动型';
        gentleAdvice = '孩子反应敏捷、积极性高，但前额叶“踩刹车”机制还在发育中，容易没听完题就抢答或手脚小动作多。非常适合玩红绿灯交警与反差色词游戏练习“停一秒再行动”。';
        recommendedGames = ['gonogo', 'stroop', 'cpt'];
      } else if (minEntry[0] === 'memory') {
        profileType = '视听信息易超载型';
        gentleAdvice = '当外界同时给出多条语音指令或复杂空间信息时，孩子的工作记忆小桌面容易装满。平时家长交代事情建议精简为“一次只说一两件”，并搭配小耳朵指令实验室练习。';
        recommendedGames = ['auditory', 'corsi', 'schulte'];
      } else {
        profileType = '慢热环境敏感型';
        gentleAdvice = '孩子基础认知潜力不错，但专注持续度受睡眠、屏幕刺激或桌面杂物影响较大。建议优先使用“线下可视化番茄钟”并优化书桌极简环境。';
        recommendedGames = ['cpt', 'mot', 'cancellation'];
      }
    }

    state.latestReport = {
      ageGroup: state.ageGroup,
      scores,
      profileType,
      gentleAdvice,
      recommendedGames,
      envAvg: Math.round(envAvg),
      createdAt: Date.now()
    };
    a.step = 'report';
    sound.playSuccess();
    savePersisted();
    render();
  }

  // ==========================================
  // 9. Pomodoro Time Timer Engine
  // ==========================================
  function togglePomodoro() {
    sound.playTap();
    const p = state.pomo;
    p.completedBanner = false;
    if (p.isRunning) {
      p.isRunning = false;
      if (pomoInterval) { clearInterval(pomoInterval); pomoInterval = null; }
      render();
    } else {
      if (p.remainingSec <= 0) p.remainingSec = p.durationMin * 60;
      p.isRunning = true;
      render();
      pomoInterval = setInterval(() => {
        if (p.remainingSec <= 1) {
          clearInterval(pomoInterval);
          pomoInterval = null;
          p.isRunning = false;
          p.remainingSec = 0;
          p.completedBanner = true;
          sound.playChime();
          const task = OFFLINE_TASKS.find((t) => t.id === p.taskId) || OFFLINE_TASKS[0];
          state.pomodoroLogs.unshift({
            taskId: task.id,
            taskName: task.name,
            minutes: p.durationMin,
            completedAt: Date.now()
          });
          savePersisted();
          render();
        } else {
          p.remainingSec -= 1;
          if (state.activeTab === 'pomodoro') render();
        }
      }, 1000);
    }
  }

  function resetPomodoro() {
    if (pomoInterval) { clearInterval(pomoInterval); pomoInterval = null; }
    state.pomo.isRunning = false;
    state.pomo.remainingSec = state.pomo.durationMin * 60;
    state.pomo.completedBanner = false;
    render();
  }

  function getSectorPath(ratio) {
    const r = 104, cx = 130, cy = 130;
    if (ratio <= 0) return '';
    if (ratio >= 0.9999) {
      return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
    }
    const angle = ratio * 2 * Math.PI - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    const largeArc = ratio > 0.5 ? 1 : 0;
    return `M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${largeArc} 1 ${x} ${y} Z`;
  }

  // ==========================================
  // 10. Portable Archive Sync Code (Base64 UTF-8)
  // ==========================================
  function exportSyncCode() {
    const payload = {
      n: state.nickname,
      a: state.ageGroup,
      c: state.checklist,
      r: state.latestReport,
      g: state.gameLogs.slice(0, 30),
      p: state.pomodoroLogs.slice(0, 30)
    };
    const json = JSON.stringify(payload);
    return btoa(unescape(encodeURIComponent(json)));
  }

  function importSyncCode(codeStr) {
    try {
      const json = decodeURIComponent(escape(atob(codeStr.trim())));
      const d = JSON.parse(json);
      if (d.n) state.nickname = d.n;
      if (d.a === '4-6' || d.a === '7-9') state.ageGroup = d.a;
      if (d.c) state.checklist = d.c;
      if (d.r) { state.latestReport = d.r; state.assess.step = 'report'; }
      if (Array.isArray(d.g)) state.gameLogs = d.g;
      if (Array.isArray(d.p)) state.pomodoroLogs = d.p;
      savePersisted();
      state.syncTip = '✓ 已成功导入家庭成长档案！';
      render();
    } catch (e) {
      state.syncTip = '档案码格式无效，请检查是否完整复制。';
      render();
    }
  }

  // ==========================================
  // 11. View Renderers (Stitch Montessori UI)
  // ==========================================
  function renderHeader() {
    const isYoung = state.ageGroup === '4-6';
    return `
      <header class="site-header">
        <div class="container">
          <div class="header-top">
            <div class="brand">
              <div class="brand-emblem">${ICONS.pine}</div>
              <div>
                <div class="brand-title-row">
                  <h1 class="brand-title">静林专注</h1>
                  <span class="brand-badge">
                    ${isYoung ? '4-6岁幼儿启蒙 · 暖绿蒙氏护眼体系' : '7-9岁小学进阶 · 晴空青蓝专注体系'}
                  </span>
                </div>
              </div>
            </div>

            <div class="header-controls">
              <div class="age-toggle" role="group" aria-label="分龄模式切换">
                <button class="age-toggle-btn ${isYoung ? 'active-young' : ''}" data-action="set-age" data-val="4-6">
                  🐣 4-6岁启蒙版
                </button>
                <button class="age-toggle-btn ${!isYoung ? 'active-older' : ''}" data-action="set-age" data-val="7-9">
                  🚀 7-9岁进阶版
                </button>
              </div>

              <button class="profile-pill" data-action="open-profile" title="儿童档案与跨设备同步">
                <span class="status-dot-wrap">
                  <span class="status-dot-ping"></span>
                  <span class="status-dot"></span>
                </span>
                <span style="color:var(--primary);display:inline-flex;">${ICONS.cloud}</span>
                <span>${esc(state.nickname)} · 档案</span>
              </button>

              <button class="icon-circle-btn" data-action="toggle-mute" aria-label="切换音效与语音" title="${state.muted ? '开启温和提示音与语音' : '静音模式'}">
                ${state.muted ? ICONS.volumeOff : ICONS.volumeOn}
              </button>
            </div>
          </div>

          <nav class="nav-bar" aria-label="主导航">
            ${[
              { id: 'training', label: '多元认知微训练营 (8款)', icon: ICONS.brain },
              { id: 'assessment', label: '分龄科学测评舱', icon: ICONS.compass },
              { id: 'pomodoro', label: '线下学习护航番茄钟', icon: ICONS.clock },
              { id: 'archive', label: '云端成长档案与家长锦囊', icon: ICONS.chart }
            ].map((t) => `
              <button class="nav-pill ${state.activeTab === t.id ? 'active' : ''}" data-action="set-tab" data-val="${t.id}">
                ${t.icon}
                <span>${t.label}</span>
              </button>
            `).join('')}
          </nav>
        </div>
      </header>
    `;
  }

  function renderTrainingTab() {
    const dailyThree = getDailyRecommendedThree();
    const todayDone = getTodayDoneIds();
    const doneCount = dailyThree.filter((g) => todayDone.has(g.id)).length;
    const pct = Math.round((doneCount / 3) * 100);
    const filtered = state.categoryFilter === 'all'
      ? GAMES_CATALOG
      : GAMES_CATALOG.filter((g) => g.category === state.categoryFilter);

    const catColorMap = {
      visual: 'var(--primary)',
      inhibition: 'var(--tertiary)',
      memory: 'var(--secondary)',
      sustained: 'var(--quaternary)'
    };

    return `
      <!-- Stitch Botanical Hero Recommendation Card -->
      <section class="hero-card">
        <div class="hero-motif-glow"></div>
        <div class="hero-motif-leaf">${ICONS.leafLarge}</div>

        <div class="hero-header">
          <div class="hero-title-group">
            <div class="hero-sun-badge">${ICONS.sun}</div>
            <h2 class="hero-title">
              ${state.ageGroup === '4-6' ? '今日智能推荐 · 3项趣味启蒙微训练' : '今日智能推荐 · 3项小学进阶微训练'}
            </h2>
            <span class="hero-sub-pill">
              ${state.ageGroup === '4-6' ? '约 10 分钟 · 护眼低刺激' : '约 12~15 分钟 · 提升审题与抗干扰'}
            </span>
          </div>

          <div class="progress-pill-box">
            <span>今日进度</span>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%;"></div>
            </div>
            <strong style="color:var(--primary);">${doneCount} / 3</strong>
          </div>
        </div>

        <div class="stations-grid">
          ${dailyThree.map((g, idx) => {
            const done = todayDone.has(g.id);
            return `
              <button class="montessori-tile montessori-tile-hover station-card ${done ? 'done' : ''}" data-action="open-game" data-val="${g.id}">
                <div class="station-left">
                  <div class="station-icon-well well-${g.category}">${g.icon}</div>
                  <div>
                    <div class="station-meta" style="color:${catColorMap[g.category]};">
                      今日第 ${idx + 1} 站 · ${g.categoryShort}
                    </div>
                    <div class="station-name">${g.title}</div>
                  </div>
                </div>
                <div class="station-action-circle" title="${done ? '已完成' : '开始练习'}">
                  ${done ? ICONS.check : ICONS.arrowRight}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Category Filter Chips -->
      <section class="filter-bar" aria-label="训练分类筛选">
        ${[
          { id: 'all', label: '全部 8 款实证训练' },
          { id: 'visual', label: '👁️ 视觉搜索与防粗心' },
          { id: 'inhibition', label: '🚦 抑制控制(大脑刹车)' },
          { id: 'memory', label: '🎧 视听工作记忆' },
          { id: 'sustained', label: '🌙 持续注意与追踪' }
        ].map((c) => `
          <button class="filter-chip ${state.categoryFilter === c.id ? 'active' : ''}" data-action="set-filter" data-val="${c.id}">
            ${c.label}
          </button>
        `).join('')}
      </section>

      <!-- 8 Cognitive Training Cards -->
      <section class="games-grid">
        ${filtered.map((g) => {
          const done = todayDone.has(g.id);
          const desc = state.ageGroup === '4-6' ? g.desc4to6 : g.desc7to9;
          return `
            <article class="montessori-tile montessori-tile-hover game-card">
              <div>
                <div class="game-card-top">
                  <span class="cat-badge cat-${g.category}">${g.categoryShort}</span>
                  ${done ? `<span class="done-tag">✓ 今日已练</span>` : ''}
                </div>
                <div class="game-card-head">
                  <div class="game-icon-well well-${g.category}">${g.icon}</div>
                  <h3 class="game-title">${g.title}</h3>
                </div>
                <p class="game-desc">${desc}</p>
                <div class="game-benefit">🌱 现实迁移：${g.benefit}</div>
              </div>
              <button class="tactile-btn tactile-btn-primary w-full" data-action="open-game" data-val="${g.id}">
                ${ICONS.play}
                <span>进入静心练习</span>
              </button>
            </article>
          `;
        }).join('')}
      </section>
    `;
  }

  function renderAssessmentTab() {
    const a = state.assess;
    const isYoung = state.ageGroup === '4-6';

    if (a.step === 'welcome') {
      return `
        <div class="montessori-tile panel">
          <div style="display:flex;gap:16px;align-items:flex-start;margin-bottom:20px;">
            <div class="game-icon-well well-visual" style="width:54px;height:54px;color:var(--primary);">${ICONS.compass}</div>
            <div>
              <h2 class="section-heading">${state.ageGroup}岁分龄专注力科学微测舱</h2>
              <p class="section-sub">
                区别于枯燥量表，我们将通过 <strong>3个1分钟儿童互动微测</strong>（视觉搜索 + 大脑刹车拦截 + 空间记忆跨度）结合 <strong>6道家庭习惯勾选</strong>，区分“能力发展短板”与“外部环境干扰”。
              </p>
            </div>
          </div>

          <div class="grid-3 mb-4">
            <div class="soft-box">
              <strong style="font-size:0.95rem;">① 视觉寻踪微测</strong>
              <p style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;">检测眼动扫描速度与防漏看稳定度</p>
            </div>
            <div class="soft-box">
              <strong style="font-size:0.95rem;">② 信号拦截微测</strong>
              <p style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;">检测冲动控制力与抢答误报率</p>
            </div>
            <div class="soft-box">
              <strong style="font-size:0.95rem;">③ 萤火虫记忆微测</strong>
              <p style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;">检测瞬时空间工作记忆容量</p>
            </div>
          </div>

          <button class="tactile-btn tactile-btn-primary" data-action="assess-start">
            ${ICONS.play}
            <span>开始约 3 分钟分龄科学测评</span>
          </button>
        </div>
      `;
    }

    if (a.step === 'test1_visual') {
      return `
        <div class="montessori-tile panel text-center" style="max-width:520px;margin:0 auto;">
          <span class="cat-badge cat-visual">测评第 1 / 4 步 · 视觉搜索微测</span>
          <h3 class="section-heading mt-3">请让孩子按 1 → 9 顺序依次点亮数字（当前找：<span style="color:var(--primary);">${a.t1Target}</span>）</h3>
          <div class="schulte-grid mt-4" style="grid-template-columns:repeat(3,1fr);max-width:300px;">
            ${a.t1Cells.map((c, idx) => `
              <button class="schulte-cell ${c.done ? 'done' : ''}" style="font-size:1.5rem;" data-action="assess-t1" data-val="${idx}">
                ${c.n}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (a.step === 'test2_gonogo') {
      return `
        <div class="montessori-tile panel text-center" style="max-width:520px;margin:0 auto;">
          <span class="cat-badge cat-inhibition">测评第 2 / 4 步 · 冲动刹车微测 (${a.t2Idx}/8)</span>
          <h3 class="section-heading mt-3" style="font-size:1.05rem;">看见 🐰 小兔立即点击，看见 🐻 冬眠熊千万忍住别点！</h3>
          <div class="flex-center mt-4" style="height:200px;">
            ${a.t2Stim ? `
              <button data-action="assess-t2" style="width:200px;height:180px;border-radius:26px;border:2px solid ${a.t2Stim.isGo ? '#4f7d63' : '#d98273'};background:${a.t2Stim.isGo ? '#e6f2eb' : '#f9e6e2'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;">
                <span style="font-size:3.2rem;">${a.t2Stim.icon}</span>
                <span style="font-size:0.84rem;font-weight:700;color:var(--ink);">${a.t2Stim.label}</span>
              </button>
            ` : `<span style="color:var(--ink-subtle);font-size:0.9rem;">准备下一个信号...</span>`}
          </div>
        </div>
      `;
    }

    if (a.step === 'test3_memory') {
      return `
        <div class="montessori-tile panel text-center" style="max-width:520px;margin:0 auto;">
          <span class="cat-badge cat-memory">测评第 3 / 4 步 · 空间工作记忆 (${a.t3Round}/2)</span>
          <h3 class="section-heading mt-3" style="font-size:1.05rem;">
            ${a.t3Locked ? '请看准萤火虫亮起的顺序...' : '请按刚才亮起的顺序依次点击还原！'}
          </h3>
          <div class="corsi-grid mt-4" style="grid-template-columns:repeat(3,1fr);max-width:290px;">
            ${Array.from({ length: 9 }).map((_, idx) => `
              <button class="corsi-cell ${a.t3Flash === idx ? 'lit' : ''}" ${a.t3Locked ? 'disabled' : ''} data-action="assess-t3" data-val="${idx}">
                ${a.t3Flash === idx ? '✨' : ''}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (a.step === 'survey') {
      return `
        <div class="montessori-tile panel">
          <span class="cat-badge cat-visual">测评最后一步 · 家长日常观察勾选 (6题)</span>
          <h3 class="section-heading mt-2">结合真实生活情境，帮孩子生成更客观的诊断处方</h3>
          <div style="display:flex;flex-direction:column;gap:14px;margin:18px 0 22px;">
            ${PARENT_SURVEY_QUESTIONS.map((item, idx) => `
              <div class="soft-box">
                <div style="font-size:0.9rem;font-weight:700;margin-bottom:10px;">${idx + 1}. ${item.q}</div>
                <div class="flex-wrap-gap">
                  ${item.options.map((opt) => `
                    <button class="option-chip ${a.surveyAns[item.id] === opt.score ? 'active-green' : ''}"
                      data-action="assess-survey" data-qid="${item.id}" data-score="${opt.score}">
                      ${opt.label}
                    </button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
          <button class="tactile-btn tactile-btn-primary w-full" data-action="assess-finish">
            生成四维专注力科学报告并保存档案
          </button>
        </div>
      `;
    }

    // Report View
    const r = state.latestReport;
    if (!r) return '';
    return `
      <div class="montessori-tile panel">
        <div class="flex-between" style="border-bottom:1px solid var(--outline-soft);padding-bottom:16px;margin-bottom:22px;">
          <div>
            <div class="flex-wrap-gap" style="align-items:center;">
              <span class="cat-badge cat-visual">${r.ageGroup}岁常模对标报告</span>
              <span style="font-size:0.78rem;color:var(--ink-subtle);">测于 ${new Date(r.createdAt).toLocaleDateString()}</span>
            </div>
            <h2 class="section-heading mt-2">倾向特征：${r.profileType}</h2>
          </div>
          <button class="tactile-btn tactile-btn-soft" style="min-height:38px;font-size:0.82rem;" data-action="assess-start">
            ↻ 重新测评更新档案
          </button>
        </div>

        <div class="grid-2" style="align-items:center;">
          ${renderRadarSVG(r.scores, r.ageGroup)}
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="soft-box">
              <div style="font-weight:700;font-size:0.92rem;color:var(--primary);margin-bottom:6px;">✨ 温和科学解读（不制造焦虑）</div>
              <p style="font-size:0.88rem;color:var(--ink-muted);line-height:1.65;">${r.gentleAdvice}</p>
            </div>
            <div class="soft-box" style="background:#f2f8f4;border-color:#cde0d4;">
              <div style="font-weight:700;font-size:0.92rem;color:var(--on-primary-fixed-variant);margin-bottom:10px;">🎯 专属定制微训练处方（每日10~15分钟）</div>
              <div class="flex-wrap-gap">
                ${(r.recommendedGames || ['schulte', 'gonogo', 'auditory']).map((gid) => {
                  const g = GAMES_CATALOG.find((x) => x.id === gid);
                  if (!g) return '';
                  return `
                    <button class="option-chip" style="border-color:#b7d3c2;color:var(--primary);" data-action="open-game" data-val="${g.id}">
                      ${g.icon} 去练《${g.title}》 →
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderPomodoroTab() {
    const p = state.pomo;
    const task = OFFLINE_TASKS.find((t) => t.id === p.taskId) || OFFLINE_TASKS[0];
    const totalSec = p.durationMin * 60;
    const fraction = totalSec > 0 ? p.remainingSec / totalSec : 0;
    const mm = String(Math.floor(p.remainingSec / 60)).padStart(2, '0');
    const ss = String(p.remainingSec % 60).padStart(2, '0');

    return `
      <div class="pomodoro-grid">
        <div class="montessori-tile panel flex-center" style="flex-direction:column;gap:20px;">
          <div class="text-center">
            <span class="cat-badge cat-visual">看见时间的流逝 · Time Timer 线下任务护航</span>
            <h2 class="section-heading mt-2">当前专注：${task.icon} ${task.name}</h2>
          </div>

          <div style="position:relative;">
            <svg viewBox="0 0 260 260" style="width:270px;height:270px;">
              <circle cx="130" cy="130" r="114" fill="#f6f4ec" stroke="#e2ddd0" stroke-width="2"/>
              <circle cx="130" cy="130" r="104" fill="#eae8e0"/>
              ${Array.from({ length: 12 }).map((_, i) => {
                const ang = (i * 30 * Math.PI) / 180 - Math.PI / 2;
                const x1 = 130 + 106 * Math.cos(ang), y1 = 130 + 106 * Math.sin(ang);
                const x2 = 130 + 112 * Math.cos(ang), y2 = 130 + 112 * Math.sin(ang);
                return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b2aea2" stroke-width="2"/>`;
              }).join('')}
              <path d="${getSectorPath(fraction)}" fill="#4f7d63" fill-opacity="0.86"/>
              <circle cx="130" cy="130" r="32" fill="#fffdf8" stroke="#e2ddd0" stroke-width="2"/>
            </svg>
            <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;">
              <span style="font-family:monospace;font-size:1rem;font-weight:700;color:var(--ink);">${mm}:${ss}</span>
            </div>
          </div>

          ${p.completedBanner ? `
            <div class="soft-box text-center w-full" style="background:#edf6f0;border-color:#b8d9c5;color:#274a37;font-size:0.88rem;font-weight:600;">
              🌱 太棒啦！安安静静完成了 ${p.durationMin} 分钟【${task.name}】，成功浇灌一棵静心小树苗！
            </div>
          ` : ''}

          <div class="flex-center w-full" style="max-width:320px;">
            <button class="tactile-btn ${p.isRunning ? 'tactile-btn-warm' : 'tactile-btn-primary'}" style="flex:1;" data-action="pomo-toggle">
              ${p.isRunning ? '暂停计时' : '开始安静专注'}
            </button>
            <button class="tactile-btn tactile-btn-soft" data-action="pomo-reset">重置</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="montessori-tile panel">
            <h3 style="font-size:1rem;font-weight:700;margin-bottom:12px;">1. 选择线下专注事项</h3>
            <div class="grid-2" style="gap:10px;margin-bottom:18px;">
              ${OFFLINE_TASKS.map((t) => `
                <button class="option-chip ${p.taskId === t.id ? 'active-green' : ''}" style="text-align:left;padding:11px 12px;display:flex;align-items:center;gap:8px;"
                  ${p.isRunning ? 'disabled' : ''} data-action="pomo-task" data-val="${t.id}">
                  <span style="font-size:1.15rem;">${t.icon}</span>
                  <span>${t.name}</span>
                </button>
              `).join('')}
            </div>

            <h3 style="font-size:1rem;font-weight:700;margin-bottom:10px;">2. 设定适合儿童的时长</h3>
            <div class="grid-4" style="gap:8px;margin-bottom:12px;">
              ${[10, 15, 20, 25].map((m) => `
                <button class="option-chip ${p.durationMin === m ? 'active-blue' : ''}" ${p.isRunning ? 'disabled' : ''} data-action="pomo-dur" data-val="${m}">
                  ${m}分钟
                </button>
              `).join('')}
            </div>
            <p style="font-size:0.78rem;color:var(--ink-subtle);line-height:1.55;">
              💡 科学建议：4-6岁建议每次10~15分钟；7-9岁建议15~25分钟。计时开始后请把屏幕斜放一旁，不碰鼠标键盘。
            </p>
          </div>

          <div class="montessori-tile panel">
            <div class="flex-between mb-3">
              <h3 style="font-size:1rem;font-weight:700;">🌲 静心小树林</h3>
              <span style="font-size:0.8rem;font-weight:700;color:var(--primary);">已种下 ${state.pomodoroLogs.length} 棵</span>
            </div>
            ${state.pomodoroLogs.length === 0 ? `
              <p style="font-size:0.82rem;color:var(--ink-subtle);">每完成一次线下专注任务，这里都会长出一棵静心小树苗哦 🌱</p>
            ` : `
              <div class="flex-wrap-gap">
                ${state.pomodoroLogs.slice(0, 18).map((log) => `
                  <span style="padding:5px 10px;border-radius:10px;background:#eef5f0;color:#2f5742;font-size:0.78rem;font-weight:600;" title="${esc(log.taskName)} ${log.minutes}分钟">
                    🌲 ${log.minutes}m
                  </span>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }

  function renderArchiveTab() {
    const daySet = new Set();
    state.gameLogs.forEach((g) => daySet.add(new Date(g.createdAt).toDateString()));
    state.pomodoroLogs.forEach((p) => daySet.add(new Date(p.completedAt).toDateString()));
    const totalOfflineMin = state.pomodoroLogs.reduce((a, b) => a + (b.minutes || 0), 0);
    const checkedCount = Object.values(state.checklist).filter(Boolean).length;
    const recent = state.gameLogs.slice(0, 10).reverse();

    const bestByGame = {};
    GAMES_CATALOG.forEach((g) => {
      const list = state.gameLogs.filter((l) => l.gameId === g.id);
      if (list.length) bestByGame[g.id] = { best: Math.max(...list.map((x) => x.score)), count: list.length };
    });

    // 7-Day Focus Leaf Calendar
    const weekNames = ['日', '一', '二', '三', '四', '五', '六'];
    const last7Days = [];
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date();
      d.setDate(d.getDate() - offset);
      const dStr = d.toDateString();
      const count =
        state.gameLogs.filter((g) => new Date(g.createdAt).toDateString() === dStr).length +
        state.pomodoroLogs.filter((p) => new Date(p.completedAt).toDateString() === dStr).length;
      last7Days.push({
        label: offset === 0 ? '今天' : `周${weekNames[d.getDay()]}`,
        dayNum: `${d.getMonth() + 1}/${d.getDate()}`,
        count,
        isToday: offset === 0,
        leaf: count >= 3 ? '🌳' : count === 2 ? '🌿' : count === 1 ? '🌱' : '·'
      });
    }

    // 4-Dimension Live Capability Snapshot from Actual Logs
    const dimDefs = [
      { key: 'visual', name: '视觉搜索与防粗心', color: '#4f7d63' },
      { key: 'inhibition', name: '抑制控制与大脑刹车', color: '#d98b52' },
      { key: 'memory', name: '视听工作记忆', color: '#4d7ba3' },
      { key: 'sustained', name: '持续注意与追踪', color: '#736596' }
    ].map((dim) => {
      const list = state.gameLogs.filter((l) => l.category === dim.key);
      const avg = list.length ? Math.round(list.reduce((s, x) => s + x.score, 0) / list.length) : 0;
      const best = list.length ? Math.max(...list.map((x) => x.score)) : 0;
      return { ...dim, count: list.length, avg, best };
    });

    return `
      <div class="grid-4 mb-4">
        <div class="montessori-tile stat-card">
          <div class="stat-label">累计坚持打卡</div>
          <div class="stat-value" style="color:var(--ink);">${daySet.size} 天</div>
        </div>
        <div class="montessori-tile stat-card">
          <div class="stat-label">认知微训练完成</div>
          <div class="stat-value" style="color:var(--primary);">${state.gameLogs.length} 次</div>
        </div>
        <div class="montessori-tile stat-card">
          <div class="stat-label">线下书桌专注总计</div>
          <div class="stat-value" style="color:var(--secondary);">${totalOfflineMin} 分钟</div>
        </div>
        <div class="montessori-tile stat-card">
          <div class="stat-label">家庭环境践行项</div>
          <div class="stat-value" style="color:var(--tertiary-container);">${checkedCount} / ${HOME_CHECKLIST_ITEMS.length}</div>
        </div>
      </div>

      <!-- 7-Day Focus Leaf Calendar + 4-Dimension Live Snapshot -->
      <div class="grid-2 mb-4">
        <div class="montessori-tile panel">
          <div class="flex-between mb-3">
            <h3 style="font-size:1.05rem;font-weight:700;">🌿 近 7 日静心成长叶历</h3>
            <span style="font-size:0.75rem;color:var(--ink-subtle);">🌱1次 · 🌿2次 · 🌳3次+</span>
          </div>
          <div class="leaf-calendar">
            ${last7Days.map((d) => `
              <div class="leaf-day ${d.count > 0 ? 'has-activity' : ''} ${d.isToday ? 'is-today' : ''}">
                <span style="font-size:0.72rem;font-weight:700;color:var(--ink-muted);">${d.label}</span>
                <span style="font-size:1.35rem;line-height:1.3;">${d.leaf}</span>
                <span style="font-size:0.68rem;color:var(--ink-subtle);">${d.count > 0 ? `${d.count}次` : d.dayNum}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="montessori-tile panel">
          <div class="flex-between mb-3">
            <h3 style="font-size:1.05rem;font-weight:700;">🧭 四维认知实练快照</h3>
            <span style="font-size:0.75rem;color:var(--ink-subtle);">按历史训练自动汇总</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${dimDefs.map((d) => `
              <div class="dim-bar-row">
                <div class="flex-between" style="font-size:0.8rem;">
                  <strong style="color:var(--ink);">${d.name}</strong>
                  <span style="color:var(--ink-muted);">${d.count > 0 ? `均分 ${d.avg} · 最高 ${d.best} (${d.count}次)` : '待首次练习'}</span>
                </div>
                <div class="dim-bar-track">
                  <div class="dim-bar-fill" style="width:${d.avg}%;background:${d.color};"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="grid-2 mb-4">
        <div class="montessori-tile panel">
          <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:12px;">📈 最近认知训练表现稳定趋势</h3>
          ${renderTrendSVG(recent)}
          ${state.gameLogs.length > 0 ? `
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:16px;">
              ${state.gameLogs.slice(0, 4).map((log) => {
                const gInfo = GAMES_CATALOG.find((x) => x.id === log.gameId) || { icon: '✨' };
                return `
                  <div class="log-feed-item">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span style="font-size:1.1rem;">${gInfo.icon}</span>
                      <div>
                        <strong>${esc(log.gameTitle)}</strong>
                        <span style="font-size:0.72rem;color:var(--ink-subtle);margin-left:6px;">${log.ageGroup}岁</span>
                      </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span style="color:var(--primary);font-weight:700;">${log.score}分</span>
                      <span style="color:var(--ink-subtle);font-size:0.74rem;">准确${log.accuracy}%</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
        </div>
        <div class="montessori-tile panel">
          <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:12px;">🏆 八大实证训练历史最高纪录</h3>
          <div class="grid-2" style="gap:10px;">
            ${GAMES_CATALOG.map((g) => {
              const rec = bestByGame[g.id];
              return `
                <div class="soft-box flex-between" style="padding:10px 12px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-size:1.25rem;">${g.icon}</span>
                    <div>
                      <div style="font-size:0.8rem;font-weight:700;">${g.title}</div>
                      <div style="font-size:0.72rem;color:var(--ink-subtle);">${rec ? `已练 ${rec.count} 次` : '尚未体验'}</div>
                    </div>
                  </div>
                  <strong style="color:var(--primary);font-size:0.88rem;">${rec ? `${rec.best}分` : '--'}</strong>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="montessori-tile panel">
        <span class="cat-badge cat-inhibition">70%的专注力在屏幕之外 · 家长行动锦囊</span>
        <h3 class="section-heading mt-2">《家庭“去破坏化”专注环境每日/每周自查表》</h3>
        <p class="section-sub mb-4">勾选您本周已在家庭中做到的项目（自动保存），很多时候减少干扰比额外训练更有效：</p>

        <div class="grid-2" style="gap:14px;">
          ${HOME_CHECKLIST_ITEMS.map((item) => {
            const checked = !!state.checklist[item.id];
            return `
              <button class="checklist-item ${checked ? 'checked' : ''}" data-action="toggle-check" data-val="${item.id}">
                <span style="color:var(--primary);margin-top:2px;flex-shrink:0;">
                  ${checked ? ICONS.checkSquare : ICONS.square}
                </span>
                <div>
                  <div style="font-weight:700;font-size:0.92rem;color:var(--ink);">${item.title}</div>
                  <p style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;line-height:1.5;">${item.desc}</p>
                  <p style="font-size:0.75rem;color:var(--secondary);margin-top:5px;">🧠 脑科学原理：${item.science}</p>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderGameModal() {
    const gm = state.gameModal;
    if (!gm) return '';
    const isYoung = state.ageGroup === '4-6';
    const g = gm.game;

    let bodyHtml = '';

    if (gm.phase === 'intro') {
      bodyHtml = `
        <div class="soft-box" style="background:var(--surface-lowest);margin-bottom:20px;">
          <div style="font-weight:700;font-size:0.9rem;color:var(--primary);margin-bottom:8px;">🎯 训练原理与目标</div>
          <p style="font-size:0.88rem;color:var(--ink-muted);line-height:1.65;">
            ${isYoung ? g.desc4to6 : g.desc7to9}。${g.benefit}。
          </p>

          ${g.id === 'schulte' ? `
            <div class="mt-4">
              <div style="font-size:0.78rem;color:var(--ink-subtle);margin-bottom:8px;">选择方格趣味样式：</div>
              <div class="flex-wrap-gap">
                <button class="option-chip ${gm.schulteVariant === 'animal' ? 'active-green' : ''}" data-action="gm-schulte-var" data-val="animal">🐣 萌宠数字引导 (适合低龄)</button>
                <button class="option-chip ${gm.schulteVariant === 'number' ? 'active-green' : ''}" data-action="gm-schulte-var" data-val="number">🔢 纯净经典数字</button>
                ${!isYoung ? `<button class="option-chip ${gm.schulteVariant === 'oddEven' ? 'active-green' : ''}" data-action="gm-schulte-var" data-val="oddEven">⚡ 先奇后偶跳点挑战</button>` : ''}
              </div>
            </div>
          ` : ''}

          ${g.id === 'auditory' ? `
            <div class="mt-4">
              <div style="font-size:0.78rem;color:var(--ink-subtle);margin-bottom:8px;">选择听觉训练子玩法：</div>
              <div class="flex-wrap-gap">
                <button class="option-chip ${gm.audioMode === 'command' ? 'active-blue' : ''}" data-action="gm-audio-mode" data-val="command">🎒 多步课堂语音指令执行</button>
                <button class="option-chip ${gm.audioMode === 'digits' ? 'active-blue' : ''}" data-action="gm-audio-mode" data-val="digits">🔢 听觉数字${isYoung ? '顺背' : '倒背'}报数</button>
              </div>
            </div>
          ` : ''}

          <div class="mt-4">
            <div style="font-size:0.78rem;color:var(--ink-subtle);margin-bottom:8px;">阶梯难度档位：</div>
            <div class="flex-wrap-gap">
              <button class="option-chip ${gm.difficulty === 1 ? 'active-green' : ''}" data-action="gm-diff" data-val="1">🌱 舒适起步档</button>
              <button class="option-chip ${gm.difficulty === 2 ? 'active-warm' : ''}" data-action="gm-diff" data-val="2">🌳 进阶挑战档 ${g.id === 'corsi' && !isYoung ? '(倒序记忆)' : ''}</button>
            </div>
          </div>
        </div>

        <button class="tactile-btn tactile-btn-primary w-full" data-action="gm-start">
          ${ICONS.play}
          <span>深呼吸静下心，开始练习</span>
        </button>
      `;
    } else if (gm.phase === 'playing') {
      if (g.id === 'schulte') {
        const cols = Math.sqrt(gm.gridItems.length);
        const totalItems = gm.expectedSequence.length;
        const doneItems = gm.nextExpectedIdx;
        const progPct = Math.round((doneItems / Math.max(1, totalItems)) * 100);
        let paceText = '节奏平稳';
        if (gm.tapTimestamps.length >= 3) {
          const lastGap = (gm.tapTimestamps[gm.tapTimestamps.length - 1] - gm.tapTimestamps[gm.tapTimestamps.length - 2]) / 1000;
          if (lastGap > 3.2) paceText = '放慢呼吸';
        }
        bodyHtml = `
          <div class="schulte-hud">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:0.82rem;color:var(--ink-muted);font-weight:600;">当前寻找</span>
              <span class="schulte-target-badge">${gm.expectedSequence[gm.nextExpectedIdx]}</span>
              ${gm.schulteVariant === 'oddEven' ? `<span style="font-size:0.72rem;color:var(--tertiary);font-weight:700;">先奇后偶</span>` : ''}
            </div>

            <div style="display:flex;flex-direction:column;gap:5px;">
              <div class="flex-between" style="font-size:0.76rem;color:var(--ink-muted);">
                <span>完成进度</span>
                <strong style="color:var(--primary);">${doneItems} / ${totalItems}</strong>
              </div>
              <div class="progress-track" style="width:100%;height:9px;">
                <div class="progress-fill" style="width:${progPct}%;"></div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;">
              <span id="game-timer-val" style="font-family:monospace;font-size:1.05rem;font-weight:700;color:var(--secondary);">${gm.elapsedSec}s</span>
              <span class="cat-badge cat-visual" style="font-size:0.7rem;">${paceText}</span>
            </div>
          </div>

          <div class="schulte-stage-wrap">
            ${gm.schulteCenterDot ? `<div class="schulte-center-dot" title="中心余光锚点"></div>` : ''}
            <div class="schulte-grid" style="grid-template-columns:repeat(${cols},minmax(0,1fr));">
              ${gm.gridItems.map((item, idx) => `
                <button class="schulte-cell ${item.done ? 'done' : ''} ${gm.schulteWrongIdx === idx ? 'wrong-shake' : ''}" style="font-size:${isYoung ? '1.35rem' : (cols >= 5 ? '1.05rem' : '1.25rem')};" data-action="gm-schulte-tap" data-val="${idx}">
                  ${item.done ? `<span class="schulte-cell-check">✓</span>` : ''}
                  <span>${item.label}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="flex-between mt-4" style="padding-top:12px;border-top:1px solid var(--outline-soft);">
            <span style="font-size:0.78rem;color:var(--ink-muted);">
              💡 ${gm.schulteCenterDot ? '视线轻放在中心圆点，用余光扫视周围数字，不要着急哦' : '保持目光平稳移动，按顺序依次点亮每一个小方块'}
            </span>
            <button class="option-chip" data-action="gm-start">↻ 重新开始</button>
          </div>
        `;
      } else if (g.id === 'cancellation') {
        bodyHtml = `
          <div class="soft-box flex-between mb-4" style="background:var(--surface-lowest);padding:12px 16px;">
            <div class="flex-center" style="gap:8px;">
              <span style="font-size:0.88rem;">请找出所有的：</span>
              ${gm.cancelTargets.map((t) => `<span style="padding:3px 12px;border-radius:10px;background:#e6efea;font-size:1.25rem;font-weight:700;">${t}</span>`).join('')}
            </div>
            <span id="game-timer-val" style="font-family:monospace;font-weight:700;color:var(--secondary);">${gm.elapsedSec}s</span>
          </div>
          <div class="cancel-grid mb-4" style="grid-template-columns:repeat(${isYoung ? 5 : 6},minmax(0,1fr));max-width:${isYoung ? '420px' : '480px'};">
            ${gm.cancelCells.map((cell, idx) => `
              <button class="cancel-cell ${cell.selected ? 'selected' : ''}" data-action="gm-cancel-tap" data-val="${idx}">
                ${cell.sym}
              </button>
            `).join('')}
          </div>
          <button class="tactile-btn tactile-btn-primary w-full" data-action="gm-cancel-submit">我按行检查找完啦，提交核对</button>
        `;
      } else if (g.id === 'gonogo') {
        const st = gm.currentStimulus;
        bodyHtml = `
          <div class="text-center">
            <p style="font-size:0.82rem;color:var(--ink-subtle);margin-bottom:18px;">
              信号进度：${gm.trialIndex} / ${gm.totalTrials} · 看见绿色通行请轻点，看见红色冬眠/禁行请忍住双手！
            </p>
            <div class="flex-center" style="height:220px;">
              ${st ? `
                <button data-action="gm-gonogo-tap" style="width:230px;height:205px;border-radius:28px;border:2px solid ${st.isGo ? '#4f7d63' : '#d98273'};background:${st.isGo ? '#e6f2eb' : '#f9e6e2'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px;">
                  <span style="font-size:3.6rem;">${st.icon}</span>
                  <span style="font-size:0.88rem;font-weight:700;color:var(--ink);">${st.text}</span>
                  ${st.feedback === 'ok' ? `<span style="font-size:0.78rem;color:var(--primary);font-weight:700;">✓ 通行及时</span>` : ''}
                  ${st.feedback === 'oops' ? `<span style="font-size:0.78rem;color:var(--gentle-warn-text);font-weight:700;">哎呀，红灯要踩刹车哦</span>` : ''}
                </button>
              ` : `
                <div style="width:230px;height:205px;border-radius:28px;border:2px dashed var(--outline);display:flex;align-items:center;justify-content:center;color:var(--ink-subtle);font-size:0.88rem;">
                  静心注视中央...
                </div>
              `}
            </div>
          </div>
        `;
      } else if (g.id === 'stroop' && gm.currentStimulus) {
        const st = gm.currentStimulus;
        bodyHtml = `
          <div class="text-center">
            <p style="font-size:0.82rem;color:var(--ink-subtle);margin-bottom:16px;">
              第 ${gm.trialIndex} / ${gm.totalTrials} 题 · ${st.mode === 'fruit' ? '别被奇怪的底色骗啦，选出它在大自然里的真实颜色！' : '请选出【字体墨水的颜色】，不要被汉字的意思带跑偏哦！'}
            </p>
            <div class="montessori-tile" style="max-width:340px;margin:0 auto 22px;padding:34px 20px;">
              ${st.mode === 'fruit' ? `
                <div style="width:112px;height:112px;border-radius:26px;margin:0 auto 12px;background:${st.fakeHex};display:flex;align-items:center;justify-content:center;font-size:3.6rem;">
                  ${st.fruit.icon}
                </div>
                <p style="font-size:0.88rem;font-weight:600;color:var(--ink-muted);">${st.fruit.shapeHint}</p>
              ` : `
                <div style="font-size:4.5rem;font-weight:900;color:${st.inkHex};user-select:none;line-height:1.1;">${st.wordText}</div>
                <p style="font-size:0.78rem;color:var(--ink-subtle);margin-top:10px;">请选择上方汉字所涂的墨水颜色</p>
              `}
            </div>
            <div class="grid-4" style="max-width:440px;margin:0 auto;gap:10px;">
              ${STROOP_COLORS.map((c) => `
                <button class="tactile-btn tactile-btn-soft" data-action="gm-stroop-ans" data-val="${c.key}">
                  <span style="width:16px;height:16px;border-radius:50%;background:${c.hex};display:inline-block;"></span>
                  <span>${c.name}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `;
      } else if (g.id === 'corsi') {
        bodyHtml = `
          <div class="soft-box flex-between mb-4" style="background:var(--surface-lowest);padding:12px 16px;font-size:0.86rem;">
            <span>第 ${gm.corsiRound} / 4 轮</span>
            <strong style="color:var(--secondary);">
              ${gm.corsiLocked ? '👀 请记住萤火虫亮起的位置...' : (gm.corsiReverse ? '👆 请【倒着顺序】还原点击！' : '👆 请【按亮起顺序】依次点击！')}
            </strong>
          </div>
          <div class="corsi-grid" style="grid-template-columns:repeat(${isYoung ? 3 : 4},1fr);">
            ${Array.from({ length: isYoung ? 9 : 16 }).map((_, idx) => `
              <button class="corsi-cell ${gm.corsiHighlight === idx ? 'lit' : ''}" ${gm.corsiLocked ? 'disabled' : ''} data-action="gm-corsi-tap" data-val="${idx}">
                ${gm.corsiHighlight === idx ? '✨' : ''}
              </button>
            `).join('')}
          </div>
        `;
      } else if (g.id === 'auditory') {
        bodyHtml = `
          <div class="soft-box flex-between mb-4" style="background:var(--surface-lowest);padding:12px 16px;">
            <span style="font-size:0.86rem;">第 ${gm.audioRound} / 3 组 · 已完成：${gm.audioPicked.length} / ${gm.audioTargets.length}</span>
            <button class="option-chip active-blue" ${gm.audioSpeaking ? 'disabled' : ''} data-action="gm-audio-replay">
              🔊 ${gm.audioSpeaking ? '正在语音播报请竖起小耳朵...' : '再听一遍语音'}
            </button>
          </div>
          <div class="grid-4" style="gap:12px;max-width:500px;margin:0 auto;">
            ${gm.audioPool.map((card) => {
              const order = gm.audioPicked.indexOf(card.id);
              return `
                <button ${gm.audioSpeaking || order !== -1 ? 'disabled' : ''} data-action="gm-audio-tap" data-val="${card.id}"
                  style="position:relative;padding:16px 8px;border-radius:18px;background:${card.bg};border:2px solid ${order !== -1 ? 'var(--primary)' : 'var(--outline-soft)'};display:flex;flex-direction:column;align-items:center;gap:6px;">
                  <span style="font-size:2rem;font-weight:700;">${card.icon}</span>
                  ${gm.audioMode === 'command' ? `<span style="font-size:0.78rem;font-weight:600;color:var(--ink-muted);">${card.label}</span>` : ''}
                  ${order !== -1 ? `<span style="position:absolute;top:6px;right:6px;width:20px;height:20px;border-radius:50%;background:var(--primary);color:#fff;font-size:0.72rem;display:flex;align-items:center;justify-content:center;">${order + 1}</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        `;
      } else if (g.id === 'mot') {
        bodyHtml = `
          <div class="soft-box flex-between mb-4" style="background:var(--surface-lowest);padding:12px 16px;font-size:0.86rem;">
            <span>第 ${gm.motRound} / 3 轮</span>
            <strong style="color:var(--primary);">
              ${gm.motStage === 'reveal' ? '🌰 请看准哪几个树桩里藏着松果！' : gm.motStage === 'moving' ? '👀 树桩正在平缓移动，目光紧紧跟住它！' : '👆 停下啦！请点出藏有松果的树桩'}
            </strong>
          </div>
          <div class="mot-stage">
            ${gm.motStumps.map((s) => `
              <button id="mot-stump-${s.id}" class="mot-stump ${s.picked ? (s.hasNut ? 'hit' : 'miss') : ''}"
                style="left:${s.x}%;top:${s.y}%;" data-action="gm-mot-tap" data-val="${s.id}">
                <span style="font-size:1.75rem;">${(gm.motStage === 'reveal' && s.hasNut) || (s.picked && s.hasNut) ? '🌰' : '🪵'}</span>
                <span style="font-size:0.65rem;color:#6e6559;">魔法树桩</span>
              </button>
            `).join('')}
          </div>
        `;
      } else if (g.id === 'cpt') {
        const st = gm.currentStimulus;
        bodyHtml = `
          <div class="text-center">
            <div class="soft-box mb-4" style="background:var(--surface-lowest);font-size:0.84rem;">
              守望进度：${gm.trialIndex} / ${gm.totalTrials} ·
              ${isYoung
                ? '耐心等待，只有看见 <strong style="color:#c88b26;">⭐ 小星星</strong> 出现时才点击下方按钮！'
                : '高阶守望：只有当 <strong style="color:var(--secondary);">🌙 月亮后面紧跟着出现 ⭐ 星星</strong> 时才点击！'}
            </div>
            <div class="cpt-sky mb-4">
              ${st ? `
                <span style="font-size:3.6rem;">${st.sym}</span>
                ${st.feedback === 'ok' ? `<span style="font-size:0.76rem;color:#9fe0b8;margin-top:6px;">✓ 精准捕捉</span>` : ''}
                ${st.feedback === 'oops' ? `<span style="font-size:0.76rem;color:#f5b0a6;margin-top:6px;">还没到信号哦</span>` : ''}
              ` : `<span style="font-size:0.8rem;color:#9eb0c7;">夜空静谧...</span>`}
            </div>
            <button class="tactile-btn tactile-btn-secondary" style="padding:14px 36px;font-size:1rem;" data-action="gm-cpt-tap">
              ✨ 发现目标星空信号！
            </button>
          </div>
        `;
      }
    } else if (gm.phase === 'result' && gm.resultSummary) {
      const res = gm.resultSummary;
      bodyHtml = `
        <div class="text-center">
          <div style="width:66px;height:66px;border-radius:50%;background:#e4f1ea;color:var(--primary);display:flex;align-items:center;justify-content:center;margin:0 auto 12px;">
            ${ICONS.award}
          </div>
          <h4 class="section-heading">本轮静心练习已完成</h4>
          <p class="section-sub mb-4">训练记录已自动安全保存至成长档案</p>

          <div class="grid-2 mb-4" style="max-width:340px;margin:0 auto 18px;gap:12px;">
            <div class="soft-box" style="background:var(--surface-lowest);">
              <div class="stat-label">综合专注指数</div>
              <div class="stat-value" style="color:var(--primary);">${res.score}</div>
            </div>
            <div class="soft-box" style="background:var(--surface-lowest);">
              <div class="stat-label">执行准确率</div>
              <div class="stat-value" style="color:var(--secondary);">${res.accuracy}%</div>
            </div>
          </div>

          <div class="soft-box mb-4" style="background:var(--surface-lowest);text-align:left;font-size:0.88rem;color:var(--ink-muted);line-height:1.6;">
            <strong style="color:var(--ink);">📋 过程微诊断：</strong>${res.detailNote}
          </div>

          <div class="grid-2" style="gap:12px;">
            <button class="tactile-btn tactile-btn-soft" data-action="gm-retry">↻ 调整难度再练一次</button>
            <button class="tactile-btn tactile-btn-primary" data-action="gm-close">完成并返回训练营</button>
          </div>
        </div>
      `;
    }

    const isSchultePlaying = g.id === 'schulte' && gm.phase === 'playing';
    return `
      <div class="modal-backdrop" style="${gm.fullscreen ? 'padding:0;' : ''}">
        <div class="modal-card ${isSchultePlaying ? 'modal-card-immersive' : ''} ${gm.fullscreen ? 'fullscreen-mode' : ''}">
          <div class="modal-header">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:2rem;">${g.icon}</span>
              <div>
                <h3 style="font-family:var(--font-display);font-size:1.18rem;font-weight:700;">${g.title}</h3>
                <p style="font-size:0.76rem;color:var(--ink-subtle);">
                  ${g.categoryName} · 当前模式：${isYoung ? '4-6岁幼儿启蒙版' : '7-9岁小学进阶版'}
                </p>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${isSchultePlaying ? `
                <button class="option-chip ${gm.schulteCenterDot ? 'active-green' : ''}" data-action="gm-toggle-dot" title="开启或关闭中心余光锚点">
                  👁️ 余光锚点: ${gm.schulteCenterDot ? '开' : '关'}
                </button>
                <button class="option-chip" data-action="gm-toggle-fs" title="沉浸全屏模式">
                  ${gm.fullscreen ? '⤓ 退出全屏' : '⛶ 沉浸全屏'}
                </button>
              ` : ''}
              <button class="tactile-btn tactile-btn-soft" style="min-height:36px;padding:6px 14px;font-size:0.8rem;" data-action="gm-close">← 返回训练营</button>
            </div>
          </div>
          ${bodyHtml}
        </div>
      </div>
    `;
  }

  function renderProfileModal() {
    if (!state.showProfileModal) return '';
    return `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:480px;">
          <div class="modal-header">
            <h3 style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;">🌱 儿童档案与跨设备同步</h3>
            <button class="tactile-btn tactile-btn-soft" style="min-height:34px;padding:4px 12px;font-size:0.8rem;" data-action="close-profile">关闭</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div>
              <label style="font-size:0.8rem;font-weight:700;color:var(--ink-muted);display:block;margin-bottom:6px;">孩子昵称</label>
              <input id="nickname-input" class="text-input" type="text" maxlength="12" value="${esc(state.nickname)}" placeholder="例如：果果 / 小树苗" />
            </div>

            <div class="soft-box" style="background:var(--surface-lowest);">
              <div class="flex-between mb-3">
                <strong style="font-size:0.84rem;">☁️ 跨设备档案同步码</strong>
                <span style="font-size:0.74rem;color:var(--primary);font-weight:700;">● 本地自动保存中</span>
              </div>
              <p style="font-size:0.76rem;color:var(--ink-muted);margin-bottom:10px;">
                如需将孩子的全部测评与训练记录迁移到平板或手机，点击复制同步码，在另一台设备粘贴导入即可：
              </p>
              <button class="tactile-btn tactile-btn-secondary w-full" style="min-height:40px;font-size:0.82rem;margin-bottom:12px;" data-action="copy-sync">
                📋 复制当前成长档案同步码
              </button>
              <div style="display:flex;gap:8px;">
                <input id="import-sync-input" class="text-input" type="text" placeholder="粘贴来自其他设备的档案同步码..." style="font-size:0.8rem;" />
                <button class="tactile-btn tactile-btn-primary" style="min-height:38px;padding:6px 14px;font-size:0.8rem;flex-shrink:0;" data-action="import-sync">导入</button>
              </div>
              ${state.syncTip ? `<p style="font-size:0.78rem;color:var(--primary);margin-top:8px;font-weight:600;">${esc(state.syncTip)}</p>` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderInfoModal() {
    if (!state.infoModal) return '';
    const map = {
      eyecare: {
        title: '护眼科学说明',
        body: '静林专注采用低饱和度燕麦亚麻底色（#F6F4EC）与柔光象牙纸卡片（#FFFDF8），避免纯白蓝光刺眼；无高频闪烁特效、无弹窗红点焦虑，并内置15分钟温和护眼提醒，守护4-9岁儿童视力与前额叶健康发育。'
      },
      montessori: {
        title: '蒙氏专注力理念',
        body: '真正的专注力来自“低多巴胺环境 + 适度挑战 + 不被打断的心流”。线上每日10~15分钟的实证认知微训练，只是帮助孩子建立眼动扫描、大脑刹车与工作记忆的脚手架；70%的专注力培养依然在线下绘本阅读、积木拼搭与户外运动中完成。'
      },
      privacy: {
        title: '儿童隐私保护承诺',
        body: '本平台无需注册账号、不收集手机号或任何个人敏感信息，不接入第三方广告与追踪脚本。孩子的昵称、测评报告与训练记录全部保存在您自己的设备本地，并可通过加密同步码自主跨设备迁移。'
      }
    };
    const info = map[state.infoModal];
    return `
      <div class="modal-backdrop">
        <div class="modal-card" style="max-width:460px;">
          <div class="modal-header">
            <h3 style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;">🌿 ${info.title}</h3>
            <button class="tactile-btn tactile-btn-soft" style="min-height:34px;padding:4px 12px;font-size:0.8rem;" data-action="close-info">知道了</button>
          </div>
          <p style="font-size:0.9rem;color:var(--ink-muted);line-height:1.75;">${info.body}</p>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="container footer-inner">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="color:var(--primary);display:inline-flex;">${ICONS.eye}</span>
            <span>© 2026 静林专注 · 护眼模式已开启 · 建议每日线上微训练不超过15分钟，多进行线下蒙氏实物专注活动</span>
          </div>
          <div class="footer-links">
            <button class="footer-link" data-action="open-info" data-val="eyecare">护眼科学说明</button>
            <button class="footer-link" data-action="open-info" data-val="montessori">蒙氏专注力理念</button>
            <button class="footer-link" data-action="open-info" data-val="privacy">隐私保护</button>
          </div>
        </div>
      </footer>
    `;
  }

  // ==========================================
  // 12. Root Render & Delegated Event Handler
  // ==========================================
  function render() {
    const root = document.getElementById('app');
    if (!root) return;
    document.body.dataset.ageTheme = state.ageGroup;

    const showEyeBanner = state.onlineUsageSec >= 15 * 60 && !state.eyeRestDismissed;
    let mainHtml = '';
    if (state.activeTab === 'training') mainHtml = renderTrainingTab();
    else if (state.activeTab === 'assessment') mainHtml = renderAssessmentTab();
    else if (state.activeTab === 'pomodoro') mainHtml = renderPomodoroTab();
    else if (state.activeTab === 'archive') mainHtml = renderArchiveTab();

    root.innerHTML = `
      ${renderHeader()}
      ${showEyeBanner ? `
        <div class="container">
          <div class="eye-rest-banner">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="color:var(--primary);display:inline-flex;">${ICONS.eye}</span>
              <span><strong>15分钟护眼休息提醒：</strong>宝贝今天线上微训练时间已经达标啦！建议远眺窗外绿树，或切换到《线下学习护航番茄钟》看绘本、运动哦。</span>
            </div>
            <button class="option-chip" data-action="dismiss-eye">知道了，准备休息</button>
          </div>
        </div>
      ` : ''}
      <main class="container main-content">
        ${mainHtml}
      </main>
      ${renderFooter()}
      ${renderGameModal()}
      ${renderProfileModal()}
      ${renderInfoModal()}
    `;
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const val = btn.dataset.val;

    switch (action) {
      case 'set-age':
        sound.playTap();
        state.ageGroup = val;
        savePersisted();
        render();
        break;
      case 'set-tab':
        sound.playTap();
        state.activeTab = val;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'set-filter':
        sound.playTap();
        state.categoryFilter = val;
        render();
        break;
      case 'toggle-mute':
        state.muted = !state.muted;
        sound.muted = state.muted;
        if (state.muted) sound.stopSpeech();
        else sound.playTap();
        render();
        break;
      case 'dismiss-eye':
        state.eyeRestDismissed = true;
        render();
        break;
      case 'open-game':
        openGame(val);
        break;
      case 'gm-close':
        closeGame();
        break;
      case 'gm-retry':
        if (state.gameModal) {
          clearGameTimers();
          state.gameModal.phase = 'intro';
          render();
        }
        break;
      case 'gm-schulte-var':
        if (state.gameModal) { state.gameModal.schulteVariant = val; render(); }
        break;
      case 'gm-toggle-dot':
        if (state.gameModal) {
          sound.playTap();
          state.gameModal.schulteCenterDot = !state.gameModal.schulteCenterDot;
          render();
        }
        break;
      case 'gm-toggle-fs':
        if (state.gameModal) {
          sound.playTap();
          state.gameModal.fullscreen = !state.gameModal.fullscreen;
          render();
        }
        break;
      case 'gm-audio-mode':
        if (state.gameModal) { state.gameModal.audioMode = val; render(); }
        break;
      case 'gm-diff':
        if (state.gameModal) { state.gameModal.difficulty = Number(val); render(); }
        break;
      case 'gm-start':
        startActiveGame();
        break;
      case 'gm-schulte-tap':
        handleSchulteTap(Number(val));
        break;
      case 'gm-cancel-tap':
        handleCancelToggle(Number(val));
        break;
      case 'gm-cancel-submit':
        submitCancellation();
        break;
      case 'gm-gonogo-tap':
        handleGoNoGoTap();
        break;
      case 'gm-stroop-ans':
        handleStroopAnswer(val);
        break;
      case 'gm-corsi-tap':
        handleCorsiTap(Number(val));
        break;
      case 'gm-audio-replay':
        replayAudioPrompt();
        break;
      case 'gm-audio-tap':
        handleAudioCardTap(val);
        break;
      case 'gm-mot-tap':
        handleMotPick(Number(val));
        break;
      case 'gm-cpt-tap':
        handleCptTap();
        break;
      case 'assess-start':
        startFullAssessment();
        break;
      case 'assess-t1':
        handleAssessT1(Number(val));
        break;
      case 'assess-t2':
        handleAssessT2Tap();
        break;
      case 'assess-t3':
        handleAssessT3Tap(Number(val));
        break;
      case 'assess-survey':
        state.assess.surveyAns[btn.dataset.qid] = Number(btn.dataset.score);
        render();
        break;
      case 'assess-finish':
        finalizeAssessment();
        break;
      case 'pomo-toggle':
        togglePomodoro();
        break;
      case 'pomo-reset':
        resetPomodoro();
        break;
      case 'pomo-task':
        if (!state.pomo.isRunning) { state.pomo.taskId = val; render(); }
        break;
      case 'pomo-dur':
        if (!state.pomo.isRunning) {
          state.pomo.durationMin = Number(val);
          state.pomo.remainingSec = Number(val) * 60;
          render();
        }
        break;
      case 'toggle-check':
        sound.playTap();
        state.checklist[val] = !state.checklist[val];
        savePersisted();
        render();
        break;
      case 'open-profile':
        state.syncTip = '';
        state.showProfileModal = true;
        render();
        break;
      case 'close-profile':
        state.showProfileModal = false;
        render();
        break;
      case 'copy-sync': {
        const code = exportSyncCode();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(() => {
            state.syncTip = '✓ 已复制档案同步码！可在平板或手机端粘贴导入。';
            render();
          }).catch(() => {
            state.syncTip = '请手动复制：' + code.slice(0, 24) + '...';
            render();
          });
        } else {
          const ta = document.createElement('textarea');
          ta.value = code;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          state.syncTip = '✓ 已复制档案同步码！可在平板或手机端粘贴导入。';
          render();
        }
        break;
      }
      case 'import-sync': {
        const inp = document.getElementById('import-sync-input');
        if (inp && inp.value.trim()) importSyncCode(inp.value.trim());
        break;
      }
      case 'open-info':
        state.infoModal = val;
        render();
        break;
      case 'close-info':
        state.infoModal = null;
        render();
        break;
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'nickname-input') {
      state.nickname = e.target.value.trim() || '小树苗';
      savePersisted();
    }
  });

  // Initial Mount
  render();
})();
