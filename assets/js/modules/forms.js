/**
 * IAM Website - Módulo de Formularios
 * Maneja validación y envío de formularios
 */

const Forms = {
    DOM: {},

    /**
     * Inicializa el módulo
     */
    init() {
        console.log('🔄 Inicializando Forms...');
        this.cacheDOM();
        console.log('✓ DOM cacheado:', this.DOM);
        this.initContactForm();
        this.initNewsletterForm();
        console.log('✅ Forms inicializado correctamente');
    },

    /**
     * Cachea referencias del DOM
     */
    cacheDOM() {
        this.DOM = {
            contactForm: Utils.getElement(CONFIG.selectors.contactForm),
            newsletterForm: Utils.getElement(CONFIG.selectors.newsletterForm),
            formMessage: Utils.getElement(CONFIG.selectors.formMessage)
        };
    },

    /**
     * Inicializa el formulario de contacto
     */
    initContactForm() {
        if (!this.DOM.contactForm) return;

        this.DOM.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleContactSubmit();
        });
    },

    /**
     * Maneja el envío del formulario de contacto
     */
    async handleContactSubmit() {
        const nameInput = this.DOM.contactForm.querySelector('#name');
        const emailInput = this.DOM.contactForm.querySelector('#email');
        const messageInput = this.DOM.contactForm.querySelector('#message');

        // Obtener datos
        const data = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim()
        };

        // Validar nombre
        if (data.name.length < CONFIG.validation.minNameLength) {
            this.showFormMessage(CONFIG.messages.errorName, 'error');
            return;
        }

        // Validar email
        if (!Utils.isValidEmail(data.email)) {
            this.showFormMessage(CONFIG.messages.errorEmail, 'error');
            return;
        }

        // Validar mensaje
        if (data.message.length < CONFIG.validation.minMessageLength) {
            this.showFormMessage(CONFIG.messages.errorMessage, 'error');
            return;
        }

        // Simular envío
        await this.submitForm();

        // Limpiar formulario
        this.DOM.contactForm.reset();
    },

    /**
     * Simula el envío del formulario
     */
    async submitForm() {
        const submitBtn = this.DOM.contactForm.querySelector('.btn-submit');
        const originalHTML = submitBtn.innerHTML;

        // Mostrar estado de envío
        submitBtn.innerHTML = `<span>${CONFIG.messages.sending}</span>`;
        submitBtn.disabled = true;

        // Esperar a que se complete
        await new Promise(resolve => 
            setTimeout(resolve, CONFIG.animation.submitTimeout)
        );

        // Mostrar éxito
        this.showFormMessage(CONFIG.messages.success, 'success');

        // Restaurar botón
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
    },

    /**
     * Muestra un mensaje en el formulario
     */
    showFormMessage(message, type) {
        if (!this.DOM.formMessage) return;

        this.DOM.formMessage.textContent = message;
        this.DOM.formMessage.className = `form-message ${type}`;
        Utils.show(this.DOM.formMessage);

        setTimeout(() => {
            Utils.hide(this.DOM.formMessage);
            this.DOM.formMessage.className = 'form-message';
        }, CONFIG.animation.messageTimeout);
    },

    /**
     * Inicializa el formulario de newsletter
     */
    initNewsletterForm() {
        if (!this.DOM.newsletterForm) return;

        this.DOM.newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleNewsletterSubmit();
        });
    },

    /**
     * Maneja el envío del formulario de newsletter
     */
    handleNewsletterSubmit() {
        const input = this.DOM.newsletterForm.querySelector('input');
        const email = input.value.trim();

        // Validar email
        if (!Utils.isValidEmail(email)) {
            alert(CONFIG.messages.errorEmail);
            return;
        }

        // Mostrar éxito
        alert(CONFIG.messages.subscribing);

        // Limpiar input
        input.value = '';
    }
};
