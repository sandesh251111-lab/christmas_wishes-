
// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// CHRISTMAS MUSIC

const music = document.getElementById("christmasMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {

    if (music.paused) {

        try {
            await music.play();
            musicButton.textContent = "⏸ Pause Music";
            musicButton.setAttribute("aria-label", "Pause Christmas music");
        } catch (error) {
            musicButton.textContent = "Music unavailable";
        }

    } else {

        music.pause();
        musicButton.textContent = "🎵 Play Music";
        musicButton.setAttribute("aria-label", "Play Christmas music");

    }

});


// SNOW ANIMATION

const canvas = document.getElementById("snowCanvas");
const ctx = canvas.getContext("2d");

let snowflakes = [];
let width = 0;
let height = 0;

const snowCount = 100;

function resizeCanvas() {

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}

function createSnowflakes() {

    snowflakes = [];

    for (let i = 0; i < snowCount; i++) {

        snowflakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 3 + 1,
            speed: Math.random() * 1.5 + 0.5,
            drift: Math.random() * 0.8 - 0.4
        });

    }

}

function drawSnow() {

    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";

    snowflakes.forEach(snow => {

        ctx.beginPath();

        ctx.arc(
            snow.x,
            snow.y,
            snow.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        snow.y += snow.speed;
        snow.x += snow.drift;

        if (snow.y > height + 5) {
            snow.y = -5;
            snow.x = Math.random() * width;
        }

        if (snow.x > width + 5) {
            snow.x = -5;
        }

        if (snow.x < -5) {
            snow.x = width + 5;
        }

    });

    requestAnimationFrame(drawSnow);

}


// START SNOW

resizeCanvas();
createSnowflakes();
drawSnow();

window.addEventListener("resize", () => {
    resizeCanvas();
    createSnowflakes();
});
