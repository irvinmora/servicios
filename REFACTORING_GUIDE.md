# REFACTORIZACIÓN IAM-WEBSITE - GUÍA COMPLETA

## 📋 Resumen de Cambios

Tu proyecto ha sido refactorizado para mejorar **mantenibilidad, escalabilidad y facilidad de agregar nuevos proyectos**. No se han modificado estilos ni lógica visual.

---

## 📁 Nueva Estructura de Carpetas

```
iam-website/
├── assets/
│   ├── css/
│   │   └── style.css          (sin cambios)
│   ├── js/
│   │   ├── main.js            🆕 REFACTORIZADO (23 líneas - antes 470)
│   │   ├── config.js          🆕 Configuración centralizada
│   │   └── modules/           🆕 NUEVA CARPETA
│   │       ├── utils.js       🆕 Funciones utilitarias
│   │       ├── ui.js          🆕 Menú, navegación, header
│   │       ├── forms.js       🆕 Formularios (contacto, newsletter)
│   │       ├── services.js    🆕 Carga y renderizado de servicios
│   │       └── portfolio.js   🆕 Carga y filtrado de portafolio
│   ├── data/
│   │   ├── services.json      🆕 Movido desde main.js
│   │   └── portfolio.json     ✓ Existente
│   └── images/                (sin cambios)
├── index.html                 (actualizado con nuevas refs)
├── ...otros archivos
```

---

## 🎯 Conceptos Clave

### 1. **Modularización**
El código está dividido en módulos independientes con responsabilidades claras:

| Módulo | Responsabilidad |
|--------|-----------------|
| `utils.js` | Funciones reutilizables (fetch, DOM, validación) |
| `ui.js` | Menú móvil, navegación activa, scroll |
| `forms.js` | Validación y envío de formularios |
| `services.js` | Carga y renderizado de servicios desde JSON |
| `portfolio.js` | Carga y filtrado de proyectos del portafolio |
| `config.js` | Configuración centralizada (selectores, URLs, mensajes) |
| `main.js` | Orquestador - solo inicializa los módulos |

### 2. **Datos en JSON**
Los servicios ahora están en `assets/data/services.json` en lugar de hardcodeados. Esto permite:
- ✅ Modificar servicios sin tocar código
- ✅ Compartir datos entre proyectos
- ✅ Agregar nuevos servicios fácilmente

### 3. **Configuración Centralizada**
`config.js` contiene:
- Selectores del DOM
- URLs de endpoints
- Tresholds de scroll
- Mensajes de la aplicación
- Tiempos de animación

---

## 🚀 Cómo Agregar Nuevos Proyectos/Servicios

### Opción A: Agregar un Servicio

1. Abre `assets/data/services.json`
2. Agrega un nuevo objeto en el array correcto:

```json
{
  "tecnologia": [
    // ... servicios existentes
    {
      "icon": "icon-name",
      "title": "Nuevo Servicio",
      "description": "Descripción del servicio"
    }
  ]
}
```

3. Los iconos disponibles están en [Lucide Icons](https://lucide.dev)
4. ¡Listo! Se renderizará automáticamente

### Opción B: Agregar un Proyecto al Portafolio

1. Abre `assets/data/portfolio.json`
2. Agrega un nuevo proyecto:

```json
{
  "id": 9,
  "title": "Nuevo Proyecto",
  "description": "Descripción breve",
  "category": "web",  // web, academico, camaras
  "icon": "📌",
  "image": "assets/images/portfolio/nuevo.jpg",
  "client": "Cliente",
  "date": "2026-02-24"
}
```

3. Asegúrate de que la imagen existe en `assets/images/portfolio/`
4. ¡Listo! Aparecerá en el portafolio con los filtros automáticos

---

## 🔧 Cómo Modificar Funcionalidad

### Cambiar Mensajes
Edita `config.js` en la sección `messages`:

```javascript
const CONFIG = {
    messages: {
        success: 'Tu nuevo mensaje de éxito',
        errorEmail: 'Tu nuevo error de email',
        // ...
    }
}
```

### Cambiar Tiempos de Animación
En `config.js`:

```javascript
animation: {
    loadDelay: 500,      // Tiempo de carga
    messageTimeout: 5000, // Duración de mensajes
    submitTimeout: 1500  // Duración del envío
}
```

### Cambiar Criterios de Validación
En `config.js`:

```javascript
validation: {
    minNameLength: 3,
    minMessageLength: 10
}
```

### Modificar Selectores del DOM
En `config.js`:

```javascript
selectors: {
    header: '.header',
    navMenu: '#navMenu',
    // ...
}
```

---

## 📝 Referencia de Módulos

### `utils.js` - Utilidades Globales

```javascript
Utils.loadJSON(url)              // Carga un JSON
Utils.isImageFile(path)          // Detecta si es imagen
Utils.initLucideIcons()          // Renderiza iconos Lucide
Utils.smoothScroll(element, offset) // Scroll suave
Utils.isValidEmail(email)        // Valida email
Utils.debounce(func, wait)       // Debounce para eventos
Utils.getElement(selector)       // Obtiene un elemento
Utils.addClass(element, class)   // Agrega clase
Utils.toggleClass(element, class) // Toggle de clase
```

### `ui.js` - Interfaz de Usuario

```javascript
UI.init()                        // Inicializa UI
UI.openMobileMenu()             // Abre menú móvil
UI.closeMobileMenu()            // Cierra menú móvil
```

### `forms.js` - Manejo de Formularios

```javascript
Forms.init()                     // Inicializa formularios
Forms.showFormMessage(msg, type) // Muestra mensaje en form
```

### `services.js` - Servicios

```javascript
Services.init()                  // Carga servicios del JSON
Services.render()                // Renderiza servicios
```

### `portfolio.js` - Portafolio

```javascript
Portfolio.init()                 // Carga portafolio del JSON
Portfolio.load(category)         // Filtra por categoría
```

---

## ⚡ Ventajas de la Refactorización

| Antes | Después |
|-------|---------|
| 470 líneas en main.js | 23 líneas en main.js |
| Datos hardcodeados | Datos en JSON |
| Funciones sin organización | Módulos claros |
| Difícil de mantener | Fácil de extender |
| Impossible compartir código | Reutilizable |

---

## 🔍 Flujo de Ejecución

```
1. HTML carga los scripts en orden:
   └─ config.js
   └─ modules/utils.js
   └─ modules/ui.js
   └─ modules/forms.js
   └─ modules/services.js
   └─ modules/portfolio.js
   └─ main.js

2. DOMContentLoaded en main.js ejecuta initializeApp():
   ├─ UI.init() → Inicializa menú y navegación
   ├─ Forms.init() → Inicializa formularios
   ├─ Services.init() → Carga servicios.json y renderiza
   ├─ Portfolio.init() → Carga portfolio.json y renderiza
   └─ Utils.initLucideIcons() → Renderiza iconos
```

---

## 🐛 Debugging

Si algo no funciona:

1. **Abre la consola** (F12 en navegador)
2. **Busca errores** en rojo
3. **Revisa logs** - Se imprimen errores descriptivos
4. **Verifica archivos**:
   - ¿Existen los archivos JSON?
   - ¿Los selectores en config.js son correctos?
   - ¿Los módulos están cargados en orden?

---

## 📱 Compatible con

- ✅ Móviles
- ✅ Tablets
- ✅ Desktops
- ✅ Todos los navegadores modernos
- ✅ Sin cambios en CSS

---

## 🎓 Próximos Pasos Opcionales

1. **Agregar más servicios** - Solo edita `services.json`
2. **Agregar más proyectos** - Solo edita `portfolio.json`
3. **Cambiar textos** - Actualiza `config.js`
4. **Agregar nuevos módulos** - Crea `.js` en `modules/` y cárgalo en `index.html`

---

## 📞 Resumen Rápido

- **Para agregar servicio**: Edita `services.json`
- **Para agregar proyecto**: Edita `portfolio.json`
- **Para cambiar mensajes**: Edita `config.js`
- **Para cambiar funcionalidad**: Edita el módulo correspondiente
- **El estilos CSS**: No cambió nada

¡Tu proyecto ahora es **mucho más fácil de mantener y escalar**! 🚀
