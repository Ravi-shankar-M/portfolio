document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
        });
    });

    // Scroll Animation Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Triggers progress bars if the entry is the skills section or a bar
                if (entry.target.classList.contains('skill-bar')) {
                    const bar = entry.target.querySelector('.bar span');
                    // We can animate width here if not done in CSS
                    // But CSS "width" transition works better if we set width via style on load or toggle class
                    // My CSS has width fixed, let's change width from 0 to target
                    // Actually, simpler: Let's let the CSS transition handle it by adding a class to the container
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Fade Up Elements
    document.querySelectorAll('.animate-fade-up').forEach(el => {
        observer.observe(el);
    });

    // Additional observer for sections to trigger specific animations
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Animate progress bars only when skills section is visible
                if (entry.target.id === 'skills') {
                    document.querySelectorAll('.skill-bar .bar span').forEach(bar => {
                        // Creating a small delay for each bar for a cascading effect
                        const width = getComputedStyle(bar).width; // This might be 0 initially if set in CSS
                        // Actually, best way: Set width in style attribute in HTML or data attribute, 
                        // then apply it here. But I hardcoded widths in CSS classes (.c-lang { width: 70% }).
                        // To animate, I should simply ensure they start at 0 and transition to the class width.
                        // Since they already have the class, they will be full width immediately unless I override.

                        // Let's reset them to 0 width via JS initially and then restore.
                        // Or easier: Add a 'filled' class to the parent or body.
                        bar.style.width = bar.classList.contains('c-lang') ? '70%' :
                            bar.classList.contains('dsa') ? '40%' :
                                bar.classList.contains('python') ? '40%' :
                                    bar.classList.contains('sql') ? '60%' : '50%';
                    });
                }
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('section').forEach(sec => {
        sectionObserver.observe(sec);
    });

    // Pre-set widths to 0 for animation (if not handled by CSS default)
    document.querySelectorAll('.skill-bar .bar span').forEach(bar => {
        bar.style.width = '0';
    });
});
