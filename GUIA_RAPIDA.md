# 🚀 Guía Rápida - Centro de Eventos

## Inicio Rápido

```powershell
cd modulo6-Lec4
.\dev.ps1
```

## 🎯 Prueba Cada Módulo

### 1️⃣ Formulario de Búsqueda
- **Escribe** algo en el campo
- **Presiona Enter** → ejecuta búsqueda
- **Presiona Esc** → limpia el campo
- Observa los mensajes en el log

### 2️⃣ Tarjetas Clicables
- **Click en tarjeta** → la selecciona (fondo azul)
- **Click en "Favorito"** → marca/desmarca sin seleccionar tarjeta
- Observa **"Fase de CAPTURA"** en el log antes del click en tarjeta

### 3️⃣ Acción Única
- **Click en "Mostrar Tips"** → se muestran los tips
- Intenta hacer **click de nuevo** → el botón está deshabilitado
- Esto demuestra el modificador `.once`

### 4️⃣ Scroll Pasivo
- **Scroll** en la caja gris
- Observa el **indicador de posición** actualizado en tiempo real
- El modificador `.passive` optimiza el rendimiento

### 5️⃣ Enlace Sin Navegación
- **Click en el enlace azul** → no navega a example.com
- Se abre un **modal** en su lugar
- Click **fuera del modal** → se cierra

### 6️⃣ Registro de Eventos
- **Observa** todos los eventos registrados
- Cada acción se muestra con **timestamp**
- **Click en "Limpiar Registro"** → borra el log

## 📊 Orden de Eventos (Captura vs Bubbling)

Cuando haces click en una tarjeta verás en el log:

1. **📥 Fase de CAPTURA** (del contenedor hacia abajo)
2. **🎫 Tarjeta seleccionada** (evento de la tarjeta)

Cuando haces click en **Favorito**:

1. **📥 Fase de CAPTURA** (del contenedor)
2. **⭐ Favorito** (el evento NO propaga a la tarjeta gracias a `.stop`)

## 🎹 Atajos de Teclado

| Tecla | Acción |
|-------|--------|
| **Enter** | Buscar (en campo de búsqueda) |
| **Esc** | Limpiar búsqueda |

## 💡 Tips de Desarrollo

- Abre la **consola del navegador** (F12) para ver logs adicionales
- El **registro de eventos** muestra los últimos 20 eventos
- Todos los **modificadores** están documentados en el código
- Los **colores** cambian según el estado (seleccionado, favorito, etc.)

## 🐛 Solución de Problemas

**Error CORS**: Usa el servidor de desarrollo con `.\dev.ps1`  
**Python no instalado**: Abre `index.html` directamente (funcionalidad limitada)  
**Vue no carga**: Verifica conexión a internet (Vue se carga desde CDN)

## 📖 Aprender Más

Revisa [LEEME.md](LEEME.md) para documentación completa.
