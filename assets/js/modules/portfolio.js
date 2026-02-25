/**
 * IAM Website - Módulo de Portafolio
 * Carga, filtra y renderiza proyectos del portafolio
 */

const Portfolio = {
    portfolioData: null,
    DOM: {},

    /**
     * Inicializa el módulo
     */
    async init() {
        console.log('🔄 Iniciando Portfolio...');
        this.cacheDOM();
        this.portfolioData = await Utils.loadJSON(CONFIG.endpoints.portfolio);
        console.log('📦 Datos de portafolio cargados:', this.portfolioData);
        if (this.portfolioData) {
            await this.load('all');
            this.initFilters();
            console.log('✅ Portfolio inicializado correctamente');
        } else {
            console.error('❌ Error: No se pudieron cargar los proyectos');
        }
    },

    /**
     * Cachea referencias del DOM
     */
    cacheDOM() {
        this.DOM = {
            grid: Utils.getElement(CONFIG.selectors.portfolioGrid),
            loading: Utils.getElement(CONFIG.selectors.portfolioLoading),
            filterBtns: Utils.getElements(CONFIG.selectors.filterBtns)
        };
    },

    /**
     * Carga el portafolio con filtro
     */
    async load(category = 'all') {
        if (!this.DOM.grid) return;

        // Mostrar loading
        if (this.DOM.loading) {
            Utils.show(this.DOM.loading);
        }

        // Simular carga asíncrona
        await new Promise(resolve => setTimeout(resolve, CONFIG.animation.loadDelay));

        // Filtrar datos
        const filtered = category === 'all'
            ? this.portfolioData.projects
            : this.portfolioData.projects.filter(item => item.category === category);

        // Renderizar
        this.DOM.grid.innerHTML = filtered
            .map(item => this.createPortfolioItem(item))
            .join('');

        // Ocultar loading
        if (this.DOM.loading) {
            Utils.hide(this.DOM.loading);
        }

        // Reinicializar iconos
        Utils.initLucideIcons();
    },

    /**
     * Crea el HTML de un item del portafolio
     */
    createPortfolioItem(item) {
        return `
            <div class="portfolio-item" data-category="${item.category}">
                <div class="portfolio-img">
                    <img src="${item.image}" 
                         alt="${item.title}" 
                         class="portfolio-image">
                </div>
                <div class="portfolio-content">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="portfolio-meta">
                        <span class="portfolio-category">${this.getCategoryLabel(item.category)}</span>
                        <span class="portfolio-date">${this.formatDate(item.date)}</span>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Obtiene la etiqueta legible de la categoría
     */
    getCategoryLabel(category) {
        const labels = {
            'web': 'Desarrollo Web',
            'academico': 'Académico',
            'camaras': 'Instalaciones'
        };
        return labels[category] || category;
    },

    /**
     * Formatea la fecha
     */
    formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('es-ES', options);
    },

    /**
     * Inicializa los filtros
     */
    initFilters() {
        if (!this.DOM.filterBtns) return;

        this.DOM.filterBtns.forEach(btn => {
            btn.addEventListener('click', async () => {
                // Remover active de todos los botones
                this.DOM.filterBtns.forEach(b => Utils.removeClass(b, 'active'));
                Utils.addClass(btn, 'active');

                // Cargar portafolio con el filtro seleccionado
                const category = btn.getAttribute('data-filter');
                await this.load(category);
            });
        });
    }
};
