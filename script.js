
/* AYMAN - PERSONAL & PROFESSIONAL PORTFOLIO */

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Reveal content when sections enter the screen
const revealItems = document.querySelectorAll(
    ".hero-text, .hero-visual, .section-heading, .about-description, .info-card, .interest-item, .contact-content"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

revealItems.forEach(item => {
    item.classList.add("reveal");
    revealObserver.observe(item);
});

console.log("Welcome to Ayman's personal portfolio!");
