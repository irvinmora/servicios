/**
 * IAM Website - Script Principal Unificado
 * Innovate. Analyze. Master.
 * 
 * Todos los módulos en un archivo para evitar problemas de carga
 */

// ===== UTILIDADES =====
const Utils = {
    async loadJSON(url) {
        try {
            console.log(`📥 Cargando JSON desde: ${url}`);
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`Error HTTP! Status: ${response.status}`);
            }

            const data = await response.json();
            console.log(`✅ JSON cargado: ${url}`, data);
            return data;
        } catch (error) {
            console.warn(`⚠️ Error cargando ${url}, usando fallback:`, error.message);
            return this.getFallbackData(url);
        }
    },

    getFallbackData(url) {
        if (url.includes('services')) {
            return {
                "tecnologia": [
                    {
                        "icon": "code-2",
                        "title": "Desarrollo Web",
                        "description": "Sitios corporativos, landing pages y tiendas online responsivos y optimizados para SEO."
                    },
                    {
                        "icon": "camera",
                        "title": "Instalación de Cámaras",
                        "description": "Sistemas de seguridad de última generación para hogar y empresa. Instalación profesional y soporte continuo."
                    },
                    {
                        "icon": "smartphone",
                        "title": "Aplicaciones Móviles",
                        "description": "Desarrollo de apps nativas e híbridas para iOS y Android con las últimas tecnologías."
                    },
                    {
                        "icon": "cloud",
                        "title": "Soluciones Cloud",
                        "description": "Infraestructura en la nube, migración y optimización de servicios para tu negocio."
                    }
                ],
                "academia": [
                    {
                        "icon": "bar-chart-3",
                        "title": "Investigación Universitaria",
                        "description": "Apoyo integral en proyectos de investigación, desde la metodología hasta el análisis de datos."
                    },
                    {
                        "icon": "file-text",
                        "title": "Redacción de Tesis",
                        "description": "Asesoría y redacción de tesis de grado y posgrado, asegurando el cumplimiento de normas académicas."
                    },
                    {
                        "icon": "newspaper",
                        "title": "Artículos Científicos",
                        "description": "Redacción, corrección y preparación de artículos para publicación en revistas indexadas."
                    },
                    {
                        "icon": "book-open",
                        "title": "Tareas y Proyectos Escolares",
                        "description": "Apoyo para estudiantes en la realización de tareas y proyectos de diversas materias."
                    },
                    {
                        "icon": "graduation-cap",
                        "title": "Asesoría Académica",
                        "description": "Orientación personalizada para estudiantes en metodología de investigación y desarrollo de proyectos."
                    }
                ]
            };
        } else if (url.includes('portfolio')) {
            return {
                "projects": [
                    {
                        "id": 1,
                        "title": "E-commerce Fashion",
                        "description": "Tienda online responsiva con carrito de compras",
                        "category": "web",
                        "image": "assets/images/portfolio/ecommerce.jpg",
                        "date": "2025-10-15"
                    },
                    {
                        "id": 2,
                        "title": "Landing Page IAM",
                        "description": "Sitio corporativo para servicios académicos",
                        "category": "web",
                        "image": "assets/images/portfolio/landing.jpg",
                        "date": "2025-09-20"
                    },
                    {
                        "id": 3,
                        "title": "Tesis Ingeniería Civil",
                        "description": "Análisis estructural de puentes",
                        "category": "academico",
                        "image": "assets/images/portfolio/tesis.jpg",
                        "date": "2025-08-10"
                    },
                    {
                        "id": 4,
                        "title": "Artículo Scopus",
                        "description": "Inteligencia artificial en educación",
                        "category": "academico",
                        "image": "assets/images/portfolio/articulo.jpg",
                        "date": "2025-07-05"
                    },
                    {
                        "id": 5,
                        "title": "Oficinas Centrales",
                        "description": "Instalación de 12 cámaras IP",
                        "category": "camaras",
                        "image": "assets/images/portfolio/oficinas.jpg",
                        "date": "2025-06-18"
                    },
                    {
                        "id": 6,
                        "title": "Residencial Las Lomas",
                        "description": "Sistema de seguridad domótico",
                        "category": "camaras",
                        "image": "assets/images/portfolio/residencial.jpg",
                        "date": "2025-05-22"
                    },
                    {
                        "id": 7,
                        "title": "Web Corporativa",
                        "description": "Empresa de logística internacional",
                        "category": "web",
                        "image": "assets/images/portfolio/corporativa.jpg",
                        "date": "2025-04-30"
                    },
                    {
                        "id": 8,
                        "title": "Proyecto Escolar",
                        "description": "Robot seguidor de línea",
                        "category": "academico",
                        "image": "assets/images/portfolio/robot.jpg",
                        "date": "2025-03-12"
                    }
                ]
            };
        }
        return null;
    },

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    initLucideIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    },

    getElement(selector) {
        return document.querySelector(selector);
    },

    getElements(selector) {
        return document.querySelectorAll(selector);
    },

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

// ===== UI MODULE =====
const UI = {
    DOM: {},

    init() {
        console.log('🔄 Inicializando UI...');
        this.cacheDOM();
        this.bindMenuEvents();
        this.initActiveNav();
        this.initHeaderScroll();
        this.initSmoothScroll();
        console.log('✅ UI inicializado');
    },

    cacheDOM() {
        this.DOM = {
            header: Utils.getElement('.header'),
            mobileMenuBtn: Utils.getElement('#mobileMenuBtn'),
            closeMenuBtn: Utils.getElement('#closeMenuBtn'),
            navMenu: Utils.getElement('#navMenu'),
            navLinks: Utils.getElements('.nav-link')
        };
    },

    bindMenuEvents() {
        if (!this.DOM.mobileMenuBtn || !this.DOM.navMenu) return;

        this.DOM.mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.DOM.navMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        if (this.DOM.closeMenuBtn) {
            this.DOM.closeMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.DOM.navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        this.DOM.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.DOM.navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Cerrar al hacer clic fuera del menú
        document.addEventListener('click', (e) => {
            if (this.DOM.navMenu.classList.contains('active')) {
                const isClickInsideMenu = this.DOM.navMenu.contains(e.target);
                const isClickOnButton = this.DOM.mobileMenuBtn.contains(e.target);

                if (!isClickInsideMenu && !isClickOnButton) {
                    this.DOM.navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });

        // Cerrar con la tecla Esc
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.DOM.navMenu.classList.contains('active')) {
                this.DOM.navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Cerrar menú al redimensionar pantalla
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && this.DOM.navMenu.classList.contains('active')) {
                this.DOM.navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    },

    initActiveNav() {
        const sections = Utils.getElements('section[id]');
        const navLinks = this.DOM.navLinks;

        const updateActiveLink = () => {
            let current = '';
            const scrollY = window.pageYOffset;

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.offsetHeight;
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', Utils.debounce(updateActiveLink, 100));
    },

    initHeaderScroll() {
        if (!this.DOM.header) return;

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 100) {
                this.DOM.header.style.background = 'rgba(255, 255, 255, 0.98)';
                this.DOM.header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
            } else {
                this.DOM.header.style.background = 'rgba(255, 255, 255, 0.95)';
                this.DOM.header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            }
        }, { passive: true });
    },

    initSmoothScroll() {
        Utils.getElements('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;
                const target = Utils.getElement(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }
};

// ===== SERVICES MODULE =====
const Services = {
    servicesData: null,

    async init() {
        console.log('🔄 Inicializando Services...');
        this.servicesData = await Utils.loadJSON('assets/data/services.json');
        if (this.servicesData) {
            this.render();
            this.initTabs();
            console.log('✅ Services inicializado');
        }
    },

    render() {
        this.renderCategory('tecnologia');
        this.renderCategory('academia');
    },

    renderCategory(category) {
        const grid = Utils.getElement(`#${category}`);
        if (!grid) return;

        const html = this.servicesData[category]
            .map(service => `
                <div class="service-card">
                    <div class="service-icon">
                        <i data-lucide="${service.icon}"></i>
                    </div>
                    <h3>${service.title}</h3>
                    <p>${service.description}</p>
                </div>
            `).join('');

        grid.innerHTML = html;
        Utils.initLucideIcons();
    },

    initTabs() {
        const tabBtns = Utils.getElements('.tab-btn');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                Utils.getElements('.services-grid').forEach(grid => {
                    grid.classList.remove('active-tab');
                });

                const activeGrid = Utils.getElement(`#${btn.getAttribute('data-tab')}`);
                if (activeGrid) activeGrid.classList.add('active-tab');
            });
        });
    }
};

// ===== PORTFOLIO MODULE =====
const Portfolio = {
    portfolioData: null,
    DOM: {},

    async init() {
        console.log('🔄 Inicializando Portfolio...');
        this.cacheDOM();
        this.portfolioData = await Utils.loadJSON('assets/data/portfolio.json');
        if (this.portfolioData) {
            await this.load('all');
            this.initFilters();
            console.log('✅ Portfolio inicializado');
        }
    },

    cacheDOM() {
        this.DOM = {
            grid: Utils.getElement('#portfolioGrid'),
            loading: Utils.getElement('#portfolioLoading'),
            filterBtns: Utils.getElements('.filter-btn')
        };
    },

    async load(category = 'all') {
        if (!this.DOM.grid) return;

        if (this.DOM.loading) this.DOM.loading.style.display = 'block';

        await new Promise(resolve => setTimeout(resolve, 500));

        const filtered = category === 'all'
            ? this.portfolioData.projects
            : this.portfolioData.projects.filter(item => item.category === category);

        this.DOM.grid.innerHTML = filtered
            .map(item => `
                <div class="portfolio-item" data-category="${item.category}">
                    <div class="portfolio-img">
                        <img src="${item.image}" alt="${item.title}" class="portfolio-image">
                    </div>
                    <div class="portfolio-content">
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                        <div class="portfolio-meta">
                            <span class="portfolio-category">${this.getCategoryLabel(item.category)}</span>
                            <span class="portfolio-date">${new Date(item.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                    </div>
                </div>
            `).join('');

        if (this.DOM.loading) this.DOM.loading.style.display = 'none';
        Utils.initLucideIcons();
    },

    getCategoryLabel(category) {
        const labels = { 'web': 'Desarrollo Web', 'academico': 'Académico', 'camaras': 'Instalaciones' };
        return labels[category] || category;
    },

    initFilters() {
        this.DOM.filterBtns.forEach(btn => {
            btn.addEventListener('click', async () => {
                this.DOM.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                await this.load(btn.getAttribute('data-filter'));
            });
        });
    }
};

// ===== FORMS MODULE =====
const Forms = {
    DOM: {},

    init() {
        console.log('🔄 Inicializando Forms...');
        this.cacheDOM();
        this.initContactForm();
        this.initNewsletterForm();
        console.log('✅ Forms inicializado');
    },

    cacheDOM() {
        this.DOM = {
            contactForm: Utils.getElement('#contactForm'),
            newsletterForm: Utils.getElement('#newsletterForm'),
            formMessage: Utils.getElement('#formMessage')
        };
    },

    initContactForm() {
        if (!this.DOM.contactForm) return;

        this.DOM.contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = this.DOM.contactForm.querySelector('#name').value.trim();
            const email = this.DOM.contactForm.querySelector('#email').value.trim();
            const message = this.DOM.contactForm.querySelector('#message').value.trim();

            if (name.length < 3) {
                this.showMessage('El nombre debe tener al menos 3 caracteres', 'error');
                return;
            }

            if (!Utils.isValidEmail(email)) {
                this.showMessage('Email inválido', 'error');
                return;
            }

            if (message.length < 10) {
                this.showMessage('El mensaje debe tener al menos 10 caracteres', 'error');
                return;
            }

            const btn = this.DOM.contactForm.querySelector('.btn-submit');
            btn.disabled = true;
            btn.textContent = 'Enviando...';

            await new Promise(resolve => setTimeout(resolve, 1500));

            this.showMessage('¡Mensaje enviado con éxito!', 'success');
            this.DOM.contactForm.reset();
            btn.disabled = false;
            btn.innerHTML = '<span>Enviar mensaje</span><i data-lucide="send" size="18"></i>';
            Utils.initLucideIcons();
        });
    },

    showMessage(message, type) {
        if (!this.DOM.formMessage) return;

        this.DOM.formMessage.textContent = message;
        this.DOM.formMessage.className = `form-message ${type}`;
        this.DOM.formMessage.style.display = 'block';

        setTimeout(() => {
            this.DOM.formMessage.style.display = 'none';
        }, 5000);
    },

    initNewsletterForm() {
        if (!this.DOM.newsletterForm) return;

        this.DOM.newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = this.DOM.newsletterForm.querySelector('input').value;

            if (!Utils.isValidEmail(email)) {
                alert('Email inválido');
                return;
            }

            alert('¡Gracias por suscribirte!');
            this.DOM.newsletterForm.reset();
        });
    }
};

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Iniciando aplicación...');
    try {
        UI.init();
        Forms.init();
        await Services.init();
        await Portfolio.init();
        Utils.initLucideIcons();
        console.log('✅ ¡Aplicación lista!');
    } catch (error) {
        console.error('❌ Error:', error);
    }
});
