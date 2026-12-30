document.addEventListener("DOMContentLoaded", () => {
    const SECRET_PIN = "1122"; // <-- Change this to your real 4-digit passcode (e.g. Nov 22 = "1122")
    const PIN_LENGTH = SECRET_PIN.length;
    let enteredPin = "";

    // Build full-screen lock overlay
    const overlay = document.createElement("div");
    overlay.className = "lock-overlay";
    overlay.id = "lockOverlay";

    overlay.innerHTML = `
        <!-- Ambient Drifting Glass Orbs (fills the background) -->
        <div class="lock-bg-orbs" aria-hidden="true">
            <span class="l-orb l-orb-1"></span>
            <span class="l-orb l-orb-2"></span>
            <span class="l-orb l-orb-3"></span>
            <span class="l-orb l-orb-4"></span>
        </div>

        <div class="lock-shell" id="lockCard">
            <!-- LEFT: EDITORIAL WELCOME PANEL -->
            <div class="lock-welcome">
                <div class="lock-pill">
                    <span class="lock-pulse"></span>
                    <span>Since Nov 22, 2026</span>
                </div>

                <h1>For My Favorite Person <span>♡</span></h1>
                <p class="lock-desc">
                    A little corner of the internet made just for you—filled with our time together,
                    memories, and a letter waiting for 2027.
                </p>

                <div class="lock-meta-grid">
                    <div class="lock-mini-card">
                        <span class="lm-label">CHAPTER</span>
                        <strong class="lm-val">2026 → 2027</strong>
                    </div>
                    <div class="lock-mini-card">
                        <span class="lm-label">HINT</span>
                        <strong class="lm-val">Our Day (MMDD)</strong>
                    </div>
                </div>

                <div class="lock-countdown-mini" id="lockCountdownMini">
                    ✨ Counting down to 2027...
                </div>
            </div>

            <!-- RIGHT: CLEAR LIQUID GLASS KEYPAD -->
            <div class="lock-pad-panel">
                <div class="lock-icon-wrap">
                    <i class="fa-solid fa-lock"></i>
                </div>
                <h2>Enter Passcode</h2>
                <p class="lock-subtitle">Unlock our New Year gift</p>

                <div class="pin-dots" id="pinDots">
                    ${Array.from({ length: PIN_LENGTH }).map(() => `<span class="dot"></span>`).join("")}
                </div>

                <div class="lock-error" id="lockError"></div>

                <div class="keypad" id="lockKeypad">
                    ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `
                        <button type="button" class="key-btn" data-key="${n}">${n}</button>
                    `).join("")}
                    <button type="button" class="key-btn action-btn" data-action="clear" aria-label="Clear">
                        <i class="fa-solid fa-rotate-left"></i>
                    </button>
                    <button type="button" class="key-btn" data-key="0">0</button>
                    <button type="button" class="key-btn action-btn" data-action="delete" aria-label="Delete">
                        <i class="fa-solid fa-delete-left"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    const lockShell = document.getElementById("lockCard");
    const dots = overlay.querySelectorAll(".dot");
    const errorEl = document.getElementById("lockError");
    const lockCountdownEl = document.getElementById("lockCountdownMini");

    // Live mini countdown to 2027 on the lock screen
    function updateLockCountdown() {
        const now = new Date();
        const ny2027 = new Date("2027-01-01T00:00:00");
        const diff = ny2027 - now;

        if (diff <= 0) {
            lockCountdownEl.textContent = "🥂 Happy New Year 2027, My Love!";
            return;
        }
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        lockCountdownEl.textContent = `✨ 2027 in ${days}d ${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`;
    }
    updateLockCountdown();
    setInterval(updateLockCountdown, 15000);

    function updateDots() {
        dots.forEach((dot, idx) => {
            dot.classList.toggle("filled", idx < enteredPin.length);
        });
    }

    function unlockSite() {
        errorEl.textContent = "";
        overlay.classList.add("unlocked");
        document.body.style.overflow = "";
        setTimeout(() => overlay.remove(), 700);
    }

    function triggerWrong() {
        errorEl.textContent = "Try our special date (MMDD) 💗";
        lockShell.classList.remove("shake");
        void lockShell.offsetWidth; // restart animation
        lockShell.classList.add("shake");

        setTimeout(() => {
            enteredPin = "";
            updateDots();
        }, 420);
    }

    function handleDigit(digit) {
        if (enteredPin.length >= PIN_LENGTH) return;
        errorEl.textContent = "";
        enteredPin += digit;
        updateDots();

        if (enteredPin.length === PIN_LENGTH) {
            setTimeout(() => {
                if (enteredPin === SECRET_PIN) {
                    unlockSite();
                } else {
                    triggerWrong();
                }
            }, 140);
        }
    }

    // Button clicks
    overlay.querySelectorAll(".key-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.dataset.key;
            const action = btn.dataset.action;

            if (key !== undefined) {
                handleDigit(key);
            } else if (action === "delete") {
                enteredPin = enteredPin.slice(0, -1);
                errorEl.textContent = "";
                updateDots();
            } else if (action === "clear") {
                enteredPin = "";
                errorEl.textContent = "";
                updateDots();
            }
        });
    });

    // Keyboard support
    document.addEventListener("keydown", (e) => {
        if (overlay.classList.contains("unlocked")) return;
        if (/^[0-9]$/.test(e.key)) {
            handleDigit(e.key);
        } else if (e.key === "Backspace") {
            enteredPin = enteredPin.slice(0, -1);
            errorEl.textContent = "";
            updateDots();
        } else if (e.key === "Escape") {
            enteredPin = "";
            errorEl.textContent = "";
            updateDots();
        }
    });
});