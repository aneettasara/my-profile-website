/*
 * ============================================================
 *  PARTICLES.JS — Canvas Particle Background
 * ============================================================
 */

const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let W, H;

function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize, { passive: true });

class Particle {
    constructor() {
        this.reset();
        this.y = Math.random() * H; // spread on first load, not all at top
    }

    reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;

        this.size = Math.random() * 1.2 + 0.5;

        this.opacity = Math.random() * 0.27 + 0.30;

        this.hue = Math.random() > 0.5
            ? Math.random() * 15
            : 350 + Math.random() * 10;

        this.speed = Math.random() * 0.5 + 0.5;
        this.angle = 0;
    }

    update(time) {
        const scale = 0.003;
        const n1 = Math.sin(this.x * scale + time * 0.5)
            * Math.cos(this.y * scale + time * 0.5);
        const n2 = Math.sin(this.y * scale * 2 - time * 0.3)
            * Math.cos(this.x * scale * 2 - time * 0.3);

        this.angle = (n1 + n2) * Math.PI * 2;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;

        // Wrap around edges
        if (this.x < -20) this.x = W + 20;
        if (this.x > W + 20) this.x = -20;
        if (this.y < -20) this.y = H + 20;
        if (this.y > H + 20) this.y = -20;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 100%, 55%, ${this.opacity})`;
        ctx.fill();
    }
}

// no. of particles 
for (let i = 0; i < 1500; i++) particles.push(new Particle());

let time = 0;

function animParticles() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    ctx.fillRect(0, 0, W, H);

    time += 0.008;

    particles.forEach(p => {
        p.update(time);
        p.draw();
    });

    requestAnimationFrame(animParticles);
}

ctx.fillStyle = '#170000';
ctx.fillRect(0, 0, W, H);

animParticles();