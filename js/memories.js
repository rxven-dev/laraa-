document.addEventListener("DOMContentLoaded", () => {
    const memoriesData = [
        { src: "https://i.ibb.co/qYPG9dbN/a0955534-740f-496b-8a79-2e21e36f971d.jpg", emoji: "💖", category: "🫶", label: "Favorite Moment", caption: "The day my heart knew it was yours." },
        { src: "https://i.ibb.co/wNdkG1TB/d82dffd3-ddca-4bee-81cb-33abbf137f4e.jpg", emoji: "✨", category: "🫶", label: "Sweet Memory", caption: "Every second with you feels effortless." },
        { src: "https://i.ibb.co/LDjDLtSM/be94e3e1-35a4-4339-8674-c846ed5a171e.jpg", emoji: "🌸", category: "🫶", label: "Always You", caption: "Still my favorite face to see." },
        { src: "https://i.ibb.co/C5RwrRBR/76907c0b-0d37-437c-9eec-4859fef3ea8a.jpg", emoji: "📸", category: "🫶", label: "Cute Snapshot", caption: "Saved in my gallery forever." },
        { src: "https://i.ibb.co/1tnc2kHv/e2fcc14f-8459-4726-ad6c-1f6fd13420b9.jpg", emoji: "💗", category: "🫶", label: "Together", caption: "My favorite place is right next to you." },
        { src: "https://i.ibb.co/d08zzXYG/85aca3dd-e215-4bf5-b3a4-23acff61730c.jpg", emoji: "🌙", category: "🫶", label: "Cozy Times", caption: "When minutes feel like seconds with you." },
        { src: "https://i.ibb.co/qYPG9dbN/a0955534-740f-496b-8a79-2e21e36f971d.jpg", emoji: "🎀", category: "🫶", label: "Little Joy", caption: "You make ordinary days feel special." },
        { src: "https://i.ibb.co/kgxxxg0P/742ecd23-4dc9-484c-a0fe-33e85002b024.jpg", emoji: "💕", category: "🫶", label: "Golden Moment", caption: "I could replay this day forever." },
        { src: "https://i.ibb.co/q3Fzyz3f/bf930603-4d13-40ac-b2ec-e4b8915a398e.jpg", emoji: "🍓", category: "🫶", label: "Soft Smile", caption: "The smile that makes my whole day better." },
        { src: "https://i.ibb.co/27G46Kpj/3aab3e6d-090a-48ba-8d52-bf30f26ad42a.jpg", emoji: "✨", category: "🫶", label: "Best Part", caption: "Out of everything this year, it was you." },
        { src: "https://i.ibb.co/5Wx6vymD/efe19fad-875e-48c6-8ed8-5a38afd356e3.jpg", emoji: "💌", category: "🫶", label: "My Person", caption: "So lucky I get to call you mine." },
        { src: "https://i.ibb.co/C5nJ1PvB/44764ba4-bc71-4c51-82ba-70b88bb71249.jpg", emoji: "🌷", category: "🫶", label: "Pure Happiness", caption: "Laughing with you is my favorite sound." },
        { src: "https://i.ibb.co/yzGkJZF/0f1d7b72-347a-446a-b47d-f56139520de1.jpg", emoji: "🤍", category: "🫶", label: "Unforgettable", caption: "One of the many reasons I adore you." },
        { src: "https://i.ibb.co/fVf2TZwH/e624c4f6-0e92-4ebd-b15b-bbe460ffebe9.jpg", emoji: "💖", category: "🫶", label: "Just Us", caption: "No matter where we are, it feels like home." },
        { src: "https://i.ibb.co/xSLPcDGT/bcaaa712-c8fe-472a-8d47-35dc9f05b4b1.jpg", emoji: "🥂", category: "🫶", label: "Here's to 2027", caption: "So excited for every memory coming next." },
        { src: "https://i.ibb.co/zHRmx0P7/4aa861c2-9150-4ba5-9dd9-75881051ace8.jpg", emoji: "🌸", category: "🫶", label: "Pretty View", caption: "Still can't get over how stunning you are." },
        { src: "https://i.ibb.co/n8mnc2GC/7f28f34a-cf41-49f5-9082-c6c40da1a0b8.jpg", emoji: "💗", category: "🫶", label: "Forever Yours", caption: "Always cheering for us, today and always." }
    ];

    const section = document.getElementById("memories");
    if (!section) return;

    let currentIdx = 0;
    let deckIdx = 0;
    let isPaused = false;
    const likedSet = new Set();

    section.innerHTML = `
        <div class="mem-header">
            <div class="mem-subtitle-pill">
                <span class="pulse-dot"></span>
                <span>Since Nov 22, 2026 • ${memoriesData.length} Moments Saved</span>
            </div>
            <h2>Our Memories <span>📸</span></h2>
            <p class="mem-hint">Tap any photo to open • Switch view below</p>

            <!-- LIQUID GLASS VIEW SWITCHER -->
            <div class="mem-controls">
                <div class="mem-mode-switch" role="tablist">
                    <button class="mem-mode-btn active" data-mode="flow">
                        <i class="fa-solid fa-film"></i> Flow
                    </button>
                    <button class="mem-mode-btn" data-mode="deck">
                        <i class="fa-solid fa-layer-group"></i> Deck
                    </button>
                    <button class="mem-mode-btn" data-mode="grid">
                        <i class="fa-solid fa-grip"></i> Album
                    </button>
                </div>

                <button class="mem-pill-btn" id="memPauseBtn" title="Pause or Play Flow">
                    <i class="fa-solid fa-pause"></i>
                    <span>Pause</span>
                </button>
            </div>
        </div>

        <!-- 1. FLOW (DUAL MARQUEE) -->
        <div class="mem-view active" id="viewFlow">
            <div class="marquee-wrapper" id="marqueeWrapper">
                <div class="marquee-row">
                    <div class="marquee-track track-left" id="trackRow1"></div>
                </div>
                <div class="marquee-row">
                    <div class="marquee-track track-right" id="trackRow2"></div>
                </div>
            </div>
        </div>

        <!-- 2. DECK (INTERACTIVE STACK) -->
        <div class="mem-view" id="viewDeck">
            <div class="deck-stage">
                <div class="deck-stack" id="deckStack"></div>
                <div class="deck-actions">
                    <button class="deck-circle-btn" id="deckPrev" aria-label="Previous">
                        <i class="fa-solid fa-chevron-left"></i>
                    </button>
                    <button class="deck-circle-btn heart-btn" id="deckLove" aria-label="Send Love">
                        <i class="fa-solid fa-heart"></i>
                    </button>
                    <button class="deck-circle-btn" id="deckShuffle" aria-label="Shuffle">
                        <i class="fa-solid fa-shuffle"></i>
                    </button>
                    <button class="deck-circle-btn" id="deckNext" aria-label="Next">
                        <i class="fa-solid fa-chevron-right"></i>
                    </button>
                </div>
                <div class="deck-counter" id="deckCounter">1 / ${memoriesData.length}</div>
            </div>
        </div>

        <!-- 3. ALBUM (CLEAN GRID) -->
        <div class="mem-view" id="viewGrid">
            <div class="mem-album-grid" id="albumGrid"></div>
        </div>
    `;

    // ===== UPGRADED LIGHTBOX POPUP =====
    const lightbox = document.createElement("div");
    lightbox.className = "mem-lightbox";
    lightbox.id = "memLightbox";
    lightbox.innerHTML = `
        <div class="mem-lightbox-card" id="memLbCard">
            <div class="mem-lb-top">
                <span class="mem-lb-counter" id="memLbCounter">1 / ${memoriesData.length}</span>
                <div class="mem-lb-top-btns">
                    <button class="mem-lb-heart" id="memLbHeart" aria-label="Like">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                    <button class="mem-lb-close" id="memLbClose" aria-label="Close">&times;</button>
                </div>
            </div>

            <div class="mem-lb-media-wrap">
                <button class="mem-lb-nav prev" id="memLbPrev" aria-label="Previous">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <div class="mem-lb-media" id="memLbMedia"></div>
                <button class="mem-lb-nav next" id="memLbNext" aria-label="Next">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
            </div>

            <span class="mem-lb-badge" id="memLbBadge"></span>
            <h3 id="memLbTitle"></h3>
            <p id="memLbCaption"></p>
        </div>
    `;
    document.body.appendChild(lightbox);

    const row1 = document.getElementById("trackRow1");
    const row2 = document.getElementById("trackRow2");
    const wrapper = document.getElementById("marqueeWrapper");
    const albumGrid = document.getElementById("albumGrid");
    const deckStack = document.getElementById("deckStack");
    const deckCounter = document.getElementById("deckCounter");
    const pauseBtn = document.getElementById("memPauseBtn");

    function createCardHTML(item, idx) {
        return `
            <div class="mem-card" data-idx="${idx}">
                <span class="mem-num-badge">#${String(idx + 1).padStart(2, "0")}</span>
                <img src="${item.src}" alt="${item.label}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="mem-placeholder" style="display:none;">
                    <span class="mem-ph-emoji">${item.emoji}</span>
                    <span class="mem-ph-label">${item.label}</span>
                </div>
                <div class="mem-card-overlay">
                    <span class="mem-tag">${item.emoji} ${item.category}</span>
                    <h4>${item.label}</h4>
                    <p>${item.caption}</p>
                </div>
            </div>
        `;
    }

    function spawnFloatingHearts(originEl, count = 6) {
        const rect = originEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const icons = ["💗", "💖", "💕", "✨", "🫶"];

        for (let i = 0; i < count; i++) {
            const h = document.createElement("span");
            h.className = "mem-float-heart";
            h.textContent = icons[Math.floor(Math.random() * icons.length)];
            h.style.left = `${cx + (Math.random() * 50 - 25)}px`;
            h.style.top = `${cy + (Math.random() * 20 - 10)}px`;
            h.style.fontSize = `${1.1 + Math.random() * 0.8}rem`;
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 1100);
        }
    }

    // ===== LIGHTBOX FUNCTIONS =====
    function syncHeartUI() {
        const heartBtn = document.getElementById("memLbHeart");
        if (!heartBtn) return;
        const liked = likedSet.has(currentIdx);
        heartBtn.classList.toggle("liked", liked);
        heartBtn.innerHTML = liked
            ? '<i class="fa-solid fa-heart"></i>'
            : '<i class="fa-regular fa-heart"></i>';
    }

    function renderLightbox(idx) {
        currentIdx = (idx + memoriesData.length) % memoriesData.length;
        const item = memoriesData[currentIdx];

        const media = document.getElementById("memLbMedia");
        const badge = document.getElementById("memLbBadge");
        const title = document.getElementById("memLbTitle");
        const caption = document.getElementById("memLbCaption");
        const counter = document.getElementById("memLbCounter");

        media.innerHTML = `<img src="${item.src}" alt="${item.label}" onerror="this.outerHTML='<div class=\\'mem-lb-placeholder\\'><span>${item.emoji}</span></div>'">`;
        badge.textContent = `${item.emoji} ${item.label}`;
        title.textContent = item.label;
        caption.textContent = item.caption;
        counter.textContent = `${currentIdx + 1} / ${memoriesData.length}`;
        syncHeartUI();
    }

    function openLightbox(idx) {
        renderLightbox(idx);
        lightbox.classList.add("show");
    }

    function closeLightbox() {
        lightbox.classList.remove("show");
    }

    // ===== RENDER FLOW (MARQUEE) =====
    function renderMarquee() {
        const indexed = memoriesData.map((item, originalIndex) => ({ ...item, originalIndex }));
        const splitA = indexed.filter((_, i) => i % 2 === 0);
        const splitB = indexed.filter((_, i) => i % 2 === 1);

        const buildLoop = (arr) => arr.concat(arr).map(item => createCardHTML(item, item.originalIndex)).join("");
        row1.innerHTML = buildLoop(splitA);
        row2.innerHTML = buildLoop(splitB);

        wrapper.querySelectorAll(".mem-card").forEach(card => {
            card.addEventListener("click", () => openLightbox(Number(card.dataset.idx)));
        });
    }

    // ===== RENDER ALBUM GRID =====
    function renderAlbum() {
        albumGrid.innerHTML = memoriesData
            .map((item, idx) => `
                <div class="mem-album-card" data-idx="${idx}">
                    <img src="${item.src}" alt="${item.label}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="mem-placeholder" style="display:none;">
                        <span class="mem-ph-emoji">${item.emoji}</span>
                    </div>
                    <div class="mem-album-caption">
                        <strong>${item.label}</strong>
                        <span>${item.emoji}</span>
                    </div>
                </div>
            `).join("");

        albumGrid.querySelectorAll(".mem-album-card").forEach(card => {
            card.addEventListener("click", () => openLightbox(Number(card.dataset.idx)));
        });
    }

    // ===== RENDER DECK STACK =====
    function renderDeck() {
        const total = memoriesData.length;
        const visible = [];
        for (let i = 0; i < 4; i++) {
            visible.push((deckIdx + i) % total);
        }

        deckStack.innerHTML = visible.reverse().map((memIdx, revPos) => {
            const pos = 3 - revPos; // 0 = front card, 1/2/3 = behind
            const item = memoriesData[memIdx];
            const rot = pos === 0 ? 0 : pos === 1 ? 4 : pos === 2 ? -4 : 7;
            const scale = 1 - pos * 0.05;
            const ty = pos * 12;
            const opacity = pos === 3 ? 0.4 : 1 - pos * 0.12;

            return `
                <div class="deck-card ${pos === 0 ? "is-front" : ""}" data-idx="${memIdx}"
                     style="transform: translate3d(0, ${ty}px, 0) scale(${scale}) rotate(${rot}deg); opacity: ${opacity}; z-index: ${10 - pos};">
                    <img src="${item.src}" alt="${item.label}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="mem-placeholder" style="display:none;">
                        <span class="mem-ph-emoji">${item.emoji}</span>
                        <span class="mem-ph-label">${item.label}</span>
                    </div>
                    <div class="deck-card-info">
                        <span class="mem-tag">${item.emoji} #${String(memIdx + 1).padStart(2, "0")}</span>
                        <h3>${item.label}</h3>
                        <p>${item.caption}</p>
                    </div>
                </div>
            `;
        }).join("");

        deckCounter.textContent = `${deckIdx + 1} / ${total}`;

        const front = deckStack.querySelector(".deck-card.is-front");
        if (front) {
            front.addEventListener("click", () => openLightbox(deckIdx));
        }
    }

    function stepDeck(dir) {
        const front = deckStack.querySelector(".deck-card.is-front");
        if (front) {
            front.style.transform = `translate3d(${dir * 120}%, -18px, 0) rotate(${dir * 14}deg)`;
            front.style.opacity = "0";
        }
        setTimeout(() => {
            deckIdx = (deckIdx + dir + memoriesData.length) % memoriesData.length;
            renderDeck();
        }, 180);
    }

    // ===== VIEW SWITCHER =====
    const modeBtns = section.querySelectorAll(".mem-mode-btn");
    const views = {
        flow: document.getElementById("viewFlow"),
        deck: document.getElementById("viewDeck"),
        grid: document.getElementById("viewGrid")
    };

    modeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const mode = btn.dataset.mode;
            modeBtns.forEach(b => b.classList.toggle("active", b === btn));
            Object.entries(views).forEach(([key, el]) => {
                el.classList.toggle("active", key === mode);
            });
            pauseBtn.style.display = mode === "flow" ? "inline-flex" : "none";
        });
    });

    // Pause / Play Marquee
    pauseBtn.addEventListener("click", () => {
        isPaused = !isPaused;
        wrapper.classList.toggle("is-paused", isPaused);
        pauseBtn.innerHTML = isPaused
            ? '<i class="fa-solid fa-play"></i><span>Play</span>'
            : '<i class="fa-solid fa-pause"></i><span>Pause</span>';
    });

    // Deck Buttons
    document.getElementById("deckPrev").addEventListener("click", () => stepDeck(-1));
    document.getElementById("deckNext").addEventListener("click", () => stepDeck(1));
    document.getElementById("deckShuffle").addEventListener("click", () => {
        let next = Math.floor(Math.random() * memoriesData.length);
        if (next === deckIdx && memoriesData.length > 1) next = (next + 1) % memoriesData.length;
        deckIdx = next;
        renderDeck();
    });
    document.getElementById("deckLove").addEventListener("click", (e) => {
        likedSet.add(deckIdx);
        spawnFloatingHearts(e.currentTarget, 8);
    });

    // Lightbox Controls
    document.getElementById("memLbClose").addEventListener("click", closeLightbox);
    document.getElementById("memLbPrev").addEventListener("click", () => renderLightbox(currentIdx - 1));
    document.getElementById("memLbNext").addEventListener("click", () => renderLightbox(currentIdx + 1));
    document.getElementById("memLbHeart").addEventListener("click", (e) => {
        if (likedSet.has(currentIdx)) {
            likedSet.delete(currentIdx);
        } else {
            likedSet.add(currentIdx);
            spawnFloatingHearts(e.currentTarget, 7);
        }
        syncHeartUI();
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard support inside Lightbox
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("show")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") renderLightbox(currentIdx - 1);
        if (e.key === "ArrowRight") renderLightbox(currentIdx + 1);
    });

    // Touch swipe inside Lightbox
    let touchStartX = 0;
    lightbox.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 45) {
            renderLightbox(dx < 0 ? currentIdx + 1 : currentIdx - 1);
        }
    }, { passive: true });

    renderMarquee();
    renderDeck();
    renderAlbum();
});