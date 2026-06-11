// =========================
// Typing Animation
// =========================

const typingText = [
    "Aspiring Full-Stack Developer",
    "Java Developer",
    "AI Enthusiast",
    "Problem Solver",
    "Web Developer"
];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");

function type() {

    if (charIndex < typingText[textIndex].length) {

        typingElement.textContent +=
        typingText[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(type, 100);

    } else {

        setTimeout(erase, 2000);
    }
}

function erase() {

    if (charIndex > 0) {

        typingElement.textContent =
        typingText[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(erase, 50);

    } else {

        textIndex++;

        if (textIndex >= typingText.length) {
            textIndex = 0;
        }

        setTimeout(type, 300);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (typingElement) {
        type();
    }
});

// =========================
// Scroll Reveal Animation
// =========================

function reveal() {

    const reveals =
    document.querySelectorAll(".reveal");

    reveals.forEach((element) => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }
    });
}

window.addEventListener("scroll", reveal);
reveal();

// =========================
// Achievement Counter
// =========================

const counters =
document.querySelectorAll(".counter");

const speed = 200;

const startCounter = () => {

    counters.forEach(counter => {

        const updateCount = () => {

            const target =
            +counter.getAttribute("data-target");

            const count =
            +counter.innerText;

            const increment =
            Math.ceil(target / speed * 10);

            if (count < target) {

                counter.innerText =
                count + increment;

                setTimeout(updateCount, 20);

            } else {

                counter.innerText = target + "+";
            }
        };

        updateCount();
    });
};

const achievementSection =
document.querySelector("#achievements");

let counterStarted = false;

window.addEventListener("scroll", () => {

    if (!achievementSection) return;

    const sectionTop =
    achievementSection.getBoundingClientRect().top;

    if (
        sectionTop < window.innerHeight &&
        !counterStarted
    ) {

        startCounter();
        counterStarted = true;
    }
});

// =========================
// Active Navbar Link
// =========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.clientHeight;

        if (
            pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add("active");
        }
    });
});

// =========================
// Navbar Shadow on Scroll
// =========================

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
        "0 0 30px rgba(56,189,248,0.35)";

    } else {

        navbar.style.boxShadow =
        "0 0 20px rgba(56,189,248,0.10)";
    }
});

// =========================
// Smooth Scroll
// =========================

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target =
        document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// =========================
// Fade-in Hero
// =========================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";
});

// =========================
// Console Signature 😎
// =========================

console.log(
"🚀 Portfolio Developed by Shlok Pandey"
);

