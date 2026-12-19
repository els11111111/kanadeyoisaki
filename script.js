
// ======================================
// KANADE'S LITTLE WEBSITE ♡
// ======================================

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");

    menuToggle.textContent =
        navigation.classList.contains("active") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// FLOATING DECORATIONS
const symbols = ["♡", "✧", "♪", "♫", "✦", "⋆", "☾", "❀"];

function createFloatingSymbol() {
    const symbol = document.createElement("span");

    symbol.classList.add("floating-symbol");
    symbol.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    symbol.style.left = Math.random() * 100 + "vw";
    symbol.style.bottom = "-20px";
    symbol.style.fontSize = (14 + Math.random() * 23) + "px";
    symbol.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(symbol);

    setTimeout(() => {
        symbol.remove();
    }, 6500);
}

// CREATE A NEW FLOATING SYMBOL EVERY SO OFTEN
setInterval(createFloatingSymbol, 650);

// LITTLE SCROLL REVEAL
const revealElements = document.querySelectorAll(
    ".section-heading, .profile-card, .detail-card, .reason-card, .member-card, .favourite-card, .music-card, .gallery-item, .nightcord-banner"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// ADD REVEAL STYLES
const revealStyle = document.createElement("style");

revealStyle.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(22px);
        transition: opacity .7s ease, transform .7s ease;
    }

    .reveal.revealed {
        opacity: 1;
        transform: translateY(0);
    }
`;

document.head.appendChild(revealStyle);
