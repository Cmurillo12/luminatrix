export const Audio = {
    ctx: null,
    active: false,

    init() {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        this.active = true;
    },

    _tone(freq, type, dur, vol = 0.4) {
        if (!this.active || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type; osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
            gain.gain.setValueAtTime(vol, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
            osc.connect(gain); gain.connect(this.ctx.destination);
            osc.start(); osc.stop(this.ctx.currentTime + dur);
        } catch(e) {}
    },

    pitchShiftedPop(mult = 1.0) {
        const f = Math.min(600 * mult, 1400);
        this._tone(f, 'sine', 0.12, 0.45);
        setTimeout(() => this._tone(f * 1.3, 'sine', 0.15, 0.3), 40);
    },

    success() {
        this._tone(440, 'triangle', 0.1, 0.3);
        setTimeout(() => this._tone(554, 'triangle', 0.1, 0.3), 110);
        setTimeout(() => this._tone(659, 'triangle', 0.3, 0.4), 220);
    },

    bossWin() {
        // Epic fanfare
        const notes = [261, 329, 392, 523, 659, 784];
        notes.forEach((n, i) => setTimeout(() => this._tone(n, 'sawtooth', 0.25, 0.5), i * 120));
    },

    fail() {
        this._tone(200, 'sawtooth', 0.2, 0.4);
        setTimeout(() => this._tone(130, 'sawtooth', 0.35, 0.5), 120);
    },

    sigh() {
        if (!this.active || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(280, this.ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(90, this.ctx.currentTime + 1.2);
            gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.2);
            osc.connect(gain); gain.connect(this.ctx.destination);
            osc.start(); osc.stop(this.ctx.currentTime + 1.2);
        } catch(e) {}
    },

    menuClick() {
        this._tone(500, 'sine', 0.08, 0.2);
    }
};
