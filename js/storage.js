export const Storage = {
    KEYS: {
        BEST_LEVEL: 'lmx_best',
        GEMS: 'lmx_gems',
        SKINS: 'lmx_skins',
        EQUIPPED_SKIN: 'lmx_skin',
        USERNAME: 'lmx_user',
        STREAK: 'lmx_streak',
        LAST_PLAY: 'lmx_lastplay',
        POWERUPS: 'lmx_powerups',
        RANKING: 'lmx_ranking',
        THEME: 'lmx_theme',
        AUDIO: 'lmx_audio',
        USED_CODES: 'lmx_codes',
        DAILY_MISSION: 'lmx_mission'
    },

    // --- Level ---
    getBestLevel: () => parseInt(localStorage.getItem('lmx_best')) || 1,
    saveBestLevel(lvl) { if (lvl > this.getBestLevel()) localStorage.setItem('lmx_best', lvl); },

    // --- Gems ---
    getGems: () => {
        const gems = parseInt(localStorage.getItem('lmx_gems'));
        if (isNaN(gems)) {
            localStorage.setItem('lmx_gems', '5000');
            return 5000;
        }
        return gems;
    },
    addGems(n) { localStorage.setItem('lmx_gems', this.getGems() + n); },
    spendGems(n) {
        if (this.getGems() >= n) { localStorage.setItem('lmx_gems', this.getGems() - n); return true; }
        return false;
    },

    // --- Skins ---
    getUnlockedSkins() { const d = localStorage.getItem('lmx_skins'); return d ? JSON.parse(d) : ['skin-default']; },
    unlockSkin(id) { const s = this.getUnlockedSkins(); if (!s.includes(id)) { s.push(id); localStorage.setItem('lmx_skins', JSON.stringify(s)); } },
    getEquippedSkin: () => localStorage.getItem('lmx_skin') || 'skin-default',
    setEquippedSkin(id) { if (this.getUnlockedSkins().includes(id)) localStorage.setItem('lmx_skin', id); },

    // --- Username & Theme ---
    getUsername: () => localStorage.getItem('lmx_user') || 'JUGADOR',
    setUsername(n) { localStorage.setItem('lmx_user', n.toUpperCase().trim().substring(0, 14) || 'JUGADOR'); },
    getTheme: () => localStorage.getItem('lmx_theme') || '',
    setTheme(t) { localStorage.setItem('lmx_theme', t); },
    getAudio: () => localStorage.getItem('lmx_audio') !== 'false',
    setAudio(v) { localStorage.setItem('lmx_audio', v); },

    // --- Streak ---
    getStreak: () => parseInt(localStorage.getItem('lmx_streak')) || 0,
    incrementStreak() { localStorage.setItem('lmx_streak', this.getStreak() + 1); },
    resetStreak() { localStorage.setItem('lmx_streak', 0); },

    // --- Power-ups ---
    getPowerups() { const d = localStorage.getItem('lmx_powerups'); return d ? JSON.parse(d) : { time: 0, ghost: 0, lens: 0 }; },
    addPowerup(type) { const p = this.getPowerups(); p[type] = (p[type] || 0) + 1; localStorage.setItem('lmx_powerups', JSON.stringify(p)); },
    usePowerup(type) { const p = this.getPowerups(); if (p[type] > 0) { p[type]--; localStorage.setItem('lmx_powerups', JSON.stringify(p)); return true; } return false; },

    // --- Ranking ---
    getRanking() { const d = localStorage.getItem('lmx_ranking'); return d ? JSON.parse(d) : []; },
    saveScore(name, score, mode) {
        const r = this.getRanking();
        r.push({ name, score, mode, date: new Date().toLocaleDateString() });
        r.sort((a, b) => b.score - a.score);
        localStorage.setItem('lmx_ranking', JSON.stringify(r.slice(0, 20)));
    },

    // --- Codes ---
    getUsedCodes() { const d = localStorage.getItem('lmx_codes'); return d ? JSON.parse(d) : []; },
    markCodeUsed(code) { const c = this.getUsedCodes(); c.push(code); localStorage.setItem('lmx_codes', JSON.stringify(c)); },
    isCodeUsed(code) { return this.getUsedCodes().includes(code); },

    // --- Daily Mission ---
    getDailyMission() {
        const d = localStorage.getItem('lmx_mission');
        if (!d) return this._newMission();
        const parsed = JSON.parse(d);
        const today = new Date().toDateString();
        if (parsed.date !== today) return this._newMission();
        return parsed;
    },
    _newMission() {
        const missions = [
            { text: 'Completa 5 niveles seguidos', target: 5, type: 'levels', reward: 30, progress: 0 },
            { text: 'No falles en 3 rondas', target: 3, type: 'nofail', reward: 50, progress: 0 },
            { text: 'Llega al nivel 10', target: 10, type: 'reach', reward: 80, progress: 0 }
        ];
        const m = { ...missions[Math.floor(Math.random() * missions.length)], date: new Date().toDateString() };
        localStorage.setItem('lmx_mission', JSON.stringify(m));
        return m;
    },
    updateMissionProgress(type, value = 1) {
        const m = this.getDailyMission();
        if (m.completed) return;
        if (m.type === type) {
            m.progress = Math.min(m.target, m.progress + value);
            if (m.progress >= m.target) { m.completed = true; this.addGems(m.reward); }
        }
        m.date = new Date().toDateString();
        localStorage.setItem('lmx_mission', JSON.stringify(m));
        return m;
    }
};
