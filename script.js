/* ============================================================================
   PREMIUM PORTFOLIO WEBSITE - JavaScript
   ============================================================================ */

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// CONFIGURATION & STATE
// ============================================================================

const config = {
    theme: localStorage.getItem('theme') || 'dark',
    projectData: {
        eventbridge: {
            title: 'EventsBridge - Event Management Platform',
            subtitle: 'Full-stack event management solution with real-time updates',
            year: '2024',
            role: 'UI/UX Designer & Full-Stack Developer',
            tools: 'Figma, React, Node.js, MongoDB, GSAP',
            image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        },
        esummit: {
            title: 'E-Summit 2024 - Website Design',
            subtitle: 'Educational summit platform with speaker management',
            year: '2024',
            role: 'UI/UX Designer & Web Developer',
            tools: 'Figma, HTML5, CSS3, JavaScript, GSAP',
            image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        },
        dashboard: {
            title: 'Analytics Dashboard - UI Design',
            subtitle: 'Data visualization dashboard for real-time analytics',
            year: '2024',
            role: 'UI/UX Designer',
            tools: 'Figma, Vanilla JS, Chart.js',
            image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        },
        tropiq: {
            title: 'TROPIQ.X Branding & Visual Identity',
            subtitle: 'Complete brand identity for tropical music festival',
            year: '2023',
            role: 'Brand Designer & Art Director',
            tools: 'Adobe Creative Suite, Figma',
            image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        },
        ecell: {
            title: 'KIIT E-Cell Portal',
            subtitle: 'Entrepreneurship community platform',
            year: '2023',
            role: 'Designer & Developer',
            tools: 'Figma, HTML, CSS, JavaScript',
            image: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        },
        fitness: {
            title: 'Fitness & Wellness Mobile App',
            subtitle: 'Complete mobile app design with micro-interactions',
            year: '2023',
            role: 'UI/UX Designer',
            tools: 'Figma, Prototyping Tools',
            image: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
        }
    }
};

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initPreloader();
    initCustomCursor();
    initNavigation();
    initScrollAnimations();
    initPortfolioFiltering();
    initGalleryFiltering();
    initServiceCards3D();
    initHeroAnimations();
    initScrollIndicator();
});

// ============================================================================
// THEME TOGGLE
// ============================================================================

function initTheme() {
    const htmlElement = document.documentElement;
    htmlElement.setAttribute('data-theme', config.theme);
    updateThemeToggle();

    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    config.theme = config.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', config.theme);
    localStorage.setItem('theme', config.theme);
    updateThemeToggle();
}

function updateThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    toggle.textContent = config.theme === 'dark' ? '☀️' : '🌙';
}

// ============================================================================
// PRELOADER
// ============================================================================

function initPreloader() {
    const preloader = document.getElementById('preloader');
    
    gsap.timeline()
        .to('.preloader-progress', {
            duration: 2,
            ease: 'power2.inOut'
        })
        .to(preloader, {
            opacity: 0,
            duration: 0.6,
            delay: 0.5,
            ease: 'power2.inOut',
            onComplete: () => {
                preloader.classList.add('hidden');
            }
        }, 0.8);
}

// ============================================================================
// CUSTOM CURSOR
// ============================================================================

function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursorFollower');
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        gsap.to(cursor, {
            left: mouseX - 4,
            top: mouseY - 4,
            duration: 0,
            overwrite: 'auto'
        });

        gsap.to(cursorFollower, {
            left: mouseX - 15,
            top: mouseY - 15,
            duration: 0.3,
            overwrite: 'auto'
        });
    });

    // Hide custom cursor on mobile
    if (window.innerWidth <= 768) {
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
    }

    // Glow on interactive elements
    document.addEventListener('mouseover', (e) => {
        if (e.target.tagName === 'BUTTON' || 
            e.target.tagName === 'A' || 
            e.target.classList.contains('service-card') ||
            e.target.closest('.portfolio-item') ||
            e.target.closest('.gallery-item')) {
            gsap.to(cursorFollower, {
                scale: 1.5,
                borderColor: 'var(--color-primary)',
                boxShadow: '0 0 20px rgba(102, 126, 234, 0.6)',
                duration: 0.3
            });
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.tagName === 'BUTTON' || 
            e.target.tagName === 'A' || 
            e.target.classList.contains('service-card') ||
            e.target.closest('.portfolio-item') ||
            e.target.closest('.gallery-item')) {
            gsap.to(cursorFollower, {
                scale: 1,
                borderColor: 'var(--color-primary)',
                boxShadow: 'none',
                duration: 0.3
            });
        }
    });
}

// ============================================================================
// NAVIGATION
// ============================================================================

function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll to sections
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const section = document.querySelector(href);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ============================================================================
// SCROLL ANIMATIONS
// ============================================================================

function initScrollAnimations() {
    // Animate service cards on scroll
    gsap.utils.toArray('.service-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            delay: index * 0.1
        });
    });

    // Animate portfolio items on scroll
    gsap.utils.toArray('.portfolio-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            delay: (index % 3) * 0.1
        });
    });

    // Animate gallery items on scroll
    gsap.utils.toArray('.gallery-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            delay: (index % 4) * 0.08
        });
    });

    // Animate section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 30,
            duration: 0.8
        });
    });

    // Parallax effect for hero background
    gsap.to('.gradient-orb', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top center',
            onUpdate: (self) => {
                gsap.to('.orb-1', { y: self.getVelocity() * 0.1, duration: 0.1 });
                gsap.to('.orb-2', { y: self.getVelocity() * -0.15, duration: 0.1 });
                gsap.to('.orb-3', { y: self.getVelocity() * 0.12, duration: 0.1 });
            }
        }
    });

    // Case study section animations
    gsap.utils.toArray('.case-study-section').forEach((section, index) => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            delay: index * 0.1
        });
    });
}

// ============================================================================
// HERO ANIMATIONS
// ============================================================================

function initHeroAnimations() {
    const timeline = gsap.timeline();

    // Stagger title lines
    timeline.from('.title-line', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
    }, 2.5);

    // Profile card entrance
    timeline.from('.profile-image-wrapper', {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        ease: 'power2.out'
    }, 2.5);

    // Floating animation loop
    gsap.to('.profile-card', {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    // Continuous rotation for glow
    gsap.to('.profile-glow', {
        rotation: 360,
        duration: 8,
        repeat: -1,
        ease: 'none'
    });
}

// ============================================================================
// PORTFOLIO FILTERING
// ============================================================================

function initPortfolioFiltering() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            // Animate items
            portfolioItems.forEach((item, index) => {
                const itemCategory = item.getAttribute('data-category');
                const isMatch = category === 'all' || itemCategory === category;

                if (isMatch) {
                    gsap.from(item, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 0.6,
                        delay: index * 0.05,
                        onStart: () => {
                            item.style.display = 'block';
                        }
                    });
                } else {
                    gsap.to(item, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 0.4,
                        onComplete: () => {
                            item.style.display = 'none';
                        }
                    });
                }
            });
        });
    });

    // Initialize display
    portfolioItems.forEach(item => {
        item.style.display = 'block';
    });
}

// ============================================================================
// GALLERY FILTERING
// ============================================================================

function initGalleryFiltering() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            // Animate items
            galleryItems.forEach((item, index) => {
                const itemFilter = item.getAttribute('data-filter');
                const isMatch = filter === 'all' || itemFilter === filter;

                if (isMatch) {
                    gsap.from(item, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 0.6,
                        delay: index * 0.05,
                        onStart: () => {
                            item.style.display = 'block';
                        }
                    });
                } else {
                    gsap.to(item, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 0.4,
                        onComplete: () => {
                            item.style.display = 'none';
                        }
                    });
                }
            });
        });
    });

    // Initialize display
    galleryItems.forEach(item => {
        item.style.display = 'block';
    });
}

// ============================================================================
// SERVICE CARDS 3D TILT
// ============================================================================

function initServiceCards3D() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = -(y - centerY) / 10;
            const rotateY = (x - centerX) / 10;

            gsap.to(card, {
                rotationX: rotateX,
                rotationY: rotateY,
                transformPerspective: 1000,
                duration: 0.3,
                overwrite: 'auto'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.5,
                overwrite: 'auto'
            });
        });
    });
}

// ============================================================================
// CASE STUDY NAVIGATION
// ============================================================================

function navigateToCaseStudy(projectId) {
    const project = config.projectData[projectId];
    if (!project) return;

    // Update case study content
    document.getElementById('caseStudyTitle').textContent = project.title;
    document.getElementById('caseStudySubtitle').textContent = project.subtitle;
    document.getElementById('caseStudyYear').textContent = project.year;
    document.getElementById('caseStudyRole').textContent = project.role;
    document.getElementById('caseStudyTools').textContent = project.tools;
    
    const image = document.getElementById('caseStudyImage');
    image.style.background = project.image;

    // Show case study section
    const caseStudy = document.getElementById('caseStudy');
    caseStudy.style.display = 'block';

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Animate entrance
    gsap.from(caseStudy, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    });

    // Scroll to case study
    setTimeout(() => {
        caseStudy.scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function closeCaseStudy() {
    const caseStudy = document.getElementById('caseStudy');
    
    gsap.to(caseStudy, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
        onComplete: () => {
            caseStudy.style.display = 'none';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

// ============================================================================
// SCROLL INDICATOR
// ============================================================================

function initScrollIndicator() {
    const wheel = document.querySelector('.wheel');
    
    // Hide scroll indicator after first scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            gsap.to('.scroll-indicator', {
                opacity: 0,
                pointerEvents: 'none',
                duration: 0.5
            });
        }
    });

    // Animate wheel
    gsap.to(wheel, {
        y: 8,
        opacity: 0,
        duration: 1.5,
        repeat: -1,
        ease: 'power1.inOut'
    });
}

// ============================================================================
// BUTTON INTERACTIONS
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                scale: 1.05,
                duration: 0.3,
                overwrite: 'auto'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                scale: 1,
                duration: 0.3,
                overwrite: 'auto'
            });
        });

        btn.addEventListener('click', function(e) {
            // Ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
});

// ============================================================================
// SMOOTH SCROLL BEHAVIOR
// ============================================================================

document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('#')) {
            const element = document.querySelector(href);
            if (element) {
                e.preventDefault();
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});

// ============================================================================
// IMAGE LAZY LOADING PLACEHOLDER
// ============================================================================

window.addEventListener('load', () => {
    // Images are loaded - can add additional effects here
    gsap.to('.placeholder-image', {
        opacity: 1,
        duration: 0.5,
        stagger: 0.1
    });
});

// ============================================================================
// RESPONSIVE ADJUSTMENTS
// ============================================================================

window.addEventListener('resize', () => {
    // Hide custom cursor on mobile
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursorFollower');
    
    if (window.innerWidth <= 768) {
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
    } else {
        cursor.style.display = 'block';
        cursorFollower.style.display = 'block';
    }
});

// ============================================================================
// ADVANCED SCROLL TRIGGER ANIMATIONS
// ============================================================================

function initAdvancedScrollTriggers() {
    // Staggered text reveal
    gsap.utils.toArray('.text-content p').forEach((p, index) => {
        gsap.from(p, {
            scrollTrigger: {
                trigger: p,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            x: -30,
            duration: 0.8,
            delay: index * 0.1
        });
    });

    // Number counter animation
    gsap.utils.toArray('.result-number').forEach(number => {
        const finalNumber = number.textContent;
        let currentNumber = 0;

        gsap.from(number, {
            scrollTrigger: {
                trigger: number,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            ease: 'power2.out',
            onStart: function() {
                const interval = setInterval(() => {
                    if (currentNumber < parseInt(finalNumber)) {
                        currentNumber += Math.ceil(parseInt(finalNumber) / 20);
                        number.textContent = currentNumber > parseInt(finalNumber) ? finalNumber : currentNumber + '%';
                    } else {
                        number.textContent = finalNumber;
                        clearInterval(interval);
                    }
                }, 50);
            }
        });
    });
}

// Call on document ready
document.addEventListener('DOMContentLoaded', initAdvancedScrollTriggers);

// ============================================================================
// KEYBOARD SHORTCUTS
// ============================================================================

document.addEventListener('keydown', (e) => {
    // ESC to close case study
    if (e.key === 'Escape') {
        const caseStudy = document.getElementById('caseStudy');
        if (caseStudy && caseStudy.style.display !== 'none') {
            closeCaseStudy();
        }
    }

    // T for theme toggle
    if (e.key === 't' || e.key === 'T') {
        toggleTheme();
    }
});

// ============================================================================
// PERFORMANCE OPTIMIZATION - DEBOUNCED SCROLL
// ============================================================================

let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Scroll animations are handled by GSAP ScrollTrigger
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// ============================================================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.style.outline = 'none';
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'Tab') {
        // Tab focus management already handled by browser
    }
});

// ============================================================================
// SERVICE WORKER (for Progressive Web App)
// ============================================================================

if ('serviceWorker' in navigator) {
    // Can be implemented for offline support
    // navigator.serviceWorker.register('sw.js');
}

// ============================================================================
// END OF PORTFOLIO JAVASCRIPT
// ============================================================================
