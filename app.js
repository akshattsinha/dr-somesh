document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Sticky Navigation Header & Mobile Menu
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll listener for sticky header styling
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on load

    // Toggle Mobile Hamburger Menu
    const toggleMenu = () => {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    hamburger.addEventListener('click', toggleMenu);

    // Close Mobile Menu on Nav Link Click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Close Mobile Menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            toggleMenu();
        }
    });

    // ==========================================================================
    // Intersection Observer: Scroll Reveal Animations
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================================================
    // Intersection Observer: Scroll Spy Active Links
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.35,
        rootMargin: '-80px 0px -50% 0px' // Compensate for header height
    });

    sections.forEach(sec => spyObserver.observe(sec));

    // ==========================================================================
    // Testimonial Carousel / Slider (Swipe-enabled)
    // ==========================================================================
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track.children);
    const prevBtn = document.getElementById('prev-review');
    const nextBtn = document.getElementById('next-review');
    const dotsContainer = document.getElementById('carousel-dots');
    
    let currentIndex = 0;
    let autoPlayTimer = null;
    const AUTO_PLAY_INTERVAL = 6000; // 6 seconds

    // Render navigation dot indicators
    slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (idx === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to testimonial slide ${idx + 1}`);
        dotsContainer.appendChild(dot);

        dot.addEventListener('click', () => {
            goToSlide(idx);
            resetAutoplay();
        });
    });

    const dots = Array.from(dotsContainer.children);

    const updateSlider = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update Dots classes
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentIndex);
        });
        
        // Accessibility attribute updates
        slides.forEach((slide, idx) => {
            slide.setAttribute('aria-hidden', idx !== currentIndex);
        });
    };

    const goToSlide = (index) => {
        currentIndex = index;
        updateSlider();
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    };

    const prevSlide = () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider();
    };

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoplay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoplay();
    });

    // Touch Swipe Support
    let startX = 0;
    let endX = 0;

    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchmove', (e) => {
        endX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', () => {
        const threshold = 50; // swipe threshold
        if (startX - endX > threshold) {
            nextSlide(); // Swiped left
            resetAutoplay();
        } else if (endX - startX > threshold) {
            prevSlide(); // Swiped right
            resetAutoplay();
        }
    });

    // Autoplay logic
    const startAutoplay = () => {
        autoPlayTimer = setInterval(nextSlide, AUTO_PLAY_INTERVAL);
    };

    const resetAutoplay = () => {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            startAutoplay();
        }
    };

    startAutoplay();
    updateSlider(); // Initial state setup

    // ==========================================================================
    // Accordion Logic (FAQ Section)
    // ==========================================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all active items first for single accordion effect
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
                    otherItem.querySelector('.faq-content').style.maxHeight = '0px';
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                trigger.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = '0px';
            } else {
                item.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
});
