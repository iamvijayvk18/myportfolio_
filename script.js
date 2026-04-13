// Portfolio Interactivity
document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    toggleBtn.addEventListener('click', () => {
        body.classList.toggle('light');
        const icon = toggleBtn.querySelector('i');
        if (body.classList.contains('light')) {
            icon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        } else {
            icon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'dark');
        }
    });

    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light');
        toggleBtn.querySelector('i').className = 'fas fa-sun';
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-fade-in-up').forEach(el => {
        el.style.opacity = '0';
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });

    // Navbar scroll effect (if added later)
    window.addEventListener('scroll', () => {
        // Parallax hero background
        const scrolled = window.pageYOffset;
        const hero = document.getElementById('hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Contact Form
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(form);
        const name = formData.get('name') || 'Anonymous';
        
        alert(`Thank you, ${name}! Your message has been sent. I'll reply soon via email or WhatsApp. (Demo mode)`);
        form.reset();
        
        // In production, integrate with EmailJS or backend
        console.log('Form submitted:', Object.fromEntries(formData));
    });

    // WhatsApp buttons auto-open chat
    document.querySelectorAll('a[href^="https://wa.me"]').forEach(link => {
        link.addEventListener('click', function() {
            // Pre-fill message with site info
            if (!this.href.includes('text=')) {
                const baseUrl = this.href.split('?')[0];
                this.href = `${baseUrl}?text=Hi Vijay, I found your portfolio and want to discuss a project!`;
            }
        });
    });

    // Performance: Preload critical resources
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap';
    link.as = 'style';
    document.head.appendChild(link);
});
