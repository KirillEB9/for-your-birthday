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
    if (!intro || !gift || intro.classList.contains("leaving")) return;

    // Первая страница мягко растворяется
    intro.classList.add("leaving");

    // Через 0.7 секунды прячем её и плавно показываем поздравление
    setTimeout(function () {
        intro.hidden = true;
        intro.style.display = "none";

        gift.hidden = false;
        gift.style.display = "block";

        window.scrollTo(0, 0);
    }, 700);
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
// ---------- Печатающийся заголовок ----------
(function () {
    const title = document.getElementById("typed");
    const btn = document.getElementById("introBtn");
    if (!title) return;

    const text = title.textContent.trim();
    title.textContent = "";
    title.classList.add("typing");
    if (btn) btn.classList.add("wait");

    let i = 0;
    function type() {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(type, 90);
        } else {
            title.classList.remove("typing");
            if (btn) btn.classList.remove("wait");
        }
    }
    setTimeout(type, 600);
})();

// ---------- Плавающие сердечки ----------
(function () {
    const intro = document.getElementById("intro");
    if (!intro) return;

    const box = document.createElement("div");
    box.className = "hearts";
    intro.appendChild(box);

    const symbols = ["♡", "♥", "❤"];

    const timer = setInterval(function () {
        // Когда первая страница скрыта, сердечки останавливаются
        if (intro.hidden || intro.style.display === "none") {
            clearInterval(timer);
            box.remove();
            return;
        }

        const h = document.createElement("span");
        h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        h.style.left = Math.random() * 100 + "%";
        h.style.fontSize = (14 + Math.random() * 26) + "px";

        const dur = 6 + Math.random() * 6;
        h.style.animationDuration = dur + "s";

        box.appendChild(h);
        setTimeout(function () { h.remove(); }, dur * 1000);
    }, 450);
})();// ---------- Торт: ставим свечи и украшения по всему торту ----------
function setCakeMsg(text) {
    const m = document.getElementById("cakeMsg");
    if (m) m.textContent = text;
}

(function () {
    const cake = document.getElementById("cake");
    const palette = document.getElementById("palette");
    const undoBtn = document.getElementById("undoBtn");
    if (!cake || !palette) return;

    const layerTop = cake.querySelector(".layer-top");
    const layerBottom = cake.querySelector(".layer-bottom");
    if (!layerTop || !layerBottom) return;

    let tool = "candle";
    const placed = [];
    const MAX_ITEMS = 40;

    function clamp(v, min, max) {
        return Math.min(Math.max(v, min), max);
    }

    // Выбор украшения
    palette.addEventListener("click", function (e) {
        const btn = e.target.closest(".tool");
        if (!btn) return;
        palette.querySelectorAll(".tool").forEach(function (b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");
        tool = btn.dataset.tool;
    });

    // Клик по любой части торта
    cake.addEventListener("click", function (e) {
        if (cake.classList.contains("out")) return;

        if (placed.length >= MAX_ITEMS) {
            setCakeMsg("Торт уже полностью украшен ♡");
            return;
        }

        const c = cake.getBoundingClientRect();
        const ut = layerTop.getBoundingClientRect();
        const lb = layerBottom.getBoundingClientRect();

        const px = e.clientX - c.left;
        const py = e.clientY - c.top;

        const upperL = ut.left - c.left;
        const upperR = ut.right - c.left;
        const upperTop = ut.top - c.top;
        const upperBottom = ut.bottom - c.top;
        const lowerL = lb.left - c.left;
        const lowerR = lb.right - c.left;
        const lowerBottom = lb.bottom - c.top;

        let x, y, item;

        if (tool === "candle") {
            // Свечи только на верхней поверхности
            if (py > upperTop + 12) {
                setCakeMsg("Свечи ставятся сверху, а украшения можно ставить куда угодно ♡");
                return;
            }
            x = clamp(px, upperL + 16, upperR - 16);
            y = clamp(py, upperTop - 18, upperTop + 4);

            item = document.createElement("div");
            item.className = "candle";
            const flame = document.createElement("div");
            flame.className = "flame";
            item.appendChild(flame);
        } else {
            // Украшения на любой ярус
            y = clamp(py, upperTop - 10, lowerBottom - 12);
            if (y < upperBottom) {
                x = clamp(px, upperL + 14, upperR - 14);
            } else {
                x = clamp(px, lowerL + 14, lowerR - 14);
            }

            item = document.createElement("span");
            item.className = "deco";
            item.textContent = tool;
        }

        item.style.left = x + "px";
        item.style.top = y + "px";
        item.style.zIndex = 10 + Math.round(y);

        cake.appendChild(item);
        placed.push(item);
        setCakeMsg(" ");
    });

    // Убрать последнее
    if (undoBtn) {
        undoBtn.addEventListener("click", function () {
            const last = placed.pop();
            if (last) last.remove();
        });
    }
})();

// Задуть свечи
function blowCandles() {
    const cake = document.getElementById("cake");
    if (!cake || cake.classList.contains("out")) return;

    if (cake.querySelectorAll(".candle").length === 0) {
        setCakeMsg("Сначала поставь хотя бы одну свечу 🕯️");
        return;
    }

    cake.classList.add("out");

    ["blowBtn", "undoBtn", "palette"].forEach(function (id) {
        const node = document.getElementById(id);
        if (node) node.style.display = "none";
    });

    setCakeMsg("Загадай желание ♡");
    launchConfetti();

    setTimeout(function () {
        const reasons = document.getElementById("reasons");
        if (!reasons) return;
        reasons.hidden = false;
        reasons.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 2200);
}
