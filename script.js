
const welcome = document.getElementById("welcome");

const giftSection = document.getElementById("giftSection");

const giftWrapper = document.getElementById("giftWrapper");

const letterSection = document.getElementById("letterSection");


const startBtn = document.getElementById("startBtn");

const openGiftBtn = document.getElementById("openGiftBtn");

const replayBtn = document.getElementById("replayBtn");

const typingText = document.getElementById("typingText");


// YOUR PERSONAL BENGALI LOVE LETTER

const message = `আফিফা আমার প্রিন্সেস,

দেখতে দেখতে আরেকটা বছর চলে গেলো। তুমি জানো আমার জীবনের সবচেয়ে বড় চাওয়া পাওয়া হলো তোমার সাথে সারাটা জীবন কাটানো।

আমি জানি আমি ততোটা যোগ্যতা রাখি না। কিন্তু আমার জীবনে তুমি মানে সবকিছু। তুমিই শুরু আর তুমিই শেষ। তোমার কথা ভেবে দিনের শুরুটা হয় আর তোমাকে দিয়েই দিনের শেষটা হয়।

আরেকটা বছর চলে গেলো। এভাবে সহস্র বছর তোমার সাথে কাটাতে চাই আফিফা। আমাকে ছেড়ে কোনদিন যেয়ো না। আমি এই কষ্ট সহ্য করতে পারবো না।

ইনশাআল্লাহ খুব তাড়াতাড়ি আমি কিছু একটা করবো এরপর তোমাকে বিয়ে করবো। ততদিন আমার সাথে থেকে আমার জন্য একটু অপেক্ষা কইরো?

এভাবে সামনের সবগুলো বছর আমরা একসাথে, ভালোবেসে, পাশে থেকে কাটাবো আফিফা।

Happy New Year 2027 Afifa! 💝

May Allah bless you and keep you happy forever and ever ❤️`;


// START EXPERIENCE

startBtn.addEventListener("click", () => {

    welcome.style.display = "none";

    giftSection.style.display = "block";

});


// OPEN GIFT

openGiftBtn.addEventListener("click", () => {

    if (giftWrapper.classList.contains("open")) return;

    openGiftBtn.disabled = true;

    giftWrapper.classList.add("open");

    launchFireworks();

    setTimeout(() => {

        giftSection.style.display = "none";

        letterSection.style.display = "block";

        typeMessage();

        launchFireworks();

    }, 1100);

});


// TYPING ANIMATION

let typingInterval;

function typeMessage() {

    typingText.textContent = "";

    let index = 0;

    clearInterval(typingInterval);

    typingInterval = setInterval(() => {

        typingText.textContent += message[index];

        index++;

        if (index >= message.length) {

            clearInterval(typingInterval);

        }

    }, 25);

}


// REPLAY EXPERIENCE

replayBtn.addEventListener("click", () => {

    clearInterval(typingInterval);

    letterSection.style.display = "none";

    giftSection.style.display = "block";

    giftWrapper.classList.remove("open");

    openGiftBtn.disabled = false;

    typingText.textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// FIREWORKS ANIMATION

const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

let particles = [];

let animationId = null;


function resizeCanvas() {

    const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = window.innerWidth * ratio;

    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}


resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// CREATE FIREWORKS

function launchFireworks() {

    const colors = [
        "#ff5c91",
        "#ffd2df",
        "#ff174f",
        "#ffffff",
        "#ff9fba"
    ];

    for (let burst = 0; burst < 3; burst++) {

        const x = Math.random() * window.innerWidth;

        const y = 100 + Math.random() *
            window.innerHeight * 0.45;

        for (let i = 0; i < 45; i++) {

            const angle = (Math.PI * 2 * i) / 45;

            const speed = 1 + Math.random() * 3;

            particles.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,

                vy: Math.sin(angle) * speed,

                life: 70,

                color: colors[
                    Math.floor(Math.random() * colors.length)
                ]

            });

        }

    }

    if (!animationId) {

        animateFireworks();

    }

}


// ANIMATE FIREWORKS

function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {

        p.x += p.vx;

        p.y += p.vy;

        p.vy += 0.025;

        p.life--;

        ctx.globalAlpha = p.life / 70;

        ctx.fillStyle = p.color;

        ctx.beginPath();

        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);

        ctx.fill();

    });

    ctx.globalAlpha = 1;

    if (particles.length > 0) {

        animationId = requestAnimationFrame(animateFireworks);

    } else {

        cancelAnimationFrame(animationId);

        animationId = null;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

    }

}
