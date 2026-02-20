document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.diagnosis-card, .method-step, .split-section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Diagnosis Card Interaction (simplified logic if needed beyond CSS)
    const cards = document.querySelectorAll('.diagnosis-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Close other cards for "accordion" effect if desired
            cards.forEach(c => {
                if (c !== card) c.classList.remove('active');
            });
        });
    });

    // Golden Thread growth animation
    window.addEventListener('scroll', () => {
        const thread = document.querySelector('.golden-thread');
        if (thread) {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            thread.style.height = `${scrollPercent}%`;
            thread.style.opacity = Math.min(0.3, scrollPercent / 10);
        }
    });

    console.log('Estratégia Serena loaded successfully.');
});
