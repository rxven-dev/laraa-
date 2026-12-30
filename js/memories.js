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

    section.innerHTML = `
        <div class="mem-header">
            <div class="mem-subtitle-pill">
                <span class="pulse-dot"></span>
                <span>Since Nov 22, 2026 • ${memoriesData.length} Moments Saved</span>
            </div>
            <h2>Our Memories <span>📸</span></h2>
            <p class="mem-hint">Hover to pause • Tap any photo to open</p>
        </div>

        <div class="marquee-wrapper" id="marqueeWrapper">
            <div class="marquee-row">
                <div class="marquee-track track-left" id="trackRow1"></div>
            </div>
            <div class="marquee-row">
                <div class="marquee-track track-right" id="trackRow2"></div>
            </div>
        </div>
    `;

    // Lightbox Popup Modal
    const lightbox = document.createElement("div");
    lightbox.className = "mem-lightbox";
    lightbox.id = "memLightbox";
    lightbox.innerHTML = `
        <div class="mem-lightbox-card">
            <button class="mem-lb-close" id="memLbClose" aria-label="Close">&times;</button>
            <div class="mem-lb-media" id="memLbMedia"></div>
            <span class="mem-lb-badge" id="memLbBadge"></span>
            <h3 id="memLbTitle"></h3>
            <p id="memLbCaption"></p>
        </div>
    `;
    document.body.appendChild(lightbox);

    const row1 = document.getElementById("trackRow1");
    const row2 = document.getElementById("trackRow2");
    const wrapper = document.getElementById("marqueeWrapper");

    function createCardHTML(item, idx) {
        return `
            <div class="mem-card" data-idx="${idx}">
                <img src="${item.src}" alt="${item.label}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="mem-placeholder" style="display:none;">
                    <span class="mem-ph-emoji">${item.emoji}</span>
                    <span class="mem-ph-label">${item.label}</span>
                </div>
                <div class="mem-card-overlay">
                    <span class="mem-tag">${item.category}</span>
                    <h4>${item.label}</h4>
                    <p>${item.caption}</p>
                </div>
            </div>
        `;
    }

    function openLightbox(item) {
        const media = document.getElementById("memLbMedia");
        const badge = document.getElementById("memLbBadge");
        const title = document.getElementById("memLbTitle");
        const caption = document.getElementById("memLbCaption");

        media.innerHTML = `<img src="${item.src}" alt="${item.label}" onerror="this.outerHTML='<div class=\\'mem-lb-placeholder\\'><span>${item.emoji}</span></div>'">`;
        badge.textContent = item.category;
        title.textContent = item.label;
        caption.textContent = item.caption;
        lightbox.classList.add("show");
    }

    function closeLightbox() {
        lightbox.classList.remove("show");
    }

    function renderMarquee() {
        const indexed = memoriesData.map((item, originalIndex) => ({ ...item, originalIndex }));
        const splitA = indexed.filter((_, i) => i % 2 === 0);
        const splitB = indexed.filter((_, i) => i % 2 === 1);

        const buildLoop = (arr) => {
            return arr.concat(arr).map(item => createCardHTML(item, item.originalIndex)).join("");
        };

        row1.innerHTML = buildLoop(splitA);
        row2.innerHTML = buildLoop(splitB);

        wrapper.querySelectorAll(".mem-card").forEach(card => {
            card.addEventListener("click", () => {
                const idx = Number(card.dataset.idx);
                openLightbox(memoriesData[idx]);
            });
        });
    }

    document.getElementById("memLbClose").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    renderMarquee();
});