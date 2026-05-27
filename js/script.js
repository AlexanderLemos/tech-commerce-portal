/**
 * ============================================
 * Tech Commerce Solutions — Portal Institucional
 * JavaScript — Interatividade e Funcionalidades
 * ============================================
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------
    // 1. DARK MODE TOGGLE
    // ----------------------------------------
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;

    // Carregar tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.classList.remove('bi-moon-fill');
            themeIcon.classList.add('bi-sun-fill');
        } else {
            themeIcon.classList.remove('bi-sun-fill');
            themeIcon.classList.add('bi-moon-fill');
        }
    }


    // ----------------------------------------
    // 2. NAVBAR SCROLL EFFECT
    // ----------------------------------------
    const navbar = document.getElementById('mainNav');

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll(); // Executar na carga


    // ----------------------------------------
    // 3. ACTIVE NAV LINK ON SCROLL
    // ----------------------------------------
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);


    // ----------------------------------------
    // 4. SMOOTH SCROLL (para links internos)
    // ----------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetEl = document.querySelector(targetId);

            if (targetEl) {
                const offset = 80;
                const elementPosition = targetEl.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Fechar menu mobile após clicar
                const navbarCollapse = document.getElementById('navbarContent');
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });


    // ----------------------------------------
    // 5. BACK TO TOP BUTTON
    // ----------------------------------------
    const backToTop = document.getElementById('backToTop');

    function handleBackToTop() {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleBackToTop);

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    // ----------------------------------------
    // 6. SCROLL ANIMATIONS (Intersection Observer)
    // ----------------------------------------
    const animateElements = document.querySelectorAll(
        '.service-card, .product-card, .about-card, .contact-form, .section-header'
    );

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Adicionar delay escalonado
                setTimeout(() => {
                    entry.target.classList.add('animate-on-scroll', 'animated');
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });


    // ----------------------------------------
    // 7. COUNTER ANIMATION (Hero Stats)
    // ----------------------------------------
    const counters = document.querySelectorAll('.stat-number[data-count]');
    let countersAnimated = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        counterObserver.observe(heroStats);
    }

    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'), 10);
            const duration = 2000; // 2 segundos
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Easing function (ease-out cubic)
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(easeOut * target);

                counter.textContent = current.toLocaleString('pt-BR');

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString('pt-BR');
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }


    // ----------------------------------------
    // 8. HERO PARTICLES (Floating dots effect)
    // ----------------------------------------
    const particlesContainer = document.getElementById('heroParticles');

    function createParticles() {
        if (!particlesContainer) return;

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.width = (Math.random() * 4 + 2) + 'px';
            particle.style.height = particle.style.width;
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            particlesContainer.appendChild(particle);
        }
    }

    createParticles();


    // ----------------------------------------
    // 9. YEAR IN FOOTER
    // ----------------------------------------
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }


    // ----------------------------------------
    // 10. PHONE INPUT MASK
    // ----------------------------------------
    const phoneInput = document.getElementById('inputTelefone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);

            if (value.length > 6) {
                value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
            } else if (value.length > 2) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            } else if (value.length > 0) {
                value = `(${value}`;
            }

            e.target.value = value;
        });
    }
});


// ============================================
// GLOBAL FUNCTIONS
// ============================================

/**
 * Adicionar produto ao carrinho (simulação)
 * @param {string} productName - Nome do produto
 */
function addToCart(productName) {
    const toastBody = document.getElementById('toastBody');
    const toastEl = document.getElementById('cartToast');

    toastBody.innerHTML = `
        <i class="bi bi-check-circle-fill text-success me-2"></i>
        <strong>${productName}</strong> adicionado ao carrinho!
    `;

    const toast = new bootstrap.Toast(toastEl, {
        animation: true,
        autohide: true,
        delay: 3000
    });

    toast.show();

    // Efeito visual no botão clicado
    const clickedBtn = event.target.closest('.btn-buy');
    if (clickedBtn) {
        const originalHTML = clickedBtn.innerHTML;
        clickedBtn.innerHTML = '<i class="bi bi-check-lg"></i> Adicionado!';
        clickedBtn.style.background = 'linear-gradient(135deg, hsl(152, 69%, 45%), hsl(152, 69%, 35%))';

        setTimeout(() => {
            clickedBtn.innerHTML = originalHTML;
            clickedBtn.style.background = '';
        }, 2000);
    }
}

/**
 * Envio de formulário de contato (simulação)
 * @param {Event} e - Evento de submit
 */
function handleFormSubmit(e) {
    e.preventDefault();

    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const originalHTML = submitBtn.innerHTML;

    // Loading state
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span> Enviando...';
    submitBtn.disabled = true;

    // Simular envio (integração futura com CMS/API)
    setTimeout(() => {
        submitBtn.innerHTML = '<i class="bi bi-check-circle-fill"></i> Mensagem Enviada!';
        submitBtn.style.background = 'linear-gradient(135deg, hsl(152, 69%, 45%), hsl(152, 69%, 35%))';

        // Toast de sucesso
        const toastBody = document.getElementById('toastBody');
        const toastEl = document.getElementById('cartToast');
        toastBody.innerHTML = `
            <i class="bi bi-check-circle-fill text-success me-2"></i>
            Mensagem enviada com sucesso! Entraremos em contato em breve.
        `;
        const toast = new bootstrap.Toast(toastEl, { delay: 4000 });
        toast.show();

        // Reset
        setTimeout(() => {
            submitBtn.innerHTML = originalHTML;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            form.reset();
        }, 3000);
    }, 1500);
}
