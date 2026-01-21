// Intersection Observer for Reveal Animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

document.addEventListener('DOMContentLoaded', () => {
    // Select all elements with the .reveal class
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => revealObserver.observe(el));

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header Blur on Scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('bg-background-dark/95', 'backdrop-blur-lg', 'shadow-2xl');
            header.classList.remove('bg-background-light/80', 'dark:bg-background-dark/80');
        } else {
            header.classList.remove('bg-background-dark/95', 'shadow-2xl');
            header.classList.add('bg-background-light/80', 'dark:bg-background-dark/80');
        }
    });

    // Hover effect for images to follow mouse slightly (Parallax)
    const cards = document.querySelectorAll('.group');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const img = card.querySelector('img');
            const icon = card.querySelector('.size-14'); // Target the service icon

            if (!img && !icon) return;

            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            if (img) img.style.transform = `scale(1.1) translate(${(x - 0.5) * 20}px, ${(y - 0.5) * 20}px)`;
            if (icon) icon.style.transform = `translate(${(x - 0.5) * 40}px, ${(y - 0.5) * 40}px)`;
        });

        card.addEventListener('mouseleave', () => {
            const img = card.querySelector('img');
            const icon = card.querySelector('.size-14');
            if (img) img.style.transform = `scale(1) translate(0, 0)`;
            if (icon) icon.style.transform = `translate(0, 0)`;
        });
    });

    // Inquiry Form Submission
    const inquiryForm = document.getElementById('inquiry-form');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = inquiryForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;

            submitBtn.innerText = 'Transmitting Vision...';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert('Connection Request Transmitted. Our concierge will be in touch within 24 hours.');
                inquiryForm.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // Gallery Navigation (Fallback functionality)
    const galleryNext = document.getElementById('gallery-next');
    const galleryPrev = document.getElementById('gallery-prev');
    if (galleryNext && galleryPrev) {
        galleryNext.addEventListener('click', () => {
            // Since it's a grid, we'll just navigate to the portfolio for more
            window.location.href = 'portfolio.html';
        });
        galleryPrev.addEventListener('click', () => {
            window.location.href = 'portfolio.html';
        });
    }
});
