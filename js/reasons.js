document.addEventListener("DOMContentLoaded", () => {
    const section = document.getElementById("reasons");
    if (!section) return;

    const START_DATE = new Date("2026-11-22T00:00:00");

    // Add or edit your special dates here (Format: "YYYY-MM-DD")
    const specialDates = {
        "2026-11-22": {
            title: "Day One 💖",
            tag: "Anniversary",
            emoji: "💖",
            note: "The day everything officially started for us. Still the best decision I've ever made."
        },
        "2026-12-22": {
            title: "1 Month Together 🎀",
            tag: "Monthsary",
            emoji: "🎀",
            note: "One whole month of laughs, late-night talks, and falling even harder for you."
        },
        "2026-12-25": {
            title: "Our First Christmas 🎄",
            tag: "Holiday",
            emoji: "🎄",
            note: "Spending Christmas knowing I have you made the whole season feel warmer."
        },
        "2026-12-31": {
            title: "New Year's Eve 2026 ✨",
            tag: "Countdown",
            emoji: "✨",
            note: "Ending 2026 with my favorite person. Ready for every single day of 2027 with you."
        },
        "2027-01-01": {
            title: "Happy New Year 2027! 🥂",
            tag: "New Year",
            emoji: "🥂",
            note: "Here's to a whole new year of food trips, cute dates, and making more memories together."
        },
        "2027-01-22": {
            title: "2 Months Together 💕",
            tag: "Monthsary",
            emoji: "💕",
            note: "Two months in and you still give me butterflies every single day."
        },
        "2027-02-14": {
            title: "Valentine's Day 🌹",
            tag: "Special",
            emoji: "🌹",
            note: "Our very first Valentine's Day together. Save the date—I've got a surprise planned."
        },
        "2027-02-22": {
            title: "3 Months Together 🧸",
            tag: "Monthsary",
            emoji: "🧸",
            note: "Three months of us. Thank you for being my safe space and my favorite notification."
        }
    };

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const nowInit = new Date();
    let viewYear = nowInit.getFullYear();
    let viewMonth = nowInit.getMonth();
    let selectedKey = formatKey(nowInit.getFullYear(), nowInit.getMonth(), nowInit.getDate());
    let activeFilter = "all"; // "all" | "upcoming" | "past"

    function formatKey(y, m, d) {
        return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    }

    function parseKey(key) {
        const [y, m, d] = key.split("-").map(Number);
        return new Date(y, m - 1, d);
    }

    function startOfDay(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }

    function daysBetween(a, b) {
        return Math.round((startOfDay(b) - startOfDay(a)) / (1000 * 60 * 60 * 24));
    }

    function getRelativeBadge(key) {
        const today = startOfDay(new Date());
        const target = parseKey(key);
        const diff = daysBetween(today, target);

        if (diff === 0) return { text: "Today!", cls: "is-today" };
        if (diff === 1) return { text: "Tomorrow", cls: "is-soon" };
        if (diff > 1) return { text: `In ${diff} days`, cls: "is-upcoming" };
        if (diff === -1) return { text: "Yesterday", cls: "is-past" };
        return { text: `${Math.abs(diff)} days ago`, cls: "is-past" };
    }

    function getNextMilestone() {
        const today = startOfDay(new Date());
        const entries = Object.entries(specialDates)
            .map(([key, ev]) => ({ key, ev, diff: daysBetween(today, parseKey(key)) }))
            .filter(item => item.diff >= 0)
            .sort((a, b) => a.diff - b.diff);
        return entries[0] || null;
    }

    function spawnMiniHearts(el) {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const icons = ["💗", "💖", "✨", "💕"];
        for (let i = 0; i < 4; i++) {
            const h = document.createElement("span");
            h.className = "cal-float-heart";
            h.textContent = icons[i % icons.length];
            h.style.left = `${cx + (Math.random() * 26 - 13)}px`;
            h.style.top = `${cy - 6}px`;
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 900);
        }
    }

    function renderCalendar() {
        const firstDay = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const today = startOfDay(new Date());
        const todayKey = formatKey(today.getFullYear(), today.getMonth(), today.getDate());
        const nextMilestone = getNextMilestone();

        // Build calendar cells
        let cellsHTML = "";
        for (let i = 0; i < firstDay; i++) {
            cellsHTML += `<div class="cal-day empty"></div>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const key = formatKey(viewYear, viewMonth, day);
            const ev = specialDates[key];
            const hasEvent = Boolean(ev);
            const isSelected = key === selectedKey;
            const isToday = key === todayKey;

            cellsHTML += `
                <button
                    class="cal-day ${hasEvent ? "has-event" : ""} ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}"
                    data-key="${key}"
                    aria-label="${monthNames[viewMonth]} ${day}, ${viewYear}">
                    <span class="cal-day-num">${day}</span>
                    ${hasEvent ? `<span class="event-emoji">${ev.emoji}</span>` : ""}
                </button>
            `;
        }

        // Selected date details
        const selectedEvent = specialDates[selectedKey];
        const [sY, sM, sD] = selectedKey.split("-").map(Number);
        const prettyDate = `${monthNames[sM - 1]} ${sD}, ${sY}`;
        const rel = getRelativeBadge(selectedKey);
        const dayOfUs = daysBetween(START_DATE, parseKey(selectedKey)) + 1;
        const dayOfUsLabel = dayOfUs >= 1 ? `Day ${dayOfUs} of Us` : "Before Day One";

        // Filterable Special Dates list
        const allEntries = Object.entries(specialDates).sort(([a], [b]) => a.localeCompare(b));
        const filteredEntries = allEntries.filter(([key]) => {
            const diff = daysBetween(today, parseKey(key));
            if (activeFilter === "upcoming") return diff >= 0;
            if (activeFilter === "past") return diff < 0;
            return true;
        });

        const upcomingListHTML = filteredEntries.length
            ? filteredEntries.map(([key, ev]) => {
                const [y, m, d] = key.split("-").map(Number);
                const badge = getRelativeBadge(key);
                return `
                    <button class="upcoming-item ${key === selectedKey ? "active" : ""}" data-jump="${key}">
                        <div class="up-date">
                            <strong>${d}</strong>
                            <span>${monthNames[m - 1].slice(0, 3)}</span>
                        </div>
                        <div class="up-info">
                            <span class="up-title">${ev.title}</span>
                            <span class="up-tag">${ev.tag} • ${y}</span>
                        </div>
                        <span class="up-badge ${badge.cls}">${badge.text}</span>
                    </button>
                `;
            }).join("")
            : `<p class="up-empty">No dates in this filter yet 🌸</p>`;

        section.innerHTML = `
            <div class="cal-header">
                <div class="mem-subtitle-pill">
                    <span class="pulse-dot"></span>
                    <span>Our Dates • ${allEntries.length} Special Moments</span>
                </div>
                <h2>Our Calendar <span>📅</span></h2>
                <p class="mem-hint">Tap any glowing date to read its note</p>

                ${nextMilestone ? `
                    <button class="next-milestone-pill" id="jumpNextBtn">
                        <span class="nm-label">Next up</span>
                        <span class="nm-title">${nextMilestone.ev.title}</span>
                        <span class="nm-time">${nextMilestone.diff === 0 ? "Today! 🎉" : nextMilestone.diff === 1 ? "Tomorrow" : `in ${nextMilestone.diff}d`}</span>
                    </button>
                ` : ""}
            </div>

            <div class="cal-layout">
                <!-- LEFT: CLEAR GLASS CALENDAR GRID -->
                <div class="glass-card cal-card">
                    <div class="cal-nav">
                        <button class="cal-arrow" id="prevMonthBtn" aria-label="Previous month">
                            <i class="fa-solid fa-chevron-left"></i>
                        </button>
                        <div class="cal-nav-center">
                            <h3>${monthNames[viewMonth]} ${viewYear}</h3>
                            <div class="cal-quick-jumps">
                                <button class="cal-chip" id="jumpTodayBtn">Today</button>
                                <button class="cal-chip" id="jumpDayOneBtn">Day One</button>
                            </div>
                        </div>
                        <button class="cal-arrow" id="nextMonthBtn" aria-label="Next month">
                            <i class="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>

                    <div class="cal-weekdays">
                        ${dayLabels.map(l => `<span>${l}</span>`).join("")}
                    </div>

                    <div class="cal-grid">
                        ${cellsHTML}
                    </div>
                </div>

                <!-- RIGHT: SELECTED DATE NOTE + FILTERABLE TIMELINE -->
                <div class="glass-card cal-side-card">
                    <div class="selected-note-box ${selectedEvent ? "is-special" : ""}">
                        <div class="note-meta-row">
                            <span class="note-date-pill">${prettyDate}</span>
                            <span class="note-rel-pill ${rel.cls}">${rel.text}</span>
                            <span class="note-day-pill">${dayOfUsLabel}</span>
                        </div>
                        ${selectedEvent
                            ? `
                                <span class="note-tag">${selectedEvent.tag}</span>
                                <h4>${selectedEvent.title}</h4>
                                <p>${selectedEvent.note}</p>
                              `
                            : `
                                <h4>Just Another Good Day 🌸</h4>
                                <p>No big holiday marked here—just another day I'm grateful to have you in my life.</p>
                              `
                        }
                    </div>

                    <div class="upcoming-wrap">
                        <div class="upcoming-head">
                            <h5>Special Dates</h5>
                            <div class="cal-filters">
                                <button class="cal-filter-btn ${activeFilter === "all" ? "active" : ""}" data-filter="all">All</button>
                                <button class="cal-filter-btn ${activeFilter === "upcoming" ? "active" : ""}" data-filter="upcoming">Soon</button>
                                <button class="cal-filter-btn ${activeFilter === "past" ? "active" : ""}" data-filter="past">Past</button>
                            </div>
                        </div>
                        <div class="upcoming-list">
                            ${upcomingListHTML}
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Navigation
        document.getElementById("prevMonthBtn").addEventListener("click", () => {
            viewMonth--;
            if (viewMonth < 0) { viewMonth = 11; viewYear--; }
            renderCalendar();
        });

        document.getElementById("nextMonthBtn").addEventListener("click", () => {
            viewMonth++;
            if (viewMonth > 11) { viewMonth = 0; viewYear++; }
            renderCalendar();
        });

        // Quick jumps
        document.getElementById("jumpTodayBtn").addEventListener("click", () => {
            const t = new Date();
            viewYear = t.getFullYear();
            viewMonth = t.getMonth();
            selectedKey = formatKey(viewYear, viewMonth, t.getDate());
            renderCalendar();
        });

        document.getElementById("jumpDayOneBtn").addEventListener("click", () => {
            viewYear = 2026;
            viewMonth = 10; // November
            selectedKey = "2026-11-22";
            renderCalendar();
        });

        const jumpNextBtn = document.getElementById("jumpNextBtn");
        if (jumpNextBtn && nextMilestone) {
            jumpNextBtn.addEventListener("click", () => {
                const [y, m] = nextMilestone.key.split("-").map(Number);
                viewYear = y;
                viewMonth = m - 1;
                selectedKey = nextMilestone.key;
                renderCalendar();
            });
        }

        // Day click
        section.querySelectorAll(".cal-day[data-key]").forEach(btn => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.key;
                const isSpecial = Boolean(specialDates[key]);
                selectedKey = key;
                if (isSpecial) spawnMiniHearts(btn);
                renderCalendar();
            });
        });

        // Timeline jump click
        section.querySelectorAll(".upcoming-item").forEach(btn => {
            btn.addEventListener("click", () => {
                const key = btn.dataset.jump;
                const [y, m] = key.split("-").map(Number);
                viewYear = y;
                viewMonth = m - 1;
                selectedKey = key;
                renderCalendar();
            });
        });

        // Filter buttons
        section.querySelectorAll(".cal-filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                activeFilter = btn.dataset.filter;
                renderCalendar();
            });
        });
    }

    renderCalendar();
});