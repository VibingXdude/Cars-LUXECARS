document.addEventListener("DOMContentLoaded", function() {

    // ========== 1. AOS (Animate On Scroll) Initialization ==========
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // ========== 2. Swiper.js Initialization ==========
    const swiper = new Swiper('.featured-slider', {
        loop: true,
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
    
    // ========== 3. Mobile Navigation Toggle ==========
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.querySelector('i').classList.toggle('fa-bars');
        hamburger.querySelector('i').classList.toggle('fa-times');
    });

    // Close mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.remove('fa-times');
                hamburger.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // ========== 4. Navbar "Scrolled" Effect ==========
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ========== 5. Hero Section Parallax Effect (Enhanced) ==========
    const heroContent = document.querySelector('.hero-content');
    const floatingElements = document.querySelectorAll('.floating-element');

    window.addEventListener('scroll', () => {
        let scrollPos = window.scrollY;

        // Parallax for hero content (moves slower)
        heroContent.style.transform = `translateY(${scrollPos * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrollPos / 600); // Fade out

        // Parallax for floating elements (different speeds)
        floatingElements.forEach(el => {
            const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 1;
            el.style.transform = `translateY(${scrollPos * -0.2 * speed}px)`; // Moves slightly up
        });
    });

    // ========== 6. Particle Background Animation (Custom JS) ==========
    const canvas = document.getElementById('hero-particles');
    if (canvas) { // Ensure canvas exists
        const ctx = canvas.getContext('2d');
        let particles = [];
        const numParticles = 500; // Number of particles

        // Set canvas size to match parent (hero section)
        function resizeCanvas() {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1; // Small size
                this.speedX = Math.random() * 0.5 - 0.25; // -0.25 to 0.25
                this.speedY = Math.random() * 0.5 - 0.25;
                this.color = `rgba(229, 9, 20, ${Math.random() * 0.3 + 0.1})`; // Semi-transparent red
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Wrap particles around canvas edges
                if (this.x > canvas.width + this.size) this.x = -this.size;
                if (this.x < -this.size) this.x = canvas.width + this.size;
                if (this.y > canvas.height + this.size) this.y = -this.size;
                if (this.y < -this.size) this.y = canvas.height + this.size;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear previous frame
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            requestAnimationFrame(animateParticles);
        }

        initParticles();
        animateParticles();
    }
});