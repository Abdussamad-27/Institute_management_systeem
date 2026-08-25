// =======================================
// Institute Management System
// Main JavaScript
// =======================================

// Wait until the page loads
document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // Mobile Menu
    // ===============================

    const menuToggle = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", () => {

            navbar.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (navbar.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

    }

    // ===============================
    // Close Menu After Clicking Link
    // ===============================

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (window.innerWidth <= 768) {

                navbar.classList.remove("active");

                const icon = menuToggle.querySelector("i");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        });

    });

    // ===============================
    // Active Page Highlight
    // ===============================

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active");

        }

    });

});

/* ==========================================
   HERO SECTION
========================================== */

// Animated Counter
const statNumbers = document.querySelectorAll(".stat-card h2");

const animateCounter = (counter) => {

    const target = parseInt(counter.innerText);
    const suffix = counter.innerText.replace(/[0-9]/g, "");

    let current = 0;
    const increment = Math.max(1, Math.ceil(target / 100));

    const updateCounter = () => {

        current += increment;

        if (current >= target) {
            counter.innerText = target + suffix;
        } else {
            counter.innerText = current + suffix;
            requestAnimationFrame(updateCounter);
        }

    };

    updateCounter();

};

// Run counters only once
const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            statNumbers.forEach(counter => animateCounter(counter));

            observer.disconnect();

        }

    });

}, {
    threshold: 0.5
});

const statsSection = document.querySelector(".hero-stats");

if (statsSection) {
    observer.observe(statsSection);
}

// Smooth scroll when clicking the scroll-down icon
const scrollDown = document.querySelector(".scroll-down");

if (scrollDown) {

    scrollDown.addEventListener("click", () => {

        const nextSection = document.querySelector("#about");

        if (nextSection) {

            nextSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}