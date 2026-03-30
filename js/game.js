import { UI } from './ui.js';
import { Audio } from './audio.js';
import { Storage } from './storage.js';

export const Game = {
    state: null,

    resetState(mode = 'classic') {
        this.state = {
            phase: 'idle',
            mode,
            level: 1,
            lives: 3,
            pattern: [],
            guessed: [],
            combo: 0,
            pitchMultiplier: 1.0,
            hasUsedContinue: false,
            gemsEarned: 0,
            isBossLevel: false,
            chaosTimers: []
        };
    },

    start(mode = 'classic') {
        this.resetState(mode);
        UI.setModeLabel(mode);
        this.startLevel();
    },

    resumeWithContinue() {
        this.state.lives = 3;
        this.state.hasUsedContinue = true;
        this.state.phase = 'idle';
        this.startLevel();
    },

    generateLevelConfig(level, mode) {
        let size = 3;
        if (level > 4) size = 4;
        if (level > 9) size = 5;
        if (level > 15) size = 6;
        if (level > 25) size = 7;

        const isBoss = (level % 10 === 0) && level > 0 && mode !== 'infinite';
        const active = isBoss
            ? Math.floor(size * size * 0.65)
            : Math.min(Math.floor(2 + level * 0.7), Math.floor(size * size * 0.5));

        let memTime = Math.max(500, 2000 - level * 60);
        if (mode === 'darkness') memTime = 1000;
        if (mode === 'classic') memTime = Math.max(800, memTime);
        if (isBoss) memTime = 1200;

        const skin = Storage.getEquippedSkin();
        return { size, active, memTime, skin, isBoss };
    },

    generatePattern(size, count) {
        const all = [...Array(size * size).keys()];
        for (let i = all.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [all[i], all[j]] = [all[j], all[i]];
        }
        return all.slice(0, count);
    },

    startLevel() {
        const { mode } = this.state;
        const config = this.generateLevelConfig(this.state.level, mode);
        this.state.pattern = this.generatePattern(config.size, config.active);
        this.state.guessed = [];
        this.state.pitchMultiplier = 1.0;
        this.state.isBossLevel = config.isBoss;

        // CRITICAL FIX: Render grid FIRST, then flash
        UI.updateHUD(this.state.level, this.state.lives, Storage.getGems());
        UI.setMessage('prep');
        UI.renderGrid(config.size, config.skin, (id, el) => this.onTileClick(id, el));
        UI.lockGrid(true);

        // Chaos mode: apply random transforms on tiles
        if (mode === 'chaos') {
            document.getElementById('grid-container').classList.add('chaos-mode');
            document.querySelectorAll('.tile').forEach(tile => {
                tile.style.setProperty('--rx', `${(Math.random() - 0.5) * 6}px`);
                tile.style.setProperty('--ry', `${(Math.random() - 0.5) * 6}px`);
                tile.style.setProperty('--rr', `${(Math.random() - 0.5) * 4}deg`);
                tile.style.animationDelay = `${Math.random() * 0.5}s`;
            });
        }

        // THEN flash the pattern (tiles now exist in DOM)
        if (config.isBoss) {
            document.getElementById('boss-overlay').classList.remove('hidden');
            setTimeout(() => {
                document.getElementById('boss-overlay').classList.add('hidden');
                this._beginFlash(config);
            }, 2200);
        } else {
            this._beginFlash(config);
        }
    },

    _beginFlash(config) {
        this.state.phase = 'prep';
        // Play a tone for each tile in the pattern (sound pattern feature)
        const baseFreq = 300;
        this.state.pattern.forEach((idx, i) => {
            setTimeout(() => {
                Audio.pitchShiftedPop(0.8 + (idx % 5) * 0.15);
            }, i * 80);
        });

        UI.flashTiles(this.state.pattern, config.memTime, () => {
            if (this.state.mode === 'darkness') {
                document.getElementById('grid-container').classList.add('darkness-mode');
            }
            this.state.phase = 'play';
            UI.setMessage('play');
            UI.lockGrid(false);
        });
    },

    onTileClick(id, el) {
        if (this.state.phase !== 'play') return;
        if (this.state.guessed.includes(id)) return;
        this.state.guessed.push(id);

        if (this.state.pattern.includes(id)) {
            Audio.pitchShiftedPop(this.state.pitchMultiplier);
            this.state.pitchMultiplier = Math.min(this.state.pitchMultiplier * 1.06, 2.5);
            UI.markSuccess(el);

            const correct = this.state.guessed.filter(g => this.state.pattern.includes(g)).length;
            if (correct === this.state.pattern.length) this.handleWin();
        } else {
            Audio.fail();
            UI.markFail(el);
            this.state.pitchMultiplier = 1.0;

            const correct = this.state.guessed.filter(g => this.state.pattern.includes(g)).length;
            const missing = this.state.pattern.length - correct;
            this.handleLoss(missing === 1 && this.state.pattern.length > 2);
        }
    },

    handleWin() {
        this.state.phase = 'idle';
        UI.lockGrid(true);
        document.getElementById('grid-container').classList.remove('chaos-mode', 'darkness-mode');

        this.state.combo++;
        if (this.state.combo >= 3) UI.setFrenzyMode(true, this.state.combo);

        const modeMultiplier = { classic: 1, chaos: 2, darkness: 3, infinite: 1 }[this.state.mode] || 1;
        const bossBonus = this.state.isBossLevel ? 50 : 0;
        const reward = Math.floor((this.state.level / 2 + 1) * modeMultiplier) + bossBonus;
        Storage.addGems(reward);
        this.state.gemsEarned += reward;
        Storage.incrementStreak();
        Storage.updateMissionProgress('levels');
        Storage.updateMissionProgress('reach', this.state.level);

        if (this.state.isBossLevel) {
            UI.triggerBossWin();
            Audio.bossWin();
        } else {
            const t = window._t || (k => k);
            const msgs = t('good') || ['PERFECT!'];
            const msg = Array.isArray(msgs) ? msgs[Math.floor(Math.random() * msgs.length)] : msgs;
            UI.setMessage('good', msg);
            Audio.success();
        }

        this.state.level++;
        Storage.saveBestLevel(this.state.level);
        document.getElementById('hud-gems').textContent = Storage.getGems();

        setTimeout(() => this.startLevel(), 1100);
    },

    handleLoss(wasNearMiss) {
        this.state.phase = 'idle';
        UI.lockGrid(true);
        document.getElementById('grid-container').classList.remove('chaos-mode', 'darkness-mode');

        this.state.combo = 0;
        UI.setFrenzyMode(false, 0);
        Storage.resetStreak();
        Storage.updateMissionProgress('nofail', -999);

        this.state.lives--;
        UI.updateHUD(this.state.level, this.state.lives, Storage.getGems());

        const t = window._t || (k => k);
        const msgs = t('bad') || ['FAILED!'];
        const failMsg = Array.isArray(msgs) ? msgs[Math.floor(Math.random() * msgs.length)] : msgs;
        UI.setMessage('bad', wasNearMiss ? '😤 CLOSE!' : failMsg);

        if (wasNearMiss) Audio.sigh();
        else Audio.fail();

        // Show missed tiles briefly
        const missed = this.state.pattern.filter(id => !this.state.guessed.includes(id));
        const tiles = document.querySelectorAll('.tile');
        missed.forEach(id => {
            if (tiles[id]) {
                tiles[id].classList.add('near-miss-tease');
                // Also flash them briefly so player sees what they missed
                tiles[id].style.background = 'var(--beast-cyan)';
                tiles[id].style.boxShadow = '0 0 30px var(--beast-cyan)';
                tiles[id].style.borderColor = '#fff';
                setTimeout(() => {
                    if (tiles[id]) {
                        tiles[id].style.background = '';
                        tiles[id].style.boxShadow = '';
                        tiles[id].style.borderColor = '';
                    }
                }, 1500);
            }
        });

        if (this.state.lives <= 0) {
            Storage.saveScore(Storage.getUsername(), this.state.level, this.state.mode);
            setTimeout(() => UI.showGameOver(this.state.level, this.state.hasUsedContinue, this.state.gemsEarned), 1600);
        } else {
            setTimeout(() => {
                this.state.guessed = [];
                this.startLevel();
            }, wasNearMiss ? 2500 : 1600);
        }
    },

    usePowerup(type) {
        if (!Storage.usePowerup(type)) return;
        UI.updatePowerupCounts();

        if (type === 'time') {
            if (this.state.phase !== 'prep') return;
            UI.flashTiles(this.state.pattern, 2000, () => {});
            Audio.success();
        } else if (type === 'ghost') {
            if (this.state.phase !== 'play') return;
            UI.lockGrid(true);
            UI.flashTiles(this.state.pattern, 1200, () => UI.lockGrid(false));
            Audio.pitchShiftedPop(1.2);
        } else if (type === 'lens') {
            if (this.state.phase !== 'play') return;
            const tiles = document.querySelectorAll('.tile');
            this.state.pattern.forEach(id => {
                if (!this.state.guessed.includes(id) && tiles[id]) {
                    tiles[id].style.opacity = '0.4';
                    tiles[id].style.boxShadow = '0 0 15px var(--beast-cyan)';
                    setTimeout(() => {
                        if (tiles[id]) {
                            tiles[id].style.opacity = '';
                            tiles[id].style.boxShadow = '';
                        }
                    }, 1500);
                }
            });
            Audio.pitchShiftedPop(0.8);
        }
    }
};
