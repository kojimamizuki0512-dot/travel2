document.addEventListener('DOMContentLoaded', () => {

    // --- Hamburger Menu for Mobile ---
    const hamburger = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('is-active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('is-active');
        });
    });


    // --- Scroll Animation ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });

});