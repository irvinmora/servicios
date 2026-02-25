/**
 * IAM Website - Módulo de Servicios
 * Carga y renderiza servicios desde services.json
 */

const Services = {
    servicesData: null,

    /**
     * Inicializa el módulo
     */
    async init() {
        console.log('🔄 Iniciando Services...');
        this.servicesData = await Utils.loadJSON(CONFIG.endpoints.services);
        console.log('📦 Datos de servicios cargados:', this.servicesData);
        if (this.servicesData) {
            this.render();
            this.initTabs();
            console.log('✅ Services inicializado correctamente');
        } else {
            console.error('❌ Error: No se pudieron cargar los servicios');
        }
    },

    /**
     * Renderiza los servicios
     */
    render() {
        if (!this.servicesData) return;

        this.renderServicesByCategory('tecnologia');
        this.renderServicesByCategory('academia');
    },

    /**
     * Renderiza servicios de una categoría
     */
    renderServicesByCategory(category) {
        const gridElement = Utils.getElement(`#${category}`);
        if (!gridElement || !this.servicesData[category]) return;

        const html = this.servicesData[category]
            .map(service => this.createServiceCard(service))
            .join('');

        gridElement.innerHTML = html;
        Utils.initLucideIcons();
    },

    /**
     * Crea el HTML de una tarjeta de servicio
     */
    createServiceCard(service) {
        return `
            <div class="service-card">
                <div class="service-icon">
                    <i data-lucide="${service.icon}"></i>
                </div>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
            </div>
        `;
    },

    /**
     * Inicializa el sistema de tabs
     */
    initTabs() {
        const tabBtns = Utils.getElements(CONFIG.selectors.tabBtns);

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remover active de todos los botones
                tabBtns.forEach(b => Utils.removeClass(b, 'active'));
                Utils.addClass(btn, 'active');

                // Ocultar todos los grids
                const grids = Utils.getElements(CONFIG.selectors.servicesGrids);
                grids.forEach(grid => Utils.removeClass(grid, 'active-tab'));

                // Mostrar el grid seleccionado
                const tabId = btn.getAttribute('data-tab');
                const activeGrid = Utils.getElement(`#${tabId}`);
                if (activeGrid) {
                    Utils.addClass(activeGrid, 'active-tab');
                }
            });
        });
    }
};
