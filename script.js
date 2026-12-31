document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".content-section, .footer-section");
    const navItems = document.querySelectorAll(".nav-item");
    const siteName = document.getElementById("siteName");

    let isClickScrolling = false;
    let clickScrollTimer = null;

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

    // 1. Move the blue line immediately when a menu link is clicked
    navItems.forEach((item) => {
        item.addEventListener("click", () => {
            const targetId = item.getAttribute("href").replace("#", "");
            setActiveNav(targetId);

            isClickScrolling = true;
            clearTimeout(clickScrollTimer);
            clickScrollTimer = setTimeout(() => {
                isClickScrolling = false;
            }, 900);
        });
    });

    // 2. Update the blue line while scrolling normally
    function updateActiveOnScroll() {
        if (isClickScrolling) return;

        const scrollBottom = window.scrollY + window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        // Only highlight CONTACT when scrolled all the way to the bottom
        if (docHeight - scrollBottom <= 10) {
            setActiveNav("contact");
            return;
        }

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
