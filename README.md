# 🎪 Centro de Eventos - Vue 3

Mini-aplicación de demostración de eventos y modificadores en Vue 3.

## 📋 Características Implementadas

### 1. 📝 Formulario de Búsqueda
- `@keyup.enter` - Ejecuta búsqueda al presionar Enter
- `@keydown.esc` - Limpia el campo al presionar Escape
- `@submit.prevent` - Previene recarga del formulario

### 2. 🎫 Tarjetas Clicables (Bubbling & Capture)
- `@click` - Selecciona tarjeta
- `@click.stop` - Marca favorito sin propagar evento
- `@click.capture` - Demuestra fase de captura en contenedor
- Visualización en el registro de eventos

### 3. 💡 Panel Acción Única
- `@click.once` - Botón que solo funciona una vez
- Se deshabilita después de ejecutarse
- Muestra tips de eventos Vue

### 4. 📜 Caja Scrollable con Rendimiento
- `@scroll.passive` - Optimiza el rendimiento del scroll
- Indicador de posición en tiempo real
- 30 elementos scrolleables

### 5. 🔗 Enlace que No Navega
- `@click.prevent` - Previene navegación
- Abre modal en su lugar
- `@click.self` - Cierra modal solo al hacer click en el overlay

### 6. 📋 Registro de Eventos (Audit Log)
- Registra todos los eventos en tiempo real
- Muestra últimos 20 eventos
- Incluye timestamp
- Botón para limpiar registro

## 🚀 Cómo Ejecutar

### Opción 1: Servidor de Desarrollo (Recomendado)
```powershell
.\dev.ps1
```

### Opción 2: Python HTTP Server
```bash
python -m http.server 8080
```

Luego abre: http://localhost:8080

### Opción 3: Abrir Directamente
Abre `index.html` en tu navegador (algunas funcionalidades pueden no funcionar debido a CORS)

## 🛠️ Tecnologías

- **Vue 3** (Composition API)
- **ES Modules** (importación directa desde CDN)
- HTML5 & CSS3
- JavaScript (ES6+)

## 📚 Modificadores de Eventos Usados

| Modificador | Uso | Descripción |
|------------|-----|-------------|
| `.prevent` | `@click.prevent` | Previene acción por defecto |
| `.stop` | `@click.stop` | Detiene propagación del evento |
| `.capture` | `@click.capture` | Usa fase de captura |
| `.once` | `@click.once` | Ejecuta solo una vez |
| `.passive` | `@scroll.passive` | Mejora rendimiento (no usa preventDefault) |
| `.self` | `@click.self` | Solo si el evento viene del elemento mismo |
| `.enter` | `@keyup.enter` | Detecta tecla Enter |
| `.esc` | `@keydown.esc` | Detecta tecla Escape |

## 📁 Estructura del Proyecto

```
modulo6-Lec4/
├── index.html              # HTML principal
├── css/
│   └── style.css          # Estilos base y reset
├── js/
│   ├── main.js            # Inicialización Vue
│   └── App.vue            # Componente principal
├── dev.ps1                # Script de desarrollo
├── package.json           # Configuración del proyecto
└── README.md              # Esta documentación
```

## 🎯 Objetivos de Aprendizaje

✅ Manejo de eventos en Vue 3  
✅ Uso de modificadores de eventos  
✅ Composición API  
✅ Reactive refs y reactive  
✅ Event bubbling y capturing  
✅ Optimización de rendimiento  
✅ Template syntax de Vue  

## 💡 Notas Importantes

- La app usa Vue 3 desde CDN (no requiere npm install)
- Mezcla manejadores inline y métodos en el script
- Todos los modificadores están documentados en el código
- El log de eventos muestra el orden de ejecución

## 🎨 Características Visuales

- Diseño responsive
- Gradiente moderno
- Tarjetas interactivas
- Modal overlay
- Scroll personalizado
- Indicadores visuales de estado

## 📝 Ejercicio Práctico

Experimenta con:
1. Presiona Enter/Esc en el campo de búsqueda
2. Click en las tarjetas vs botón favorito
3. Observa el log para ver el orden de captura/bubbling
4. Intenta usar el botón "Mostrar Tips" más de una vez
5. Scroll en la caja y observa el indicador
6. Click en el enlace y observa el modal

---

**Desarrollado con** ❤️ **para aprender Vue 3**
