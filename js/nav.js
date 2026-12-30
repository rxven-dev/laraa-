document.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector(".liquid-nav");
    if (!nav) return;

    const navItems = Array.from(nav.querySelectorAll(".nav-item"));
    const pages = document.querySelectorAll(".page");

    // Create the sliding glass pill inside the nav
    const indicator = document.createElement("div");
    indicator.className = "nav-indicator";
    nav.prepend(indicator);

    let activeItem = nav.querySelector(".nav-item.active") || navItems[0];
    let isDragging = false;

    // Position the pill directly under a specific nav item
    function moveToItem(item) {
        if (!item) return;
        const navRect = nav.getBoundingClientRect();
        const itemRect = item.getBoundingClientRect();
        const offsetX = itemRect.left - navRect.left - 7; // matches nav padding
        indicator.style.width = `${itemRect.width}px`;
        indicator.style.transform = `translateX(${offsetX}px)`;
    }

    // Move the pill freely to follow cursor / finger X position
    function followPointer(clientX) {
        const navRect = nav.getBoundingClientRect();
        const pillWidth = indicator.offsetWidth || (navRect.width - 14) / navItems.length;
        const minX = 0;
        const maxX = navRect.width - 14 - pillWidth;

        let x = clientX - navRect.left - 7 - pillWidth / 2;
        x = Math.max(minX, Math.min(x, maxX));
        indicator.style.transform = `translateX(${x}px)`;

        // Find the closest item under the pointer
        let closest = activeItem;
        let minDist = Infinity;
        navItems.forEach((item) => {
            const r = item.getBoundingClientRect();
            const center = r.left + r.width / 2;
            const dist = Math.abs(clientX - center);
            if (dist < minDist) {
                minDist = dist;
                closest = item;
            }
        });
        return closest;
    }

    // Switch active page
    function activateItem(item) {
        if (!item) return;
        activeItem = item;
        const targetId = item.getAttribute("data-target");

        navItems.forEach((i) => i.classList.remove("active"));
        item.classList.add("active");

        pages.forEach((p) => {
            p.classList.toggle("active", p.id === targetId);
        });

        moveToItem(item);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Click navigation
    navItems.forEach((item) => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            activateItem(item);
        });

        // Smooth hover preview on desktop mouse
        item.addEventListener("mouseenter", () => {
            if (!isDragging) moveToItem(item);
        });
    });

    // Snap back to active tab when mouse leaves the nav bar
    nav.addEventListener("mouseleave", () => {
        if (!isDragging) moveToItem(activeItem);
    });

    // Touch / Pointer Swipe support
    nav.addEventListener("pointerdown", (e) => {
        isDragging = true;
        nav.classList.add("is-dragging");
        nav.setPointerCapture(e.pointerId);
        followPointer(e.clientX);
    });

    nav.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        const hovered = followPointer(e.clientX);
        navItems.forEach((i) => i.classList.toggle("active", i === hovered));
    });

    function endDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        nav.classList.remove("is-dragging");
        const closest = followPointer(e.clientX);
        activateItem(closest);
    }

    nav.addEventListener("pointerup", endDrag);
    nav.addEventListener("pointercancel", endDrag);

    // Initial position + keep aligned on resize
    requestAnimationFrame(() => moveToItem(activeItem));
    window.addEventListener("resize", () => moveToItem(activeItem));
});