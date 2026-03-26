const dropdown = document.querySelector(".dropdown");
let timeout;

/* ===== HOVER OPEN/CLOSE ===== */

dropdown.addEventListener("mouseenter", () => {
    clearTimeout(timeout);
    dropdown.classList.add("open");
});

dropdown.addEventListener("mouseleave", () => {
    timeout = setTimeout(() => {
        dropdown.classList.remove("open");

        document.querySelectorAll(".submenu").forEach(el => {
            el.classList.remove("open");
        });

    }, 200); // 🔥 delay prevents flicker
});

/* ===== SUBMENU HOVER ===== */

document.querySelectorAll(".submenu").forEach(menu => {
    menu.addEventListener("mouseenter", () => {
        menu.classList.add("open");
    });

    menu.addEventListener("mouseleave", () => {
        menu.classList.remove("open");
    });
});

/* ===== MOBILE CLICK SUPPORT ===== */

document.querySelectorAll(".submenu > a").forEach(link => {
    link.addEventListener("click", (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            link.parentElement.classList.toggle("open");
        }
    });
});