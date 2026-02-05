<template>
  <div class="app-container">
    <header class="app-header">
      <h1>🎪 Centro de Eventos</h1>
      <p class="subtitle">Demostración de Eventos y Modificadores en Vue 3</p>
    </header>

    <main class="main-content">
      <!-- 1. FORMULARIO DE BÚSQUEDA -->
      <section class="module search-module">
        <h2>📝 1. Formulario de Búsqueda</h2>
        <form @submit.prevent="buscar" class="search-form">
          <input 
            type="text" 
            v-model="searchQuery"
            @keyup.enter="buscar"
            @keydown.esc="limpiar"
            placeholder="Buscar eventos... (Enter para buscar, Esc para limpiar)"
            class="search-input"
          />
          <button type="submit" class="btn btn-primary">Buscar</button>
        </form>
        <div class="search-result">
          <p v-if="searchResult">
            <strong>Resultado:</strong> {{ searchResult }}
          </p>
          <p v-else class="empty-message">
            El campo está vacío. Escribe algo para buscar.
          </p>
        </div>
      </section>

      <!-- 2. TARJETAS CLICABLES (BUBBLING Y PROPAGACIÓN) -->
      <section 
        class="module cards-module"
        @click.capture="logCaptura"
      >
        <h2>🎫 2. Tarjetas Clicables (Bubbling & Capture)</h2>
        <p class="info-text">
          Click en la tarjeta la selecciona. Click en "Favorito" no propaga el evento.
        </p>
        <div class="cards-container">
          <div 
            v-for="evento in eventos"
            :key="evento.id"
            class="card"
            :class="{ 'selected': selectedCard === evento.id }"
            @click="seleccionarTarjeta(evento.id)"
          >
            <h3>{{ evento.titulo }}</h3>
            <p>{{ evento.descripcion }}</p>
            <div class="card-footer">
              <span class="fecha">{{ evento.fecha }}</span>
              <button 
                @click.stop="marcarFavorito(evento.id)"
                class="btn btn-small"
                :class="{ 'favorito': evento.favorito }"
              >
                {{ evento.favorito ? '⭐ Favorito' : '☆ Favorito' }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. PANEL "ACCIÓN ÚNICA" -->
      <section class="module once-module">
        <h2>💡 3. Panel Acción Única</h2>
        <button 
          @click.once="mostrarTips"
          :disabled="tipsShown"
          class="btn btn-secondary"
        >
          {{ tipsShown ? '✓ Tips Ya Mostrados' : 'Mostrar Tips' }}
        </button>
        <div v-if="showTips" class="tips-panel">
          <h3>💡 Tips de Eventos en Vue:</h3>
          <ul>
            <li><code>@click.stop</code> - Previene la propagación del evento</li>
            <li><code>@click.prevent</code> - Previene la acción por defecto</li>
            <li><code>@click.capture</code> - Usa modo captura en lugar de bubbling</li>
            <li><code>@click.once</code> - El evento solo se ejecuta una vez</li>
            <li><code>@scroll.passive</code> - Mejora el rendimiento del scroll</li>
          </ul>
        </div>
      </section>

      <!-- 4. CAJA SCROLLABLE CON RENDIMIENTO -->
      <section class="module scroll-module">
        <h2>📜 4. Caja Scrollable (Passive)</h2>
        <div 
          class="scroll-container"
          @scroll.passive="onScroll"
        >
          <div class="scroll-content">
            <p v-for="n in 30" :key="n" class="scroll-item">
              Elemento scrolleable {{ n }} - Scroll para ver el indicador
            </p>
          </div>
        </div>
        <div class="scroll-indicator">
          📍 Posición de scroll: <strong>{{ scrollPosition }}px</strong>
        </div>
      </section>

      <!-- 5. ENLACE QUE NO NAVEGA -->
      <section class="module link-module">
        <h2>🔗 5. Enlace Sin Navegación</h2>
        <a 
          href="https://example.com" 
          @click.prevent="abrirModalInfo"
          class="custom-link"
        >
          Click aquí (no navegará, abrirá modal)
        </a>
        
        <div v-if="showModal" class="modal-overlay" @click.self="cerrarModal">
          <div class="modal-content">
            <h3>ℹ️ Información del Modal</h3>
            <p>Este enlace usó <code>@click.prevent</code> para evitar la navegación.</p>
            <p>En su lugar, abrió este modal.</p>
            <button @click="cerrarModal" class="btn btn-primary">Cerrar</button>
          </div>
        </div>
      </section>

      <!-- 6. REGISTRO DE EVENTOS (AUDIT LOG) -->
      <section class="module log-module">
        <h2>📋 6. Registro de Eventos (Últimos {{ maxLogEntries }})</h2>
        <div class="log-header">
          <button @click="limpiarRegistro" class="btn btn-danger btn-small">
            🗑️ Limpiar Registro
          </button>
          <span class="log-count">Total: {{ eventLog.length }}</span>
        </div>
        <div class="log-container">
          <div v-if="eventLog.length === 0" class="empty-log">
            No hay eventos registrados aún. Interactúa con la aplicación.
          </div>
          <div v-else class="log-entries">
            <div 
              v-for="(entry, index) in eventLog" 
              :key="index"
              class="log-entry"
            >
              <span class="log-time">{{ entry.time }}</span>
              <span class="log-message">{{ entry.message }}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
import { ref, reactive } from 'vue';

export default {
  name: 'App',
  setup() {
    // 1. Búsqueda
    const searchQuery = ref('');
    const searchResult = ref('');

    const buscar = () => {
      if (searchQuery.value.trim()) {
        searchResult.value = `Buscando: "${searchQuery.value}"`;
        addLog(`🔍 Búsqueda: "${searchQuery.value}"`);
      } else {
        searchResult.value = '';
        addLog('⚠️ Búsqueda vacía');
      }
    };

    const limpiar = () => {
      searchQuery.value = '';
      searchResult.value = '';
      addLog('🧹 Campo de búsqueda limpiado');
    };

    // 2. Tarjetas
    const eventos = reactive([
      {
        id: 1,
        titulo: 'Concierto de Rock',
        descripcion: 'Una noche inolvidable',
        fecha: '15 Feb 2026',
        favorito: false
      },
      {
        id: 2,
        titulo: 'Festival de Comida',
        descripcion: 'Degustación gastronómica',
        fecha: '20 Feb 2026',
        favorito: false
      },
      {
        id: 3,
        titulo: 'Maratón Deportiva',
        descripcion: '10km por la ciudad',
        fecha: '25 Feb 2026',
        favorito: false
      },
      {
        id: 4,
        titulo: 'Conferencia Tech',
        descripcion: 'Lo último en tecnología',
        fecha: '28 Feb 2026',
        favorito: false
      }
    ]);

    const selectedCard = ref(null);

    const seleccionarTarjeta = (id) => {
      selectedCard.value = id;
      addLog(`🎫 Tarjeta seleccionada: ID ${id}`);
    };

    const marcarFavorito = (id) => {
      const evento = eventos.find(e => e.id === id);
      if (evento) {
        evento.favorito = !evento.favorito;
        addLog(`${evento.favorito ? '⭐' : '☆'} Favorito ${evento.favorito ? 'agregado' : 'removido'}: ID ${id}`);
      }
    };

    const logCaptura = () => {
      addLog('📥 Fase de CAPTURA detectada en contenedor');
    };

    // 3. Acción única
    const showTips = ref(false);
    const tipsShown = ref(false);

    const mostrarTips = () => {
      showTips.value = true;
      tipsShown.value = true;
      addLog('💡 Tips mostrados (evento .once ejecutado)');
    };

    // 4. Scroll
    const scrollPosition = ref(0);

    const onScroll = (event) => {
      scrollPosition.value = Math.round(event.target.scrollTop);
      // No se registra cada scroll para no saturar el log
      // addLog(`📜 Scroll: ${scrollPosition.value}px`);
    };

    // 5. Modal
    const showModal = ref(false);

    const abrirModalInfo = () => {
      showModal.value = true;
      addLog('🔗 Enlace interceptado - Modal abierto (.prevent usado)');
    };

    const cerrarModal = () => {
      showModal.value = false;
      addLog('❌ Modal cerrado');
    };

    // 6. Registro de eventos
    const eventLog = ref([]);
    const maxLogEntries = 20;

    const addLog = (message) => {
      const now = new Date();
      const time = now.toLocaleTimeString('es-ES');
      
      eventLog.value.unshift({
        time,
        message
      });

      // Mantener solo los últimos N eventos
      if (eventLog.value.length > maxLogEntries) {
        eventLog.value = eventLog.value.slice(0, maxLogEntries);
      }
    };

    const limpiarRegistro = () => {
      eventLog.value = [];
      addLog('🗑️ Registro limpiado');
    };

    // Log inicial
    addLog('✅ Aplicación iniciada');

    return {
      // Búsqueda
      searchQuery,
      searchResult,
      buscar,
      limpiar,
      
      // Tarjetas
      eventos,
      selectedCard,
      seleccionarTarjeta,
      marcarFavorito,
      logCaptura,
      
      // Tips
      showTips,
      tipsShown,
      mostrarTips,
      
      // Scroll
      scrollPosition,
      onScroll,
      
      // Modal
      showModal,
      abrirModalInfo,
      cerrarModal,
      
      // Log
      eventLog,
      maxLogEntries,
      limpiarRegistro
    };
  }
};
</script>

<style scoped>
/* Estilos específicos del componente */
.app-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding-bottom: 2rem;
}

.app-header {
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.app-header h1 {
  margin: 0;
  color: #667eea;
  font-size: 2.5rem;
}

.subtitle {
  color: #666;
  margin-top: 0.5rem;
}

.main-content {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  display: grid;
  gap: 2rem;
}

.module {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.module h2 {
  margin-top: 0;
  color: #667eea;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 0.5rem;
}

/* 1. Búsqueda */
.search-form {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.search-input {
  flex: 1;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
}

.search-result {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  min-height: 50px;
}

.empty-message {
  color: #999;
  font-style: italic;
}

/* 2. Tarjetas */
.info-text {
  color: #666;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.card {
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.3s;
}

.card:hover {
  border-color: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.card.selected {
  border-color: #667eea;
  background: #f0f4ff;
}

.card h3 {
  margin: 0 0 0.5rem 0;
  color: #333;
}

.card p {
  margin: 0 0 1rem 0;
  color: #666;
  font-size: 0.9rem;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.fecha {
  font-size: 0.85rem;
  color: #999;
}

.btn-small.favorito {
  background: #ffd700;
  color: #333;
}

/* 3. Tips */
.tips-panel {
  margin-top: 1rem;
  padding: 1rem;
  background: #fffbea;
  border-left: 4px solid #ffd700;
  border-radius: 4px;
}

.tips-panel h3 {
  margin-top: 0;
  color: #333;
}

.tips-panel ul {
  margin: 0;
  padding-left: 1.5rem;
}

.tips-panel li {
  margin: 0.5rem 0;
}

.tips-panel code {
  background: #333;
  color: #ffd700;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.9rem;
}

/* 4. Scroll */
.scroll-container {
  height: 200px;
  overflow: auto;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.scroll-content {
  padding: 1rem;
}

.scroll-item {
  padding: 0.75rem;
  margin: 0.5rem 0;
  background: #f8f9fa;
  border-radius: 4px;
  border-left: 3px solid #667eea;
}

.scroll-indicator {
  padding: 1rem;
  background: #e8f4f8;
  border-radius: 8px;
  text-align: center;
  font-size: 1.1rem;
}

/* 5. Enlace y Modal */
.custom-link {
  display: inline-block;
  padding: 1rem 2rem;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
  transition: background 0.3s;
}

.custom-link:hover {
  background: #5568d3;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  max-width: 500px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.modal-content h3 {
  margin-top: 0;
  color: #667eea;
}

.modal-content code {
  background: #f0f0f0;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
}

/* 6. Log */
.log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.log-count {
  font-weight: bold;
  color: #667eea;
}

.log-container {
  background: #1e1e1e;
  color: #d4d4d4;
  border-radius: 8px;
  padding: 1rem;
  max-height: 300px;
  overflow-y: auto;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
}

.empty-log {
  color: #888;
  text-align: center;
  padding: 2rem;
}

.log-entries {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.log-entry {
  display: flex;
  gap: 1rem;
  padding: 0.5rem;
  background: #2d2d2d;
  border-radius: 4px;
  border-left: 3px solid #667eea;
}

.log-time {
  color: #4ec9b0;
  font-weight: bold;
  min-width: 90px;
}

.log-message {
  color: #d4d4d4;
}

/* Botones globales */
.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #5568d3;
}

.btn-secondary {
  background: #764ba2;
  color: white;
}

.btn-secondary:hover:not(:disabled) {
  background: #653a8b;
}

.btn-danger {
  background: #e74c3c;
  color: white;
}

.btn-danger:hover:not(:disabled) {
  background: #c0392b;
}

.btn-small {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
}

/* Responsive */
@media (max-width: 768px) {
  .app-header h1 {
    font-size: 1.8rem;
  }
  
  .main-content {
    padding: 0 0.5rem;
  }
  
  .module {
    padding: 1rem;
  }
  
  .search-form {
    flex-direction: column;
  }
  
  .cards-container {
    grid-template-columns: 1fr;
  }
}
</style>
