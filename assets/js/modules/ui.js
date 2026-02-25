/**
 * IAM Website - Módulo de UI
 * Maneja menú móvil, navegación activa y efectos del header
 */

const UI = {
    // Estado del DOM cacheado
    DOM: {},

    /**
     * Inicializa el módulo
     */
    init() {
        console.log('🔄 Inicializando UI...');
        this.cacheDOM();
        console.log('✓ DOM cacheado:', this.DOM);
        this.bindMenuEvents();
        this.initActiveNav();
        this.initHeaderScroll();
        this.initSmoothScroll();
        console.log('✅ UI inicializado correctamente');
    },

    /**
     * Cachea referencias del DOM
     */
    cacheDOM() {
        this.DOM = {
            header: Utils.getElement(CONFIG.selectors.header),
            mobileMenuBtn: Utils.getElement(CONFIG.selectors.mobileMenuBtn),
            closeMenuBtn: Utils.getElement(CONFIG.selectors.closeMenuBtn),
            navMenu: Utils.getElement(CONFIG.selectors.navMenu),
            navLinks: Utils.getElements(CONFIG.selectors.navLinks)
        };
    },

    /**
     * Abre el menú móvil
     */
    openMobileMenu() {
        if (!this.DOM.navMenu) return;
        
        Utils.addClass(this.DOM.navMenu, 'active');
        document.body.style.overflow = 'hidden';
    },

    /**
     * Cierra el menú móvil
     */
    closeMobileMenu() {
        if (!this.DOM.navMenu) return;
        
        Utils.removeClass(this.DOM.navMenu, 'active');
        document.body.style.overflow = '';
    },

    /**
     * Configura eventos del menú
     */
    bindMenuEvents() {
        if (!this.DOM.mobileMenuBtn || !this.DOM.navMenu) return;

        // Botón abrir
        this.DOM.mobileMenuBtn.addEventListener('click', () => {
            this.openMobileMenu();
        });

        // Botón cerrar
        if (this.DOM.closeMenuBtn) {
            this.DOM.closeMenuBtn.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        }

        // Cerrar al hacer click en enlace
        this.DOM.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        // Cerrar al hacer resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                this.closeMobileMenu();
            }
        });
    },

    /**
     * Inicializa navegación activa
     */
    initActiveNav() {
        const sections = Utils.getElements('section[id]');
        const navLinks = this.DOM.navLinks;

        const updateActiveLink = () => {
            let current = '';
            const scrollY = window.pageYOffset;

            sections.forEach(section => {
                const sectionTop = section.offsetTop - CONFIG.scroll.navThreshold;
                const sectionHeight = section.offsetHeight;

                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                Utils.removeClass(link, 'active');
                const href = link.getAttribute('href').substring(1);
                if (href === current) {
                    Utils.addClass(link, 'active');
                }
            });
        };

        window.addEventListener('scroll', Utils.debounce(updateActiveLink, 100));
    },

    /**
     * Efecto visual del header al scroll
     */
    initHeaderScroll() {
        if (!this.DOM.header) return;

        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;

            if (scrollY > CONFIG.scroll.headerThreshold) {
                this.DOM.header.style.background = 'rgba(255, 255, 255, 0.98)';
                this.DOM.header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
            } else {
                this.DOM.header.style.background = 'rgba(255, 255, 255, 0.95)';
                this.DOM.header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
            }
        }, { passive: true });
    },

    /**
     * Scroll suave para enlaces internos
     */
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;

                const target = Utils.getElement(href);
                if (target) {
                    e.preventDefault();
                    Utils.smoothScroll(target, CONFIG.scroll.headerOffset);
                }
            });
        });
    }
};
