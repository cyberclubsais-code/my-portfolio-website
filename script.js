// Typing Effect
const roles = ["Web Developer", "Designer", "Freelancer"];
let i = 0;
let j = 0;
let current = "";
let deleting = false;

function type() {
    const element = document.querySelector(".hero p");

    if (!element) return;

    if (!deleting && j <= roles[i].length) {
        current = roles[i].substring(0, j++);
    } else if (deleting && j >= 0) {
        current = roles[i].substring(0, j--);
    }

    element.innerHTML = current;

    if (j === roles[i].length) deleting = true;
    if (j === 0) {
        deleting = false;
        i = (i + 1) % roles.length;
    }

    setTimeout(type, deleting ? 50 : 100);
}

type();

// Smooth Scroll
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});