// =========================
// MOBILE MENU
// =========================

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// CLOSE MENU ON LINK CLICK

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// =========================
// HEADER BACKGROUND
// =========================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background =
        "rgba(5,8,22,0.95)";

        header.style.backdropFilter =
        "blur(18px)";

    }

    else{

        header.style.background =
        "rgba(5,8,22,0.8)";

    }

});

// =========================
// SCROLL ANIMATION
// =========================

const cards = document.querySelectorAll(
    ".feature-card, .stats-card, .review-card"
);

function revealCards(){

    const triggerBottom =
    window.innerHeight - 100;

    cards.forEach(card => {

        const cardTop =
        card.getBoundingClientRect().top;

        if(cardTop < triggerBottom){

            card.style.opacity = "1";

            card.style.transform =
            "translateY(0)";

        }

    });

}

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
    "translateY(40px)";

    card.style.transition =
    "0.6s ease";

});

window.addEventListener("scroll",
revealCards);

revealCards();