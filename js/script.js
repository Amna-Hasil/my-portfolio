
// =================================
// AMINA PORTFOLIO - JAVASCRIPT
// =================================

// Mobile Navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

// Toggle mobile menu
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    const isOpen = navLinks.classList.contains('active');

    menuToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    lucide.createIcons();
});

// Close menu after clicking a link
navItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');

        menuToggle.innerHTML = '<i data-lucide="menu"></i>';

        lucide.createIcons();
    });
});

// Initialize Icons
lucide.createIcons();

console.log("Amina's Portfolio Loaded Successfully!");
