const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    navList.classList.toggle("active");
    menuToggle.classList.toggle("active");
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navList.classList.remove("active");
        menuToggle.classList.remove("active");
    });
});