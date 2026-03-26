// 🔥 PROGRESS BAR
window.addEventListener("scroll", () => {
    let scrollTop = document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let progress = (scrollTop / height) * 100;
    document.getElementById("progressBar").style.width = progress + "%";
});

// 🔥 TOC ACTIVE HIGHLIGHT
const sections = document.querySelectorAll("article section");
const links = document.querySelectorAll(".toc a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// 🔥 LIKE BUTTON TOGGLE
const likeBtn = document.getElementById("likeBtn");

likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");

    if (likeBtn.classList.contains("liked")) {
        likeBtn.innerHTML = '<i class="fa fa-heart"></i> Liked';
    } else {
        likeBtn.innerHTML = '<i class="fa fa-heart"></i> Like';
    }
});