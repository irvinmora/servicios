/**
 * IAM Website - Funciones Utilitarias
 * Funciones reutilizables en toda la aplicación
 */

const Utils = {
    /**
     * Carga un archivo JSON con fallback a datos locales
     */
    async loadJSON(url) {
        try {
            console.log(`📥 Cargando JSON desde: ${url}`);
            const response = await fetch(url);
            console.log(`📌 Response status: ${response.status} para ${url}`);
            
            if (!response.ok) {
                throw new Error(`Error HTTP! Status: ${response.status} - ${response.statusText}`);
            }
            
            const data = await response.json();
            console.log(`✅ JSON cargado correctamente desde ${url}:`, data);
            return data;
        } catch (error) {
            console.error(`❌ Error en loadJSON (${url}):`, error);
            console.error('Stack:', error.stack);
            console.warn('⚠️ Usando fallback de datos locales...');
            return this.getFallbackData(url);
        }
    },

    /**
     * Retorna datos de fallback si el JSON no carga
     */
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
                        "icon": "🛒",
                        "image": "assets/images/portfolio/ecommerce.jpg",
                        "client": "Fashion Store",
                        "date": "2025-10-15"
                    },
                    {
                        "id": 2,
                        "title": "Landing Page IAM",
                        "description": "Sitio corporativo para servicios académicos",
                        "category": "web",
                        "icon": "🌐",
                        "image": "assets/images/portfolio/landing.jpg",
                        "client": "IAM Internal",
                        "date": "2025-09-20"
                    },
                    {
                        "id": 3,
                        "title": "Tesis Ingeniería Civil",
                        "description": "Análisis estructural de puentes",
                        "category": "academico",
                        "icon": "📝",
                        "image": "assets/images/portfolio/tesis.jpg",
                        "client": "Universidad de Chile",
                        "date": "2025-08-10"
                    },
                    {
                        "id": 4,
                        "title": "Artículo Scopus",
                        "description": "Inteligencia artificial en educación",
                        "category": "academico",
                        "icon": "📄",
                        "image": "assets/images/portfolio/articulo.jpg",
                        "client": "Revista Educación XXI",
                        "date": "2025-07-05"
                    },
                    {
                        "id": 5,
                        "title": "Oficinas Centrales",
                        "description": "Instalación de 12 cámaras IP",
                        "category": "camaras",
                        "icon": "🏢",
                        "image": "assets/images/portfolio/oficinas.jpg",
                        "client": "Empresa XYZ",
                        "date": "2025-06-18"
                    },
                    {
                        "id": 6,
                        "title": "Residencial Las Lomas",
                        "description": "Sistema de seguridad domótico",
                        "category": "camaras",
                        "icon": "🏠",
                        "image": "assets/images/portfolio/residencial.jpg",
                        "client": "Comunidad Las Lomas",
                        "date": "2025-05-22"
                    },
                    {
                        "id": 7,
                        "title": "Web Corporativa",
                        "description": "Empresa de logística internacional",
                        "category": "web",
                        "icon": "📦",
                        "image": "assets/images/portfolio/corporativa.jpg",
                        "client": "Logística Global",
                        "date": "2025-04-30"
                    },
                    {
                        "id": 8,
                        "title": "Proyecto Escolar",
                        "description": "Robot seguidor de línea",
                        "category": "academico",
                        "icon": "🤖",
                        "image": "assets/images/portfolio/robot.jpg",
                        "client": "Colegio San Ignacio",
                        "date": "2025-03-12"
                    }
                ]
            };
        }
        return null;
    },

    /**
     * Detecta si una cadena es una ruta de imagen o un icono
     */
    isImageFile(icon) {
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
        return imageExtensions.some(ext => icon.toLowerCase().endsWith(ext));
    },

    /**
     * Inicializa los iconos de Lucide
     */
    initLucideIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    },

    /**
     * Scroll suave a un elemento
     */
    smoothScroll(element, offset = 0) {
        if (!element) return;
        
        const targetPosition = element.offsetTop - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    },

    /**
     * Obtiene un elemento del DOM con validación
     */
    getElement(selector) {
        const element = document.querySelector(selector);
        if (!element) {
            console.warn(`Elemento no encontrado: ${selector}`);
            return null;
        }
        return element;
    },

    /**
     * Obtiene múltiples elementos del DOM
     */
    getElements(selector) {
        return document.querySelectorAll(selector);
    },

    /**
     * Valida un email
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Debounce para optimizar eventos
     */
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
    },

    /**
     * Muestra/oculta elementos
     */
    show(element) {
        if (element) element.style.display = 'block';
    },

    hide(element) {
        if (element) element.style.display = 'none';
    },

    /**
     * Agrega clase con validación
     */
    addClass(element, className) {
        if (element) element.classList.add(className);
    },

    /**
     * Remueve clase con validación
     */
    removeClass(element, className) {
        if (element) element.classList.remove(className);
    },

    /**
     * Toggle de clase
     */
    toggleClass(element, className) {
        if (element) element.classList.toggle(className);
    },

    /**
     * Obtiene atributo de datos
     */
    getData(element, key) {
        return element?.dataset[key] || null;
    }
};
