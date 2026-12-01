/* ===== Bookstore & Stationery - Bahi Group ===== */

function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
    }
}

function setupEvents() {
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");
    if (navToggle && mainNav) {
        navToggle.addEventListener("click", () => {
            const open = mainNav.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(open));
            navToggle.innerHTML = `<i data-lucide="${open ? "x" : "menu"}"></i>`;
            initIcons();
        });
        mainNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.innerHTML = `<i data-lucide="menu"></i>`;
                initIcons();
            });
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
    setupEvents();
    initIcons();
    if (window.lucide) {
        window.addEventListener("load", initIcons);
    }
});
