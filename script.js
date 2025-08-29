// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Wait for page to load
window.addEventListener('load', () => {
    initAnimations();
    initMenu();
});

// Menu functionality
function initMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const menuOverlay = document.getElementById('menu-overlay');
    const menuLinks = document.querySelectorAll('.menu-link');
    
    // Open menu
    menuToggle.addEventListener('click', () => {
        menuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animate menu toggle icon
        gsap.to(menuToggle, {
            rotation: 180,
            duration: 0.3,
            ease: "power2.out"
        });
    });
    
    // Close menu
    menuClose.addEventListener('click', closeMenu);
    
    // Close menu when clicking on menu links
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            
            closeMenu();
            
            // Smooth scroll to section after menu closes
            setTimeout(() => {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 500);
        });
    });
    
    // Close menu with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuOverlay.classList.contains('active')) {
            closeMenu();
        }
    });
    
    function closeMenu() {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Reset menu toggle icon
        gsap.to(menuToggle, {
            rotation: 0,
            duration: 0.3,
            ease: "power2.out"
        });
    }
}

function initAnimations() {
    // Hero section animations
    gsap.set("#main-title", { opacity: 0, y: 100 });
    gsap.set("#img1, #img2, #img3, #img4", { opacity: 0, scale: 0, rotation: 0 });
    
    // Animate main title
    gsap.to("#main-title", {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.5
    });
    
    // Animate images with stagger
    gsap.to("#img1", {
        opacity: 1,
        scale: 1,
        rotation: -30,
        duration: 1.2,
        ease: "back.out(1.7)",
        delay: 1
    });
    
    gsap.to("#img2", {
        opacity: 1,
        scale: 1,
        rotation: -20,
        duration: 1.2,
        ease: "back.out(1.7)",
        delay: 1.2
    });
    
    gsap.to("#img3", {
        opacity: 1,
        scale: 1,
        rotation: -10,
        duration: 1.2,
        ease: "back.out(1.7)",
        delay: 1.4
    });
    
    gsap.to("#img4", {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
        delay: 1.6
    });
    
    // Image cycling animation - bring each image to front in sequence
    function cycleImages() {
        const images = ["#img1", "#img2", "#img3", "#img4"];
        const rotations = [-30, -20, -10, 0];
        let currentIndex = 0;
        
        function bringToFront(index) {
            images.forEach((img, i) => {
                if (i === index) {
                    // Bring current image to front
                    gsap.to(img, {
                        zIndex: 10,
                        scale: 1.1,
                        rotation: rotations[i] + 5,
                        duration: 1,
                        ease: "power2.out"
                    });
                } else {
                    // Send other images to back
                    gsap.to(img, {
                        zIndex: 1,
                        scale: 1,
                        rotation: rotations[i],
                        duration: 1,
                        ease: "power2.out"
                    });
                }
            });
        }
        
        // Start the cycling
        setInterval(() => {
            bringToFront(currentIndex);
            currentIndex = (currentIndex + 1) % images.length;
        }, 3000); // Change every 3 seconds
        
        // Initial state
        bringToFront(0);
    }
    
    // Start cycling after initial animations complete
    setTimeout(cycleImages, 3000);
    
    // Continuous floating animation for hero images (subtle)
    gsap.to("#img1", {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });
    
    gsap.to("#img2", {
        y: -8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 0.5
    });
    
    gsap.to("#img3", {
        y: -12,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 1
    });
    
    gsap.to("#img4", {
        y: -9,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 1.5
    });
    
    // Animate navigation
    gsap.from("#nav", {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
    
    // Animate bottom section
    gsap.from("#btm-left, #btm-center, #btm-right", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        delay: 2
    });
    
    // Services section animations
    gsap.from(".service-item", {
        scrollTrigger: {
            trigger: "#services-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power2.out"
    });
    
    // Service images hover effect
    document.querySelectorAll('.service-item img').forEach(img => {
        img.addEventListener('mouseenter', () => {
            gsap.to(img, {
                scale: 1.1,
                rotation: 5,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        img.addEventListener('mouseleave', () => {
            gsap.to(img, {
                scale: 1,
                rotation: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
    
    // Technology section animations
    gsap.from(".tech-img", {
        scrollTrigger: {
            trigger: "#tech-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
    });
    
    gsap.from(".tech-feature", {
        scrollTrigger: {
            trigger: "#tech-section",
            start: "top 70%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        x: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
    });
    
    // Technology images continuous animation
    gsap.to(".tech-img-1", {
        scrollTrigger: {
            trigger: "#tech-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play pause resume reverse"
        },
        y: -10,
        rotation: -5,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });
    
    gsap.to(".tech-img-2", {
        scrollTrigger: {
            trigger: "#tech-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play pause resume reverse"
        },
        y: -15,
        rotation: 10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 0.5
    });
    
    gsap.to(".tech-img-3", {
        scrollTrigger: {
            trigger: "#tech-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play pause resume reverse"
        },
        y: -8,
        rotation: 0,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 1
    });
    
    // Statistics counter animation
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        
        ScrollTrigger.create({
            trigger: stat,
            start: "top 80%",
            onEnter: () => {
                gsap.to(stat, {
                    innerHTML: target,
                    duration: 2,
                    ease: "power2.out",
                    snap: { innerHTML: 1 },
                    onUpdate: function() {
                        stat.innerHTML = Math.ceil(stat.innerHTML);
                    }
                });
            }
        });
    });
    
    // Stats section animation
    gsap.from(".stat-item", {
        scrollTrigger: {
            trigger: "#stats-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
    });
    
    // Gallery section animations
    gsap.from(".gallery-item", {
        scrollTrigger: {
            trigger: "#gallery-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
    });
    
    // Footer animation
    gsap.from(".footer-content > *", {
        scrollTrigger: {
            trigger: "#footer-section",
            start: "top 90%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
    });
    
    // Section titles animation
    gsap.from(".section-title", {
        scrollTrigger: {
            trigger: ".section-title",
            start: "top 90%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out"
    });
    
    // Parallax effect for sections
    gsap.to("#hero-section", {
        scrollTrigger: {
            trigger: "#hero-section",
            start: "top top",
            end: "bottom top",
            scrub: 1
        },
        y: -100,
        ease: "none"
    });
    
    // Smooth scrolling for arrow
    document.getElementById('btm-center').addEventListener('click', () => {
        gsap.to(window, {
            duration: 1.5,
            scrollTo: "#services-section",
            ease: "power2.inOut"
        });
    });
    
    // Navigation background on scroll
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {
            className: 'scrolled',
            targets: '#nav'
        }
    });
}

// Add scroll-triggered navigation background
const style = document.createElement('style');
style.textContent = `
    #nav.scrolled {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        box-shadow: 0 2px 20px rgba(0,0,0,0.1);
    }
`;
document.head.appendChild(style);

// Image hover effects for gallery
document.querySelectorAll('.gallery-img').forEach(img => {
    img.addEventListener('mouseenter', () => {
        gsap.to(img, {
            scale: 1.1,
            rotation: 2,
            duration: 0.3,
            ease: "power2.out"
        });
    });
    
    img.addEventListener('mouseleave', () => {
        gsap.to(img, {
            scale: 1,
            rotation: 0,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

// Button hover animations
document.querySelectorAll('#nav button').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        gsap.to(btn, {
            scale: 1.05,
            duration: 0.2,
            ease: "power2.out"
        });
    });
    
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
        });
    });
});

// Social icons animation
document.querySelectorAll('#icons i').forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        gsap.to(icon, {
            scale: 1.2,
            rotation: 10,
            duration: 0.2,
            ease: "power2.out"
        });
    });
    
    icon.addEventListener('mouseleave', () => {
        gsap.to(icon, {
            scale: 1,
            rotation: 0,
            duration: 0.2,
            ease: "power2.out"
        });
    });
});