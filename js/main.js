document.addEventListener('DOMContentLoaded', () => {
    // --- Custom Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorGlow = document.querySelector('.cursor-glow');
    
    // Check if it's not a touch device to enable custom cursor
    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            // Fast follow for the dot
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            
            // Slight delay for the glow using requestAnimationFrame for smoothness
            // We use standard translation instead of updating top/left continuously 
            // for better performance, but top/left works fine for this simple implementation.
            cursorGlow.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Add hover effect to all links and buttons
        const hoverables = document.querySelectorAll('a, button, .project-card');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Intersection Observer for Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated to keep it visible
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const revealElements = document.querySelectorAll('.reveal-text, .fade-in-up');
    revealElements.forEach(el => {
        observer.observe(el);
    });

    // --- 3D Tilt Effect for Hero Image ---
    const tiltElement = document.getElementById('tilt-element');
    const heroWrapper = document.querySelector('.hero-image-wrapper');
    
    if (tiltElement && window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            // Calculate tilt angles (-15 to 15 degrees)
            const tiltX = (y - 0.5) * -30;
            const tiltY = (x - 0.5) * 30;
            
            tiltElement.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });
    }

    // --- Scroll Parallax for Hero Image ---
    window.addEventListener('scroll', () => {
        if (heroWrapper) {
            const scrollY = window.scrollY;
            heroWrapper.style.transform = `translateY(${scrollY * 0.15}px)`;
        }
    });

    // --- Trigger initial hero animations ---
    setTimeout(() => {
        document.querySelectorAll('.hero .reveal-text').forEach(el => {
            el.classList.add('visible');
        });
    }, 100);
});
