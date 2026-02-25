/**
 * IAM Website - Configuración Central
 * Centraliza todos los selectores y configuraciones
 */

const CONFIG = {
    // Selectores del DOM
    selectors: {
        header: '.header',
        mobileMenuBtn: '#mobileMenuBtn',
        closeMenuBtn: '#closeMenuBtn',
        navMenu: '#navMenu',
        navLinks: '.nav-link',
        contactForm: '#contactForm',
        newsletterForm: '#newsletterForm',
        tabBtns: '.tab-btn',
        filterBtns: '.filter-btn',
        portfolioGrid: '#portfolioGrid',
        portfolioLoading: '#portfolioLoading',
        formMessage: '#formMessage',
        servicesGrids: '.services-grid'
    },

    // URLs de APIs
    endpoints: {
        services: './assets/data/services.json',
        portfolio: './assets/data/portfolio.json'
    },

    // Configuración de scroll
    scroll: {
        headerThreshold: 100,
        headerOffset: 60,
        navThreshold: 100
    },

    // Mensajes
    messages: {
        success: '¡Mensaje enviado con éxito! Te contactaremos pronto.',
        errorName: 'El nombre debe tener al menos 3 caracteres',
        errorMessage: 'El mensaje debe tener al menos 10 caracteres',
        errorEmail: 'Por favor, ingresa un email válido',
        subscribing: '¡Gracias por suscribirte a nuestro newsletter!',
        loading: 'Cargando...',
        sending: 'Enviando...'
    },

    // Validación
    validation: {
        minNameLength: 3,
        minMessageLength: 10
    },

    // Animaciones
    animation: {
        loadDelay: 500,
        messageTimeout: 5000,
        submitTimeout: 1500
    }
};
