document.addEventListener("DOMContentLoaded", () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Connect Lenis to ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Fade in up animation for sections
    const fadeElements = document.querySelectorAll("section:not(.no-animate), .masonry-item, footer");

    fadeElements.forEach((element) => {
        gsap.fromTo(
            element,
            {
                opacity: 0,
                y: 30,
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
            }
        );
    });

    // Stagger animation for gallery items if they exist
    const galleryGrid = document.querySelector(".masonry-grid");
    if (galleryGrid) {
        const items = galleryGrid.querySelectorAll(".masonry-item");
        gsap.fromTo(
            items,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: galleryGrid,
                    start: "top 80%",
                },
            }
        );
    }

    // Hero Text Animation (if exists)
    const heroTitle = document.querySelector("h1");
    if (heroTitle) {
        gsap.fromTo(
            heroTitle,
            { opacity: 0, y: 50, filter: "blur(10px)" },
            {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1.2,
                delay: 0.2,
                ease: "power4.out",
            }
        );
    }

    // Navbar entry
    const header = document.querySelector("header");
    if (header) {
        gsap.fromTo(
            header,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
        );
    }

    // --- Mobile Menu Implementation ---
    const mobileMenuBtn = document.querySelector('.md\\:hidden'); // Selects the hamburger button

    // Create Mobile Menu Overlay dynamically
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'fixed inset-0 bg-[#111418] z-[60] flex flex-col items-center justify-center opacity-0 pointer-events-none transition-opacity duration-300';
    mobileMenu.innerHTML = `
        <button class="absolute top-6 right-6 text-white p-2">
            <span class="material-symbols-outlined text-4xl">close</span>
        </button>
        <nav class="flex flex-col items-center gap-8">
            <a href="index.html" class="text-3xl font-bold uppercase text-white hover:text-accent-gold transition-colors tracking-widest">Home</a>
            <a href="gallery.html" class="text-3xl font-bold uppercase text-white hover:text-accent-gold transition-colors tracking-widest">Gallery</a>
            <a href="services.html" class="text-3xl font-bold uppercase text-white hover:text-accent-gold transition-colors tracking-widest">Services</a>
            <a href="about.html" class="text-3xl font-bold uppercase text-white hover:text-accent-gold transition-colors tracking-widest">Philosophy</a>
            <a href="contact.html" class="text-3xl font-bold uppercase text-white hover:text-accent-gold transition-colors tracking-widest">Contact</a>
        </nav>
        <div class="absolute bottom-12 flex gap-6">
            <a href="#" class="text-white/50 hover:text-white"><span class="material-symbols-outlined text-2xl">camera_alt</span></a>
            <a href="#" class="text-white/50 hover:text-white"><span class="material-symbols-outlined text-2xl">mail</span></a>
        </div>
    `;
    document.body.appendChild(mobileMenu);

    const closeBtn = mobileMenu.querySelector('button');
    const menuLinks = mobileMenu.querySelectorAll('a');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('pointer-events-none');
            mobileMenu.classList.remove('opacity-0');
            mobileMenu.classList.add('opacity-100');
            mobileMenu.classList.add('pointer-events-auto');
            document.body.style.overflow = 'hidden'; // Prevent scrolling

            // Animate links
            gsap.fromTo(menuLinks,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.2 }
            );
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('opacity-100');
            mobileMenu.classList.remove('pointer-events-auto');
            mobileMenu.classList.add('opacity-0');
            mobileMenu.classList.add('pointer-events-none');
            document.body.style.overflow = ''; // Restore scrolling
        });
    }
});
