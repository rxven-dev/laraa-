document.addEventListener("DOMContentLoaded", () => {
    const START_DATE = new Date("2026-11-22T00:00:00");   // When you got together
    const UNLOCK_DATE = new Date("2027-01-01T00:00:00");  // 12:00 AM, Jan 1, 2027

    const openBtn = document.getElementById("openLetterBtn");
    const countdownEl = document.getElementById("countdownText");

    // Live Tracker elements (Breakdown)
    const tYears = document.getElementById("tYears");
    const tMonths = document.getElementById("tMonths");
    const tWeeks = document.getElementById("tWeeks");
    const tDays = document.getElementById("tDays");
    const tHours = document.getElementById("tHours");
    const tMinutes = document.getElementById("tMinutes");
    const tSeconds = document.getElementById("tSeconds");

    // Our Time in Numbers elements (Exact Totals)
    const totalMonthsEl = document.getElementById("totalMonths");
    const totalWeeksEl = document.getElementById("totalWeeks");
    const totalDaysEl = document.getElementById("totalDays");
    const totalHoursEl = document.getElementById("totalHours");
    const totalMinutesEl = document.getElementById("totalMinutes");
    const totalSecondsEl = document.getElementById("totalSeconds");

    function updateTimeTogether() {
        const now = new Date();
        const diff = Math.max(0, now - START_DATE);

        // Exact Totals (using true average month = 30.436875 days)
        const totalSeconds = Math.floor(diff / 1000);
        const totalMinutes = Math.floor(totalSeconds / 60);
        const totalHours = Math.floor(totalMinutes / 60);
        const totalDays = Math.floor(totalHours / 24);
        const totalWeeksExact = (diff / (1000 * 60 * 60 * 24 * 7)).toFixed(2);
        const totalMonthsExact = (diff / (1000 * 60 * 60 * 24 * 30.436875)).toFixed(2);

        // Exact Calendar Years & Months for the top breakdown
        let years = now.getFullYear() - START_DATE.getFullYear();
        let months = now.getMonth() - START_DATE.getMonth();

        let anchor = new Date(START_DATE.getTime());
        anchor.setFullYear(START_DATE.getFullYear() + years, START_DATE.getMonth() + months);

        if (anchor > now) {
            months -= 1;
            anchor = new Date(START_DATE.getTime());
            anchor.setFullYear(START_DATE.getFullYear() + years, START_DATE.getMonth() + months);
        }

        if (months < 0) {
            years -= 1;
            months += 12;
        }

        const remDiff = Math.max(0, now - anchor);
        const remSeconds = Math.floor(remDiff / 1000);
        const remTotalDays = Math.floor(remSeconds / (60 * 60 * 24));

        const weeks = Math.floor(remTotalDays / 7);
        const days = remTotalDays % 7;
        const hours = Math.floor((remSeconds / (60 * 60)) % 24);
        const minutes = Math.floor((remSeconds / 60) % 60);
        const seconds = remSeconds % 60;

        // Update Top Breakdown
        if (tYears) tYears.textContent = years;
        if (tMonths) tMonths.textContent = months;
        if (tWeeks) tWeeks.textContent = weeks;
        if (tDays) tDays.textContent = days;
        if (tHours) tHours.textContent = String(hours).padStart(2, "0");
        if (tMinutes) tMinutes.textContent = String(minutes).padStart(2, "0");
        if (tSeconds) tSeconds.textContent = String(seconds).padStart(2, "0");

        // Update "Our Time in Numbers" 6-card grid
        if (totalMonthsEl) totalMonthsEl.textContent = totalMonthsExact;
        if (totalWeeksEl) totalWeeksEl.textContent = totalWeeksExact;
        if (totalDaysEl) totalDaysEl.textContent = totalDays.toLocaleString();
        if (totalHoursEl) totalHoursEl.textContent = totalHours.toLocaleString();
        if (totalMinutesEl) totalMinutesEl.textContent = totalMinutes.toLocaleString();
        if (totalSecondsEl) totalSecondsEl.textContent = totalSeconds.toLocaleString();
    }

    // Create the Modal Overlay
    const overlay = document.createElement("div");
    overlay.className = "letter-modal-overlay";
    overlay.id = "letterModalOverlay";
    overlay.innerHTML = `
        <div class="letter-modal-card" id="letterModalCard">
            <button class="modal-close-btn" id="closeLetterModal" aria-label="Close">&times;</button>
            <div id="letterModalContent"></div>
        </div>
    `;
    document.body.appendChild(overlay);

    const contentEl = document.getElementById("letterModalContent");
    const closeBtn = document.getElementById("closeLetterModal");

    function getTimeLeft() {
        const now = new Date();
        const diff = UNLOCK_DATE - now;
        if (diff <= 0) return null;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        return { days, hours, minutes, seconds };
    }

    function updateCountdownPill() {
        const left = getTimeLeft();
        if (!countdownEl) return;

        if (!left) {
            countdownEl.textContent = "🥂 Happy New Year 2027, Babyy!";
        } else {
            countdownEl.textContent = `2027 in: ${left.days}d ${String(left.hours).padStart(2, "0")}h ${String(left.minutes).padStart(2, "0")}m ${String(left.seconds).padStart(2, "0")}s`;
        }
    }

    function renderModalContent() {
        const left = getTimeLeft();

        if (left) {
            contentEl.innerHTML = `
                <div class="modal-seal">🔒</div>
                <span class="modal-tag">Opens at 12:00 AM</span>
                <h2>Not Yet, Babyy! 💗</h2>
                <div class="modal-letter-text" style="text-align: center;">
                    <p style="margin-bottom: 12px;">
                        This New Year letter unlocks right when the clock hits <strong>12:00 AM on January 1, 2027</strong>.
                    </p>
                    <p style="font-size: 1.25rem; color: #ef4f7c; font-family: 'Fredoka', sans-serif;" id="modalLockTimer">
                        ${left.days}d ${String(left.hours).padStart(2, "0")}h ${String(left.minutes).padStart(2, "0")}m ${String(left.seconds).padStart(2, "0")}s
                    </p>
                    <p style="margin-top: 10px; font-size: 0.85rem; opacity: 0.8;">
                        Come back at midnight, my love ✨
                    </p>
                </div>
            `;
        } else {
            contentEl.innerHTML = `
                <div class="modal-seal">🥂</div>
                <span class="modal-tag">Happy New Year 2027</span>
                <h2>Happy New Year, Babyy! 💗</h2>
                <div class="modal-letter-text">
                    <p>
                        Happy new year babyy! I can’t imagine we made it this far, even when there are times it’s so difficult—but it’s normal in relationships.
                    </p>
                    <p style="margin-top: 12px;">
                        I hope we still fight for this and never change what we have. I do love you every day. Thank you, and here’s to more years, months, and days to come.
                    </p>
                    <p class="modal-signature">
                        I love you so muchh babyy mwaamwaaa! 💕
                    </p>
                </div>
            `;
        }
    }

    function openModal() {
        renderModalContent();
        overlay.classList.add("show");
    }

    function closeModal() {
        overlay.classList.remove("show");
    }

    if (openBtn) {
        openBtn.addEventListener("click", openModal);
    }

    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal();
    });

    // Live updates every second
    setInterval(() => {
        updateTimeTogether();
        updateCountdownPill();
        if (overlay.classList.contains("show")) {
            const left = getTimeLeft();
            const modalTimer = document.getElementById("modalLockTimer");
            if (left && modalTimer) {
                modalTimer.textContent = `${left.days}d ${String(left.hours).padStart(2, "0")}h ${String(left.minutes).padStart(2, "0")}m ${String(left.seconds).padStart(2, "0")}s`;
            } else if (!left && modalTimer) {
                renderModalContent();
            }
        }
    }, 1000);

    updateTimeTogether();
    updateCountdownPill();
});