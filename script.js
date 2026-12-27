// 
const BIRTHDAY = "2010-12-30";

// 
const REASONS = [
    "не любишь спорить🙄🙄🙄",
    "говоришь все прямо",
    "имеешь свое мнение",
    "знаешь себе цену ",
    "Просто потому что ты — это ты "
];

let reasonIndex = 0;

// 
function openGift() {
    const intro = document.getElementById("intro");
    const gift = document.getElementById("gift");

    intro.hidden = true;
    intro.style.display = "none";

    gift.hidden = false;
    gift.style.display = "block";

    window.scrollTo(0, 0);
}

// 
function showCard() {
    const scene = document.getElementById("cardScene");
    scene.hidden = false;
    scene.scrollIntoView({ behavior: "smooth" });
}

// 
function toggleCard() {
    const card = document.getElementById("card");
    const opened = card.classList.toggle("open");

    if (opened) {
        setTimeout(function () {
            const surprise = document.getElementById("surprise");
            surprise.hidden = false;
            surprise.scrollIntoView({ behavior: "smooth" });
        }, 900);
    }
}

// 
function blowCandles() {
    const cake = document.getElementById("cake");
    if (cake.classList.contains("out")) return;

    cake.classList.add("out");
    document.getElementById("blowBtn").style.display = "none";
    document.getElementById("cakeMsg").textContent = "Загадай желание ♡";

    launchConfetti();

    // Через пару секунд открываем список причин
    setTimeout(function () {
        const reasons = document.getElementById("reasons");
        reasons.hidden = false;
        reasons.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 2200);
}

// 
function addReason() {
    const list = document.getElementById("reasonList");
    const btn = document.getElementById("reasonBtn");

    if (reasonIndex < REASONS.length) {
        const li = document.createElement("li");
        li.textContent = REASONS[reasonIndex];
        list.appendChild(li);
        reasonIndex++;
        li.scrollIntoView({ behavior: "smooth", block: "center" });
        btn.textContent = "Ещё одна причина ";
    }

    if (reasonIndex >= REASONS.length) {
        btn.textContent = "И это только начало ";
        btn.disabled = true;
        launchConfetti();
    }
}

// 
function launchConfetti() {
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#f4b9ca", "#df6a83", "#fce7eb", "#c7798a", "#ffd6e0", "#ffffff"];
    const pieces = [];

    for (let i = 0; i < 150; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: -20 - Math.random() * canvas.height * 0.5,
            w: 8 + Math.random() * 8,
            h: 5 + Math.random() * 7,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: 2 + Math.random() * 3,
            sway: Math.random() * Math.PI * 2,
            swaySpeed: 0.02 + Math.random() * 0.04,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.2,
            petal: Math.random() < 0.5
        });
    }

    const start = performance.now();

    function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;

        for (const p of pieces) {
            p.y += p.speed;
            p.sway += p.swaySpeed;
            p.x += Math.sin(p.sway) * 1.2;
            p.angle += p.spin;

            if (p.y < canvas.height + 20) alive = true;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.fillStyle = p.color;

            if (p.petal) {
                ctx.beginPath();
                ctx.ellipse(0, 0, p.w / 1.5, p.h, 0, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            }
            ctx.restore();
        }

        if (alive && now - start < 8000) {
            requestAnimationFrame(frame);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    requestAnimationFrame(frame);
}// Счётчик прожитых дней
(function () {
    const target = document.getElementById("daysCount");
    if (!target) return;
    const days = Math.floor((Date.now() - new Date(BIRTHDAY)) / 86400000);
    target.textContent = days.toLocaleString("ru-RU");
})();
