document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');
    
    mobileMenu.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        // Simple toggle for presentation
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
            navCta.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(10, 10, 12, 0.95)';
            navLinks.style.padding = '2rem';
            navLinks.style.backdropFilter = 'blur(20px)';
            navCta.style.display = 'block';
            navCta.style.position = 'absolute';
            navCta.style.top = 'calc(100% + 250px)';
            navCta.style.left = '50%';
            navCta.style.transform = 'translateX(-50%)';
        }
    });

    // 3. Hover Glow Effect for feature cards
    const cards = document.querySelectorAll('.feature-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });

    // 4. Spline Viewer Event tracking to hide drag-hint
    const splineViewer = document.querySelector('spline-viewer');
    const dragHint = document.querySelector('.drag-hint');

    if (splineViewer && dragHint) {
        splineViewer.addEventListener('mousedown', () => {
            dragHint.style.opacity = '0';
            dragHint.style.transition = 'opacity 0.3s';
        }, { once: true });
        
        splineViewer.addEventListener('touchstart', () => {
            dragHint.style.opacity = '0';
            dragHint.style.transition = 'opacity 0.3s';
        }, { once: true });
    }
});
