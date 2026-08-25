// =======================================
// Dark Mode Script
// Institute Management System
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    const icon = themeToggle.querySelector("i");

    // Load saved theme
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        body.classList.add("dark-mode");
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }

    // Toggle Theme
    themeToggle.addEventListener("click", () => {

        body.classList.toggle("dark-mode");

        if (body.classList.contains("dark-mode")) {

            localStorage.setItem("theme", "dark");

            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");

        } else {

            localStorage.setItem("theme", "light");

            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");

        }

    });

});