
// AMINA PORTFOLIO - JAVASCRIPT

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

// Mobile Navigation
if (menuToggle && navLinks) {
    const closeMenu = () => {
        navLinks.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');

        menuToggle.innerHTML = '<i data-lucide="menu"></i>';

        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');

        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation' : 'Open navigation'
        );

        menuToggle.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        if (window.lucide) {
            window.lucide.createIcons();
        }
    });

    // Close menu after clicking a navigation link
    navItems.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when screen becomes desktop size
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
}

// Automatic Footer Year
const year = document.getElementById('currentYear');

if (year) {
    year.textContent = new Date().getFullYear();
}

// Initialize Lucide Icons
if (window.lucide) {
    window.lucide.createIcons();
}

console.log("Amina's portfolio loaded successfully.");
