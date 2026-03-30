export class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.ambientActive = false;
    this.streakActive = false;
    this.streakColor = '#0046FF';
    this.mouseX = -1000;
    this.mouseY = -1000;
    
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });
    this.animate();
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  burst(x, y, color, count = 40) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        maxLife: Math.random() * 0.5 + 0.5,
        color: color,
        size: Math.random() * 4 + 2,
        type: 'burst',
        gravity: 0.1
      });
    }
  }
  
  trail(x, y, color) {
    for (let i = 0; i < 6; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        life: 1,
        maxLife: Math.random() * 0.3 + 0.2,
        color: color,
        size: Math.random() * 3 + 1,
        type: 'trail',
        gravity: 0
      });
    }
  }
  
  startAmbient() {
    this.ambientActive = true;
    // Spawn initial 80 particles
    const ambientCount = this.particles.filter(p => p.type === 'ambient').length;
    for (let i = ambientCount; i < 80; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height, // spawn everywhere at first
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5 - 0.2,
        life: 1,
        maxLife: Math.random() * 5 + 5,
        color: 'rgba(255, 255, 255, 0.4)',
        size: Math.random() * 2 + 1,
        type: 'ambient',
        gravity: 0
      });
    }
  }
  
  stopAmbient() {
    this.ambientActive = false;
  }
  
  startStreakAura(color) {
    this.streakActive = true;
    this.streakColor = color;
  }
  
  stopStreakAura() {
    this.streakActive = false;
  }
  
  update() {
    // Ambient spawns
    if (this.ambientActive) {
      const ambientCount = this.particles.filter(p => p.type === 'ambient').length;
      if (ambientCount < 80) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: this.canvas.height + 10,
          vx: (Math.random() - 0.5) * 0.5,
          vy: -Math.random() * 0.5 - 0.2,
          life: 1,
          maxLife: Math.random() * 5 + 5,
          color: 'rgba(255, 255, 255, 0.4)',
          size: Math.random() * 2 + 1,
          type: 'ambient',
          gravity: 0
        });
      }
    }

    // Streak aura spawns
    if (this.streakActive && Math.random() < 0.3) {
      // Spawn at edges
      const isVertical = Math.random() > 0.5;
      let x, y, vx, vy;
      if (isVertical) {
        x = Math.random() > 0.5 ? 0 : this.canvas.width;
        y = Math.random() * this.canvas.height;
        vx = (x === 0 ? 1 : -1) * (Math.random() * 2 + 1);
        vy = (Math.random() - 0.5) * 2;
      } else {
        x = Math.random() * this.canvas.width;
        y = Math.random() > 0.5 ? 0 : this.canvas.height;
        vx = (Math.random() - 0.5) * 2;
        vy = (y === 0 ? 1 : -1) * (Math.random() * 2 + 1);
      }
      this.particles.push({
        x, y, vx, vy,
        life: 1,
        maxLife: Math.random() * 0.8 + 0.4,
        color: this.streakColor,
        size: Math.random() * 3 + 1,
        type: 'streak',
        gravity: 0
      });
    }
    
    // Update individual particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      // Mouse repulsion for ambient
      if (p.type === 'ambient') {
        const dx = p.x - this.mouseX;
        const dy = p.y - this.mouseY;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          p.x += (dx / dist) * 1.5;
          p.y += (dy / dist) * 1.5;
        }

        // Loop horizontally
        if (p.x < 0) p.x = this.canvas.width;
        if (p.x > this.canvas.width) p.x = 0;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      
      // Decay life, but ambient particles are immortal while ambient is active
      if (p.type !== 'ambient') {
        p.life -= (1 / 60) / p.maxLife; // Assume 60fps
      } else if (!this.ambientActive) {
        p.life -= (1 / 60) / 2; // fade out fast when stopped
      }
      
      if (p.life <= 0 || (p.type === 'ambient' && p.y < -20)) {
        this.particles.splice(i, 1);
      }
    }
  }
  
  draw() {
    // Draw connecting lines for ambient particles
    for (let i = 0; i < this.particles.length; i++) {
        const p1 = this.particles[i];
        if (p1.type === 'ambient') {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                if (p2.type === 'ambient') {
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = dx*dx + dy*dy;
                    if (dist < 15000) { // approx 122px
                        this.ctx.beginPath();
                        this.ctx.strokeStyle = `rgba(0, 245, 255, ${0.1 * (1 - dist/15000)})`;
                        this.ctx.lineWidth = 1;
                        this.ctx.moveTo(p1.x, p1.y);
                        this.ctx.lineTo(p2.x, p2.y);
                        this.ctx.stroke();
                    }
                }
            }
        }
    }

    for (const p of this.particles) {
      this.ctx.globalAlpha = Math.max(0, p.life);
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = p.color;
      
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
    }
    // reset shadow
    this.ctx.shadowBlur = 0;
    this.ctx.globalAlpha = 1;
  }
  
  animate() {
    requestAnimationFrame(() => this.animate());
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.update();
    this.draw();
  }
}
