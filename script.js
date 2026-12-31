document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".content-section, .footer-section");
    const navItems = document.querySelectorAll(".nav-item");
    const siteName = document.getElementById("siteName");

    let activeByClick = null;

    function setActiveNav(id) {
        navItems.forEach((item) => {
            item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
        });

        if (id === "about") {
            siteName.classList.remove("show");
        } else {
            siteName.classList.add("show");
        }
    }

    // 1. Clicking any menu item immediately locks the blue line onto that item
    navItems.forEach((item) => {
        item.addEventListener("click", () => {
            const targetId = item.getAttribute("href").replace("#", "");
            activeByClick = targetId;
            setActiveNav(targetId);
        });
    });

    // 2. When you manually scroll with the mouse wheel, track the section normally
    window.addEventListener("wheel", () => {
        activeByClick = null;
    }, { passive: true });

    window.addEventListener("touchmove", () => {
        activeByClick = null;
    }, { passive: true });

    function updateActiveOnScroll() {
        if (activeByClick) return;

        const navOffset = 150;
        let currentId = "about";

        sections.forEach((section) => {
            const top = section.getBoundingClientRect().top;
            if (top <= navOffset) {
                currentId = section.getAttribute("id");
            }
        });

        setActiveNav(currentId);
    }

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    updateActiveOnScroll();
});
