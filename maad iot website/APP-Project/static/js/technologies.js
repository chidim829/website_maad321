// ===== FILTER FUNCTION =====
const buttons = document.querySelectorAll(".filter-btn");
const groups = document.querySelectorAll(".tech-group");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        groups.forEach(group => {
            if (filter === "all" || group.dataset.category === filter) {
                group.style.display = "block";
            } else {
                group.style.display = "none";
            }
        });
    });
});


// ===== SCROLL ANIMATION =====
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));


// ===== MODAL POPUP =====
const modal = document.getElementById("techModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".tech-card").forEach(card => {
    card.addEventListener("click", () => {
        modalTitle.innerText = card.dataset.name;
        modalText.innerText = card.dataset.info;
        modal.classList.add("open");
    });
});

closeBtn.onclick = () => modal.classList.remove("open");

window.onclick = (e) => {
    if (e.target === modal) {
        modal.classList.remove("open");
    }
};