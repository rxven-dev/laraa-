document.addEventListener("DOMContentLoaded", () => {
    const section = document.getElementById("reasons");
    if (!section) return;

    // Add or edit your special dates here (Format: "YYYY-MM-DD")
    const specialDates = {
        "2026-11-22": {
            title: "Day One 💖",
            tag: "Anniversary",
            note: "The day everything officially started for us. Still the best decision I've ever made."
        },
        "2026-12-22": {
            title: "1 Month Together 🎀",
            tag: "Monthsary",
            note: "One whole month of laughs, late-night talks, and falling even harder for you."
        },
        "2026-12-25": {
            title: "Our First Christmas 🎄",
            tag: "Holiday",
            note: "Spending Christmas knowing I have you made the whole season feel warmer."
        },
        "2026-12-31": {
            title: "New Year's Eve 2026 ✨",
            tag: "Countdown",
            note: "Ending 2026 with my favorite person. Ready for every single day of 2027 with you."
        },
        "2027-01-01": {
            title: "Happy New Year 2027! 🥂",
            tag: "New Year",
            note: "Here's to a whole new year of food trips, cute dates, and making more memories together."
        },
        "2027-01-22": {
            title: "2 Months Together 💕",
            tag: "Monthsary",
            note: "Two months in and you still give me butterflies every single day."
        },
        "2027-02-14": {
            title: "Valentine's Day 🌹",
            tag: "Special",
            note: "Our very first Valentine's Day together. Save the date—I've got a surprise planned."
        },
        "2027-02-22": {
            title: "3 Months Together 🧸",
            tag: "Monthsary",
            note: "Three months of us. Thank you for being my safe space and my favorite notification."
        }
    };

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // Start on December 2026 (right before New Year 2027)
    let viewYear = 2026;
    let viewMonth = 11; // 0-indexed (11 = December)
    let selectedKey = "2026-12-31";

    function formatKey(y, m, d) {
        return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    }

    function renderCalendar() {
        const firstDay = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const today = new Date();
        const todayKey = formatKey(today.getFullYear(), today.getMonth(), today.getDate());

        // Build calendar day cells
        let cellsHTML = "";
        for (let i = 0; i < firstDay; i++) {
            cellsHTML += `<div class="cal-day empty"></div>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const key = formatKey(viewYear, viewMonth, day);
            const hasEvent = Boolean(specialDates[key]);
            const isSelected = key === selectedKey;
            const isToday = key === todayKey;

            cellsHTML += `
                <button
                    class="cal-day ${hasEvent ? "has-event" : ""} ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}"
                    data-key="${key}"
                    aria-label="${monthNames[viewMonth]} ${day}, ${viewYear}">
                    <span>${day}</span>
                    ${hasEvent ? `<i class="event-dot"></i>` : ""}
                </button>
            `;
        }

        // Right-side note details
        const selectedEvent = specialDates[selectedKey];
        const [sY, sM, sD] = selectedKey.split("-").map(Number);
        const prettyDate = `${monthNames[sM - 1]} ${sD}, ${sY}`;

        // Upcoming special dates list
        const upcomingList = Object.entries(specialDates)
            .slice(0, 4)
            .map(([key, ev]) => {
                const [y, m, d] = key.split("-").map(Number);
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
                    </button>
                `;
            }).join("");

        section.innerHTML = `
            <div class="cal-header">
                <div class="mem-subtitle-pill">
                    <span class="pulse-dot"></span>
                    <span>Our Dates • Since Nov 22, 2026</span>
                </div>
                <h2>Our Calendar <span>📅</span></h2>
                <p class="mem-hint">Tap any glowing date to read its note</p>
            </div>

            <div class="cal-layout">
                <!-- LEFT: CLEAR GLASS CALENDAR GRID -->
                <div class="glass-card cal-card">
                    <div class="cal-nav">
                        <button class="cal-arrow" id="prevMonthBtn" aria-label="Previous month">
                            <i class="fa-solid fa-chevron-left"></i>
                        </button>
                        <h3>${monthNames[viewMonth]} ${viewYear}</h3>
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

                <!-- RIGHT: SELECTED DATE NOTE + QUICK JUMPS -->
                <div class="glass-card cal-side-card">
                    <div class="selected-note-box">
                        <span class="note-date-pill">${prettyDate}</span>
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
                        <h5>Special Dates</h5>
                        <div class="upcoming-list">
                            ${upcomingList}
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Month navigation
        document.getElementById("prevMonthBtn").addEventListener("click", () => {
            viewMonth--;
            if (viewMonth < 0) {
                viewMonth = 11;
                viewYear--;
            }
            renderCalendar();
        });

        document.getElementById("nextMonthBtn").addEventListener("click", () => {
            viewMonth++;
            if (viewMonth > 11) {
                viewMonth = 0;
                viewYear++;
            }
            renderCalendar();
        });

        // Click any date cell
        section.querySelectorAll(".cal-day[data-key]").forEach(btn => {
            btn.addEventListener("click", () => {
                selectedKey = btn.dataset.key;
                renderCalendar();
            });
        });

        // Quick jump buttons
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
    }

    renderCalendar();
});