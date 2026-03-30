import { Game } from './game.js';
import { UI } from './ui.js';
import { Audio } from './audio.js';
import { Storage } from './storage.js';

// Expose Storage globally for UI reference
window._storage = Storage;

// ====== i18n TRANSLATIONS ======
const LANG = {
    es: {
        play: '⚡ ¡JUGAR!',
        challenges: '🎯 RETOS',
        store: '💎 TIENDA',
        ranking: '🏆 RANKING',
        settings: '⚙️ AJUSTES',
        record: '🏆 RÉCORD',
        streak: '🔥 RACHA',
        gems: '💎 GEMAS',
        dailyMission: '📋 MISIÓN DIARIA:',
        storeTitle: '💎 TIENDA MÍSTICA',
        themes: '🎨 TEMAS',
        chests: '📦 COFRES',
        powerups: '⚡ PODERES',
        back: '🔙 VOLVER',
        saveBack: '🔙 GUARDAR Y VOLVER',
        playerName: '👤 Nombre de Jugador',
        language: '🌐 Idioma',
        sound: '🔊 Efectos de Sonido',
        enableAudio: 'Activar Audio',
        secretCode: '🎁 Código Secreto',
        enterCode: 'Ingresa código...',
        yourName: 'TU NOMBRE...',
        eliminated: '💀 ELIMINADO',
        reachedLevel: 'LLEGASTE AL NIVEL',
        gemsEarned: 'GEMAS GANADAS',
        dontGiveUp: '¡NO TE RINDAS! Continúa desde aquí:',
        continueBtn: 'CONTINUAR (💎 50)',
        retryBtn: '🔁 ¡EMPEZAR DE CERO!',
        menuBtn: '🔙 SALIR AL MENÚ',
        classic: '🧠 CLÁSICO',
        classicTitle: 'CLÁSICO',
        classicDesc: 'Memoriza el patrón.<br>5 segundos de observación.',
        chaos: '👹 CAOS',
        chaosTitle: 'CAOS',
        chaosDesc: '¡Los bloques se agitan!<br>Concentración extrema.',
        darkness: '🌑 OSCURIDAD',
        darknessTitle: 'OSCURIDAD',
        darknessDesc: 'Solo 1 segundo de luz.<br>Después... total oscuridad.',
        infinite: '♾️ INFINITO',
        infiniteTitle: 'INFINITO',
        infiniteDesc: 'Sin límite. Solo récord.<br>Compite a nivel global.',
        reward: 'Recompensa:',
        globalRecord: '👑 RÉCORD GLOBAL',
        playMode: '▶ JUGAR',
        challengeModes: '🎯 MODOS DE RETO',
        rankingTitle: '🏆 RANKING',
        noRecords: 'Aún no hay récords.<br>¡Sé el primero!',
        notEnoughGems: '💎 No tienes suficientes gemas',
        settingsSaved: '✅ Ajustes guardados',
        codeUsed: '⚠️ Código ya usado.',
        codeInvalid: '❌ Código inválido.',
        chestOpened: '📦 Cofre Abierto:',
        added: 'añadido',
        inventory: 'En inventario:',
        buy: 'COMPRAR',
        equip: 'EQUIPAR',
        equipped: '✓ PUESTO',
        equippedBadge: 'EQUIPADO',
        openChest: 'ABRIR COFRE',
        chestCommon: '📦 COFRE COMÚN',
        chestRare: '🟣 COFRE RARO',
        chestLegendary: '🟠 COFRE LEGENDARIO',
        prep: ['¡OBSERVA!', '¡MEMORIZA!', '¡CONCENTRA!'],
        playMsg: ['¡RÓMPELAS!', '¡A JUGAR!', '¡DEMUÉSTRALO!'],
        good: ['¡BRUTAL!', '¡IMPARABLE!', '¡BESTIA!', '¡PERFECTO!'],
        bad: ['¡MALA MEMORIA!', '¡FALLASTE!'],
        rankLabels: ['INICIADO', 'APRENDIZ', 'GUERRERO', 'ÉLITE', 'MAESTRO', 'LEYENDA', '¡BEAST!'],
        level: 'NIVEL',
        lives: 'VIDAS',
        rank: 'RANGO:'
    },
    en: {
        play: '⚡ PLAY!',
        challenges: '🎯 CHALLENGES',
        store: '💎 STORE',
        ranking: '🏆 RANKING',
        settings: '⚙️ SETTINGS',
        record: '🏆 RECORD',
        streak: '🔥 STREAK',
        gems: '💎 GEMS',
        dailyMission: '📋 DAILY MISSION:',
        storeTitle: '💎 MYSTIC STORE',
        themes: '🎨 THEMES',
        chests: '📦 CHESTS',
        powerups: '⚡ POWERS',
        back: '🔙 BACK',
        saveBack: '🔙 SAVE & BACK',
        playerName: '👤 Player Name',
        language: '🌐 Language',
        sound: '🔊 Sound Effects',
        enableAudio: 'Enable Audio',
        secretCode: '🎁 Secret Code',
        enterCode: 'Enter code...',
        yourName: 'YOUR NAME...',
        eliminated: '💀 ELIMINATED',
        reachedLevel: 'REACHED LEVEL',
        gemsEarned: 'GEMS EARNED',
        dontGiveUp: "DON'T GIVE UP! Continue from here:",
        continueBtn: 'CONTINUE (💎 50)',
        retryBtn: '🔁 START OVER!',
        menuBtn: '🔙 EXIT TO MENU',
        classic: '🧠 CLASSIC',
        classicTitle: 'CLASSIC',
        classicDesc: 'Memorize the pattern.<br>5 seconds to observe.',
        chaos: '👹 CHAOS',
        chaosTitle: 'CHAOS',
        chaosDesc: 'Blocks shake!<br>Extreme focus needed.',
        darkness: '🌑 DARKNESS',
        darknessTitle: 'DARKNESS',
        darknessDesc: 'Only 1 second of light.<br>Then... total darkness.',
        infinite: '♾️ INFINITE',
        infiniteTitle: 'INFINITE',
        infiniteDesc: 'No limit. Record only.<br>Compete globally.',
        reward: 'Reward:',
        globalRecord: '👑 GLOBAL RECORD',
        playMode: '▶ PLAY',
        challengeModes: '🎯 CHALLENGE MODES',
        rankingTitle: '🏆 RANKING',
        noRecords: 'No records yet.<br>Be the first!',
        notEnoughGems: '💎 Not enough gems',
        settingsSaved: '✅ Settings saved',
        codeUsed: '⚠️ Code already used.',
        codeInvalid: '❌ Invalid code.',
        chestOpened: '📦 Chest Opened:',
        added: 'added',
        inventory: 'In inventory:',
        buy: 'BUY',
        equip: 'EQUIP',
        equipped: '✓ EQUIPPED',
        equippedBadge: 'EQUIPPED',
        openChest: 'OPEN CHEST',
        chestCommon: '📦 COMMON CHEST',
        chestRare: '🟣 RARE CHEST',
        chestLegendary: '🟠 LEGENDARY CHEST',
        prep: ['OBSERVE!', 'MEMORIZE!', 'FOCUS!'],
        playMsg: ['SMASH IT!', 'GO!', 'PROVE IT!'],
        good: ['BRUTAL!', 'UNSTOPPABLE!', 'BEAST!', 'PERFECT!'],
        bad: ['BAD MEMORY!', 'FAILED!'],
        rankLabels: ['INITIATE', 'APPRENTICE', 'WARRIOR', 'ELITE', 'MASTER', 'LEGEND', 'BEAST!'],
        level: 'LEVEL',
        lives: 'LIVES',
        rank: 'RANK:'
    }
};

function getLang() {
    return localStorage.getItem('lmx_lang') || 'es';
}

function t(key) {
    const lang = getLang();
    return (LANG[lang] && LANG[lang][key]) || LANG.es[key] || key;
}

// Expose for UI module
window._t = t;
window._getLang = getLang;

// ====== STORE DATA ======
const THEMES_DATA = [
    { id: 'skin-default', name: 'NORMAL', emoji: '⬜', desc: { es: 'El clásico de siempre.', en: 'The classic look.' }, price: 0, theme: '', skinClass: 'skin-default' },
    { id: 'skin-electric', name: '⚡ ELECTRIC', emoji: '⚡', desc: { es: 'Rayos de plasma puro.', en: 'Pure plasma rays.' }, price: 25, theme: '', skinClass: 'skin-electric' },
    { id: 'skin-ice', name: '❄️ ICE', emoji: '❄️', desc: { es: 'Cristales congelados.', en: 'Frozen crystals.' }, price: 150, theme: 'theme-ice', skinClass: 'skin-ice' },
    { id: 'skin-lava', name: '🔥 LAVA', emoji: '🔥', desc: { es: 'Magma hirviente.', en: 'Boiling magma.' }, price: 300, theme: 'theme-lava', skinClass: 'skin-lava' },
    { id: 'skin-crystal', name: '💎 CRYSTAL', emoji: '💎', desc: { es: 'Facetas de diamante.', en: 'Diamond facets.' }, price: 500, theme: '', skinClass: 'skin-crystal' },
    { id: 'skin-galaxy', name: '🌌 GALAXY', emoji: '🌌', desc: { es: 'Cosmos infinito.', en: 'Infinite cosmos.' }, price: 800, theme: 'theme-galaxy', skinClass: 'skin-void' },
    { id: 'skin-matrix', name: '💻 MATRIX', emoji: '💻', desc: { es: 'El código digital.', en: 'The digital code.' }, price: 1200, theme: 'theme-matrix', skinClass: 'skin-void' },
    { id: 'skin-slime', name: '🧬 SLIME', emoji: '🧬', desc: { es: 'Verde viscoso.', en: 'Viscous green.' }, price: 1500, theme: '', skinClass: 'skin-slime' },
    { id: 'skin-neon', name: '🌈 NEON', emoji: '🌈', desc: { es: 'Luces del futuro.', en: 'Lights of the future.' }, price: 2000, theme: 'theme-neon', skinClass: 'skin-crystal' },
    { id: 'skin-gold', name: '✨ GOLD', emoji: '✨', desc: { es: 'Riqueza infinita.', en: 'Infinite wealth.' }, price: 3000, theme: '', skinClass: 'skin-gold' },
    { id: 'skin-beast', name: '👹 BEAST', emoji: '👹', desc: { es: 'El máximo poder.', en: 'Maximum power.' }, price: 5000, theme: '', skinClass: 'skin-beast' }
];

const CHESTS_DATA = [
    { id: 'chest-common', emoji: '📦', price: 50, rarity: 'common' },
    { id: 'chest-rare', emoji: '🟣', price: 200, rarity: 'rare' },
    { id: 'chest-legendary', emoji: '🟠', price: 750, rarity: 'legendary' }
];

const POWERUP_STORE_DATA = [
    { id: 'pu-time', nameKey: '⏱️ TIME GEM', desc: { es: 'Muestra el patrón 3s extra.', en: 'Shows pattern 3s extra.' }, price: 30, puType: 'time' },
    { id: 'pu-ghost', nameKey: '👻 GHOST GEM', desc: { es: 'Replay 1 segundo.', en: 'Replay 1 second.' }, price: 50, puType: 'ghost' },
    { id: 'pu-lens', nameKey: '🔍 LENS GEM', desc: { es: 'Resalta los bloques correctos.', en: 'Highlights correct blocks.' }, price: 40, puType: 'lens' }
];

// ====== SECRET CODES (50 reward + 10 admin) ======
const SECRET_CODES = {
    // --- Legacy codes ---
    '111': () => { Storage.addGems(1000); return '💎 +1000 GEMS'; },
    'beast': () => { THEMES_DATA.forEach(s => Storage.unlockSkin(s.id)); return '🔥 ALL SKINS UNLOCKED'; },
    'lumatrix 2026': () => { Storage.unlockSkin('skin-beast'); Storage.addGems(500); return '👾 +500 💎 + BEAST SKIN'; },
    'neo': () => { Storage.addGems(200); return '🕶️ +200 GEMS'; },
    'memory patrick': () => { Storage.unlockSkin('skin-galaxy'); return '🌌 GALAXY SKIN UNLOCKED'; },

    // --- 50 REWARD CODES ---
    'lumatrix': () => { Storage.addGems(100); return '💎 +100 GEMS'; },
    'beastmode': () => { Storage.addGems(150); return '🔥 +150 GEMS'; },
    'memoryking': () => { Storage.addGems(200); return '👑 +200 GEMS'; },
    'neonpower': () => { Storage.addGems(120); return '⚡ +120 GEMS'; },
    'levelup': () => { Storage.addGems(80); return '⬆️ +80 GEMS'; },
    'brainmaster': () => { Storage.addGems(250); return '🧠 +250 GEMS'; },
    'flashmind': () => { Storage.addGems(130); return '⚡ +130 GEMS'; },
    'speedbrain': () => { Storage.addGems(110); return '💨 +110 GEMS'; },
    'ultramind': () => { Storage.addGems(300); return '🔮 +300 GEMS'; },
    'megamemory': () => { Storage.addGems(200); return '🧠 +200 GEMS'; },
    'neonbrain': () => { Storage.addGems(150); return '💡 +150 GEMS'; },
    'gamerlevel': () => { Storage.addGems(100); return '🎮 +100 GEMS'; },
    'memorypro': () => { Storage.addGems(180); return '🏆 +180 GEMS'; },
    'gemhunter': () => { Storage.addGems(350); return '💎 +350 GEMS'; },
    'lightspeed': () => { Storage.addGems(120); return '💡 +120 GEMS'; },
    'ultrachallenge': () => { Storage.addGems(200); Storage.addPowerup('time'); return '⚡ +200 💎 + TIME GEM'; },
    'mindmaster': () => { Storage.addGems(250); return '🧠 +250 GEMS'; },
    'superpattern': () => { Storage.addGems(160); return '🔷 +160 GEMS'; },
    'colormaster': () => { Storage.addGems(140); return '🎨 +140 GEMS'; },
    'matrixplayer': () => { Storage.addGems(170); return '💻 +170 GEMS'; },
    'flashplayer': () => { Storage.addGems(130); return '⚡ +130 GEMS'; },
    'gamingpower': () => { Storage.addGems(200); Storage.addPowerup('ghost'); return '👻 +200 💎 + GHOST GEM'; },
    'brainstorm': () => { Storage.addGems(220); return '🌩️ +220 GEMS'; },
    'ultimateplayer': () => { Storage.addGems(300); return '👑 +300 GEMS'; },
    'glowpattern': () => { Storage.addGems(110); return '✨ +110 GEMS'; },
    'lumagame': () => { Storage.addGems(150); return '🎮 +150 GEMS'; },
    'mindpower': () => { Storage.addGems(180); return '🧠 +180 GEMS'; },
    'speedmaster': () => { Storage.addGems(200); return '💨 +200 GEMS'; },
    'quickbrain': () => { Storage.addGems(90); return '⚡ +90 GEMS'; },
    'megapattern': () => { Storage.addGems(250); return '🔷 +250 GEMS'; },
    'hypermemory': () => { Storage.addGems(280); return '🔮 +280 GEMS'; },
    'beastplayer': () => { Storage.addGems(200); Storage.addPowerup('lens'); return '🔍 +200 💎 + LENS GEM'; },
    'patternking': () => { Storage.addGems(300); return '👑 +300 GEMS'; },
    'matrixmaster': () => { Storage.addGems(250); return '💻 +250 GEMS'; },
    'lumapower': () => { Storage.addGems(180); return '⚡ +180 GEMS'; },
    'colorgenius': () => { Storage.addGems(220); return '🎨 +220 GEMS'; },
    'patterngenius': () => { Storage.addGems(260); return '🧬 +260 GEMS'; },
    'ultraskill': () => { Storage.addGems(200); return '🏆 +200 GEMS'; },
    'skillmaster': () => { Storage.addGems(230); return '🎯 +230 GEMS'; },
    'neongame': () => { Storage.addGems(150); Storage.unlockSkin('skin-electric'); return '⚡ +150 💎 + ELECTRIC SKIN'; },
    'brainlegend': () => { Storage.addGems(400); return '🧠 +400 GEMS'; },
    'ultimatemind': () => { Storage.addGems(350); return '🔮 +350 GEMS'; },
    'lightmaster': () => { Storage.addGems(200); return '💡 +200 GEMS'; },
    'patternlegend': () => { Storage.addGems(500); return '👑 +500 GEMS'; },
    'megaskill': () => { Storage.addGems(280); return '🏆 +280 GEMS'; },
    'brainbeast': () => { Storage.addGems(300); Storage.addPowerup('time'); Storage.addPowerup('ghost'); return '🧠🔥 +300 💎 + 2 POWER-UPS'; },
    'flashlegend': () => { Storage.addGems(400); return '⚡ +400 GEMS'; },
    'neonlegend': () => { Storage.addGems(350); Storage.unlockSkin('skin-crystal'); return '💎 +350 💎 + CRYSTAL SKIN'; },
    'lumabeast': () => { Storage.addGems(500); Storage.addPowerup('time'); Storage.addPowerup('ghost'); Storage.addPowerup('lens'); return '👹 +500 💎 + 3 POWER-UPS'; },
    'gempower': () => { Storage.addGems(600); return '💎 +600 GEMS'; },

    // --- 10 ADMIN CODES (big rewards) ---
    'adminbeast': () => { Storage.addGems(10000); THEMES_DATA.forEach(s => Storage.unlockSkin(s.id)); return '👑 ADMIN: +10000 💎 + ALL SKINS'; },
    'creatorcode': () => { Storage.addGems(5000); ['time','ghost','lens'].forEach(t => { for(let i=0;i<10;i++) Storage.addPowerup(t); }); return '🛠️ CREATOR: +5000 💎 + 30 POWER-UPS'; },
    'devpower': () => { Storage.addGems(9999); return '💻 DEV: +9999 GEMS'; },
    'devgems': () => { Storage.addGems(25000); return '💎 DEV: +25000 GEMS'; },
    'beastadmin': () => { Storage.addGems(15000); THEMES_DATA.forEach(s => Storage.unlockSkin(s.id)); ['time','ghost','lens'].forEach(t => { for(let i=0;i<20;i++) Storage.addPowerup(t); }); return '👹 BEAST ADMIN: +15K 💎 + ALL + 60 PU'; },
    'lumatrixdev': () => { Storage.addGems(8000); return '🔧 DEV: +8000 GEMS'; },
    'superadmin': () => { Storage.addGems(50000); THEMES_DATA.forEach(s => Storage.unlockSkin(s.id)); ['time','ghost','lens'].forEach(t => { for(let i=0;i<50;i++) Storage.addPowerup(t); }); return '⚡ SUPER ADMIN: +50K 💎 + ALL + 150 PU'; },
    'masterdev': () => { Storage.addGems(20000); return '🏆 MASTER DEV: +20000 GEMS'; },
    'creatorgems': () => { Storage.addGems(30000); return '💎 CREATOR: +30000 GEMS'; },
    'beastcreator': () => { Storage.addGems(100000); THEMES_DATA.forEach(s => Storage.unlockSkin(s.id)); ['time','ghost','lens'].forEach(t => { for(let i=0;i<99;i++) Storage.addPowerup(t); }); return '🔥 BEAST CREATOR: +100K 💎 + TODO'; }
};

// ====== APPLY TRANSLATIONS TO STATIC HTML ======
function applyTranslations() {
    const lang = getLang();
    const tx = LANG[lang] || LANG.es;

    // Menu
    const btnPlay = document.getElementById('btn-play');
    if (btnPlay) btnPlay.textContent = tx.play;
    const btnChallenges = document.getElementById('btn-challenges');
    if (btnChallenges) btnChallenges.textContent = tx.challenges;
    const btnStore = document.getElementById('btn-store');
    if (btnStore) btnStore.textContent = tx.store;
    const btnRanking = document.getElementById('btn-ranking');
    if (btnRanking) btnRanking.textContent = tx.ranking;
    const btnSettings = document.getElementById('btn-settings');
    if (btnSettings) btnSettings.textContent = tx.settings;

    // Stats labels
    const labels = document.querySelectorAll('.stat .label');
    if (labels[0]) labels[0].textContent = tx.record;
    if (labels[1]) labels[1].textContent = tx.streak;
    if (labels[2]) labels[2].textContent = tx.gems;

    // Daily mission
    const missionLabel = document.querySelector('.daily-mission-bar span[style*="beast-yellow"]');
    if (missionLabel) missionLabel.textContent = tx.dailyMission;

    // Store
    const storeTitle = document.querySelector('.store-topbar .logo');
    if (storeTitle) storeTitle.textContent = tx.storeTitle;
    const storeTabs = document.querySelectorAll('.store-tab');
    if (storeTabs[0]) storeTabs[0].textContent = tx.themes;
    if (storeTabs[1]) storeTabs[1].textContent = tx.chests;
    if (storeTabs[2]) storeTabs[2].textContent = tx.powerups;
    const storeBack = document.getElementById('btn-store-back');
    if (storeBack) storeBack.textContent = tx.back;

    // Settings
    const settingsLabels = document.querySelectorAll('.setting-label');
    if (settingsLabels[0]) settingsLabels[0].textContent = tx.playerName;
    if (settingsLabels[1]) settingsLabels[1].textContent = tx.language;
    if (settingsLabels[2]) settingsLabels[2].textContent = tx.sound;
    if (settingsLabels[3]) settingsLabels[3].textContent = tx.secretCode;
    const audioLabel = document.querySelector('.toggle-row span');
    if (audioLabel) audioLabel.textContent = tx.enableAudio;
    const inputUser = document.getElementById('input-username');
    if (inputUser) inputUser.placeholder = tx.yourName;
    const inputCode = document.getElementById('input-code');
    if (inputCode) inputCode.placeholder = tx.enterCode;
    const settingsBack = document.getElementById('btn-settings-back');
    if (settingsBack) settingsBack.textContent = tx.saveBack;

    // Settings title
    const settingsTitle = document.querySelector('#screen-settings .logo');
    if (settingsTitle) settingsTitle.textContent = '⚙️ ' + (lang === 'en' ? 'SETTINGS' : 'AJUSTES');

    // Challenges
    const challengesTitle = document.querySelector('#screen-challenges .logo');
    if (challengesTitle) challengesTitle.textContent = tx.challengeModes;
    const challengesBack = document.getElementById('btn-challenges-back');
    if (challengesBack) challengesBack.textContent = tx.back;

    // Mode cards
    const modeCards = document.querySelectorAll('.mode-card');
    const modeData = [
        { title: tx.classicTitle, desc: tx.classicDesc, play: tx.playMode },
        { title: tx.chaosTitle, desc: tx.chaosDesc, play: tx.playMode },
        { title: tx.darknessTitle, desc: tx.darknessDesc, play: tx.playMode },
        { title: tx.infiniteTitle, desc: tx.infiniteDesc, play: tx.playMode }
    ];
    modeCards.forEach((card, i) => {
        if (modeData[i]) {
            const titleEl = card.querySelector('.mode-title');
            const descEl = card.querySelector('.mode-desc');
            const playBtn = card.querySelector('.btn-mode-play');
            if (titleEl) titleEl.textContent = modeData[i].title;
            if (descEl) descEl.innerHTML = modeData[i].desc;
            if (playBtn) playBtn.textContent = modeData[i].play;
        }
    });

    // Ranking
    const rankingTitle = document.querySelector('#screen-ranking .logo');
    if (rankingTitle) rankingTitle.textContent = tx.rankingTitle;
    const rankingBack = document.getElementById('btn-ranking-back');
    if (rankingBack) rankingBack.textContent = tx.back;

    // Game Over
    const eliminatedTitle = document.querySelector('#screen-over .logo');
    if (eliminatedTitle) eliminatedTitle.textContent = tx.eliminated;
    const overLabels = document.querySelectorAll('#screen-over .stat .label');
    if (overLabels[0]) overLabels[0].textContent = tx.reachedLevel;
    if (overLabels[1]) overLabels[1].textContent = tx.gemsEarned;
    const continueText = document.querySelector('#continue-panel p');
    if (continueText) continueText.textContent = tx.dontGiveUp;
    const continueBtn = document.getElementById('btn-continue');
    if (continueBtn) continueBtn.textContent = tx.continueBtn;
    const retryBtn = document.getElementById('btn-retry');
    if (retryBtn) retryBtn.textContent = tx.retryBtn;
    const menuBtn = document.getElementById('btn-menu');
    if (menuBtn) menuBtn.textContent = tx.menuBtn;

    // HUD
    const hudLabels = document.querySelectorAll('.hud-label');
    hudLabels.forEach(lbl => {
        const text = lbl.textContent.trim();
        if (text === 'NIVEL' || text === 'LEVEL') lbl.textContent = tx.level;
        if (text === 'VIDAS' || text === 'LIVES') lbl.textContent = tx.lives;
    });

    // XP rank label
    const xpLabel = document.querySelector('.xp-label');
    if (xpLabel) {
        const rankSpan = document.getElementById('rank-name');
        const rankText = rankSpan ? rankSpan.outerHTML : '';
        xpLabel.innerHTML = tx.rank + ' ' + rankText;
    }
}

// ====== INIT ======
function init() {
    applyTheme(Storage.getTheme());

    // Load saved language
    const savedLang = localStorage.getItem('lmx_lang') || 'es';
    const langSelect = document.getElementById('select-lang');
    if (langSelect) langSelect.value = savedLang;
    document.documentElement.lang = savedLang;

    applyTranslations();
    UI.updateMenuStats(Storage.getBestLevel(), Storage.getGems(), Storage.getStreak());
    UI.updatePlayerNames(Storage.getUsername());
    UI.updateRankDisplay(Storage.getBestLevel());
    UI.updateDailyMission(Storage.getDailyMission());
    UI.updatePowerupCounts();
    setupParallax();
    setupAccelerometer();
    setupEventListeners();
    UI.showScreen('screen-menu');
}

function applyTheme(themeClass) {
    document.body.className = document.body.className.replace(/theme-\w+/g, '').trim();
    if (themeClass) document.body.classList.add(themeClass);
}

// ====== PARALLAX (Mouse) ======
function setupParallax() {
    const wrapper = document.querySelector('.grid-wrapper');
    if (!wrapper) return;
    document.addEventListener('mousemove', (e) => {
        if (UI.currentScreen !== 'screen-game') return;
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        wrapper.style.transform = `rotateX(${y * -12}deg) rotateY(${x * 12}deg)`;
    });
    document.addEventListener('mouseleave', () => {
        wrapper.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
}

// ====== ACCELEROMETER (Mobile) ======
function setupAccelerometer() {
    const wrapper = document.querySelector('.grid-wrapper');
    if (!wrapper) return;

    let hasAccel = false;

    function handleMotion(e) {
        if (UI.currentScreen !== 'screen-game') return;
        const ag = e.accelerationIncludingGravity;
        if (!ag) return;
        hasAccel = true;
        const x = Math.max(-1, Math.min(1, (ag.x || 0) / 9.8));
        const y = Math.max(-1, Math.min(1, (ag.y || 0) / 9.8));
        wrapper.style.transform = `rotateX(${y * 15}deg) rotateY(${x * 15}deg)`;
    }

    // Request permission on iOS 13+
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        document.addEventListener('touchstart', function requestPerm() {
            DeviceMotionEvent.requestPermission().then(response => {
                if (response === 'granted') {
                    window.addEventListener('devicemotion', handleMotion);
                }
            }).catch(() => {});
            document.removeEventListener('touchstart', requestPerm);
        }, { once: true });
    } else if (typeof DeviceMotionEvent !== 'undefined') {
        window.addEventListener('devicemotion', handleMotion);
    }
}

// ====== STORE RENDERING ======
let currentStoreTab = 'themes';

function renderStore() {
    UI.updateStoreGems(Storage.getGems());
    const container = document.getElementById('store-items-container');
    container.innerHTML = '';

    if (currentStoreTab === 'themes') renderThemes(container);
    else if (currentStoreTab === 'chests') renderChests(container);
    else if (currentStoreTab === 'powerups') renderPowerups(container);
}

function renderThemes(container) {
    const unlocked = Storage.getUnlockedSkins();
    const equipped = Storage.getEquippedSkin();
    const lang = getLang();

    THEMES_DATA.forEach(skin => {
        const isUnlocked = unlocked.includes(skin.id);
        // Fix: check both id and skinClass for equipped status
        const isEquipped = equipped === skin.id || equipped === skin.skinClass;
        const desc = typeof skin.desc === 'object' ? (skin.desc[lang] || skin.desc.es) : skin.desc;

        const item = document.createElement('div');
        item.className = `store-item ${isEquipped ? 'equipped' : ''} ${isUnlocked ? 'unlocked' : ''}`;

        if (isEquipped) {
            item.innerHTML += `<div class="equipped-badge">${t('equippedBadge')}</div>`;
        }

        item.innerHTML += `
            <div style="font-size:2.5rem;">${skin.emoji}</div>
            <div class="item-name">${skin.name}</div>
            <div class="item-desc">${desc}</div>
            ${!isUnlocked ? `<div class="item-price">💎 ${skin.price}</div>` : ''}
            <button style="background: ${isEquipped ? '#333' : isUnlocked ? 'var(--beast-cyan)' : 'var(--beast-magenta)'}; color: ${isEquipped ? '#fff' : '#000'};">
                ${isEquipped ? t('equipped') : isUnlocked ? t('equip') : t('buy')}
            </button>
        `;

        item.querySelector('button').addEventListener('click', () => {
            Audio.menuClick();
            if (!isUnlocked) {
                if (Storage.spendGems(skin.price)) {
                    Storage.unlockSkin(skin.id);
                    applyThemeAndSkin(skin);
                    renderStore();
                } else {
                    showToast(t('notEnoughGems'), 'error');
                }
            } else if (!isEquipped) {
                applyThemeAndSkin(skin);
                renderStore();
            }
        });

        container.appendChild(item);
    });
}

function applyThemeAndSkin(skin) {
    Storage.setEquippedSkin(skin.skinClass || skin.id);
    Storage.setTheme(skin.theme || '');
    applyTheme(skin.theme || '');
}

function renderChests(container) {
    const lang = getLang();
    const chestNames = { common: t('chestCommon'), rare: t('chestRare'), legendary: t('chestLegendary') };
    const chestDescs = {
        common: { es: '50-100 💎 o Power-Up básico.', en: '50-100 💎 or basic Power-Up.' },
        rare: { es: 'Skin aleatoria o 200 💎.', en: 'Random skin or 200 💎.' },
        legendary: { es: 'Skin Premium + 500 💎.', en: 'Premium Skin + 500 💎.' }
    };

    CHESTS_DATA.forEach(chest => {
        const item = document.createElement('div');
        item.className = `store-item chest-item ${chest.rarity}`;
        item.innerHTML = `
            <div style="font-size:3rem;">${chest.emoji}</div>
            <div class="item-name">${chestNames[chest.rarity]}</div>
            <div class="item-desc">${chestDescs[chest.rarity][lang] || chestDescs[chest.rarity].es}</div>
            <div class="item-price">💎 ${chest.price}</div>
            <button style="background:var(--beast-yellow); color:#000; font-weight:bold;">${t('openChest')}</button>
        `;
        item.querySelector('button').addEventListener('click', () => openChest(chest));
        container.appendChild(item);
    });
}

function openChest(chest) {
    if (!Storage.spendGems(chest.price)) { showToast(t('notEnoughGems'), 'error'); return; }

    let reward = '';
    const roll = Math.random();

    if (chest.rarity === 'common') {
        if (roll < 0.5) { const gems = 50 + Math.floor(Math.random() * 50); Storage.addGems(gems); reward = `+${gems} 💎`; }
        else { Storage.addPowerup(['time', 'ghost', 'lens'][Math.floor(Math.random() * 3)]); reward = '⚡ Power-Up'; }
    } else if (chest.rarity === 'rare') {
        if (roll < 0.4) { const gems = 150 + Math.floor(Math.random() * 100); Storage.addGems(gems); reward = `+${gems} 💎`; }
        else {
            const locked = THEMES_DATA.filter(s => !Storage.getUnlockedSkins().includes(s.id) && s.price <= 800);
            if (locked.length) { const pick = locked[Math.floor(Math.random() * locked.length)]; Storage.unlockSkin(pick.id); reward = `🎨 ${pick.name}`; }
            else { Storage.addGems(200); reward = '+200 💎'; }
        }
    } else {
        Storage.addGems(500);
        const premium = THEMES_DATA.filter(s => s.price >= 1500 && !Storage.getUnlockedSkins().includes(s.id));
        if (premium.length) { const pick = premium[Math.floor(Math.random() * premium.length)]; Storage.unlockSkin(pick.id); reward = `👑 ${pick.name} + 500 💎`; }
        else reward = '+500 💎';
    }

    showToast(`${t('chestOpened')} ${reward}`, 'success');
    UI.updatePowerupCounts();
    renderStore();
}

function renderPowerups(container) {
    const pu = Storage.getPowerups();
    const lang = getLang();
    POWERUP_STORE_DATA.forEach(item => {
        const desc = typeof item.desc === 'object' ? (item.desc[lang] || item.desc.es) : item.desc;
        const div = document.createElement('div');
        div.className = 'store-item';
        div.innerHTML = `
            <div style="font-size:2.5rem;">${item.nameKey.split(' ')[0]}</div>
            <div class="item-name">${item.nameKey}</div>
            <div class="item-desc">${desc}</div>
            <div style="color:var(--beast-yellow); font-size:0.9rem;">${t('inventory')} ${pu[item.puType] || 0}</div>
            <div class="item-price">💎 ${item.price}</div>
            <button style="background:var(--beast-cyan); color:#fff; font-weight:bold;">${t('buy')}</button>
        `;
        div.querySelector('button').addEventListener('click', () => {
            if (Storage.spendGems(item.price)) {
                Storage.addPowerup(item.puType);
                UI.updatePowerupCounts();
                showToast(`✅ ${item.nameKey} ${t('added')}`, 'success');
                renderStore();
            } else {
                showToast(t('notEnoughGems'), 'error');
            }
        });
        container.appendChild(div);
    });
}

function renderRanking() {
    const list = document.getElementById('ranking-list');
    if (!list) return;
    list.innerHTML = '';
    const records = Storage.getRanking();
    const medals = ['gold', 'silver', 'bronze'];

    if (!records.length) {
        list.innerHTML = `<div style="color:#888; text-align:center; padding:2rem;">${t('noRecords')}</div>`;
        return;
    }

    records.slice(0, 10).forEach((r, i) => {
        const row = document.createElement('div');
        row.className = 'ranking-row';
        row.innerHTML = `
            <div class="rank-number ${medals[i] || ''}">${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</div>
            <div class="rank-name">${r.name} <span style="color:#666; font-size:0.7rem;">${r.mode || 'CLASSIC'}</span></div>
            <div class="rank-score">Lvl ${r.score}</div>
        `;
        list.appendChild(row);
    });
}

// ====== TOAST ======
function showToast(msg, type = 'success') {
    let toast = document.getElementById('global-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'global-toast';
        toast.style.cssText = 'position:fixed; bottom:30px; left:50%; transform:translateX(-50%); background:#111; color:#fff; font-family:Anton,sans-serif; font-size:1.1rem; padding:12px 24px; border-radius:12px; border:2px solid var(--beast-cyan); z-index:9999; pointer-events:none; opacity:0; transition:opacity 0.3s; text-shadow: 1px 1px 0 #000;';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.borderColor = type === 'error' ? 'var(--beast-red)' : 'var(--beast-cyan)';
    toast.style.opacity = '1';
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.style.opacity = '0', 2500);
}

// ====== SETTINGS ======
function loadSettings() {
    const input = document.getElementById('input-username');
    if (input) input.value = Storage.getUsername();
    const toggle = document.getElementById('toggle-audio');
    if (toggle) toggle.checked = Storage.getAudio();
    const langSelect = document.getElementById('select-lang');
    if (langSelect) langSelect.value = getLang();
}

function saveSettings() {
    const name = document.getElementById('input-username')?.value || 'JUGADOR';
    Storage.setUsername(name);
    UI.updatePlayerNames(Storage.getUsername());
    const audioOn = document.getElementById('toggle-audio')?.checked ?? true;
    Storage.setAudio(audioOn);
    Audio.active = audioOn;
    showToast(t('settingsSaved'), 'success');
}

// ====== EVENT LISTENERS ======
function setupEventListeners() {
    // Main Menu
    document.getElementById('btn-play').addEventListener('click', () => {
        Audio.init();
        Audio.menuClick();
        UI.showScreen('screen-game');
        Game.start('classic');
    });

    document.getElementById('btn-challenges').addEventListener('click', () => {
        Audio.init();
        UI.showScreen('screen-challenges');
    });

    document.getElementById('btn-store').addEventListener('click', () => {
        Audio.init();
        currentStoreTab = 'themes';
        renderStore();
        document.querySelectorAll('.store-tab').forEach((tab, i) => tab.classList.toggle('active', i === 0));
        UI.showScreen('screen-store');
    });

    document.getElementById('btn-settings').addEventListener('click', () => {
        Audio.init();
        loadSettings();
        UI.showScreen('screen-settings');
    });

    document.getElementById('btn-ranking').addEventListener('click', () => {
        renderRanking();
        UI.showScreen('screen-ranking');
    });

    // Store tabs
    document.querySelectorAll('.store-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.store-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentStoreTab = tab.dataset.tab;
            renderStore();
        });
    });

    // Store back
    document.getElementById('btn-store-back').addEventListener('click', () => {
        UI.updateMenuStats(Storage.getBestLevel(), Storage.getGems(), Storage.getStreak());
        UI.showScreen('screen-menu');
    });

    // Settings
    document.getElementById('btn-settings-back').addEventListener('click', () => {
        saveSettings();
        UI.updateMenuStats(Storage.getBestLevel(), Storage.getGems(), Storage.getStreak());
        UI.showScreen('screen-menu');
    });

    // Language selector — apply translations immediately
    const langSelect = document.getElementById('select-lang');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            const lang = e.target.value;
            document.documentElement.lang = lang;
            localStorage.setItem('lmx_lang', lang);
            applyTranslations();
            UI.updateDailyMission(Storage.getDailyMission());
        });
    }

    // Secret codes
    document.getElementById('btn-apply-code').addEventListener('click', () => {
        const code = document.getElementById('input-code')?.value.toLowerCase().trim();
        const feedback = document.getElementById('code-feedback');
        if (!code) return;

        if (Storage.isCodeUsed(code)) {
            if (feedback) feedback.textContent = t('codeUsed');
            return;
        }

        const fn = SECRET_CODES[code];
        if (fn) {
            const msg = fn();
            Storage.markCodeUsed(code);
            if (feedback) feedback.textContent = `✅ ${msg}!`;
            Audio.success();
            renderStore();
            UI.updateMenuStats(Storage.getBestLevel(), Storage.getGems(), Storage.getStreak());
        } else {
            if (feedback) feedback.textContent = t('codeInvalid');
        }
        if (document.getElementById('input-code')) document.getElementById('input-code').value = '';
    });

    // Mode buttons
    document.querySelectorAll('.btn-mode-play').forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.mode;
            Audio.init();
            UI.showScreen('screen-game');
            Game.start(mode);
        });
    });

    // Back buttons
    document.getElementById('btn-challenges-back').addEventListener('click', () => UI.showScreen('screen-menu'));
    document.getElementById('btn-ranking-back').addEventListener('click', () => UI.showScreen('screen-menu'));
    document.getElementById('btn-game-back').addEventListener('click', () => {
        if (Game.state) Game.state.phase = 'idle';
        UI.updateMenuStats(Storage.getBestLevel(), Storage.getGems(), Storage.getStreak());
        UI.showScreen('screen-menu');
    });

    // Power-up buttons
    document.querySelectorAll('.powerup-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.pu;
            Game.usePowerup(type);
        });
    });

    // Game over
    document.getElementById('btn-retry').addEventListener('click', () => {
        Audio.init();
        UI.showScreen('screen-game');
        Game.start('classic');
    });

    document.getElementById('btn-continue').addEventListener('click', () => {
        if (Storage.spendGems(50)) {
            UI.showScreen('screen-game');
            Game.resumeWithContinue();
        } else {
            showToast(t('notEnoughGems'), 'error');
        }
    });

    document.getElementById('btn-menu').addEventListener('click', () => {
        if (Game.state) Game.state.phase = 'idle';
        UI.updateMenuStats(Storage.getBestLevel(), Storage.getGems(), Storage.getStreak());
        UI.updateRankDisplay(Storage.getBestLevel());
        UI.updateDailyMission(Storage.getDailyMission());
        UI.showScreen('screen-menu');
    });
}

document.addEventListener('DOMContentLoaded', init);
