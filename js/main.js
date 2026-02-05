// Vue 3 Application - Centro de Eventos
import { createApp, ref, reactive } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';

// Definición del componente App
const App = {
  name: 'App',
  template: `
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
  `,
  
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

// Crear e inicializar la aplicación
const app = createApp(App);
app.mount('#app');

console.log('✅ Centro de Eventos - Aplicación Vue 3 iniciada');
