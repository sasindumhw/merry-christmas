
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width, height;
let snowflakes = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

for (let i = 0; i < 100; i++) {
    snowflakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3 + 1,
        speed: Math.random() * 1.5 + 0.5,
        wind: Math.random() * 0.8 - 0.4
    });
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "white";

    snowflakes.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();

        s.y += s.speed;
        s.x += s.wind;

        if (s.y > height) {
            s.y = -5;
            s.x = Math.random() * width;
        }

        if (s.x > width) s.x = 0;
        if (s.x < 0) s.x = width;
    });

    requestAnimationFrame(animate);
}

animate();
