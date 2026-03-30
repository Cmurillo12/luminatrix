export const UI = {
    currentScreen: 'screen-menu',

    showScreen(id) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const el = document.getElementById(id);
        if (el) el.classList.add('active');
        this.currentScreen = id;
    },

    setModeLabel(mode) {
        const t = window._t || (k => k);
        const labels = { classic: t('classic'), chaos: t('chaos'), darkness: t('darkness'), infinite: t('infinite') };
        const el = document.getElementById('current-mode-label');
        if (el) el.textContent = labels[mode] || t('classic');
    },

    updateHUD(level, lives, gems) {
        const lvlEl = document.getElementById('level-display');
        if (lvlEl) lvlEl.textContent = level;
        const gemsEl = document.getElementById('hud-gems');
        if (gemsEl) gemsEl.textContent = gems;

        const container = document.getElementById('lives-display');
        if (container) {
            container.innerHTML = '';
            for (let i = 0; i < 3; i++) {
                const node = document.createElement('div');
                node.className = `life-node ${i >= lives ? 'lost' : ''}`;
                container.appendChild(node);
            }
        }
    },

    updateMenuStats(bestLevel, gems, streak = 0) {
        const b = document.getElementById('best-level-display');
        if (b) b.textContent = bestLevel;
        const g = document.getElementById('gems-display');
        if (g) g.textContent = gems;
        const s = document.getElementById('streak-display');
        if (s) s.textContent = streak;
    },

    updateStoreGems(gems) {
        const el = document.getElementById('store-gems-display');
        if (el) el.textContent = gems;
    },

    updatePlayerNames(name) {
        document.querySelectorAll('#player-name-menu, #player-name-hud').forEach(el => {
            if (el) el.textContent = name;
        });
    },

    updateRankDisplay(level) {
        const t = window._t || (k => k);
        const labels = t('rankLabels') || ['INITIATE','APPRENTICE','WARRIOR','ELITE','MASTER','LEGEND','BEAST!'];
        const ranks = [
            { min: 0, label: labels[0] || 'INITIATE', color: '#aaa' },
            { min: 5, label: labels[1] || 'APPRENTICE', color: '#0046FF' },
            { min: 10, label: labels[2] || 'WARRIOR', color: '#00FF57' },
            { min: 20, label: labels[3] || 'ELITE', color: '#FFD700' },
            { min: 30, label: labels[4] || 'MASTER', color: '#FF8800' },
            { min: 50, label: labels[5] || 'LEGEND', color: '#FF0000' },
            { min: 75, label: labels[6] || 'BEAST!', color: '#0046FF' }
        ];
        let rank = ranks[0];
        for (const r of ranks) { if (level >= r.min) rank = r; }

        const el = document.getElementById('rank-name');
        if (el) { el.textContent = rank.label; el.style.color = rank.color; }

        const next = ranks.find(r => r.min > level) || ranks[ranks.length - 1];
        const prev = rank;
        const pct = next.min > prev.min ? ((level - prev.min) / (next.min - prev.min)) * 100 : 100;
        const fill = document.getElementById('xp-fill');
        if (fill) fill.style.width = Math.min(pct, 100) + '%';
    },

    updateDailyMission(mission) {
        const textEl = document.getElementById('daily-mission-text');
        const fillEl = document.getElementById('mission-fill');
        if (textEl) {
            const pct = mission.completed ? 100 : (mission.progress / mission.target) * 100;
            textEl.textContent = mission.completed
                ? `✅ ${mission.text} (+${mission.reward} 💎)`
                : `${mission.text} (${mission.progress}/${mission.target})`;
            if (fillEl) fillEl.style.width = pct + '%';
        }
    },

    updatePowerupCounts() {
        const pu = window._storage ? window._storage.getPowerups() : { time: 0, ghost: 0, lens: 0 };
        ['time', 'ghost', 'lens'].forEach(t => {
            const el = document.getElementById(`pu-${t}-count`);
            const btn = document.getElementById(`pu-${t}`);
            if (el) el.textContent = pu[t] || 0;
            if (btn) btn.disabled = !(pu[t] > 0);
        });
    },

    setMessage(state, custom = '') {
        const el = document.getElementById('instruction-display');
        if (!el) return;
        el.className = 'msg-box';

        const t = window._t || (k => k);
        const messages = {
            prep: t('prep') || ['OBSERVE!'],
            play: t('playMsg') || ['GO!'],
            good: t('good') || ['PERFECT!'],
            bad: t('bad') || ['FAILED!']
        };

        if (custom) { el.textContent = custom; }
        else {
            const list = messages[state] || messages['prep'];
            el.textContent = Array.isArray(list) ? list[Math.floor(Math.random() * list.length)] : list;
        }
        el.classList.add(`msg-${state}`);
    },

    setFrenzyMode(active, multiplier) {
        const el = document.getElementById('combo-display');
        if (active) {
            document.body.classList.add('frenzy-mode');
            el.classList.remove('hidden');
            el.textContent = multiplier >= 5 ? `🔥🔥 BEAST x${multiplier}` : `🔥 COMBO x${multiplier}`;
        } else {
            document.body.classList.remove('frenzy-mode');
            el.classList.add('hidden');
        }
    },

    renderGrid(size, skinClass, onTileClick) {
        const wrapper = document.getElementById('grid-container');
        wrapper.className = `grid-container ${skinClass}`;
        wrapper.innerHTML = '';
        wrapper.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
        wrapper.style.gridTemplateRows = `repeat(${size}, 1fr)`;

        for (let i = 0; i < size * size; i++) {
            const tile = document.createElement('div');
            tile.className = 'tile locked';
            tile.dataset.index = i;

            const handler = (e) => {
                e.preventDefault();
                if (!tile.classList.contains('locked')) onTileClick(i, tile);
            };
            tile.addEventListener('click', handler);
            tile.addEventListener('touchstart', handler, { passive: false });
            wrapper.appendChild(tile);
        }
    },

    lockGrid(locked) {
        const container = document.getElementById('grid-container');
        if (container) {
            container.classList[locked ? 'add' : 'remove']('locked');
            container.querySelectorAll('.tile').forEach(t => t.classList[locked ? 'add' : 'remove']('locked'));
        }
    },

    flashTiles(indices, duration, onComplete) {
        setTimeout(() => {
            // Query tiles INSIDE setTimeout to ensure they exist in DOM
            const tiles = document.querySelectorAll('.tile');
            indices.forEach(idx => {
                if (tiles[idx]) {
                    tiles[idx].classList.add('active-flash');
                }
            });
            setTimeout(() => {
                const tilesNow = document.querySelectorAll('.tile');
                indices.forEach(idx => {
                    if (tilesNow[idx]) {
                        tilesNow[idx].classList.remove('active-flash');
                    }
                });
                setTimeout(onComplete, 300);
            }, duration);
        }, 400);
    },

    markSuccess(tile) {
        tile.classList.add('guess-right');
        this._explode(tile, '#00FF57');
    },

    markFail(tile) {
        tile.classList.add('guess-wrong');
        document.body.classList.remove('shake-camera');
        void document.body.offsetWidth;
        document.body.classList.add('shake-camera');
        setTimeout(() => document.body.classList.remove('shake-camera'), 400);
        this._explode(tile, '#FF0000');
    },

    triggerBossWin() {
        this.setMessage('good', '⚠️ BOSS DEFEATED!');
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const colors = ['#FFD700', '#0046FF', '#00FF57', '#FF8800'];
                const fake = { getBoundingClientRect: () => ({
                    left: Math.random() * window.innerWidth,
                    top: Math.random() * window.innerHeight,
                    width: 0, height: 0
                }) };
                this._explode(fake, colors[Math.floor(Math.random() * colors.length)]);
            }, i * 60);
        }
    },

    _explode(element, color) {
        const rect = element.getBoundingClientRect();
        const container = document.getElementById('particles-container');
        if (!container) return;
        for (let i = 0; i < 12; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.backgroundColor = color;
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            p.style.left = cx + 'px';
            p.style.top = cy + 'px';
            const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.5;
            const force = 60 + Math.random() * 80;
            const vx = Math.cos(angle) * force;
            const vy = Math.sin(angle) * force;
            p.style.transition = 'all 0.7s cubic-bezier(0.1, 0.8, 0.2, 1)';
            container.appendChild(p);
            requestAnimationFrame(() => {
                p.style.transform = `translate(${vx}px, ${vy}px) rotate(${Math.random() * 360}deg) scale(1.5)`;
                p.style.opacity = '1';
                setTimeout(() => { p.style.opacity = '0'; setTimeout(() => p.remove(), 350); }, 350);
            });
        }
    },

    showGameOver(level, hasUsedContinue, gemsEarned = 0) {
        const el = document.getElementById('final-score');
        if (el) el.textContent = level;
        const gemsEl = document.getElementById('over-gems-earned');
        if (gemsEl) gemsEl.textContent = `+${gemsEarned} 💎`;

        const panel = document.getElementById('continue-panel');
        if (panel) panel.style.display = (!hasUsedContinue && level > 5) ? 'block' : 'none';

        // Maybe open a chest as encouragement
        const chestPanel = document.getElementById('chest-reward-panel');
        if (chestPanel && level > 3 && Math.random() > 0.5) {
            const reward = ['+30 💎', '+50 💎', '⚡ POWER-UP TIME', '👻 POWER-UP GHOST'][Math.floor(Math.random() * 4)];
            document.getElementById('chest-reward-text').textContent = reward;
            chestPanel.style.display = 'block';
            if (reward.includes('💎')) {
                const amt = parseInt(reward);
                if (!isNaN(amt)) window._storage?.addGems(amt);
            }
        } else if (chestPanel) {
            chestPanel.style.display = 'none';
        }

        this.showScreen('screen-over');
    }
};
