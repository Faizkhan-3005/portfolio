/*
 * pot.js - Portfolio Landing Page Interactivity
 * Adds dynamic features like smooth scrolling and header effects.
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. Smooth Scroll for Navigation Links
    // ----------------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Check if the link is a local anchor (starts with # and is not just '#')
            if (this.getAttribute('href').length > 1) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    // Use smooth scroll behavior
                    window.scrollTo({
                        top: targetElement.offsetTop - 70, // Offset by 70px for fixed header
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ----------------------------------------------------------------------
    // 2. Header Style Change on Scroll
    // ----------------------------------------------------------------------
    const header = document.querySelector('header');
    const scrollThreshold = 100; // Pixels scrolled before changing header style

    function handleScroll() {
        if (window.scrollY > scrollThreshold) {
            // Add a class to make the header background opaque
            header.classList.add('scrolled');
        } else {
            // Remove the class when scrolled back to the top
            header.classList.remove('scrolled');
        }
    }

    // Attach the scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Initial check in case the page loads already scrolled (e.g., refreshing deep link)
    handleScroll();

    // ----------------------------------------------------------------------
    // 3. Scroll Indicator Logic (Optional: Hides once scrolled past a point)
    // ----------------------------------------------------------------------
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const heroSection = document.querySelector('.hero');
    const heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;

    function checkScrollIndicator() {
        if (!scrollIndicator) return;
        
        // Hide the scroll indicator once the user scrolls down past the hero section
        if (window.scrollY > heroHeight - 50) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    }
    
    window.addEventListener('scroll', checkScrollIndicator);
    checkScrollIndicator(); // Run on load
});