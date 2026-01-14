/* ===============================
   FIREWORKS EFFECT (ON PAGE LOAD)
================================ */

const canvas = document.getElementById("fireworks");
let ctx = null;

if (canvas) {
    ctx = canvas.getContext("2d");

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
        constructor(x, y, vx, vy, color) {
            this.x = x;
            this.y = y;
            this.vx = vx;
            this.vy = vy;
            this.life = 60;
            this.color = color;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.vy += 0.04;
            this.life--;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    let particles = [];

    function shootFirework(side) {
        const y = Math.random() * canvas.height * 0.6 + canvas.height * 0.1;
        const x = side === "left" ? -10 : canvas.width + 10;
        const baseAngle = side === "left" ? 0 : Math.PI;

        for (let i = 0; i < 40; i++) {
            const angle = baseAngle + (Math.random() - 0.5);
            const speed = Math.random() * 4 + 2;

            particles.push(
                new Particle(
                    x,
                    y,
                    Math.cos(angle) * speed,
                    Math.sin(angle) * speed,
                    `hsl(${Math.random() * 360}, 100%, 70%)`
                )
            );
        }
    }

    function animateFireworks() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles = particles.filter(p => p.life > 0);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        if (particles.length > 0) {
            requestAnimationFrame(animateFireworks);
        }
    }

    window.addEventListener("load", () => {
        shootFirework("left");
        shootFirework("right");
        animateFireworks();
    });
}

/* ===============================
   ENVELOPE SCROLL TRIGGER
================================ */

document.addEventListener("DOMContentLoaded", () => {
    const envelope = document.getElementById("envelope");
    if (!envelope) return;

    let opened = false;

    window.addEventListener("scroll", () => {
        if (opened) return;

        const rect = envelope.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.6) {
            envelope.classList.add("open");
            opened = true;
        }
    });
});
const menu = document.getElementById("menu");
if (menu) {
    menu.addEventListener("change", function () {
        if (this.value) {
            window.location.href = this.value;
        }
    });
}
