document.addEventListener("DOMContentLoaded", () => {
    // ===== 1. LIVE TIME TOGETHER TRACKER (SINCE NOV 22, 2026) =====
    const startDate = new Date("November 22, 2026 00:00:00").getTime();

    const tDays = document.getElementById("tDays");
    const tHours = document.getElementById("tHours");
    const tMinutes = document.getElementById("tMinutes");
    const tSeconds = document.getElementById("tSeconds");
    const totalWeeksEl = document.getElementById("totalWeeks");
    const totalHoursEl = document.getElementById("totalHours");
    const totalMinutesEl = document.getElementById("totalMinutes");

    function pad(n) {
        return String(n).padStart(2, "0");
    }

    function updateTogetherTime() {
        const now = new Date().getTime();
        const diff = Math.max(0, now - startDate);

        const totalSec = Math.floor(diff / 1000);
        const totalMin = Math.floor(totalSec / 60);
        const totalHrs = Math.floor(totalMin / 60);
        const days = Math.floor(totalHrs / 24);
        const weeks = Math.floor(days / 7);

        const hrs = totalHrs % 24;
        const mins = totalMin % 60;
        const secs = totalSec % 60;

        if (tDays) tDays.textContent = days;
        if (tHours) tHours.textContent = pad(hrs);
        if (tMinutes) tMinutes.textContent = pad(mins);
        if (tSeconds) tSeconds.textContent = pad(secs);

        if (totalWeeksEl) totalWeeksEl.textContent = weeks.toLocaleString();
        if (totalHoursEl) totalHoursEl.textContent = totalHrs.toLocaleString();
        if (totalMinutesEl) totalMinutesEl.textContent = totalMin.toLocaleString();
    }

    updateTogetherTime();
    setInterval(updateTogetherTime, 1000);

    // ===== 2. LIVE NEW YEAR 2027 COUNTDOWN =====
    const countdownText = document.getElementById("countdownText");
    const targetDate = new Date("January 1, 2027 00:00:00").getTime();

    function updateCountdown() {
        if (!countdownText) return;
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance <= 0) {
            countdownText.innerHTML = "Happy New Year 2027, My Love! 🎆🥂";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownText.innerHTML = `2027 in: <strong>${days}d ${hours}h ${minutes}m ${seconds}s</strong> ✨`;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ===== 3. BUILD THE FULL POPUP LETTER MODAL =====
    const modalOverlay = document.createElement("div");
    modalOverlay.className = "letter-modal-overlay";
    modalOverlay.id = "letterModalOverlay";

    modalOverlay.innerHTML = `
        <div class="letter-modal-card" role="dialog" aria-modal="true">
            <button class="modal-close-btn" id="closeLetterBtn" aria-label="Close letter">&times;</button>
            <div class="modal-seal">💖</div>
            <div class="modal-tag">✨ Special New Year Gift ✨</div>
            <h2>Happy New Year 2027!</h2>

            <div class="modal-letter-text">
                My Dearest,<br><br>
                As 2026 comes to an end, I just want to say thank you for being the absolute best part of my year. Every laugh, every late-night talk, and every cute little moment with you meant the world to me.<br><br>
                My wishes for us in <strong>2027</strong>:
                <ul class="wish-list">
                    <li>More food trips & sweet dates together 🍦</li>
                    <li>More giggles, hugs, and endless memories 📸</li>
                    <li>Always cheering for each other's dreams ✨</li>
                </ul>
                No matter what 2027 brings, I'm so excited to face it all right next to you.
                <div class="modal-signature">
                    Forever yours,<br>
                    <strong>Your Biggest Fan ♡</strong>
                </div>
            </div>

            <button class="cute-btn" id="sendLoveBackBtn">
                I Love You Too! 🎆
            </button>
        </div>
    `;

    document.body.appendChild(modalOverlay);

    // ===== 4. BUILD THE "OPEN OR LATER?" FLYING ENVELOPE PROMPT =====
    const flyPrompt = document.createElement("div");
    flyPrompt.className = "fly-prompt-overlay";
    flyPrompt.id = "flyPromptOverlay";

    flyPrompt.innerHTML = `
        <div class="fly-prompt-card">
            <div class="fly-env-big">💌</div>
            <h3>You got a special letter!</h3>
            <p>A cute 2027 New Year note just flew in for you ♡</p>
            <div class="fly-prompt-actions">
                <button class="cute-btn" id="flyOpenNowBtn">Open Now!</button>
                <button class="later-btn" id="flyLaterBtn">Later</button>
            </div>
        </div>
    `;

    document.body.appendChild(flyPrompt);

    // ===== 5. SPARKLE & HEART CONFETTI HELPER =====
    function burstSparkles(x, y, count = 20) {
        const emojis = ["💖", "✨", "🎆", "🎀", "💗", "🥂", "🌸"];
        for (let i = 0; i < count; i++) {
            const el = document.createElement("div");
            el.className = "burst-heart";
            el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            el.style.left = (x + (Math.random() - 0.5) * 200) + "px";
            el.style.top = (y + (Math.random() - 0.5) * 100) + "px";
            el.style.fontSize = (Math.random() * 14 + 18) + "px";
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1200);
        }
    }

    // ===== 6. OPEN, CLOSE & FLYING LETTER TRIGGER =====
    const openBtn = document.getElementById("openLetterBtn");
    const closeBtn = document.getElementById("closeLetterBtn");
    const loveBackBtn = document.getElementById("sendLoveBackBtn");
    const flyOpenNowBtn = document.getElementById("flyOpenNowBtn");
    const flyLaterBtn = document.getElementById("flyLaterBtn");

    function openLetter(x = window.innerWidth / 2, y = window.innerHeight / 2) {
        modalOverlay.classList.add("show");
        burstSparkles(x, y, 22);
    }

    function closeLetter() {
        modalOverlay.classList.remove("show");
    }

    function closeFlyPrompt() {
        flyPrompt.classList.add("hide");
        setTimeout(() => {
            flyPrompt.classList.remove("show", "hide");
        }, 350);
    }

    // Called automatically by lock.js right after password 9999 succeeds!
    window.triggerFlyingLetter = function () {
        flyPrompt.classList.add("show");
    };

    // Choice 1: Open Now!
    flyOpenNowBtn.addEventListener("click", (e) => {
        closeFlyPrompt();
        setTimeout(() => openLetter(e.clientX, e.clientY), 250);
    });

    // Choice 2: Later
    flyLaterBtn.addEventListener("click", closeFlyPrompt);

    // Home page button (lets her open it anytime if she clicked "Later")
    if (openBtn) {
        openBtn.addEventListener("click", (e) => openLetter(e.clientX, e.clientY));
    }

    closeBtn.addEventListener("click", closeLetter);

    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) closeLetter();
    });

    loveBackBtn.addEventListener("click", (e) => {
        burstSparkles(e.clientX, e.clientY, 22);
        loveBackBtn.innerText = "Yay! Happy 2027, Baby! 😘";
        setTimeout(() => {
            closeLetter();
            loveBackBtn.innerText = "I Love You Too! 🎆";
        }, 900);
    });
});