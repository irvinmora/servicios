/**
 * IAM Website - Main JavaScript
 * Puntos de entrada y orquestación de módulos
 * Innovate. Analyze. Master.
 */

/**
 * Inicializa toda la aplicación
 */
async function initializeApp() {
    console.log('🚀 Iniciando aplicación...');
    
    // Verificar que CONFIG existe
    console.log('📋 CONFIG disponible:', typeof CONFIG !== 'undefined');
    console.log('🛠️ Utils disponible:', typeof Utils !== 'undefined');
    
    // Inicializar módulos en orden
    console.log('📍 Inicializando UI...');
    UI.init();
    
    console.log('📍 Inicializando Forms...');
    Forms.init();
    
    // Cargar datos asincronamente
    console.log('📍 Inicializando Services...');
    await Services.init();
    
    console.log('📍 Inicializando Portfolio...');
    await Portfolio.init();

    // Reinicializar iconos de Lucide
    console.log('📍 Inicializando Lucide Icons...');
    Utils.initLucideIcons();
    
    console.log('✅ ¡Aplicación lista!');
}

// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    console.log('⏳ DOM Listo, iniciando aplicación...');
    initializeApp().catch(error => {
        console.error('❌ Error al inicializar la aplicación:', error);
    });
});