/**
 * FolioBlox - Premium Editorial Portfolio JavaScript
 * Balanced interaction design with highly responsive feedback.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Lucide Icons for vector-sharp visual accents
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ==========================================================================
    // 1. CUSTOM SYSTEM CURSOR (Brutalist Micro-ring Tracking)
    // ==========================================================================
    const cursorDot = document.getElementById('custom-cursor-dot');
    const cursorRing = document.getElementById('custom-cursor-ring');
    const body = document.body;

    let mouseX = 0, mouseY = 0;     // Current mouse coordinates
    let ringX = 0, ringY = 0;       // Current spring ring coordinates
    let isMoving = false;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isMoving = true;
        
        // Immediate dot tracking
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });

    // Smooth spring effect for outer ring
    function animateRing() {
        // Linear interpolation: current position + (target position - current position) * damping ratio
        const damping = 0.15;
        ringX += (mouseX - ringX) * damping;
        ringY += (mouseY - ringY) * damping;

        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;

        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover triggers for general interactive entities
    const interactiveElements = document.querySelectorAll('a, button, select, input, textarea, .work-card, .brand-pill');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            body.classList.add('hovered-link');
        });
        el.addEventListener('mouseleave', () => {
            body.classList.remove('hovered-link');
        });
    });

    // Hide cursor when exiting viewport bounds
    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
        cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
    });


    // ==========================================================================
    // 2. NAVBAR SCROLL COMPRESSION & ACTIVE NAV LINK HIGHLIGHTS (ScrollSpy)
    // ==========================================================================
    const navbar = document.querySelector('.navbar-wrapper');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Compress header on page scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active State tracking on scroll (Scrollspy)
        let currentSectionId = '';
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop - 160;
            const sectionHeight = sec.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });


    // ==========================================================================
    // 3. INTERSECTION OBSERVER FOR INTERACTIVE SCROLL REVEALS
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const observerOptions = {
        root: null,
        threshold: 0.12, // Element is revealed when 12% is visible
        rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve after firing to maintain render resources
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });


    // ==========================================================================
    // 4. INTERACTIVE SLIDE-OUT CONTACT DRAWER
    // ==========================================================================
    const contactDrawer = document.getElementById('contact-drawer');
    const drawerBackdrop = document.getElementById('contact-drawer-backdrop');
    const btnCloseDrawer = document.getElementById('btn-close-drawer');
    const btnCtaNav = document.getElementById('btn-cta-nav');
    const btnCtaAbout = document.getElementById('btn-cta-about');
    const mobBtnCta = document.getElementById('mob-btn-cta');

    function openDrawer() {
        contactDrawer.classList.add('active');
        contactDrawer.setAttribute('aria-hidden', 'false');
        body.style.overflow = 'hidden'; // Lock background scrolling
        
        // Accessibility: Trap focus in drawer
        const inputName = document.getElementById('form-name');
        if (inputName) {
            setTimeout(() => inputName.focus(), 300);
        }
    }

    function closeDrawer() {
        contactDrawer.classList.remove('active');
        contactDrawer.setAttribute('aria-hidden', 'true');
        body.style.overflow = ''; // Unlock scroll
    }

    // Bind triggers to open drawer
    if (btnCtaNav) btnCtaNav.addEventListener('click', openDrawer);
    if (btnCtaAbout) btnCtaAbout.addEventListener('click', openDrawer);
    if (mobBtnCta) mobBtnCta.addEventListener('click', () => {
        closeMobileMenu();
        openDrawer();
    });

    // Close drawers actions
    if (btnCloseDrawer) btnCloseDrawer.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    // Escape Key closure
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && contactDrawer.classList.contains('active')) {
            closeDrawer();
        }
    });


    // ==========================================================================
    // 5. MOBILE NAVIGATION DRAWER
    // ==========================================================================
    const btnMobileMenu = document.getElementById('btn-mobile-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMobileMenu() {
        const isActive = mobileMenu.classList.contains('active');
        if (isActive) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    function openMobileMenu() {
        btnMobileMenu.classList.add('active');
        mobileMenu.classList.add('active');
        body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        btnMobileMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
        body.style.overflow = '';
    }

    if (btnMobileMenu) btnMobileMenu.addEventListener('click', toggleMobileMenu);

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });


    // ==========================================================================
    // 6. DYNAMIC LOCAL STUDIO TIME ZONE (UTC+5:30)
    // ==========================================================================
    const clockElement = document.getElementById('studio-clock');

    function updateStudioClock() {
        // Creative agency localized clock (displays timezone offset)
        const date = new Date();
        
        // Set standard local formatting for the user's specific localized offset
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
            timeZone: 'Asia/Kolkata' // Calibrated to UTC+5:30 based on current local meta context
        };
        
        try {
            const timeString = new Intl.DateTimeFormat('en-US', options).format(date);
            if (clockElement) {
                clockElement.textContent = `${timeString} UTC+5:30`;
            }
        } catch (e) {
            // Safe fallback
            if (clockElement) {
                clockElement.textContent = date.toLocaleTimeString();
            }
        }
    }

    // Initialize clock and trigger refresh interval
    updateStudioClock();
    setInterval(updateStudioClock, 1000);


    // ==========================================================================
    // 7. FORM SUBMISSION INTERACTIVE POPUP FEEDBACK
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const btnSubmit = document.getElementById('btn-form-submit');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Trigger feedback loading state inside button
            const originalBtnContent = btnSubmit.innerHTML;
            btnSubmit.disabled = true;
            btnSubmit.innerHTML = 'Sending Proposal... <span class="pulse-dot"></span>';

            setTimeout(() => {
                // Successful submission visual transition
                btnSubmit.innerHTML = 'Proposal Sent! <i data-lucide="check" style="margin-left: 8px;"></i>';
                btnSubmit.style.backgroundColor = '#28a745'; // Brief success green accent
                
                // Re-instantiate lucide icon inside success state
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }

                setTimeout(() => {
                    // Reset drawer, clear input values, and reset button elements
                    closeDrawer();
                    contactForm.reset();
                    
                    // Delay button restoration to smooth out animation
                    setTimeout(() => {
                        btnSubmit.disabled = false;
                        btnSubmit.style.backgroundColor = '';
                        btnSubmit.innerHTML = originalBtnContent;
                        if (typeof lucide !== 'undefined') {
                            lucide.createIcons();
                        }
                    }, 500);
                }, 1500);

            }, 1200); // Artificial elegant feedback timeout
        });
    }

});
