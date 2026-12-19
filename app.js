// ==========================================
// INMOSEC C.A. - RIF: J-408040522
// Fuente Única de Verdad: Tarifas, Catálogo Oficial y Packs
// Maracaibo, Venezuela
// ==========================================

const FENCE_PRICING = {
  basePrice: 150.00,
  perMeter: 6.50,
  minMeters: 5,
  maxMeters: 500,
  defaultMeters: 30
};

function clampFenceMeters(raw) {
  let meters = parseInt(raw, 10);
  if (isNaN(meters) || meters < FENCE_PRICING.minMeters) meters = FENCE_PRICING.minMeters;
  if (meters > FENCE_PRICING.maxMeters) meters = FENCE_PRICING.maxMeters;
  return meters;
}

function calculateFenceTotal(meters) {
  const m = clampFenceMeters(meters);
  return FENCE_PRICING.basePrice + (m * FENCE_PRICING.perMeter);
}

const CCTV_PRICING = {
  basePrices: { 2: 160, 4: 235, 8: 395, 16: 740 },
  techAddons: {
    fhd: { 2: 0, 4: 0, 8: 0, 16: 0 },
    colorvu: { 2: 25, 4: 40, 8: 75, 16: 140 },
    ptz: { 2: 40, 4: 55, 8: 85, 16: 150 }
  },
  storageAddons: { '500gb': 0, '1tb': 25, '2tb': 55 },
  laborByCameras: { 2: 60, 4: 90, 8: 160, 16: 280 },
  techNames: {
    fhd: 'Full HD 1080p',
    colorvu: 'Full Color 24/7',
    ptz: 'Híbrido PTZ 360° + HD'
  },
  propNames: {
    hogar: 'Residencial',
    negocio: 'Comercial',
    galpon: 'Industrial'
  },
  storageDays: {
    '500gb': '~15 días continuos',
    '1tb': '~30 días continuos',
    '2tb': '~60 días continuos'
  }
};

function calculateCctvPrice(cameras = 4, tech = 'fhd', storage = '500gb') {
  const base = CCTV_PRICING.basePrices[cameras] || CCTV_PRICING.basePrices[4];
  const techCost = (CCTV_PRICING.techAddons[tech] && CCTV_PRICING.techAddons[tech][cameras]) || 0;
  const storageCost = CCTV_PRICING.storageAddons[storage] || 0;
  return base + techCost + storageCost;
}

const GATE_DATA = {
  corredizo: {
    '400': {
      title: 'Motor Corredizo 400Kg Silencioso',
      badge: 'Residencial Liviano',
      desc: 'Ideal para portones deslizantes livianos en casas de una sola hoja.',
      price: 280.00,
      image: 'assets/motor_corredizo.jpg'
    },
    '600': {
      title: 'Motor Corredizo 600Kg Uso Continuo',
      badge: 'Recomendado Zulia',
      desc: 'Apertura suave y potente para residencias, quintas y comercios.',
      price: 295.00,
      image: 'assets/motor_corredizo.jpg'
    },
    '1200': {
      title: 'Motor Corredizo 1200Kg Industrial / Condominio',
      badge: 'Uso Rudo 24/7',
      desc: 'Alto tráfico para portones pesados en conjuntos residenciales y galpones.',
      price: 490.00,
      image: 'assets/motor_corredizo.jpg'
    }
  },
  batiente: {
    '400': {
      title: 'Kit Motor Batiente 1 Brazo Electromecánico',
      badge: '1 Hoja • Casa',
      desc: 'Accionamiento suave para portones de 1 hoja de hasta 3 metros.',
      price: 350.00,
      image: 'assets/motor_batiente.jpg'
    },
    '600': {
      title: 'Kit Motor Batiente Doble Brazo Electromecánico',
      badge: '2 Hojas • Silencioso',
      desc: '2 Brazos reforzados para portones residenciales de 2 hojas en quintas.',
      price: 460.00,
      image: 'assets/motor_batiente.jpg'
    },
    '1200': {
      title: 'Kit Batiente Hidráulico Alto Tráfico Condominio',
      badge: 'Condominio / Rudo',
      desc: 'Pistones de alto desempeño para condominios y accesos principales pesados.',
      price: 620.00,
      image: 'assets/motor_batiente.jpg'
    }
  }
};

const PRODUCTS = [
  // --- CERCOS ELÉCTRICOS ---
  {
    id: 'cerco-energizador-linseg',
    category: 'cercos',
    name: 'Energizador Linseg MAX 1 RF con Llave y Control',
    description: 'Equipo original Linseg instalado por nuestro equipo técnico en Maracaibo. Alta potencia disuasiva con receptor inalámbrico RF.',
    price: 135.00,
    unit: 'Unidad instalada / equipo',
    badge: 'Equipo Original Linseg',
    image: 'assets/post_6.jpg',
    specs: ['Marca oficial: LINSEG MAX 1 RF', 'Voltaje de choque: 10.000V - 12.000V', 'LEDs indicadores de estado y retorno a tierra', 'Control remoto inalámbrico para encendido']
  },
  {
    id: 'cerco-instalacion-mantenimiento',
    category: 'cercos',
    name: 'Cerco Eléctrico Linseg Completo (Kit 30m)',
    description: 'Energizador Linseg 10k-12kV, postes templadores, aisladores UV, alambre acerado, sirena 30W, batería 12V y aviso reglamentario.',
    price: calculateFenceTotal(30),
    unit: 'Kit llave en mano 30m',
    badge: 'Trabajo Garantizado',
    image: 'assets/post_5.jpg',
    specs: ['Postes galvanizados anticorrosivos cada 3m', 'Aisladores UV y tensado técnico en sitio', 'Incluye batería 12V 7Ah y sirena 30W', 'Avisos reglamentarios de advertencia']
  },
  {
    id: 'cerco-bateria-respaldo',
    category: 'cercos',
    name: 'Batería de Respaldo 12V 7Ah (Autonomía Sin Luz)',
    description: 'Batería de gel libre de mantenimiento para mantener el cerco y la alarma activos durante fluctuaciones y cortes eléctricos.',
    price: 24.00,
    unit: 'Unidad',
    badge: 'Autonomía 24h',
    image: 'assets/bateria_12v.jpg',
    specs: ['12 Voltios / 7 Amperios', 'Garantiza protección continua ante apagones', 'Compatible con Linseg y Hagroy', 'Vida útil prolongada']
  },

  // --- CCTV / CÁMARAS DE SEGURIDAD ---
  {
    id: 'cctv-instalacion-exterior',
    category: 'cctv',
    name: 'Sistema CCTV Exterior 4 Cámaras + DVR 500GB',
    description: 'Instalación técnica certificada en tubería conduit rígida. 4 cámaras bullet Full HD 1080p, cajetines estancos, DVR y disco 500GB.',
    price: calculateCctvPrice(4, 'fhd', '500gb'),
    unit: 'Kit 4 Cámaras + DVR 500GB',
    badge: 'Cero Cables Expuestos',
    image: 'assets/post_4.jpg',
    specs: ['Resolución Full HD 1080p Día/Noche', 'Tubería metálica / PVC conduit rígido', 'DVR + Disco 500GB (~15 días) + cajetines IP66', 'Monitoreo en vivo desde tu celular']
  },
  {
    id: 'cctv-camara-ptz-comercial',
    category: 'cctv',
    name: 'Cámara Robótica PTZ 360° para Comercios y Negocios',
    description: 'Instalación aérea en locales comerciales y farmacias. Rotación motorizada, zoom y audio para supervisión de cajas y clientes.',
    price: 110.00,
    unit: 'Unidad instalada',
    badge: 'Cobertura Total 360°',
    image: 'assets/post_1.jpg',
    specs: ['Rotación 355° y seguimiento inteligente', 'Visión nocturna a color y luz auxiliar', 'Audio bidireccional (habla y escucha)', 'Conexión Wi-Fi / Cableada a red local']
  },
  {
    id: 'cctv-kit-8cam-dvr',
    category: 'cctv',
    name: 'Kit de 8 Cámaras CCTV Full HD + DVR + 2TB',
    description: 'Solución perimetral integral con disco duro de 2TB (~60 días continuos) para galpones, quintas y comercios en Maracaibo y Zulia.',
    price: calculateCctvPrice(8, 'fhd', '2tb'),
    unit: 'Kit 8 Canales + 2TB',
    badge: 'Empresarial',
    image: 'assets/kit_8_camaras.jpg',
    specs: ['8 Cámaras Full HD interior/exterior IP67', 'Grabador DVR con disco 2TB instalado (~60 días)', 'Visualización remota sin costo mensual', 'Detección inteligente de movimiento']
  },

  // --- PORTONES ELÉCTRICOS ---
  {
    id: 'porton-motor-corredizo-inmosec',
    category: 'portones',
    name: 'Instalación de Motor para Portón Corredizo (600Kg)',
    description: 'Fijación profesional con base metálica nivelada, cremalleras de acero soldadas y final de carrera como en nuestros proyectos de Instagram.',
    price: GATE_DATA.corredizo['600'].price,
    unit: 'Kit motor 600Kg llave en mano',
    badge: 'Instalación Limpia',
    image: 'assets/post_3.jpg',
    specs: ['Para portones de hasta 600 kg', 'Incluye 3 metros de cremallera metálica', '2 Controles remotos programados', 'Destrabe manual de emergencia con llave']
  },
  {
    id: 'porton-motor-batiente-brazos',
    category: 'portones',
    name: 'Kit Motor Batiente Doble Brazo Electromecánico',
    description: 'Brazos reforzados para portones de 2 hojas en conjuntos residenciales y quintas. Apertura suave y silenciosa.',
    price: GATE_DATA.batiente['600'].price,
    unit: 'Kit 2 Brazos',
    badge: 'Alta Resistencia',
    image: 'assets/motor_batiente.jpg',
    specs: ['Soporta hojas de hasta 2.5 metros', 'Cierre automático temporizado', 'Llave de liberación para corte eléctrico', '2 Controles remotos incluidos']
  },
  {
    id: 'porton-controles-adicionales',
    category: 'portones',
    name: 'Controles Remotos Programados para Portón Eléctrico',
    description: 'Controles de repuesto con frecuencia segura anti-clonación codificados por nuestro equipo.',
    price: 15.00,
    unit: 'Unidad',
    badge: 'Entrega en Maracaibo',
    image: 'assets/controles_remotos.jpg?v=2',
    specs: ['Frecuencia 433.92 MHz', '4 Canales independientes', 'Batería incluida', 'Programación incluida en sitio']
  },

  // --- ALARMAS Y SENSORES ---
  {
    id: 'alarma-central-monitoreada',
    category: 'alarmas',
    name: 'Central de Alarma Monitoreada con Notificación Móvil',
    description: 'Sistema anti-intrusión con módulo GSM/Wi-Fi. Te notifica al instante a tu celular y a nuestra central.',
    price: 150.00,
    unit: 'Kit Central',
    badge: 'Monitoreada 24/7',
    image: 'assets/central_alarma.jpg',
    specs: ['Llamada y SMS de alerta inmediata', 'Conexión directa a app móvil', 'Batería interna de emergencia', 'Compatible con sirenas y estrobos']
  },
  {
    id: 'alarma-sensores-movimiento',
    category: 'alarmas',
    name: 'Sensores Infrarrojos de Movimiento Antimascotas',
    description: 'Detectores PIR que discriminan el movimiento de mascotas para evitar falsas alarmas en patios y salas.',
    price: 20.00,
    unit: 'Unidad',
    badge: 'Anti-Falsas Alarmas',
    image: 'assets/sensor_movimiento.jpg',
    specs: ['Inmunidad a mascotas hasta 20 kg', 'Cobertura 12 metros a 110 grados', 'Tecnología digital de compensación térmica', 'Instalación en pared o esquina']
  },

  // --- MONITOREO 24/7 ---
  {
    id: 'monitoreo-residencial-maracaibo',
    category: 'monitoreo',
    name: 'Plan de Monitoreo Residencial 24/7 (Mensualidad)',
    description: 'Vigilancia electrónica constante de cerco y alarma desde la central Inmosec en Maracaibo.',
    price: 25.00,
    unit: 'Mensual',
    badge: 'Servicio Continuo',
    image: 'assets/monitoreo_residencial.jpg',
    specs: ['Central de operadores 24 horas al día', 'Verificación inmediata de eventos', 'Enlace directo con cuadrilla técnica', 'Reportes de aperturas y cierres']
  },
  {
    id: 'monitoreo-comercial-maracaibo',
    category: 'monitoreo',
    name: 'Plan de Monitoreo Comercial y Galpones 24/7',
    description: 'Protocolo de alta seguridad para empresas, depósitos y comercios con soporte prioritario.',
    price: 45.00,
    unit: 'Mensual',
    badge: 'Prioridad Comercial',
    image: 'assets/monitoreo_comercial.jpg',
    specs: ['Verificación con cámaras CCTV', 'Aviso inmediato a dueños y policía', 'Inspección técnica periódica', 'Bitácora de seguridad mensual']
  }
];

const PACKS_DATA = {
  'pack-hogar-seguro': {
    id: 'pack-hogar-seguro',
    name: 'Pack Hogar Seguro CCTV (4 Cámaras Full HD + DVR + Disco 1TB + Instalación)',
    shortName: 'Hogar Seguro CCTV (4 cám. + 1TB)',
    price: calculateCctvPrice(4, 'fhd', '1tb'),
    image: 'assets/post_1.jpg',
    quantity: 1
  },
  'pack-cerco-linseg': {
    id: 'pack-cerco-linseg',
    name: 'Pack Perímetro Cerco Linseg (Energizador 10k-12kV + 30m + Sirena + Batería)',
    shortName: 'Perímetro Cerco Linseg (30m + batería + sirena)',
    price: calculateFenceTotal(30),
    image: 'assets/post_5.jpg',
    quantity: 1
  },
  'pack-porton-confort': {
    id: 'pack-porton-confort',
    name: 'Pack Portón Automático Confort (Motor 600kg + 3m Cremalleras + 2 Controles)',
    shortName: 'Portón Automático Confort (600kg + 3m + 2 controles)',
    price: GATE_DATA.corredizo['600'].price,
    image: 'assets/motor_corredizo.jpg',
    quantity: 1
  },
  'pack-comercio-total': {
    id: 'pack-comercio-total',
    name: 'Pack Comercio & Condominio (Cerco Linseg 40m + 8 Cámaras CCTV + Disco 2TB)',
    shortName: 'Comercio & Condominio (Cerco 40m + 8 cám. + 2TB)',
    price: 590.00,
    image: 'assets/post_4.jpg',
    quantity: 1
  }
};

function getProductPrice(productId, fallback = 0) {
  const p = PRODUCTS.find(item => item.id === productId);
  return p ? p.price : fallback;
}

function getPacksPriceRangeText() {
  const prices = Object.values(PACKS_DATA).map(p => p.price).filter(Number.isFinite);
  if (prices.length === 0) return '';
  return `$${Math.min(...prices).toFixed(0)}-$${Math.max(...prices).toFixed(0)}`;
}

function formatBotPrice(val) {
  const num = Number(val);
  if (!Number.isFinite(num)) return '';
  return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2)}`;
}

function hydratePricingInDOM() {
  document.querySelectorAll('[data-pack-price]').forEach(el => {
    const pack = PACKS_DATA[el.getAttribute('data-pack-price')];
    if (pack) el.textContent = `$${pack.price.toFixed(2)}`;
  });
  const fenceBaseEl = document.getElementById('fenceBasePriceLabel');
  if (fenceBaseEl) fenceBaseEl.textContent = `$${FENCE_PRICING.basePrice.toFixed(2)}`;
}

// Estado del Carrito
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function safeImagePath(src) {
  const clean = String(src ?? '').trim();
  return /^assets\/[a-zA-Z0-9_./-]+(?:\?[a-zA-Z0-9_=&-]+)?$/.test(clean)
    ? clean
    : 'assets/logo_ig.jpg';
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem('inmosec_cart');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(item => item && typeof item.id === 'string' && typeof item.name === 'string' && Number.isFinite(Number(item.price)) && Number.isFinite(Number(item.quantity)))
      .map(item => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        image: safeImagePath(item.image),
        quantity: Math.max(1, Math.floor(Number(item.quantity)))
      }));
  } catch (e) {
    return [];
  }
}

let cart = loadCartFromStorage();
let lastCartOrderConfirmation = null;
let activeCategory = 'todos';
let searchQuery = '';
let copyResetTimer = null;
let toastResetTimer = null;

// ==========================================
// FILTRADO DE CATÁLOGO POR CATEGORÍA
// ==========================================
function filterCatalog(category) {
  activeCategory = category;
  document.querySelectorAll('.cat-btn').forEach(b => {
    if (b.getAttribute('data-category') === category) {
      b.className = 'cat-btn px-4 py-2 rounded-xl bg-brand-cyan text-slate-950 font-bold whitespace-nowrap transition-all shadow-sm';
    } else {
      b.className = 'cat-btn px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-medium whitespace-nowrap transition-all border border-slate-800';
    }
  });
  renderProducts();
  const catSection = document.getElementById('catalogo');
  if (catSection) {
    catSection.scrollIntoView({ behavior: 'smooth' });
  }
}
window.filterCatalog = filterCatalog;

// ==========================================
// RENDERIZADO DEL CATÁLOGO
// ==========================================

// ==========================================
// ENLACES DE COTIZACIÓN UNIFICADOS (CON REGISTRO EN FIREBASE + WHATSAPP)
// ==========================================

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const noResults = document.getElementById('noResults');
  const feedback = document.getElementById('searchResultFeedback');
  const clearBtn = document.getElementById('clearSearchBtn');
  if (!grid || !noResults) return;
  grid.innerHTML = '';

  const cleanQuery = searchQuery.trim().toLowerCase();

  // Control del botón de limpiar búsqueda
  if (clearBtn) {
    if (cleanQuery.length > 0) {
      clearBtn.classList.remove('hidden');
    } else {
      clearBtn.classList.add('hidden');
    }
  }

  const filtered = PRODUCTS.filter(p => {
    const matchesCat = activeCategory === 'todos' || p.category === activeCategory;
    const matchesSearch = cleanQuery === '' ||
                          p.name.toLowerCase().includes(cleanQuery) || 
                          p.description.toLowerCase().includes(cleanQuery) ||
                          (p.badge && p.badge.toLowerCase().includes(cleanQuery)) ||
                          p.specs.some(s => s.toLowerCase().includes(cleanQuery));
    return matchesCat && matchesSearch;
  });

  // Feedback del buscador
  if (feedback) {
    if (cleanQuery.length > 0) {
      feedback.textContent = `Mostrando ${filtered.length} equipo(s) para "${searchQuery}"`;
      feedback.classList.remove('hidden');
    } else {
      feedback.textContent = '';
      feedback.classList.add('hidden');
    }
  }

  if (filtered.length === 0) {
    noResults.classList.remove('hidden');
    return;
  }
  noResults.classList.add('hidden');

  filtered.forEach((product, idx) => {
    const card = document.createElement('div');
    card.className = 'reveal-item bg-brand-card border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-950/20 transition-all flex flex-col group';
    card.style.transitionDelay = `${(idx % 4) * 65}ms`;

    const specsHtml = product.specs.map(spec => `
      <li class="flex items-center gap-1.5 text-[11px] text-slate-300">
        <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-brand-cyan shrink-0"></i>
        <span>${spec}</span>
      </li>
    `).join('');

    card.innerHTML = `
      <div class="relative h-52 overflow-hidden bg-slate-900 cursor-pointer" onclick="openProductModal('${product.id}')">
        <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95">
        <div class="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md border border-cyan-500/30 text-brand-cyan text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full">
          ${product.badge}
        </div>
        <div class="absolute bottom-2 right-2 bg-slate-950/90 text-slate-300 text-[10px] px-2 py-0.5 rounded-md font-mono">
          ${product.unit}
        </div>
      </div>

      <div class="p-5 flex-1 flex flex-col">
        <h3 class="text-base font-bold text-white group-hover:text-brand-cyan transition-colors leading-snug cursor-pointer" onclick="openProductModal('${product.id}')">
          ${product.name}
        </h3>
        <p class="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
          ${product.description}
        </p>

        <ul class="my-4 space-y-1.5 border-t border-b border-slate-800/80 py-3">
          ${specsHtml}
        </ul>

        <div class="mt-auto pt-3 border-t border-slate-800/80 space-y-2.5">
          <div class="flex items-baseline justify-between">
            <div>
              <span class="text-[10px] text-slate-500 font-mono block">Inmosec C.A.</span>
              <span class="text-xl sm:text-2xl font-black text-white font-mono">$${product.price.toFixed(2)}</span>
            </div>
            <button onclick="openProductModal('${product.id}')" class="text-xs text-brand-cyan hover:text-cyan-300 font-semibold flex items-center gap-1 py-1 px-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 transition-all cursor-pointer shadow-sm active:scale-95" title="Ver ficha técnica completa">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>Detalles</span>
            </button>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="requestProductViaInmobot('${product.id}')" class="bg-slate-900 hover:bg-slate-800 border border-emerald-500/50 hover:border-emerald-400 text-emerald-400 hover:text-emerald-300 py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95 cursor-pointer" title="Solicitar y registrar pedido por WhatsApp">
              <i data-lucide="message-circle" class="w-3.5 h-3.5 text-emerald-400 shrink-0"></i>
              <span>Cotizar</span>
            </button>
            <button type="button" onclick="addToCart('${product.id}')" class="bg-brand-cyan bg-gradient-to-r from-brand-blue to-brand-cyan hover:from-cyan-500 hover:to-blue-600 text-slate-950 font-bold py-2 px-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer">
              <i data-lucide="shopping-cart" class="w-3.5 h-3.5 shrink-0"></i>
              <span>Añadir</span>
            </button>
          </div>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  refreshIcons();
  if (typeof observeNewReveals === 'function') {
    observeNewReveals();
  }
}

// ==========================================
// FUNCIONES DEL CARRITO DE COMPRAS
// ==========================================
function updateCartBadge() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cartCountBadge');
  if (!badge) return;
  badge.textContent = totalCount;

  if (totalCount > 0) {
    badge.classList.remove('bg-slate-700');
    badge.classList.add('bg-brand-cyan', 'bg-gradient-to-r', 'from-cyan-500', 'to-blue-600');
  } else {
    badge.classList.remove('bg-brand-cyan', 'bg-gradient-to-r', 'from-cyan-500', 'to-blue-600');
    badge.classList.add('bg-slate-700');
  }
}

function saveCart() {
  if (cart.length > 0) {
    lastCartOrderConfirmation = null;
  }
  try {
    localStorage.setItem('inmosec_cart', JSON.stringify(cart));
  } catch (e) {
    // Almacenamiento no disponible en modo restringido
  }
  updateCartBadge();
  renderCartDrawer();
}

function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = cart.findIndex(item => item.id === productId);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }

  saveCart();
  showToast(`¡${product.name} agregado al carrito!`);
}

function updateCartQuantity(productId, delta) {
  const index = cart.findIndex(item => item.id === productId);
  if (index === -1) return;

  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function clearCart(keepConfirmation = false) {
  cart = [];
  if (!keepConfirmation) {
    lastCartOrderConfirmation = null;
  }
  saveCart();
}

function renderCartDrawer() {
  const list = document.getElementById('cartItemsList');
  const emptyView = document.getElementById('emptyCartView');
  const footer = document.getElementById('cartFooter');
  const totalPriceElem = document.getElementById('cartTotalPrice');

  if (!list || !emptyView || !footer || !totalPriceElem) return;
  list.innerHTML = '';

  const errorBox = document.getElementById('cartFormError');
  const confirmBox = document.getElementById('cartOrderConfirmation');
  if (errorBox) errorBox.classList.add('hidden');

  if (cart.length === 0) {
    list.classList.add('hidden');
    emptyView.classList.remove('hidden');
    footer.classList.add('hidden');
    totalPriceElem.textContent = '$0.00';
    updateCartBcvDisplay(0);

    if (confirmBox) {
      if (lastCartOrderConfirmation && lastCartOrderConfirmation.orderId) {
        confirmBox.innerHTML = `
          <span>✓ Orden <strong class="font-mono text-white">${escapeHtml(lastCartOrderConfirmation.orderId)}</strong> registrada.</span>
          <a href="${escapeHtml(lastCartOrderConfirmation.waUrl)}" target="_blank" rel="noopener noreferrer" class="underline font-bold text-emerald-300 hover:text-white shrink-0">Reabrir WhatsApp</a>
        `;
        confirmBox.classList.remove('hidden');
      } else {
        confirmBox.innerHTML = '';
        confirmBox.classList.add('hidden');
      }
    }
    return;
  }

  if (confirmBox) {
    confirmBox.innerHTML = '';
    confirmBox.classList.add('hidden');
  }
  list.classList.remove('hidden');
  emptyView.classList.add('hidden');
  footer.classList.remove('hidden');

  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    const safeName = escapeHtml(item.name);
    const safeImg = escapeHtml(safeImagePath(item.image));

    const row = document.createElement('div');
    row.className = 'bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center gap-3';
    row.innerHTML = `
      <img src="${safeImg}" alt="${safeName}" class="w-14 h-14 object-cover rounded-lg bg-slate-950 shrink-0">
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-bold text-white truncate">${safeName}</h4>
        <div class="text-[11px] text-brand-cyan font-mono mt-0.5">$${item.price.toFixed(2)} c/u</div>
        
        <div class="flex items-center gap-2 mt-2">
          <div class="flex items-center border border-slate-700 bg-slate-950 rounded-lg">
            <button type="button" data-cart-action="dec" class="px-2 py-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer">-</button>
            <span class="px-2 py-0.5 text-xs font-mono font-bold text-white">${item.quantity}</span>
            <button type="button" data-cart-action="inc" class="px-2 py-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer">+</button>
          </div>
          <span class="text-xs font-mono font-bold text-slate-300 ml-auto">$${itemTotal.toFixed(2)}</span>
        </div>
      </div>
      <button type="button" data-cart-action="remove" class="text-slate-500 hover:text-red-400 p-1.5 transition-colors cursor-pointer" title="Eliminar">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
    `;

    const decBtn = row.querySelector('[data-cart-action="dec"]');
    const incBtn = row.querySelector('[data-cart-action="inc"]');
    const remBtn = row.querySelector('[data-cart-action="remove"]');
    if (decBtn) decBtn.addEventListener('click', () => updateCartQuantity(item.id, -1));
    if (incBtn) incBtn.addEventListener('click', () => updateCartQuantity(item.id, 1));
    if (remBtn) remBtn.addEventListener('click', () => removeFromCart(item.id));

    list.appendChild(row);
  });

  totalPriceElem.textContent = `$${total.toFixed(2)}`;
  updateCartBcvDisplay(total);
  refreshIcons();
}

function getCartUsdTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateCartBcvDisplay(totalOverride = null) {
  const bcvInput = document.getElementById('bcvRateInput');
  const bcvTotalElem = document.getElementById('cartTotalBs');
  if (!bcvInput || !bcvTotalElem) return;

  const totalUsd = totalOverride !== null ? totalOverride : getCartUsdTotal();
  const rate = parseFloat(bcvInput.value);

  if (!isNaN(rate) && rate > 0 && totalUsd > 0) {
    const bs = totalUsd * rate;
    bcvTotalElem.textContent = `Bs. ${bs.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    bcvTotalElem.classList.remove('text-slate-500');
    bcvTotalElem.classList.add('text-emerald-400');
  } else {
    bcvTotalElem.textContent = 'Ingresa tasa para calcular Bs.';
    bcvTotalElem.classList.remove('text-emerald-400');
    bcvTotalElem.classList.add('text-slate-500');
  }
}

function syncBodyScrollLock() {
  const modalIds = ['productDetailModal', 'trabajoLightboxModal', 'cartDrawer'];
  const anyOpen = modalIds.some(id => {
    const el = document.getElementById(id);
    return el && !el.classList.contains('hidden');
  });
  document.body.classList.toggle('overflow-hidden', anyOpen);
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  if (!drawer) return;
  drawer.classList.remove('hidden');
  renderCartDrawer();
  syncBodyScrollLock();
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  if (!drawer) return;
  drawer.classList.add('hidden');
  syncBodyScrollLock();
}

// ==========================================
// COMPLETAR O COPIAR PEDIDO / COTIZACIÓN
// ==========================================
function buildCartQuoteText() {
  const clientNameEl = document.getElementById('clientName');
  const clientName = (clientNameEl ? clientNameEl.value.trim() : '') || 'Cliente Web';
  const sectorEl = document.getElementById('clientSector');
  const clientSector = sectorEl ? sectorEl.value : 'Maracaibo, Zulia';
  const bcvInput = document.getElementById('bcvRateInput');
  const rate = bcvInput ? parseFloat(bcvInput.value) : NaN;

  let total = 0;
  let itemsListText = '';

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    itemsListText += `▪️ *${item.quantity}x* ${item.name} - $${itemTotal.toFixed(2)}\n`;
  });

  const bsLine = (!isNaN(rate) && rate > 0)
    ? `\n🇻🇪 *Equivalente BCV:* Bs. ${(total * rate).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (Tasa ref: ${rate.toFixed(2)} Bs/USD)`
    : '';

  return (
`🛡️ *SOLICITUD DE PEDIDO / COTIZACIÓN - INMOSEC C.A.*
📍 *Maracaibo, Venezuela* (RIF: J-408040522)
---------------------------------------
👤 *Cliente:* ${clientName}
🏘️ *Sector / Zona:* ${clientSector}
📅 *Fecha:* ${new Date().toLocaleDateString('es-VE')}

📦 *PRODUCTOS / SERVICIOS SOLICITADOS:*
${itemsListText}
💰 *TOTAL ESTIMADO:* $${total.toFixed(2)} USD${bsLine}
---------------------------------------
✅ *Por favor indíquenme disponibilidad para coordinar visita técnica o instalación en sitio.*`
  );
}

function setupCartCheckoutForm() {
  const gpsBtn = document.getElementById('cartGpsBtn');
  const gpsStatus = document.getElementById('cartGpsStatus');
  const mapsInput = document.getElementById('cartClientMaps');
  if (gpsBtn && gpsStatus && mapsInput && typeof bindGpsCapture === 'function') {
    bindGpsCapture(gpsBtn, gpsStatus, mapsInput);
  }
}

function checkoutViaWhatsApp() {
  const errorBox = document.getElementById('cartFormError');
  const confirmBox = document.getElementById('cartOrderConfirmation');
  if (confirmBox) confirmBox.classList.add('hidden');

  if (cart.length === 0) {
    if (errorBox) {
      errorBox.textContent = 'Tu carrito está vacío. Agrega al menos un producto o servicio.';
      errorBox.classList.remove('hidden');
    }
    return;
  }

  const nameEl = document.getElementById('clientName');
  const phoneEl = document.getElementById('cartClientPhone');
  const sectorEl = document.getElementById('clientSector');
  const addrEl = document.getElementById('cartClientAddress');
  const mapsEl = document.getElementById('cartClientMaps');
  const payEl = document.getElementById('cartPaymentMethod');
  const waSelect = document.getElementById('waTargetNumber');
  const bcvInput = document.getElementById('bcvRateInput');

  const totalUsd = getCartUsdTotal();
  const rate = bcvInput ? parseFloat(bcvInput.value) : NaN;
  const itemsSummary = cart.map(i => `${i.quantity}x ${i.name}`).join(', ');
  const extraWhatsappLines = ['📦 *PRODUCTOS / SERVICIOS:*'];
  cart.forEach(item => {
    extraWhatsappLines.push(`▪️ *${item.quantity}x* ${item.name} — $${(item.price * item.quantity).toFixed(2)}`);
  });
  if (!isNaN(rate) && rate > 0) {
    extraWhatsappLines.push(`🇻🇪 *Equivalente BCV:* Bs. ${(totalUsd * rate).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (Tasa ref: ${rate.toFixed(2)} Bs/USD)`);
  }

  const result = submitUnifiedOrder({
    name: nameEl ? nameEl.value : '',
    phone: phoneEl ? phoneEl.value : '',
    sector: sectorEl ? sectorEl.value : 'Maracaibo, Zulia',
    address: addrEl ? addrEl.value : '',
    mapsRaw: mapsEl ? mapsEl.value : '',
    notes: (!isNaN(rate) && rate > 0) ? `Tasa BCV ref: ${rate.toFixed(2)}` : '',
    targetNumber: waSelect ? waSelect.value : '584121089607',
    branch: 'Compra',
    category: 'Pedido de Carrito Web',
    detail: itemsSummary,
    propertyType: '',
    paymentMethod: payEl ? payEl.value : 'Por definir',
    estimatedUsd: totalUsd,
    extraWhatsappLines
  });

  if (!result.ok) {
    if (errorBox) {
      errorBox.textContent = result.error;
      errorBox.classList.remove('hidden');
      errorBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    return;
  }

  if (errorBox) errorBox.classList.add('hidden');
  lastCartOrderConfirmation = {
    orderId: result.orderPayload.orderId,
    waUrl: result.waUrl
  };
  clearCart(true);
  showToast(`¡Orden ${result.orderPayload.orderId} registrada en sistema!`);
}

function copyQuoteToClipboard() {
  if (cart.length === 0) {
    showToast('Agrega al menos un producto para copiar');
    return;
  }

  const text = buildCartQuoteText();
  const btn = document.getElementById('copyQuoteBtn');

  function onCopied() {
    showToast('¡Presupuesto copiado al portapapeles!');
    if (btn) {
      if (!btn.dataset.originalHtml) {
        btn.dataset.originalHtml = btn.innerHTML;
      }
      if (copyResetTimer) {
        clearTimeout(copyResetTimer);
      }
      btn.innerHTML = '<i data-lucide="check" class="w-4 h-4 text-emerald-400"></i> <span>¡Copiado!</span>';
      refreshIcons();
      copyResetTimer = setTimeout(() => {
        btn.innerHTML = btn.dataset.originalHtml;
        copyResetTimer = null;
        refreshIcons();
      }, 1800);
    }
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onCopied).catch(() => {
      fallbackCopyText(text, onCopied);
    });
  } else {
    fallbackCopyText(text, onCopied);
  }
}

function fallbackCopyText(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    if (cb) cb();
  } finally {
    document.body.removeChild(ta);
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;

  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  if (toastResetTimer) clearTimeout(toastResetTimer);
  toastResetTimer = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-20', 'opacity-0');
    toastResetTimer = null;
  }, 2200);
}

// ==========================================
// CALCULADORA DE CERCO (CON SLIDER Y PRESETS)
// ==========================================
function setFenceMeters(meters) {
  const input = document.getElementById('fenceMeters');
  if (!input) return;
  input.value = meters;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

function setupFenceCalculator() {
  const input = document.getElementById('fenceMeters');
  const rangeInput = document.getElementById('fenceMetersRange');
  const priceDisplay = document.getElementById('fenceEstimatedPrice');
  const addBtn = document.getElementById('addFenceToCartBtn');
  const metersBtnTxt = document.getElementById('fenceMetersBtnTxt');
  const postsCountElem = document.getElementById('fencePostsCount');
  const metersCostElem = document.getElementById('fenceMetersCost');
  const metersCostLabel = document.getElementById('fenceMetersCostLabel');
  const presetBtns = document.querySelectorAll('.fence-preset-btn');

  if (!input || !priceDisplay) return;

  function syncRangeVisual(meters) {
    if (!rangeInput) return;
    const min = parseInt(rangeInput.min, 10) || 10;
    const max = parseInt(rangeInput.max, 10) || 200;
    const clamped = Math.min(max, Math.max(min, meters));
    rangeInput.value = clamped;
    const pct = ((clamped - min) / (max - min)) * 100;
    rangeInput.style.setProperty('--range-progress', `${pct.toFixed(1)}%`);
  }

  function calculate() {
    const meters = clampFenceMeters(input.value);

    syncRangeVisual(meters);

    // Energizador Linseg base + metraje lineal instalado con postes y alambre
    const perMeterCost = meters * FENCE_PRICING.perMeter;
    const total = calculateFenceTotal(meters);
    const formattedPrice = `$${total.toFixed(2)}`;
    const estimatedPosts = Math.ceil(meters / 3) + 1;

    priceDisplay.textContent = formattedPrice;
    if (metersBtnTxt) metersBtnTxt.textContent = meters;
    if (postsCountElem) postsCountElem.textContent = `~${estimatedPosts} postes incluidos (cada 3m)`;
    if (metersCostElem) metersCostElem.textContent = `$${perMeterCost.toFixed(2)}`;
    if (metersCostLabel) metersCostLabel.textContent = `Metraje (${meters}m × $${FENCE_PRICING.perMeter.toFixed(2)}):`;

    presetBtns.forEach(btn => {
      const presetVal = parseInt(btn.getAttribute('data-fence-preset'), 10);
      if (presetVal === meters) {
        btn.className = 'fence-preset-btn px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer bg-cyan-950 text-brand-cyan border-cyan-500 shadow-sm';
      } else {
        btn.className = 'fence-preset-btn px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white';
      }
    });
  }

  input.addEventListener('input', calculate);

  if (rangeInput) {
    rangeInput.addEventListener('input', () => {
      input.value = rangeInput.value;
      calculate();
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const meters = clampFenceMeters(input.value || FENCE_PRICING.defaultMeters);
      const total = calculateFenceTotal(meters);

      const customFenceItem = {
        id: `cerco-linseg-${meters}m`,
        name: `Instalación Cerco Eléctrico Linseg (${meters} metros lineales)`,
        price: total,
        image: 'assets/post_5.jpg',
        quantity: 1
      };

      const existingIndex = cart.findIndex(i => i.id === customFenceItem.id);
      if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
      } else {
        cart.push(customFenceItem);
      }

      saveCart();
      showToast(`¡Cerco Linseg de ${meters}m añadido al carrito!`);
      openCart();
    });
  }

  calculate();
}

// ==========================================
// CAROUSEL DINÁMICO SPLIT (ROTACIÓN RÁPIDA 3.2s)
// ==========================================
let currentSlide = 0;
let slideInterval = null;
const ROTATION_SPEED = 3200; // 3.2 segundos (rotación más rápida como solicitó el usuario)

function showSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  
  if (slides.length === 0) return;

  if (index >= slides.length) index = 0;
  if (index < 0) index = slides.length - 1;
  currentSlide = index;

  slides.forEach((slide, i) => {
    if (i === currentSlide) {
      slide.classList.remove('opacity-0', 'pointer-events-none', 'z-0', 'absolute');
      slide.classList.add('opacity-100', 'pointer-events-auto', 'z-10', 'relative');
    } else {
      slide.classList.remove('opacity-100', 'pointer-events-auto', 'z-10', 'relative');
      slide.classList.add('opacity-0', 'pointer-events-none', 'z-0', 'absolute');
    }
  });

  dots.forEach((dot, i) => {
    if (i === currentSlide) {
      dot.className = 'carousel-dot relative overflow-hidden w-12 h-2.5 rounded-full bg-slate-800 border border-cyan-500/40 transition-all cursor-pointer';
      dot.innerHTML = '<span class="carousel-dot-fill block w-full h-full bg-gradient-to-r from-brand-blue via-brand-cyan to-emerald-400 rounded-full"></span>';
    } else {
      dot.className = 'carousel-dot w-2.5 h-2.5 rounded-full bg-slate-700 hover:bg-slate-500 transition-all cursor-pointer';
      dot.innerHTML = '';
    }
  });
}

function restartCarouselFill() {
  const activeDot = document.querySelector('.carousel-dot .carousel-dot-fill');
  if (!activeDot || !activeDot.parentElement) return;
  const parent = activeDot.parentElement;
  parent.innerHTML = '';
  void parent.offsetWidth;
  parent.innerHTML = '<span class="carousel-dot-fill block w-full h-full bg-gradient-to-r from-brand-blue via-brand-cyan to-emerald-400 rounded-full"></span>';
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function setHeroPausedState(paused) {
  const hero = document.getElementById('heroBanner');
  const badge = document.getElementById('heroPauseBadge');
  if (hero) hero.classList.toggle('hero-paused', paused);
  if (badge) {
    if (paused) {
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span><span>Pausado</span>';
      badge.className = 'hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono text-amber-300 bg-amber-950/50 border border-amber-500/30 px-2.5 py-0.5 rounded-full transition-colors';
    } else {
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse"></span><span>Auto</span>';
      badge.className = 'hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-400 bg-slate-900/80 border border-slate-800 px-2.5 py-0.5 rounded-full transition-colors';
    }
  }
}

function startCarousel() {
  stopCarousel();
  setHeroPausedState(false);
  restartCarouselFill();
  slideInterval = setInterval(nextSlide, ROTATION_SPEED);
}

function stopCarousel() {
  if (slideInterval) {
    clearInterval(slideInterval);
    slideInterval = null;
  }
  setHeroPausedState(true);
}

function setupCarousel() {
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  const dots = document.querySelectorAll('.carousel-dot');
  const heroBanner = document.getElementById('heroBanner');
  const container = document.getElementById('carouselContainer');

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startCarousel(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startCarousel(); });

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const idx = parseInt(e.currentTarget.getAttribute('data-slide'), 10);
      showSlide(idx);
      startCarousel();
    });
  });

  const hoverTarget = heroBanner || container;
  if (hoverTarget) {
    hoverTarget.addEventListener('mouseenter', stopCarousel);
    hoverTarget.addEventListener('mouseleave', startCarousel);
  }

  showSlide(0);
  startCarousel();
}

// ==========================================


function addPackToCart(packId) {
  const pack = PACKS_DATA[packId];
  if (!pack) return;
  
  const existing = cart.find(i => i.id === pack.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...pack, quantity: 1 });
  }
  saveCart();
  showToast(`¡${pack.name} añadido al carrito!`);
  openCart();
}

// ==========================================
// COTIZADOR INTERACTIVO DE KITS CCTV
// ==========================================
let cctvState = {
  prop: 'hogar',
  cameras: 4,
  tech: 'colorvu',
  storage: '1tb'
};

function selectCctvProp(prop) {
  cctvState.prop = prop;
  updateCctvPlannerUI();
}

function selectCctvCameras(count) {
  cctvState.cameras = parseInt(count);
  updateCctvPlannerUI();
}

function selectCctvTech(tech) {
  cctvState.tech = tech;
  updateCctvPlannerUI();
}

function selectCctvStorage(storage) {
  cctvState.storage = storage;
  updateCctvPlannerUI();
}

function getCurrentCctvConfig() {
  const { prop, cameras, tech, storage } = cctvState;
  const total = calculateCctvPrice(cameras, tech, storage);
  const labor = CCTV_PRICING.laborByCameras[cameras] || CCTV_PRICING.laborByCameras[4];
  const equip = Math.max(0, total - labor);

  return {
    prop,
    cameras,
    tech,
    storage,
    techName: CCTV_PRICING.techNames[tech] || CCTV_PRICING.techNames.fhd,
    propName: CCTV_PRICING.propNames[prop] || CCTV_PRICING.propNames.hogar,
    storageLabel: CCTV_PRICING.storageDays[storage] || CCTV_PRICING.storageDays['1tb'],
    total,
    labor,
    equip
  };
}

function updateCctvPlannerUI() {
  const { prop, cameras, tech, storage } = cctvState;

  // 1. Actualizar Botones de Propiedad
  document.querySelectorAll('.cctv-prop-btn').forEach(btn => {
    const val = btn.getAttribute('data-prop');
    const isAct = (val === prop);
    const check = btn.querySelector('.cctv-check');
    if (isAct) {
      btn.className = 'cctv-prop-btn p-3 rounded-xl text-left transition-all flex flex-col gap-1 cursor-pointer border-2 border-cyan-500 bg-cyan-950 text-white shadow-lg shadow-cyan-950/50 ring-2 ring-cyan-500/30';
      if (check) check.classList.remove('hidden');
    } else {
      btn.className = 'cctv-prop-btn p-3 rounded-xl text-left transition-all flex flex-col gap-1 cursor-pointer border border-slate-800 bg-slate-900/60 hover:border-slate-700 text-slate-400';
      if (check) check.classList.add('hidden');
    }
  });

  // 2. Actualizar Botones de Cámaras
  document.querySelectorAll('.cctv-cam-btn').forEach(btn => {
    const val = parseInt(btn.getAttribute('data-cameras'));
    const isAct = (val === cameras);
    const isPopular = (val === 4);
    const popularBadge = isPopular ? '<span class="absolute -top-2 left-1/2 -translate-x-1/2 bg-cyan-500 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-full uppercase pointer-events-none">Popular</span>' : '';
    
    let subtext = 'Accesos clave';
    if (val === 4) subtext = 'Perímetro base';
    if (val === 8) subtext = 'Cobertura total';
    if (val === 16) subtext = 'Corporativo';

    if (isAct) {
      btn.className = 'cctv-cam-btn p-3 rounded-xl border-2 border-cyan-500 bg-cyan-950 text-center transition-all cursor-pointer relative shadow-lg shadow-cyan-950/50 ring-2 ring-cyan-500/30';
      btn.innerHTML = `${popularBadge}
        <span class="block text-lg font-black text-white font-mono pointer-events-none">${val}</span>
        <span class="block text-[11px] text-white font-semibold pointer-events-none">Cámaras</span>
        <span class="block text-[10px] text-cyan-200 mt-0.5 pointer-events-none">${subtext}</span>`;
    } else {
      btn.className = 'cctv-cam-btn p-3 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 text-center transition-all cursor-pointer relative';
      btn.innerHTML = `${popularBadge}
        <span class="block text-lg font-black text-slate-300 font-mono pointer-events-none">${val}</span>
        <span class="block text-[11px] text-slate-400 font-semibold pointer-events-none">Cámaras</span>
        <span class="block text-[10px] text-slate-500 mt-0.5 pointer-events-none">${subtext}</span>`;
    }
  });

  // 3. Actualizar Botones de Tecnología
  document.querySelectorAll('.cctv-tech-btn').forEach(btn => {
    const val = btn.getAttribute('data-tech');
    const isAct = (val === tech);
    const isRecom = (val === 'colorvu');
    const recomBadge = isRecom ? '<span class="absolute -top-2 right-2 bg-emerald-500 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-full uppercase pointer-events-none">Recomendado</span>' : '';
    
    let title = 'Full HD 1080p';
    let icon = 'eye';
    let iconColor = 'text-slate-400';
    let desc = 'Infrarrojo nítido hasta 20m en oscuridad.';

    if (val === 'colorvu') {
      title = 'Full Color 24/7';
      icon = 'sun';
      iconColor = 'text-amber-400';
      desc = 'Imágenes a todo color en noche total y luz disuasiva.';
    } else if (val === 'ptz') {
      title = 'Híbrido PTZ 360°';
      icon = 'rotate-cw';
      iconColor = 'text-brand-cyan';
      desc = 'Fijas + 1 Domo robótico 360° desde el celular.';
    }

    if (isAct) {
      btn.className = 'cctv-tech-btn p-3 rounded-xl border-2 border-cyan-500 bg-cyan-950 text-left transition-all cursor-pointer relative shadow-lg shadow-cyan-950/50 ring-2 ring-cyan-500/30';
      btn.innerHTML = `${recomBadge}
        <div class="flex items-center justify-between pointer-events-none">
          <div class="flex items-center gap-1.5 text-xs font-bold text-white">
            <i data-lucide="${icon}" class="w-4 h-4 ${iconColor}"></i> ${title}
          </div>
          <span class="cctv-check text-brand-cyan text-xs font-bold">✓</span>
        </div>
        <p class="text-[11px] text-slate-200 mt-1 pointer-events-none">${desc}</p>`;
    } else {
      btn.className = 'cctv-tech-btn p-3 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 text-left transition-all cursor-pointer relative';
      btn.innerHTML = `${recomBadge}
        <div class="flex items-center justify-between pointer-events-none">
          <div class="flex items-center gap-1.5 text-xs font-bold text-slate-300">
            <i data-lucide="${icon}" class="w-4 h-4 text-slate-500"></i> ${title}
          </div>
          <span class="cctv-check text-brand-cyan text-xs font-bold hidden">✓</span>
        </div>
        <p class="text-[11px] text-slate-400 mt-1 pointer-events-none">${desc}</p>`;
    }
  });

  // 4. Actualizar Botones de Almacenamiento
  document.querySelectorAll('.cctv-storage-btn').forEach(btn => {
    const val = btn.getAttribute('data-storage');
    const isAct = (val === storage);
    let days = '~15 días';
    if (val === '1tb') days = '~30 días';
    if (val === '2tb') days = '~60 días';

    if (isAct) {
      btn.className = 'cctv-storage-btn p-3 rounded-xl border-2 border-cyan-500 bg-cyan-950 text-center transition-all cursor-pointer shadow-lg shadow-cyan-950/50 ring-2 ring-cyan-500/30';
      btn.innerHTML = `
        <span class="block text-sm font-bold text-white font-mono pointer-events-none">${val.toUpperCase()}</span>
        <span class="block text-[10px] text-cyan-200 mt-0.5 pointer-events-none">${days}</span>`;
    } else {
      btn.className = 'cctv-storage-btn p-3 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 text-center transition-all cursor-pointer';
      btn.innerHTML = `
        <span class="block text-sm font-bold text-slate-300 font-mono pointer-events-none">${val.toUpperCase()}</span>
        <span class="block text-[10px] text-slate-500 mt-0.5 pointer-events-none">${days}</span>`;
    }
  });

  refreshIcons();

  // 5. CÁLCULO DE PRECIO Y DESGLOSE
  const cfg = getCurrentCctvConfig();
  const countLabel = document.getElementById('cctvCameraCountLabel');
  const summaryTitle = document.getElementById('cctvSummaryTitle');
  const summaryImg = document.getElementById('cctvSummaryImg');
  const detailCameras = document.getElementById('cctvDetailCameras');
  const detailStorage = document.getElementById('cctvDetailStorage');
  const priceDisplay = document.getElementById('cctvTotalPrice');

  if (countLabel) countLabel.textContent = `${cfg.cameras} Cámaras seleccionadas`;
  if (summaryTitle) summaryTitle.textContent = `Kit ${cfg.cameras} Cámaras ${cfg.techName} (${cfg.propName})`;
  if (priceDisplay) priceDisplay.textContent = `$${cfg.total.toFixed(2)}`;

  const equipPriceElem = document.getElementById('cctvEquipPrice');
  const laborPriceElem = document.getElementById('cctvLaborPrice');
  if (equipPriceElem) equipPriceElem.textContent = `$${cfg.equip.toFixed(2)}`;
  if (laborPriceElem) laborPriceElem.textContent = `$${cfg.labor.toFixed(2)}`;

  if (summaryImg) {
    summaryImg.src = (cfg.tech === 'ptz') ? 'assets/post_1.jpg' : 'assets/post_4.jpg';
  }

  if (detailCameras) {
    if (cfg.tech === 'colorvu') {
      detailCameras.innerHTML = `<strong class="text-white">${cfg.cameras} Cámaras Full Color 24/7</strong> con visión a color nocturna y luz cálida disuasiva.`;
    } else if (cfg.tech === 'ptz') {
      detailCameras.innerHTML = `<strong class="text-white">${cfg.cameras - 1} Cámaras Full HD fijas + 1 Domo PTZ 360°</strong> motorizado con control desde el celular.`;
    } else {
      detailCameras.innerHTML = `<strong class="text-white">${cfg.cameras} Cámaras Full HD 1080p</strong> con infrarrojo de alta definición hasta 20m.`;
    }
  }

  if (detailStorage) {
    detailStorage.innerHTML = `DVR Pentahíbrido + <strong class="text-white">Disco Duro ${cfg.storage.toUpperCase()}</strong> (almacena ${cfg.storageLabel}).`;
  }
}

function addCurrentCctvKitToCart() {
  const cfg = getCurrentCctvConfig();
  const item = {
    id: `kit-cctv-${cfg.cameras}cam-${cfg.tech}-${cfg.storage}-${cfg.prop}`,
    name: `Kit ${cfg.cameras} Cámaras ${cfg.techName} (${cfg.propName}) + Disco ${cfg.storage.toUpperCase()}`,
    price: cfg.total,
    image: (cfg.tech === 'ptz') ? 'assets/post_1.jpg' : 'assets/post_4.jpg',
    quantity: 1
  };

  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push(item);
  }
  saveCart();
  showToast(`¡${item.name} agregado al carrito!`);
  openCart();
}

function setupCctvPlanner() {
  // Inicialización de vista
  updateCctvPlannerUI();
}


// ==========================================
// FAQ INTERACTIVO (ACORDEÓN Y FILTRADO POR CATEGORÍAS)
// ==========================================
function filterFaq(category) {
  // Actualizar estilos activos de los botones de filtro
  document.querySelectorAll('#faqFilterTabs .faq-tab-btn').forEach(btn => {
    const cat = btn.getAttribute('data-faq-cat');
    if (cat === category) {
      btn.className = 'faq-tab-btn active px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-200 bg-brand-cyan text-slate-950 border-brand-cyan shadow-md shadow-cyan-500/20';
    } else {
      btn.className = 'faq-tab-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-200 bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-500/50 hover:text-white';
    }
  });

  const items = document.querySelectorAll('#faqAccordion .faq-item');
  let firstVisible = null;

  items.forEach((item) => {
    const itemCats = (item.getAttribute('data-category') || '').split(' ');
    const isMatch = (category === 'all') || itemCats.includes(category);

    if (isMatch) {
      item.classList.remove('hidden');
      if (!firstVisible) firstVisible = item;
    } else {
      item.classList.add('hidden');
      // Cerrar contenido si estaba abierto
      const content = item.querySelector('.faq-content');
      const chevron = item.querySelector('.faq-chevron');
      if (content) content.classList.add('hidden');
      if (chevron) {
        chevron.style.transform = 'rotate(0deg)';
        chevron.classList.remove('text-brand-cyan', 'border-cyan-500/50');
        chevron.classList.add('text-slate-400', 'border-slate-700');
      }
      item.classList.remove('border-cyan-500/80', 'bg-slate-900', 'shadow-lg', 'shadow-cyan-950/30');
      item.classList.add('border-slate-800', 'bg-slate-950/90');
    }
  });

  // Si hay al menos un elemento visible, abrir el primero para mantener el valor CRO
  if (firstVisible) {
    const content = firstVisible.querySelector('.faq-content');
    const chevron = firstVisible.querySelector('.faq-chevron');
    if (content) content.classList.remove('hidden');
    if (chevron) {
      chevron.style.transform = 'rotate(180deg)';
      chevron.classList.remove('text-slate-400', 'border-slate-700');
      chevron.classList.add('text-brand-cyan', 'border-cyan-500/50');
    }
    firstVisible.classList.remove('border-slate-800', 'bg-slate-950/90');
    firstVisible.classList.add('border-cyan-500/80', 'bg-slate-900', 'shadow-lg', 'shadow-cyan-950/30');
  }
}

function toggleFaq(index) {
  const items = document.querySelectorAll('#faqAccordion .faq-item');
  if (!items || !items[index]) return;

  const currentItem = items[index];
  const content = currentItem.querySelector('.faq-content');
  const chevron = currentItem.querySelector('.faq-chevron');

  const isHidden = content.classList.contains('hidden');

  // Cerrar todos los demás para mantener orden
  items.forEach((item) => {
    const c = item.querySelector('.faq-content');
    const ch = item.querySelector('.faq-chevron');
    if (c) c.classList.add('hidden');
    if (ch) {
      ch.style.transform = 'rotate(0deg)';
      ch.classList.remove('text-brand-cyan', 'border-cyan-500/50');
      ch.classList.add('text-slate-400', 'border-slate-700');
    }
    item.classList.remove('border-cyan-500/80', 'bg-slate-900', 'shadow-lg', 'shadow-cyan-950/30');
    item.classList.add('border-slate-800', 'bg-slate-950/90');
  });

  // Si estaba oculto, abrirlo
  if (isHidden) {
    content.classList.remove('hidden');
    if (chevron) {
      chevron.style.transform = 'rotate(180deg)';
      chevron.classList.remove('text-slate-400', 'border-slate-700');
      chevron.classList.add('text-brand-cyan', 'border-cyan-500/50');
    }
    currentItem.classList.remove('border-slate-800', 'bg-slate-950/90');
    currentItem.classList.add('border-cyan-500/80', 'bg-slate-900', 'shadow-lg', 'shadow-cyan-950/30');
  }
}

// ==========================================
// BOTÓN VOLVER ARRIBA (SCROLL TO TOP)
// ==========================================
function setupBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      btn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      btn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      btn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
    }
  });
}


// ==========================================
// COTIZADOR GUIADO DE PORTONES ELÉCTRICOS
// ==========================================
let currentGateType = 'corredizo';
let currentGateWeight = '600';

function selectGateType(type) {
  currentGateType = type;
  
  const btnCorredizo = document.getElementById('gateTypeCorredizo');
  const btnBatiente = document.getElementById('gateTypeBatiente');

  if (btnCorredizo && btnBatiente) {
    if (type === 'corredizo') {
      btnCorredizo.className = 'gate-type-btn p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center bg-cyan-950/60 border-cyan-500/80 text-white shadow-lg shadow-cyan-950/40';
      btnBatiente.className = 'gate-type-btn p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-300';
    } else {
      btnBatiente.className = 'gate-type-btn p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center bg-cyan-950/60 border-cyan-500/80 text-white shadow-lg shadow-cyan-950/40';
      btnCorredizo.className = 'gate-type-btn p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-300';
    }
  }

  updateGateQuote();
  refreshIcons();
}

function selectGateWeight(weight) {
  currentGateWeight = weight;

  ['400', '600', '1200'].forEach(w => {
    const btn = document.getElementById('gateWeight' + w);
    if (!btn) return;
    if (w === weight) {
      btn.className = 'gate-weight-btn p-3 rounded-xl border text-center transition-all bg-cyan-950/60 border-cyan-500/80 text-white text-xs shadow-md';
    } else {
      btn.className = 'gate-weight-btn p-3 rounded-xl border text-center transition-all bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-300 text-xs';
    }
  });

  updateGateQuote();
  refreshIcons();
}

function updateGateQuote() {
  const data = (GATE_DATA[currentGateType] && GATE_DATA[currentGateType][currentGateWeight]) || GATE_DATA['corredizo']['600'];

  const titleEl = document.getElementById('gateResultTitle');
  const badgeEl = document.getElementById('gateResultBadge');
  const descEl = document.getElementById('gateResultDesc');
  const priceEl = document.getElementById('gateResultPrice');
  const imgEl = document.getElementById('gateResultImg');

  if (titleEl) titleEl.textContent = data.title;
  if (badgeEl) badgeEl.textContent = data.badge;
  if (descEl) descEl.textContent = data.desc;
  if (priceEl) priceEl.textContent = `$${data.price.toFixed(2)}`;
  if (imgEl) {
    imgEl.src = data.image;
    imgEl.alt = data.title;
  }
}

function addCurrentGateToCart() {
  const data = (GATE_DATA[currentGateType] && GATE_DATA[currentGateType][currentGateWeight]) || GATE_DATA['corredizo']['600'];
  const typeLabel = currentGateType === 'corredizo' ? 'Corredizo' : 'Batiente';

  const item = {
    id: `motor-${currentGateType}-${currentGateWeight}kg`,
    name: `${data.title} (${typeLabel} - Llave en Mano)`,
    price: data.price,
    image: data.image,
    quantity: 1
  };

  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push(item);
  }

  saveCart();
  showToast(`¡${data.title} añadido al carrito!`);
  openCart();
}

// ==========================================
// CENTRO DE COTIZACIÓN UNIFICADO (PESTAÑAS)
// ==========================================
let currentQuoteTab = 'cctv';
let updateScrollSpyUI = null;

function switchQuoteTab(tab, shouldScroll = false, instantScroll = false) {
  const validTabs = ['cctv', 'cercos', 'porton'];
  const activeTab = validTabs.includes(tab) ? tab : 'cctv';
  currentQuoteTab = activeTab;

  const tabIconColor = {
    cctv: 'text-brand-cyan',
    cercos: 'text-yellow-400',
    porton: 'text-emerald-400'
  };

  document.querySelectorAll('#quoteCenterTabs .quote-tab-btn').forEach(btn => {
    const key = btn.getAttribute('data-quote-tab');
    const isTarget = key === activeTab;
    const iconEl = btn.querySelector('.quote-tab-icon');
    if (isTarget) {
      btn.className = 'quote-tab-btn flex-1 min-w-[140px] py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer bg-gradient-to-r from-brand-blue to-brand-cyan text-slate-950 shadow-lg shadow-cyan-500/20';
      if (iconEl) iconEl.setAttribute('class', 'quote-tab-icon w-4 h-4 text-slate-950 shrink-0');
    } else {
      btn.className = 'quote-tab-btn flex-1 min-w-[140px] py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer text-slate-300 hover:text-white hover:bg-slate-800/70';
      if (iconEl) iconEl.setAttribute('class', `quote-tab-icon w-4 h-4 ${tabIconColor[key] || 'text-slate-300'} shrink-0`);
    }
  });

  validTabs.forEach(t => {
    const panel = document.getElementById(`quotePanel-${t}`);
    if (!panel) return;
    if (t === activeTab) {
      panel.classList.remove('hidden');
      panel.classList.remove('quote-panel-active');
      void panel.offsetWidth;
      panel.classList.add('quote-panel-active');
    } else {
      panel.classList.add('hidden');
      panel.classList.remove('quote-panel-active');
    }
  });

  refreshIcons();

  if (typeof updateScrollSpyUI === 'function') {
    updateScrollSpyUI();
  }

  if (shouldScroll) {
    const section = document.getElementById('centro-cotizacion');
    if (section) {
      section.scrollIntoView({ behavior: instantScroll ? 'instant' : 'smooth', block: 'start' });
    }
  }
}

// ==========================================
// SCROLL-SPY Y BARRA DE PROGRESO DE LECTURA
// ==========================================
function setupScrollSpyAndProgress() {
  const progressBar = document.getElementById('scrollProgressBar');
  const spySectionIds = [
    'packs',
    'centro-cotizacion',
    'catalogo',
    'trabajos',
    'calidad',
    'testimonios',
    'nosotros',
    'faq'
  ];

  const desktopLinks = document.querySelectorAll('.nav-spy-link[data-spy-section]');
  const mobileLinks = document.querySelectorAll('.mobile-spy-link[data-spy-section]');
  const mobileContainer = document.getElementById('mobileQuickNav');

  function getActiveSectionId() {
    const triggerY = 170;
    let activeId = null;

    // Si estamos al final de la página, resaltar la última sección (FAQ)
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      return 'faq';
    }

    for (const id of spySectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY && rect.bottom > triggerY) {
        activeId = id;
        break;
      }
      if (rect.top <= triggerY) {
        activeId = id;
      }
    }
    return activeId;
  }

  function update() {
    if (progressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    const activeSection = getActiveSectionId();

    desktopLinks.forEach(link => {
      const sec = link.getAttribute('data-spy-section');
      const tab = link.getAttribute('data-spy-tab');
      const isMatch = activeSection === sec && (!tab || tab === currentQuoteTab);
      link.classList.toggle('nav-spy-active', isMatch);
    });

    let activeMobileLink = null;
    mobileLinks.forEach(link => {
      const sec = link.getAttribute('data-spy-section');
      const tab = link.getAttribute('data-spy-tab');
      const isMatch = activeSection === sec && (!tab || tab === currentQuoteTab);
      if (isMatch) {
        link.classList.add('bg-cyan-950/70', 'text-brand-cyan', 'border-cyan-500/40');
        link.classList.remove('border-transparent');
        activeMobileLink = link;
      } else {
        link.classList.remove('bg-cyan-950/70', 'text-brand-cyan', 'border-cyan-500/40');
        link.classList.add('border-transparent');
      }
    });

    if (activeMobileLink && mobileContainer) {
      const targetLeft = activeMobileLink.offsetLeft - (mobileContainer.clientWidth / 2) + (activeMobileLink.clientWidth / 2);
      mobileContainer.scrollLeft = Math.max(0, targetLeft);
    }
  }

  updateScrollSpyUI = update;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        update();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', update, { passive: true });
  update();
}

function setupQuoteCenter() {
  const hashMap = {
    '#cotizador-cctv': 'cctv',
    '#cotizador': 'cercos',
    '#cotizador-porton': 'porton'
  };

  function handleHash() {
    const tab = hashMap[window.location.hash];
    if (tab) {
      switchQuoteTab(tab, true, false);
    }
  }

  window.addEventListener('hashchange', handleHash);
  if (hashMap[window.location.hash]) {
    switchQuoteTab(hashMap[window.location.hash], true, true);
  } else if (window.location.hash === '#centro-cotizacion') {
    const section = document.getElementById('centro-cotizacion');
    if (section) section.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
}

// ==========================================
// BUSCADOR EN TIEMPO REAL Y MODAL DE PRODUCTO
// ==========================================
function clearSearch() {
  const input = document.getElementById('searchInput');
  if (input) input.value = '';
  searchQuery = '';
  renderProducts();
}

function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('productDetailModal');
  if (!modal) return;

  const img = document.getElementById('modalProductImg');
  const badge = document.getElementById('modalProductBadge');
  const unit = document.getElementById('modalProductUnit');
  const cat = document.getElementById('modalProductCat');
  const name = document.getElementById('modalProductName');
  const desc = document.getElementById('modalProductDesc');
  const price = document.getElementById('modalProductPrice');
  const specs = document.getElementById('modalProductSpecs');
  const waBtn = document.getElementById('modalWhatsAppBtn');
  const addBtn = document.getElementById('modalAddToCartBtn');

  if (img) {
    img.src = product.image;
    img.alt = product.name;
  }
  if (badge) badge.textContent = product.badge;
  if (unit) unit.textContent = product.unit;
  if (cat) cat.textContent = `Categoría: ${product.category.toUpperCase()}`;
  if (name) name.textContent = product.name;
  if (desc) desc.textContent = product.description;
  if (price) price.textContent = `$${product.price.toFixed(2)}`;

  if (specs) {
    specs.innerHTML = product.specs.map(s => `
      <li class="flex items-start gap-2">
        <i data-lucide="check-circle-2" class="w-4 h-4 text-brand-cyan shrink-0 mt-0.5"></i>
        <span>${s}</span>
      </li>
    `).join('');
  }

  if (waBtn) {
    waBtn.onclick = () => requestProductViaInmobot(product.id);
  }

  if (addBtn) {
    addBtn.onclick = () => {
      addToCart(product.id);
      closeProductModal();
    };
  }

  modal.classList.remove('hidden');
  syncBodyScrollLock();
  refreshIcons();
}

function closeProductModal(event) {
  if (event && event.target && event.target !== event.currentTarget) return;
  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.classList.add('hidden');
    syncBodyScrollLock();
  }
}

// ==========================================
// LIGHTBOX GALERÍA DE TRABAJOS REALES
// ==========================================
let trabajosGalleryItems = [];
let currentTrabajoIndex = 0;

function renderTrabajoLightbox() {
  if (trabajosGalleryItems.length === 0) return;
  const item = trabajosGalleryItems[currentTrabajoIndex];
  const img = document.getElementById('lightboxImg');
  const badge = document.getElementById('lightboxCategoryBadge');
  const counter = document.getElementById('lightboxCounter');
  const title = document.getElementById('lightboxTitle');
  const desc = document.getElementById('lightboxDesc');
  if (img) {
    img.src = safeImagePath(item.src);
    img.alt = item.title;
  }
  if (badge) badge.textContent = item.badge;
  if (counter) counter.textContent = `${currentTrabajoIndex + 1} / ${trabajosGalleryItems.length}`;
  if (title) title.textContent = item.title;
  if (desc) desc.textContent = item.desc;
}

function openTrabajoLightbox(index) {
  const modal = document.getElementById('trabajoLightboxModal');
  if (!modal || trabajosGalleryItems.length === 0) return;
  currentTrabajoIndex = ((index % trabajosGalleryItems.length) + trabajosGalleryItems.length) % trabajosGalleryItems.length;
  renderTrabajoLightbox();
  modal.classList.remove('hidden');
  syncBodyScrollLock();
  refreshIcons();
}

function closeTrabajoLightbox(event) {
  if (event && event.target && event.target !== event.currentTarget) return;
  const modal = document.getElementById('trabajoLightboxModal');
  if (modal) {
    modal.classList.add('hidden');
    syncBodyScrollLock();
  }
}

function nextTrabajoLightbox() {
  if (trabajosGalleryItems.length === 0) return;
  currentTrabajoIndex = (currentTrabajoIndex + 1) % trabajosGalleryItems.length;
  renderTrabajoLightbox();
}

function prevTrabajoLightbox() {
  if (trabajosGalleryItems.length === 0) return;
  currentTrabajoIndex = (currentTrabajoIndex - 1 + trabajosGalleryItems.length) % trabajosGalleryItems.length;
  renderTrabajoLightbox();
}

function setupTrabajosLightbox() {
  const cards = document.querySelectorAll('#trabajosGrid .trabajo-card');
  trabajosGalleryItems = Array.from(cards).map((card, idx) => {
    const imgEl = card.querySelector('img');
    const badgeEl = card.querySelector('.trabajo-badge');
    const titleEl = card.querySelector('h4');
    const descEl = card.querySelector('p');

    card.addEventListener('click', () => openTrabajoLightbox(idx));

    return {
      src: imgEl ? imgEl.getAttribute('src') : '',
      badge: badgeEl ? badgeEl.textContent.replace(/\s+/g, ' ').trim() : 'Trabajo Inmosec',
      title: titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : 'Instalación Certificada',
      desc: descEl ? descEl.textContent.replace(/\s+/g, ' ').trim() : ''
    };
  });
}

// Cerrar modales con Escape y navegar Lightbox con flechas
window.addEventListener('keydown', (e) => {
  const lightbox = document.getElementById('trabajoLightboxModal');
  const isLightboxOpen = lightbox && !lightbox.classList.contains('hidden');

  if (e.key === 'Escape') {
    closeProductModal();
    closeTrabajoLightbox();
    closeCart();
    if (typeof closeInmobot === 'function') closeInmobot();
  } else if (isLightboxOpen && e.key === 'ArrowRight') {
    nextTrabajoLightbox();
  } else if (isLightboxOpen && e.key === 'ArrowLeft') {
    prevTrabajoLightbox();
  }
});


// ==========================================
// SCROLL-REVEAL Y CONTADORES ANIMADOS
// ==========================================
let revealObserver = null;
let counterObserver = null;

function formatCounterValue(val, decimals, formatType, suffix) {
  let numStr;
  if (decimals > 0) {
    numStr = val.toFixed(decimals);
  } else {
    const rounded = Math.round(val);
    numStr = (formatType === 'dot') ? rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(rounded);
  }
  return suffix ? `${numStr}${suffix}` : numStr;
}

function animateCounterElement(el) {
  if (el.dataset.counted === '1') return;
  el.dataset.counted = '1';

  const target = parseFloat(el.getAttribute('data-target') || '0');
  const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
  const formatType = el.getAttribute('data-format') || '';
  const suffix = el.getAttribute('data-suffix') || '';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = formatCounterValue(target, decimals, formatType, suffix);
    return;
  }

  const duration = 1050;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = formatCounterValue(target * eased, decimals, formatType, suffix);
    if (progress < 1) {
      window.requestAnimationFrame(frame);
    } else {
      el.textContent = formatCounterValue(target, decimals, formatType, suffix);
    }
  }
  window.requestAnimationFrame(frame);
}

function observeNewReveals() {
  if (!revealObserver) return;
  const viewH = window.innerHeight || 900;
  document.querySelectorAll('.reveal-item:not(.reveal-visible)').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewH * 0.96) {
      el.classList.add('reveal-visible');
    } else {
      revealObserver.observe(el);
    }
  });
}

function setupScrollRevealAndCounters() {
  const revealSelectors = [
    '#emergencias .bg-gradient-to-r',
    '#packs .text-center',
    '#packs .grid > div',
    '#centro-cotizacion .text-center',
    '#quoteCenterTabs',
    '#catalogo .flex-col.md\\:flex-row',
    '#trabajos .flex-col.md\\:flex-row',
    '#trabajos .grid > div',
    '#calidad .text-center',
    '#calidad .grid > div',
    '#testimonios .text-center',
    '#testimonios .grid > div',
    '#nosotros .text-center',
    '#nosotros .grid > div',
    '#flujo-operativo .grid > div',
    '#faq .text-center',
    '#faqAccordion .faq-item'
  ];

  revealSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, idx) => {
      if (!el.classList.contains('reveal-item')) {
        el.classList.add('reveal-item');
        if (!el.style.transitionDelay && el.parentElement && el.parentElement.classList.contains('grid')) {
          el.style.transitionDelay = `${(idx % 4) * 70}ms`;
        }
      }
    });
  });

  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

    counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounterElement(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    // Pre-revelar elementos ya en pantalla o por encima del scroll actual antes de activar CSS oculto
    const viewH = window.innerHeight || 900;
    document.querySelectorAll('.reveal-item').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewH * 0.96) {
        el.classList.add('reveal-visible');
      } else {
        revealObserver.observe(el);
      }
    });

    document.querySelectorAll('.stat-counter').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewH * 0.98 && rect.bottom > 0) {
        animateCounterElement(el);
      } else {
        counterObserver.observe(el);
      }
    });

    document.documentElement.classList.add('reveal-ready');

    let revTick = false;
    const sweepAboveFold = () => {
      const vh = window.innerHeight || 900;
      document.querySelectorAll('.reveal-item:not(.reveal-visible)').forEach(el => {
        if (el.getBoundingClientRect().top < vh * 0.98) {
          el.classList.add('reveal-visible');
          revealObserver.unobserve(el);
        }
      });
      document.querySelectorAll('.stat-counter:not([data-counted="1"])').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.98) {
          animateCounterElement(el);
          counterObserver.unobserve(el);
        }
      });
    };

    window.addEventListener('scroll', () => {
      if (!revTick) {
        window.requestAnimationFrame(() => {
          sweepAboveFold();
          revTick = false;
        });
        revTick = true;
      }
    }, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(sweepAboveFold, 60));
  } else {
    document.querySelectorAll('.reveal-item').forEach(el => el.classList.add('reveal-visible'));
  }
}

// ==========================================
// COMPARADOR INTERACTIVO EN #calidad (3.2)
// ==========================================
function switchCalidadMobileTab(tab) {
  const cardInmosec = document.getElementById('calidadCardInmosec');
  const cardInformal = document.getElementById('calidadCardInformal');
  const btnInmosec = document.getElementById('calidadTabInmosec');
  const btnInformal = document.getElementById('calidadTabInformal');
  if (!cardInmosec || !cardInformal || !btnInmosec || !btnInformal) return;

  const showInmosec = tab !== 'informal';
  cardInmosec.classList.toggle('hidden', !showInmosec);
  cardInmosec.classList.toggle('flex', showInmosec);
  cardInformal.classList.toggle('hidden', showInmosec);
  cardInformal.classList.toggle('flex', !showInmosec);

  if (showInmosec) {
    btnInmosec.className = 'flex-1 py-2.5 px-3 rounded-lg text-xs font-bold bg-brand-cyan text-slate-950 transition-all flex items-center justify-center gap-1.5 cursor-pointer';
    btnInformal.className = 'flex-1 py-2.5 px-3 rounded-lg text-xs font-bold text-slate-400 hover:text-red-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer';
  } else {
    btnInformal.className = 'flex-1 py-2.5 px-3 rounded-lg text-xs font-bold bg-red-600 text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer';
    btnInmosec.className = 'flex-1 py-2.5 px-3 rounded-lg text-xs font-bold text-slate-400 hover:text-cyan-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer';
  }
}

function setupCalidadComparator() {
  const informalCard = document.getElementById('calidadCardInformal');
  const inmosecCard = document.getElementById('calidadCardInmosec');
  if (!informalCard || !inmosecCard) return;

  const leftItems = Array.from(informalCard.querySelectorAll('ul > li'));
  const rightItems = Array.from(inmosecCard.querySelectorAll('ul > li'));
  const allItems = [...leftItems, ...rightItems];
  let pinnedPairIdx = null;

  const clearPair = () => {
    allItems.forEach(item => {
      item.classList.remove('calidad-row-active', 'calidad-row-dimmed');
    });
  };

  const highlightPair = (pairIdx) => {
    allItems.forEach(item => {
      const matches = item.dataset.pair === String(pairIdx);
      item.classList.toggle('calidad-row-active', matches);
      item.classList.toggle('calidad-row-dimmed', !matches);
    });
  };

  [leftItems, rightItems].forEach(list => {
    list.forEach((li, idx) => {
      li.dataset.pair = String(idx);
      li.classList.add('calidad-pair-item', 'rounded-xl', 'p-2', '-mx-2', 'border', 'border-transparent', 'cursor-pointer');
      li.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 1024 && pinnedPairIdx === null) {
          highlightPair(idx);
        }
      });
      li.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 1024) {
          if (pinnedPairIdx === null) {
            clearPair();
          } else {
            highlightPair(pinnedPairIdx);
          }
        }
      });
      li.addEventListener('click', () => {
        if (pinnedPairIdx === idx) {
          pinnedPairIdx = null;
          clearPair();
        } else {
          pinnedPairIdx = idx;
          highlightPair(idx);
        }
      });
    });
  });
}

// ==========================================
// ENLACES UNIFICADOS DE INSPECCIÓN, EMERGENCIAS Y COTIZACIÓN -> INMOBOT + FIREBASE
// ==========================================
function selectInspectionServiceForBot(service) {
  inmobotWizard.branch = 'Presupuesto';
  inmobotWizard.category = `Inspección Gratis: ${service}`.slice(0, 100);
  appendInmobotMessage('user', service);
  appendInmobotMessage('bot', '¿En qué horario prefieres la visita de inspección gratuita?', [
    { label: '🌅 Mañana (8:00 AM - 12:00 PM)', onSelect: () => selectDirectDetailAndForm(`${service} • Mañana (8:00 AM - 12:00 PM)`, null) },
    { label: '☀️ Tarde (1:00 PM - 5:00 PM)', onSelect: () => selectDirectDetailAndForm(`${service} • Tarde (1:00 PM - 5:00 PM)`, null) },
    { label: '⚡ Lo antes posible (Hoy)', onSelect: () => selectDirectDetailAndForm(`${service} • Prioridad Hoy`, null) }
  ], 'list');
}

function openInspectionModal(prefillService) {
  const win = document.getElementById('inmobotWindow');
  if (win && win.classList.contains('hidden')) {
    openInmobot();
  }
  resetInmobotWizardState();
  inmobotWizard.branch = 'Presupuesto';
  inmobotWizard.category = 'Inspección Técnica Gratuita';
  setInmobotVisualState('replying');

  if (prefillService) {
    selectInspectionServiceForBot(prefillService);
    return;
  }

  appendInmobotMessage('user', '📅 Agendar Inspección Técnica Gratis');
  appendInmobotMessage('bot', '¿Qué sistema deseas evaluar sin costo en Maracaibo o San Francisco?', [
    { label: '🎥 Cámaras CCTV', onSelect: () => selectInspectionServiceForBot('Cámaras CCTV') },
    { label: '⚡ Cerco Eléctrico', onSelect: () => selectInspectionServiceForBot('Cerco Eléctrico') },
    { label: '🚪 Portón Automático', onSelect: () => selectInspectionServiceForBot('Portón Automático') },
    { label: '🔧 Reparación / Mantenimiento', onSelect: () => selectInspectionServiceForBot('Reparación / Mantenimiento') },
    { label: '🛡️ Sistema Integral / Varios', onSelect: () => selectInspectionServiceForBot('Sistema Integral') }
  ], 'list');
}

function openInmobotFault(faultCategory) {
  const win = document.getElementById('inmobotWindow');
  if (win && win.classList.contains('hidden')) {
    openInmobot();
  }
  if (!faultCategory) {
    startInmobotBranch('Falla');
    return;
  }
  resetInmobotWizardState();
  inmobotWizard.branch = 'Falla';
  setInmobotVisualState('replying');
  selectFaultPriority(faultCategory);
}

function startInmobotBudgetCategory(catKey) {
  const win = document.getElementById('inmobotWindow');
  if (win && win.classList.contains('hidden')) {
    openInmobot();
  }
  resetInmobotWizardState();
  inmobotWizard.branch = 'Presupuesto';
  setInmobotVisualState('replying');
  if (typeof openBudgetCategoryOptions === 'function') {
    openBudgetCategoryOptions(catKey);
  } else {
    startInmobotBranch('Presupuesto');
  }
}

function requestPresetViaInmobot({ branch = 'Presupuesto', category, detail = '', propertyType = '', estimatedUsd = null, askPayment = false, askProperty = false, userPrompt = '' }) {
  const win = document.getElementById('inmobotWindow');
  if (win && win.classList.contains('hidden')) {
    openInmobot();
  }
  resetInmobotWizardState();
  inmobotWizard.branch = ['Presupuesto', 'Falla', 'Compra'].includes(branch) ? branch : 'Presupuesto';
  inmobotWizard.category = String(category || 'Consulta General').slice(0, 100);
  inmobotWizard.detail = String(detail || '').slice(0, 300);
  inmobotWizard.propertyType = String(propertyType || '').slice(0, 80);
  inmobotWizard.estimatedUsd = (estimatedUsd !== null && estimatedUsd !== undefined && Number.isFinite(Number(estimatedUsd))) ? Number(estimatedUsd) : null;
  setInmobotVisualState('replying');

  if (askPayment) {
    selectPaymentMethodStep(inmobotWizard.detail || inmobotWizard.category, inmobotWizard.estimatedUsd);
    return;
  }
  if (askProperty) {
    selectBudgetPropertyStep(inmobotWizard.detail || inmobotWizard.category, inmobotWizard.estimatedUsd);
    return;
  }
  appendInmobotMessage('user', userPrompt || inmobotWizard.detail || inmobotWizard.category);
  proceedToInmobotClientForm('Completa tus datos y ubicación (opcional GPS/Maps) para registrar tu orden y enviarla por WhatsApp:');
}

function requestPackViaInmobot(packId) {
  const pack = PACKS_DATA[packId];
  if (!pack) {
    startInmobotBranch('Compra');
    return;
  }
  requestPresetViaInmobot({
    branch: 'Compra',
    category: 'Compra de Pack Todo Incluido',
    detail: pack.name,
    estimatedUsd: pack.price,
    askPayment: true
  });
}

function requestProductViaInmobot(productId) {
  closeProductModal();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) {
    startInmobotBranch('Compra');
    return;
  }
  requestPresetViaInmobot({
    branch: 'Compra',
    category: 'Cotización / Compra Catálogo',
    detail: product.name,
    estimatedUsd: product.price,
    askPayment: true
  });
}

function requestCctvViaInmobot() {
  const cfg = getCurrentCctvConfig();
  requestPresetViaInmobot({
    branch: 'Presupuesto',
    category: 'Cámaras CCTV',
    detail: `Kit ${cfg.cameras} Cámaras ${cfg.techName} • Disco ${cfg.storage.toUpperCase()}`,
    propertyType: cfg.propName,
    estimatedUsd: cfg.total,
    userPrompt: `🎥 Cotizar Kit ${cfg.cameras} Cámaras ${cfg.techName} ($${cfg.total.toFixed(2)})`
  });
}

function requestFenceViaInmobot() {
  const input = document.getElementById('fenceMeters');
  const meters = clampFenceMeters(input ? input.value : FENCE_PRICING.defaultMeters);
  const total = calculateFenceTotal(meters);
  requestPresetViaInmobot({
    branch: 'Presupuesto',
    category: 'Cerco Eléctrico Linseg',
    detail: `${meters} metros lineales instalados`,
    estimatedUsd: total,
    askProperty: true
  });
}

function requestGateViaInmobot() {
  const data = (GATE_DATA[currentGateType] && GATE_DATA[currentGateType][currentGateWeight]) || GATE_DATA.corredizo['600'];
  const typeLabel = currentGateType === 'corredizo' ? 'Corredizo' : 'Batiente';
  requestPresetViaInmobot({
    branch: 'Presupuesto',
    category: 'Motor de Portón Eléctrico',
    detail: `${data.title} (${typeLabel})`,
    estimatedUsd: data.price,
    askProperty: true
  });
}

function requestTrabajoViaInmobot() {
  const item = trabajosGalleryItems[currentTrabajoIndex];
  closeTrabajoLightbox();
  if (!item) {
    startInmobotBranch('Presupuesto');
    return;
  }
  requestPresetViaInmobot({
    branch: 'Presupuesto',
    category: `Instalación similar (${item.badge})`,
    detail: `Referencia galería: ${item.title}`,
    askProperty: true
  });
}

// ==========================================
// ASISTENTE VIRTUAL FLOTANTE INMOBOT (FAQ + SITIO COMPLETO)
// ==========================================
const INMOBOT_STOPWORDS = new Set([
  'de', 'la', 'el', 'en', 'que', 'un', 'una', 'unos', 'unas', 'para', 'por',
  'con', 'sin', 'si', 'se', 'me', 'te', 'lo', 'los', 'las', 'es', 'son', 'del',
  'al', 'mi', 'tu', 'su', 'como', 'cual', 'cuales', 'cuanto', 'cuanta', 'cuantos',
  'tienen', 'tiene', 'hacen', 'hace', 'hay', 'sobre', 'y', 'o', 'a', 'e', 'u',
  'yo', 'hola', 'buenas', 'buenos', 'dias', 'tardes', 'noches', 'quiero', 'saber',
  'puedo', 'puede', 'pueden', 'estan', 'esta', 'este', 'esto', 'ese', 'esa', 'mas'
]);

const INMOBOT_KB = [
  {
    id: 'faq-inspeccion',
    phrases: ['visita tecnica', 'inspeccion gratuita', 'inspeccion gratis', 'visita gratis', 'diagnostico en sitio', 'cobran por ir', 'presupuesto gratis'],
    keywords: ['visita', 'inspeccion', 'diagnostico', 'gratis', 'gratuita', 'costo', 'evaluar', 'revision', 'presupuesto'],
    answer: 'La **visita de inspección técnica y presupuesto es 100% GRATIS** y sin compromiso en Maracaibo y San Francisco. Evaluamos accesos, puntos vulnerables y medidas exactas en sitio para darte la mejor propuesta.',
    actions: [
      { label: 'Agendar Inspección Gratis', type: 'openInspection' },
      { label: 'Ver zonas de cobertura', type: 'ask', query: '¿En qué zonas de Maracaibo y San Francisco trabajan?' }
    ]
  },
  {
    id: 'faq-camaras-fuera',
    phrases: ['fuera de venezuela', 'desde el celular', 'ver mis camaras', 'en vivo', 'aplicacion movil', 'app movil', 'exterior del pais'],
    keywords: ['celular', 'telefono', 'remoto', 'remota', 'viaje', 'exterior', 'venezuela', 'p2p', 'app', 'dahua', 'hikvision', 'vivo'],
    answer: 'Sí, puedes ver tus **cámaras en tiempo real desde cualquier parte del mundo** a través de las apps oficiales (Dahua / Hikvision) con tecnología P2P, **sin mensualidades** y configuradas gratis en tus celulares.',
    actions: [
      { label: 'Cotizar Kit CCTV', type: 'quoteTab', tab: 'cctv' },
      { label: '¿Graban sin internet?', type: 'ask', query: '¿Mis cámaras siguen grabando si se cae el internet?' }
    ]
  },
  {
    id: 'faq-camaras-sin-internet',
    phrases: ['sin internet', 'cae el internet', 'falla la fibra', 'sin wifi', 'sin aba', 'siguen grabando'],
    keywords: ['internet', 'fibra', 'aba', 'wifi', 'desconectado', 'graban', 'grabando', 'disco', 'dvr', 'nvr', 'local'],
    answer: '**Sí, siguen grabando 24/7.** El grabador DVR/NVR guarda el video localmente en su disco duro grado vigilancia sin depender del internet. El internet solo se necesita para ver en vivo fuera de la propiedad; al volver la fibra, la app se reconecta sola.',
    actions: [
      { label: 'Configurar almacenamiento (15-60 días)', type: 'quoteTab', tab: 'cctv' }
    ]
  },
  {
    id: 'faq-cerco-legal-mascotas',
    phrases: ['es legal', 'es seguro', 'para mascotas', 'para ninos', 'bajo amperaje', 'no letal', 'hace dano'],
    keywords: ['legal', 'seguro', 'segura', 'mascotas', 'perro', 'gato', 'ninos', 'familia', 'letal', 'amperaje', 'voltaje', '10000v', '12000v', 'peligro'],
    answer: 'Es **100% legal y certificado**. Los energizadores originales **Linseg** emiten pulsos de alto voltaje (**10.000V a 12.000V**) pero con **muy bajo amperaje no letal**, diseñados para disuadir sin comprometer la vida de familiares o mascotas, instalados a altura reglamentaria con avisos oficiales.',
    actions: [
      { label: 'Calcular mi Cerco', type: 'quoteTab', tab: 'cercos' },
      { label: 'Ver equipos Linseg', type: 'filterCatalog', category: 'cercos' }
    ]
  },
  {
    id: 'faq-apagones',
    phrases: ['se va la luz', 'sin luz', 'corte electrico', 'cortes electricos', 'racionamiento', 'bateria de respaldo', 'sin electricidad'],
    keywords: ['luz', 'apagon', 'apagones', 'racionamiento', 'corte', 'cortes', 'bateria', 'baterias', 'respaldo', 'autonomia', 'electrico', '12v', '7ah'],
    answer: `Tu sistema **sigue activo cuando se va la luz**. Nuestros cercos Linseg y centrales de alarma incluyen **batería de gel 12V 7Ah** de ciclo profundo con conmutación automática ante apagones. *(La batería adicional en catálogo cuesta **$${getProductPrice('cerco-bateria-respaldo', 24).toFixed(2)}** y en portones tienes llave de destrabe manual).*`,
    actions: [
      { label: `Ver Batería 12V 7Ah (${formatBotPrice(getProductPrice('cerco-bateria-respaldo', 24))})`, type: 'openProduct', productId: 'cerco-bateria-respaldo' },
      { label: '¿Cómo abro el portón sin luz?', type: 'ask', query: '¿Cómo abro mi portón eléctrico si se va la luz?' }
    ]
  },
  {
    id: 'faq-garantia-rif',
    phrases: ['garantia por escrito', 'tienen garantia', 'cuanto dura la garantia', 'cual es el rif', 'empresa legal', 'factura fiscal'],
    keywords: ['garantia', 'escrito', 'meses', 'rif', 'j408040522', 'factura', 'fiscal', 'legal', 'certificado', 'trayectoria', 'anos'],
    answer: 'Entregamos **garantía por escrito** con factura legal (**INMOSEC C.A., RIF: J-408040522**):\n• **12 meses** en equipos (energizadores Linseg, motores y cámaras).\n• **6 meses** en mano de obra y canalizaciones.\nContamos con más de 10 años de trayectoria en el Zulia.',
    actions: [
      { label: 'Ver Quiénes Somos', type: 'scroll', target: 'nosotros' },
      { label: 'Comparar Estándar de Calidad', type: 'scroll', target: 'calidad' }
    ]
  },
  {
    id: 'faq-pagos-bcv',
    phrases: ['metodos de pago', 'formas de pago', 'como pagar', 'tasa bcv', 'tasa oficial', 'pago movil', 'aceptan zelle', 'binance usdt'],
    keywords: ['pago', 'pagos', 'pagar', 'zelle', 'movil', 'bcv', 'tasa', 'efectivo', 'banesco', 'mercantil', 'binance', 'usdt', 'bolivares', 'bs', 'recargo'],
    answer: 'Aceptamos **sin recargos ocultos**:\n• **Zelle** y **Binance USDT**\n• **Pago Móvil** y transferencias (Banesco / Mercantil) a **Tasa Oficial BCV**\n• **Efectivo USD** contra entrega / fin de obra\nEmitimos factura fiscal legal. Además, en el Carrito puedes calcular el total exacto en Bs. ingresando la tasa BCV.',
    actions: [
      { label: 'Abrir Carrito (Calculadora BCV)', type: 'openCart' },
      { label: 'Ver Packs Todo Incluido', type: 'scroll', target: 'packs' }
    ]
  },
  {
    id: 'faq-reparacion-terceros',
    phrases: ['otra empresa', 'otro instalador', 'hacen reparaciones', 'hacen mantenimiento', 'reparar cerco', 'reparar motor', 'camaras sin senal'],
    keywords: ['reparacion', 'reparaciones', 'reparar', 'mantenimiento', 'rescate', 'reactivacion', 'terceros', 'danado', 'partido', 'trancado', 'falsa', 'falsas', 'senal'],
    answer: '**Sí, rescatamos e intervenimos instalaciones hechas por terceros.** Diagnosticamos y reparamos cercos con alambres rotos o falsas alarmas, motores de portón trabados, cámaras sin señal y cambio de cableado dañado a tubería metálica EMT.',
    actions: [
      { label: '🚨 Reportar Falla / Urgencia', type: 'branch', branch: 'Falla', style: 'danger' },
      { label: 'Agendar Diagnóstico Gratis', type: 'openInspection', service: 'Reparación / Mantenimiento' }
    ]
  },
  {
    id: 'faq-tiempos',
    phrases: ['cuanto tiempo', 'cuanto tarda', 'tiempo de instalacion', 'en cuantos dias', 'cuando instalan', '24 a 48', '24 horas', '48 horas'],
    keywords: ['tiempo', 'tarda', 'demora', 'duracion', 'dias', 'horas', 'rapido', 'instalacion'],
    answer: 'Las instalaciones residenciales estándar de **cámaras CCTV (4 a 8 cámaras) y motores de portón** se completan en **24 a 48 horas continuas**. En cercos perimetrales extensos de condominios o galpones trabajamos por tramos para que no quedes desprotegido.',
    actions: [
      { label: 'Agendar Inspección Gratis', type: 'openInspection' }
    ]
  },
  {
    id: 'faq-porton-destrabe-controles',
    phrases: ['abro mi porton', 'porton sin luz', 'abrir porton sin luz', 'porton si se va la luz', 'porton electrico si se va la luz', 'destrabe manual', 'controles remotos', 'control adicional', 'agregar control'],
    keywords: ['destrabe', 'manual', 'llave', 'porton', 'abro', 'abrir', 'control', 'controles', 'remoto', 'remotos', 'programar', 'codificar', '433', 'mhz', 'repuesto'],
    answer: `Cada motor incluye su **llave de destrabe manual** para desacoplar el piñón y abrir suavemente a mano si falla la luz. También suministramos y codificamos en sitio **controles remotos anti-clonación 433.92 MHz (4 canales)** por **$${getProductPrice('porton-controles-adicionales', 15).toFixed(2)} c/u**.`,
    actions: [
      { label: 'Cotizar Motor de Portón', type: 'quoteTab', tab: 'porton' },
      { label: `Ver Controles (${formatBotPrice(getProductPrice('porton-controles-adicionales', 15))})`, type: 'openProduct', productId: 'porton-controles-adicionales' }
    ]
  },
  {
    id: 'site-packs',
    phrases: ['packs todo incluido', 'paquetes', 'combos', 'pack hogar', 'pack cerco', 'pack porton', 'pack comercio'],
    keywords: ['pack', 'packs', 'paquete', 'paquetes', 'combo', 'combos', 'llave', 'incluido', ...Object.values(PACKS_DATA).map(p => String(Math.round(p.price)))],
    answer: `Nuestros **Packs «Todo Incluido»** (con equipos + instalación EMT + garantía 12 meses) son:\n${Object.values(PACKS_DATA).map(p => `• **${p.shortName || p.name}:** **$${p.price.toFixed(2)}**`).join('\n')}`,
    actions: [
      { label: 'Ver Packs en la Página', type: 'scroll', target: 'packs' },
      { label: 'Configurar a medida', type: 'quoteTab', tab: 'cctv' }
    ]
  },
  {
    id: 'site-cotizador-cctv',
    phrases: ['cuanto cuesta un kit de camaras', 'precio de camaras', 'kit cctv', 'full color', 'colorvu', 'camara ptz'],
    keywords: ['cctv', 'camara', 'camaras', 'colorvu', 'ptz', '360', 'fullhd', '1080p', 'dvr', '500gb', '1tb', '2tb', 'kit', 'kits'],
    answer: `En el **Cotizador CCTV** puedes armar kits de **2, 4, 8 o 16 cámaras** (Full HD desde **${formatBotPrice(calculateCctvPrice(2, 'fhd', '500gb'))}**, Full Color 24/7 desde **${formatBotPrice(calculateCctvPrice(2, 'colorvu', '500gb'))}**, o Híbrido PTZ 360° desde **${formatBotPrice(calculateCctvPrice(2, 'ptz', '500gb'))}**) con discos de **500GB (~15 días), 1TB (~30 días) o 2TB (~60 días)**, tubería metálica EMT y cajetines estancos.`,
    actions: [
      { label: 'Abrir Cotizador CCTV', type: 'quoteTab', tab: 'cctv' },
      { label: 'Ver Catálogo CCTV', type: 'filterCatalog', category: 'cctv' }
    ]
  },
  {
    id: 'site-cotizador-cerco',
    phrases: ['precio cerco electrico', 'metro lineal', 'cuanto sale el metro', 'calcular cerco', 'cerco linseg'],
    keywords: ['cerco', 'cercos', 'metro', 'metros', 'lineal', 'lineales', 'energizador', 'linseg', 'postes', 'alambre', 'aisladores'],
    answer: `El **Cerco Eléctrico Linseg** se calcula con **$${FENCE_PRICING.basePrice.toFixed(2)} base** (Energizador 10k-12kV con control + batería 12V + sirena 30W) + **$${FENCE_PRICING.perMeter.toFixed(2)} por metro lineal** instalado con postes cada 3m, aisladores UV y avisos. Ejemplo: **30 metros = $${calculateFenceTotal(30).toFixed(2)}** llave en mano.`,
    actions: [
      { label: 'Abrir Calculadora de Cerco', type: 'quoteTab', tab: 'cercos' },
      { label: `Ver Energía Linseg (${formatBotPrice(getProductPrice('cerco-energizador-linseg', 135))})`, type: 'openProduct', productId: 'cerco-energizador-linseg' }
    ]
  },
  {
    id: 'site-cotizador-porton',
    phrases: ['motor de porton', 'motores para portones', 'motores para porton', 'porton corredizo', 'porton batiente', 'automatizar porton', 'precio motor'],
    keywords: ['porton', 'portones', 'motor', 'motores', 'corredizo', 'deslizante', 'batiente', 'brazos', 'hidraulico', 'cremallera', '400kg', '600kg', '1200kg'],
    answer: `Precios de **Motores para Portón (Llave en Mano + 2 controles + llave de destrabe manual sin luz)**:\n• **Corredizo:** 400Kg **${formatBotPrice(GATE_DATA.corredizo['400'].price)}** • 600Kg **${formatBotPrice(GATE_DATA.corredizo['600'].price)}** • Industrial 1200Kg **${formatBotPrice(GATE_DATA.corredizo['1200'].price)}**\n• **Batiente:** 1 Brazo **${formatBotPrice(GATE_DATA.batiente['400'].price)}** • Doble Brazo **${formatBotPrice(GATE_DATA.batiente['600'].price)}** • Hidráulico Condominio **${formatBotPrice(GATE_DATA.batiente['1200'].price)}**`,
    actions: [
      { label: 'Abrir Cotizador de Portón', type: 'quoteTab', tab: 'porton' },
      { label: 'Ver Catálogo Portones', type: 'filterCatalog', category: 'portones' }
    ]
  },
  {
    id: 'site-alarmas-monitoreo',
    phrases: ['alarma monitoreada', 'plan de monitoreo', 'planes de monitoreo', 'monitoreo 24 7', 'sensor antimascotas', 'central de alarma'],
    keywords: ['alarma', 'alarmas', 'sensor', 'sensores', 'movimiento', 'pir', 'antimascotas', 'monitoreo', 'plan', 'planes', 'mensual', 'mensualidad', 'central', 'gsm'],
    answer: `Contamos con **Central de Alarma GSM/Wi-Fi ($${getProductPrice('alarma-central-monitoreada', 150).toFixed(2)})**, **Sensores PIR antimascotas hasta 20 kg ($${getProductPrice('alarma-sensores-movimiento', 20).toFixed(2)})** y planes de **Monitoreo 24/7** desde nuestra central en Maracaibo: **Residencial ${formatBotPrice(getProductPrice('monitoreo-residencial-maracaibo', 25))}/mes** y **Comercial/Galpones ${formatBotPrice(getProductPrice('monitoreo-comercial-maracaibo', 45))}/mes**.`,
    actions: [
      { label: 'Ver Alarmas y Sensores', type: 'filterCatalog', category: 'alarmas' },
      { label: 'Ver Planes Monitoreo 24/7', type: 'filterCatalog', category: 'monitoreo' }
    ]
  },
  {
    id: 'site-cobertura',
    phrases: ['donde trabajan', 'en que zonas', 'san francisco', 'maracaibo', 'costa oriental', 'sectores cubren'],
    keywords: ['zona', 'zonas', 'sector', 'sectores', 'cobertura', 'maracaibo', 'francisco', 'zulia', 'lago', 'bella', 'vista', 'julio', 'limpia', 'coromoto', 'milagro', 'delicias', 'industrial', 'canta', 'claro'],
    answer: 'Atendemos **todo Maracaibo y San Francisco** con inspección gratuita:\n• **Norte/Este:** La Lago, Bella Vista, 5 de Julio, El Milagro, Canta Claro, Delicias, Tierra Negra, Zapara.\n• **Oeste/Centro:** La Limpia, Curva de Molina, Circunvalación 1-3, Los Olivos, Casco Central.\n• **San Francisco:** La Coromoto, Los Cortijos, Zona Industrial, El Silencio, Sierra Maestra.\n*(También cubrimos otros sectores del Zulia previa coordinación).*',
    actions: [
      { label: 'Agendar Visita en mi Sector', type: 'openInspection' },
      { label: 'Ver mapa de sectores', type: 'scroll', target: 'testimonios' }
    ]
  },
  {
    id: 'site-emergencias',
    phrases: ['cerco disparado', 'sirena sonando', 'porton atascado', 'no abre', 'servicio urgente', 'emergencia tecnica'],
    keywords: ['urgente', 'emergencia', 'emergencias', 'disparado', 'disparo', 'suena', 'sonando', 'sirena', 'pitando', 'pitidos', 'trabado', 'atascado', 'trancado', 'falla', 'hoy'],
    answer: 'Atendemos **emergencias técnicas el mismo día** en Maracaibo y San Francisco: silenciado de sirenas, rescate de portones trabados, fallas de DVR o alarmas pitando continuamente.',
    actions: [
      { label: '🚨 Reportar Emergencia Ahora', type: 'branch', branch: 'Falla', style: 'danger' },
      { label: 'Ir a Emergencias 24/7', type: 'scroll', target: 'emergencias' }
    ]
  },
  {
    id: 'site-calidad',
    phrases: ['estandar inmosec', 'tuberia metalica', 'cables expuestos', 'cajetines estancos', 'instalacion informal', 'diferencia'],
    keywords: ['calidad', 'estandar', 'tuberia', 'emt', 'conduit', 'cable', 'cables', 'cajetines', 'estancos', 'ip66', 'informal', 'ventaja', 'trabajos'],
    answer: 'A diferencia de instalaciones informales, nuestro **Estándar Inmosec** usa **tubería metálica EMT rígida** (cero cables al sol/lluvia), **cajetines herméticos IP66** contra humedad e insectos, postes reforzados con aisladores UV y baterías nuevas anti-apagones.',
    actions: [
      { label: 'Comparar Calidad vs Informal', type: 'scroll', target: 'calidad' },
      { label: 'Ver Trabajos Reales', type: 'scroll', target: 'trabajos' }
    ]
  },
  {
    id: 'site-empresa-contacto',
    phrases: ['quienes son', 'numero de whatsapp', 'numero de telefono', 'donde estan ubicados', 'instagram', 'como contactarlos'],
    keywords: ['quienes', 'inmosec', 'mision', 'vision', 'contacto', 'contactar', 'whatsapp', 'telefono', 'numero', 'numeros', 'instagram', 'inmosecc', 'video', 'ubicacion'],
    answer: '**INMOSEC C.A.** (**RIF: J-408040522**), +10 años protegiendo hogares y empresas en el Zulia bajo el lema *«Tu seguridad es nuestra responsabilidad»*.\n• **WhatsApp:** `0412-1089607` / `0424-6130418`\n• **Instagram:** `@inmosecc.a`',
    actions: [
      { label: 'Ver Quiénes Somos y Video', type: 'scroll', target: 'nosotros' },
      { label: 'Escribir por WhatsApp', type: 'whatsapp', text: 'Hola Inmosec, deseo comunicarme con un asesor.' }
    ]
  },
  {
    id: 'site-carrito',
    phrases: ['como funciona el carrito', 'ver carrito', 'enviar cotizacion', 'copiar presupuesto'],
    keywords: ['carrito', 'pedido', 'cotizacion', 'copiar', 'calculadora', 'agregar', 'anadir'],
    answer: 'Puedes añadir Packs, productos del catálogo o configuraciones de los cotizadores al **Carrito**. Dentro del Carrito puedes ajustar cantidades, ingresar la **Tasa BCV** para ver el equivalente en Bs., **copiar el presupuesto** en texto o enviarlo directo a WhatsApp.',
    actions: [
      { label: 'Abrir mi Carrito', type: 'openCart' }
    ]
  }
];

let inmobotHistory = [];

function createDefaultInmobotContext() {
  return {
    lastTopic: null,
    cctv: { prop: 'hogar', cameras: 4, tech: 'colorvu', storage: '1tb' },
    fence: { meters: FENCE_PRICING.defaultMeters },
    gate: { type: 'corredizo', weight: '600' }
  };
}

let inmobotContext = createDefaultInmobotContext();

const INMOBOT_SYNONYMS = {
  mobil: 'movil',
  cel: 'celular',
  tfno: 'telefono',
  telf: 'telefono',
  lus: 'luz',
  apagon: 'apagones',
  electricidad: 'luz',
  baterya: 'bateria',
  pila: 'bateria',
  pilas: 'bateria',
  cam: 'camara',
  cams: 'camaras',
  camarita: 'camaras',
  camaritas: 'camaras',
  cerca: 'cerco',
  serco: 'cerco',
  cerka: 'cerco',
  alambrado: 'cerco',
  garaje: 'porton',
  portones: 'porton',
  santamaria: 'porton',
  tera: 'tb',
  teras: 'tb',
  terabyte: 'tb',
  terabytes: 'tb',
  giga: 'gb',
  gigas: 'gb',
  gigabytes: 'gb',
  valen: 'vale',
  cuestan: 'cuesta',
  presupuestar: 'presupuesto',
  cotizacion: 'cotizar',
  instalaciones: 'instalacion'
};

function normalizeBotText(str) {
  let clean = String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Normaliza unidades combinadas y variantes locales frecuentes
  clean = clean
    .replace(/\b(\d+)\s*(?:tb|tera|teras|terabyte|terabytes)\b/g, '$1tb')
    .replace(/\b(\d+)\s*(?:gb|giga|gigas|gigabyte|gigabytes)\b/g, '$1gb')
    .replace(/\bfull\s*color\b/g, 'colorvu')
    .replace(/\ba\s+color\b/g, 'colorvu')
    .replace(/\bpago\s+mobil\b/g, 'pago movil');

  return clean
    .split(' ')
    .map(tok => INMOBOT_SYNONYMS[tok] || tok)
    .join(' ');
}

function isOneEditAway(a, b) {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < la && j < lb) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      edits++;
      if (edits > 1) return false;
      if (la > lb) {
        i++;
      } else if (lb > la) {
        j++;
      } else {
        i++;
        j++;
      }
    }
  }
  return true;
}

function isFuzzyTokenMatch(queryTok, targetTok) {
  if (!queryTok || !targetTok) return false;
  if (queryTok === targetTok) return true;
  if (queryTok.length >= 4 && (targetTok.startsWith(queryTok) || queryTok.startsWith(targetTok))) return true;
  if (queryTok.length >= 5 && targetTok.length >= 5 && isOneEditAway(queryTok, targetTok)) return true;
  return false;
}

function formatBotRichText(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-900 text-brand-cyan font-mono text-[11px]">$1</code>')
    .replace(/\n/g, '<br>');
}

function setInmobotVisualState(mode) {
  const svg = document.getElementById('inmobotMascotSvg');
  const iris = document.getElementById('inmobotIrisCore');
  const ring = document.getElementById('inmobotLensRing');
  const led = document.getElementById('inmobotAntennaLed');
  const status = document.getElementById('inmobotStatusText');

  const cfg = {
    idle: { iris: '#22d3ee', led: '#10b981', text: 'En línea • FAQ y Catálogo', scan: false, reply: false },
    scanning: { iris: '#facc15', led: '#facc15', text: 'Buscando en el sitio…', scan: true, reply: false },
    replying: { iris: '#34d399', led: '#10b981', text: 'Respuesta lista • 24/7', scan: false, reply: true }
  }[mode] || { iris: '#22d3ee', led: '#10b981', text: 'En línea • FAQ y Catálogo', scan: false, reply: false };

  if (iris) iris.setAttribute('fill', cfg.iris);
  if (ring) ring.setAttribute('stroke', cfg.iris);
  if (led) led.setAttribute('fill', cfg.led);
  if (status) status.textContent = cfg.text;
  if (svg) {
    svg.classList.toggle('inmobot-scanning', cfg.scan);
    svg.classList.toggle('inmobot-replying', cfg.reply);
  }
}

function parseCctvQuoteFromText(normQuery) {
  const mentionsCctvTopic = /\b(cctv|camara|camaras|dvr|nvr|colorvu|ptz)\b/.test(normQuery);
  const isFaqTechQuestion = /\b(internet|fibra|wifi|aba|exterior|venezuela|viaje|p2p|app|celular|remoto|sin senal|no graba|pantalla negra|falla|reparar|reparacion|atascado)\b/.test(normQuery);
  if (isFaqTechQuestion) return null;

  const isFollowupCctv = inmobotContext.lastTopic === 'cctv'
    && !/\b(cerco|cercos|perimetro|alambre|linseg|porton|corredizo|batiente|hidraulico|alarma|sensor|monitoreo|pago|bcv|zelle|zona|garantia)\b/.test(normQuery);

  const hasCamCountSpec = /\b(\d{1,2})\s*(?:camara|camaras)\b/.test(normQuery)
    || (isFollowupCctv && /\b(2|4|6|8|10|12|16)\b/.test(normQuery));
  const hasTechOrStorageSpec = /\b(colorvu|full hd|fhd|1080p|500gb|1tb|2tb|disco|almacenamiento|domo)\b/.test(normQuery);
  const hasQuoteIntent = /\b(precio|cuesta|vale|cotizar|cotiza|presupuesto|cuanto|kit|armar)\b/.test(normQuery);

  const hasPropSpec = /\b(hogar|casa|quinta|apartamento|residencial|negocio|comercio|local|farmacia|oficina|tienda|galpon|condominio|empresa|industrial)\b/.test(normQuery);

  if (!((mentionsCctvTopic && (hasCamCountSpec || hasTechOrStorageSpec || (hasQuoteIntent && hasPropSpec)))
    || (isFollowupCctv && (hasCamCountSpec || hasTechOrStorageSpec || hasPropSpec)))) {
    return null;
  }

  // Si pregunta específicamente por 1 sola cámara PTZ comercial sin hablar de kit multicanal
  if (/\bptz\b/.test(normQuery) && !hasCamCountSpec && !/\b(kit|fijas|hibrido|dvr)\b/.test(normQuery)) {
    return null;
  }

  const prev = inmobotContext.cctv;
  let requestedCams = null;
  const camMatch = normQuery.match(/\b(\d{1,2})\s*(?:camara|camaras)\b/)
    || (isFollowupCctv ? normQuery.match(/\b(2|4|6|8|10|12|16)\b/) : null);
  if (camMatch) {
    requestedCams = parseInt(camMatch[1], 10);
  }

  let cameras = prev.cameras;
  let channelNote = '';
  if (requestedCams !== null && !isNaN(requestedCams) && requestedCams >= 1 && requestedCams <= 16) {
    if (requestedCams <= 2) cameras = 2;
    else if (requestedCams <= 4) cameras = 4;
    else if (requestedCams <= 8) cameras = 8;
    else cameras = 16;

    if (cameras !== requestedCams) {
      channelNote = `\n*(Para ${requestedCams} cámaras corresponde un DVR de ${cameras} canales).*`;
    }
  }

  let tech = mentionsCctvTopic && !isFollowupCctv ? 'fhd' : prev.tech;
  if (/\b(colorvu|color)\b/.test(normQuery)) tech = 'colorvu';
  else if (/\b(ptz|360|hibrido|domo)\b/.test(normQuery)) tech = 'ptz';
  else if (/\b(fhd|full hd|1080p|infrarrojo|estandar|basico)\b/.test(normQuery)) tech = 'fhd';

  let storage = mentionsCctvTopic && !isFollowupCctv ? '1tb' : prev.storage;
  if (/\b500gb\b/.test(normQuery)) storage = '500gb';
  else if (/\b1tb\b/.test(normQuery)) storage = '1tb';
  else if (/\b2tb\b/.test(normQuery)) storage = '2tb';

  let prop = prev.prop;
  if (/\b(negocio|comercio|local|farmacia|oficina|tienda)\b/.test(normQuery)) prop = 'negocio';
  else if (/\b(galpon|industrial|condominio|empresa|deposito|finca)\b/.test(normQuery)) prop = 'galpon';
  else if (/\b(casa|hogar|quinta|apartamento|residencial)\b/.test(normQuery)) prop = 'hogar';

  inmobotContext.lastTopic = 'cctv';
  inmobotContext.cctv = { prop, cameras, tech, storage };

  const total = calculateCctvPrice(cameras, tech, storage);
  const labor = CCTV_PRICING.laborByCameras[cameras] || CCTV_PRICING.laborByCameras[4];
  const equip = Math.max(0, total - labor);
  const techName = CCTV_PRICING.techNames[tech];
  const propName = CCTV_PRICING.propNames[prop];
  const storageLabel = CCTV_PRICING.storageDays[storage];

  return {
    sourceType: 'quote',
    answer: `Estimado **Kit ${cameras} Cámaras ${techName}** (${propName}) con **Disco ${storage.toUpperCase()}** (${storageLabel}): **$${total.toFixed(2)} USD** llave en mano:\n• Equipos + tubería metálica EMT y cajetines: **$${equip.toFixed(2)}**\n• Instalación, configuración móvil y garantía: **$${labor.toFixed(2)}**${channelNote}`,
    actions: [
      {
        label: '📝 Ordenar este Kit ahora',
        type: 'presetOrder',
        style: 'success',
        preset: {
          branch: 'Presupuesto',
          category: 'Cámaras CCTV',
          detail: `Kit ${cameras} Cámaras ${techName} • Disco ${storage.toUpperCase()}`,
          propertyType: propName,
          estimatedUsd: total
        }
      },
      { label: 'Aplicar en Cotizador CCTV', type: 'applyCctv', cctv: { prop, cameras, tech, storage } }
    ]
  };
}

function parseGateQuoteFromText(normQuery) {
  const mentionsGate = /\b(porton|motor|motores|corredizo|deslizante|batiente|hidraulico)\b/.test(normQuery);
  const isEmergencyOrSpare = /\b(trabado|atascado|trancado|no abre|falla|reparar|reparacion|sin luz|apagon|destrabe|llave|control|controles|433)\b/.test(normQuery);
  if (isEmergencyOrSpare) return null;

  const isFollowupGate = inmobotContext.lastTopic === 'porton'
    && !/\b(cerco|cercos|perimetro|alambre|linseg|camara|camaras|cctv|alarma|sensor|monitoreo|pago|bcv|zelle)\b/.test(normQuery);

  const hasWeightOrType = /\b(corredizo|deslizante|batiente|hidraulico|brazo|brazos|hoja|hojas|(?:400|600|800|1200)(?:\s*kg)?)\b/.test(normQuery);
  const hasQuoteIntent = /\b(precio|cuesta|vale|cotizar|cotiza|presupuesto|cuanto|automatizar|instalar)\b/.test(normQuery);

  if (!((mentionsGate && hasWeightOrType) || (isFollowupGate && hasWeightOrType))) {
    return null;
  }

  const prev = inmobotContext.gate;
  let type = prev.type;
  if (/\b(batiente|brazo|brazos|hidraulico|2 hojas|dos hojas|1 hoja|una hoja)\b/.test(normQuery)) {
    type = 'batiente';
  } else if (/\b(corredizo|deslizante|cremallera)\b/.test(normQuery)) {
    type = 'corredizo';
  }

  let weight = prev.weight;
  if (/\b(?:400(?:\s*kg)?|liviano|una hoja|1 hoja|1 brazo|un brazo)\b/.test(normQuery)) {
    weight = '400';
  } else if (/\b(?:1200(?:\s*kg)?|pesado|industrial|condominio|hidraulico|alto trafico)\b/.test(normQuery)) {
    weight = '1200';
  } else if (/\b(?:(?:600|800)(?:\s*kg)?|doble brazo|2 brazos|2 hojas|dos hojas|medio|quinta)\b/.test(normQuery)) {
    weight = '600';
  }

  const data = (GATE_DATA[type] && GATE_DATA[type][weight]) || GATE_DATA.corredizo['600'];
  const typeLabel = type === 'corredizo' ? 'Corredizo' : 'Batiente';
  inmobotContext.lastTopic = 'porton';
  inmobotContext.gate = { type, weight };

  return {
    sourceType: 'quote',
    answer: `**${data.title}** (${typeLabel} • ${data.badge}): **$${data.price.toFixed(2)} USD** llave en mano.\n• ${data.desc}\n• Incluye 2 controles remotos, llave de destrabe manual sin luz y **12 meses de garantía**.`,
    actions: [
      {
        label: '📝 Solicitar este Motor',
        type: 'presetOrder',
        style: 'success',
        preset: {
          branch: 'Presupuesto',
          category: 'Motor de Portón Eléctrico',
          detail: `${data.title} (${typeLabel})`,
          estimatedUsd: data.price,
          askProperty: true
        }
      },
      { label: 'Ver en Cotizador Portón', type: 'applyGate', gateType: type, gateWeight: weight }
    ]
  };
}

function findDomFaqAnswer(queryTokens) {
  if (typeof document === 'undefined' || !document.querySelectorAll || queryTokens.length === 0) return null;
  const items = Array.from(document.querySelectorAll('#faqAccordion .faq-item'));
  if (items.length === 0) return null;

  let bestItem = null;
  let bestScore = 0;

  items.forEach(item => {
    const headingEl = item.querySelector('h3');
    const bodyEl = item.querySelector('.faq-content');
    const title = headingEl ? headingEl.textContent.replace(/\s+/g, ' ').trim() : '';
    const body = bodyEl ? bodyEl.textContent.replace(/\s+/g, ' ').trim() : '';
    if (!title || !body) return;

    const titleTokens = normalizeBotText(title).split(' ').filter(t => t.length >= 3 && !INMOBOT_STOPWORDS.has(t));
    const bodyTokens = normalizeBotText(body).split(' ').filter(t => t.length >= 3 && !INMOBOT_STOPWORDS.has(t));

    let score = 0;
    queryTokens.forEach(qTok => {
      if (titleTokens.some(t => isFuzzyTokenMatch(qTok, t))) score += 5;
      else if (bodyTokens.some(t => isFuzzyTokenMatch(qTok, t))) score += 2;
    });

    if (score > bestScore) {
      bestScore = score;
      bestItem = { title, body };
    }
  });

  if (bestItem && bestScore >= 7) {
    return {
      answer: `**${bestItem.title}**\n${bestItem.body}`,
      actions: [
        { label: 'Agendar Inspección Gratis', type: 'openInspection' },
        { label: 'Ver en Preguntas Frecuentes', type: 'scroll', target: 'faq' }
      ]
    };
  }
  return null;
}

function findDynamicSiteAnswer(normQuery) {
  // 1. Cálculo dinámico de Cerco Eléctrico (directo o repregunta por metraje)
  const fenceMatch = normQuery.match(/\b(\d{1,3})\s*(?:m|mt|mts|metro|metros)?\b/);
  const hasFenceWord = /\b(cerco|cercos|perimetro|alambre|linseg)\b/.test(normQuery);
  const hasMeterUnit = /\b\d{1,3}\s*(?:m|mt|mts|metro|metros)\b/.test(normQuery);
  const isFollowupFence = inmobotContext.lastTopic === 'cercos'
    && /\b\d{1,3}\b/.test(normQuery)
    && !/\b(cctv|camara|camaras|porton|corredizo|batiente|dvr|tb|gb|luz|pago|bcv|v|voltios)\b/.test(normQuery);

  if (fenceMatch && ((hasFenceWord && hasMeterUnit) || (isFollowupFence && (hasMeterUnit || normQuery.split(' ').length <= 5)))) {
    const meters = parseInt(fenceMatch[1], 10);
    if (meters >= FENCE_PRICING.minMeters && meters <= FENCE_PRICING.maxMeters) {
      const total = calculateFenceTotal(meters);
      const posts = Math.ceil(meters / 3) + 1;
      inmobotContext.lastTopic = 'cercos';
      inmobotContext.fence = { meters };
      return {
        sourceType: 'quote',
        answer: `Para un **Cerco Eléctrico Linseg de ${meters} metros lineales** el estimado llave en mano es **$${total.toFixed(2)} USD**:\n• Kit base (Energizador 10k-12kV + batería 12V + sirena 30W): **$${FENCE_PRICING.basePrice.toFixed(2)}**\n• Metraje (${meters}m × $${FENCE_PRICING.perMeter.toFixed(2)}, ~${posts} postes + aisladores UV): **$${(meters * FENCE_PRICING.perMeter).toFixed(2)}**`,
        actions: [
          {
            label: `📝 Solicitar Cerco ${meters}m`,
            type: 'presetOrder',
            style: 'success',
            preset: {
              branch: 'Presupuesto',
              category: 'Cerco Eléctrico Linseg',
              detail: `${meters} metros lineales instalados`,
              estimatedUsd: total,
              askProperty: true
            }
          },
          { label: `Aplicar ${meters}m en Calculadora`, type: 'fenceMeters', meters }
        ]
      };
    }
  }

  // 2. Cotización dinámica CCTV en lenguaje natural + memoria de contexto
  const cctvQuote = parseCctvQuoteFromText(normQuery);
  if (cctvQuote) return cctvQuote;

  // 3. Cotización dinámica Portón Eléctrico en lenguaje natural + memoria
  const gateQuote = parseGateQuoteFromText(normQuery);
  if (gateQuote) return gateQuote;

  // 4. Búsqueda directa de Packs «Todo Incluido»
  if (/\b(pack|packs|paquete|paquetes|combo|combos)\b/.test(normQuery)) {
    const packs = Object.values(PACKS_DATA);
    const matchedPack = packs.find(pack => {
      const hay = normalizeBotText(`${pack.name} ${pack.shortName || ''}`);
      return (/\bhogar|4\b/.test(normQuery) && pack.id === 'pack-hogar-seguro')
        || (/\bcerco|linseg|perimetro\b/.test(normQuery) && pack.id === 'pack-cerco-linseg')
        || (/\bporton|confort|motor\b/.test(normQuery) && pack.id === 'pack-porton-confort')
        || (/\bcomercio|condominio|dual|8\b/.test(normQuery) && pack.id === 'pack-comercio-total')
        || hay.includes(normQuery);
    });
    if (matchedPack) {
      inmobotContext.lastTopic = 'packs';
      return {
        sourceType: 'pack',
        answer: `**${matchedPack.name}**: **$${matchedPack.price.toFixed(2)} USD** llave en mano (equipos + instalación EMT + 12 meses de garantía).`,
        actions: [
          {
            label: '🛒 Ordenar este Pack',
            type: 'presetOrder',
            style: 'success',
            preset: {
              branch: 'Compra',
              category: 'Compra de Pack Todo Incluido',
              detail: matchedPack.name,
              estimatedUsd: matchedPack.price,
              askPayment: true
            }
          },
          { label: 'Ver Packs en la Página', type: 'scroll', target: 'packs' }
        ]
      };
    }
  }

  // 5. Búsqueda tolerante en catálogo PRODUCTS
  const tokens = normQuery.split(' ').filter(t => t.length >= 3 && !INMOBOT_STOPWORDS.has(t));
  if (tokens.length > 0 && typeof PRODUCTS !== 'undefined' && Array.isArray(PRODUCTS)) {
    const scoredProducts = PRODUCTS.map(p => {
      const hayText = normalizeBotText(`${p.name} ${p.description} ${p.badge} ${p.category} ${(p.specs || []).join(' ')}`);
      const hayTokens = hayText.split(' ').filter(Boolean);
      let score = 0;
      tokens.forEach(tok => {
        if (hayTokens.some(ht => isFuzzyTokenMatch(tok, ht))) score += 3;
      });
      if (hayText.includes(normQuery) && normQuery.length >= 4) score += 8;
      return { product: p, score };
    }).filter(r => r.score >= 6).sort((a, b) => b.score - a.score);

    const hasSpecificModelOrPriceIntent = /\b(linseg|max|rf|bateria|7ah|batiente|corredizo|antimascotas|pir|central|sensor|sensores|8 camaras|dvr|ptz|control|controles|monitoreo|precio|cuesta|vale|comprar|cuesta|vende|venden)\b/.test(normQuery);
    if (scoredProducts.length > 0 && hasSpecificModelOrPriceIntent) {
      const top = scoredProducts.slice(0, 2);
      const first = top[0].product;
      inmobotContext.lastTopic = first.category;
      const lines = top.map(({ product }) => `• **${product.name}**: **$${product.price.toFixed(2)}** (${product.unit})`).join('\n');
      return {
        sourceType: 'product',
        exactModelMatch: /\b(linseg max|bateria|7ah|antimascotas|pir|central|ptz|robotica|control remoto|controles|8 camaras|monitoreo residencial|monitoreo comercial)\b/.test(normQuery),
        answer: `Encontré esto en nuestro **Catálogo Oficial**:\n${lines}`,
        actions: [
          {
            label: '🛒 Solicitar / Comprar',
            type: 'presetOrder',
            style: 'success',
            preset: {
              branch: 'Compra',
              category: 'Cotización / Compra Catálogo',
              detail: first.name,
              estimatedUsd: first.price,
              askPayment: true
            }
          },
          { label: `Ver ficha (${formatBotPrice(first.price)})`, type: 'openProduct', productId: first.id }
        ]
      };
    }
  }

  return null;
}

async function resolveInmobotReply(rawQuery) {
  const externalEndpoint = typeof window.INMOBOT_AI_ENDPOINT === 'string' ? window.INMOBOT_AI_ENDPOINT.trim() : '';
  if (externalEndpoint) {
    try {
      const resp = await fetch(externalEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: rawQuery, history: inmobotHistory.slice(-6), source: 'inmosec_web' })
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data && typeof data.answer === 'string' && data.answer.trim()) {
          return {
            answer: data.answer.trim(),
            actions: Array.isArray(data.actions) ? data.actions : []
          };
        }
      }
    } catch (e) {
      // Si el proxy IA externo falla, continúa automáticamente con la base local
    }
  }

  const norm = normalizeBotText(rawQuery);
  if (!norm) {
    return {
      answer: 'Escríbeme tu duda sobre cámaras CCTV, cercos eléctricos, portones, precios, pagos BCV o cobertura en Maracaibo.',
      actions: []
    };
  }

  if (/^(hola|buenas|buenos dias|buenas tardes|buenas noches|saludos|hey|que tal)$/.test(norm)) {
    return {
      answer: '¡Hola! Soy **InmoBot**, el asistente de **INMOSEC C.A.** Te ayudo con precios de packs, cercos Linseg, cámaras CCTV, portones, pagos a tasa BCV, garantías y emergencias 24/7 en Maracaibo y San Francisco.',
      actions: [
        { label: `Ver Packs (${getPacksPriceRangeText()})`, type: 'scroll', target: 'packs' },
        { label: 'Cotizar en Segundos', type: 'quoteTab', tab: 'cctv' }
      ]
    };
  }

  if (/\b(gracias|muchas gracias|excelente|perfecto|listo|genial)\b/.test(norm) && norm.split(' ').length <= 5) {
    return {
      answer: '¡A tu orden! Si deseas coordinar la **inspección técnica gratuita** en tu propiedad o hablar con un técnico por WhatsApp, aquí tienes los accesos directos.',
      actions: [
        { label: 'Agendar Inspección Gratis', type: 'openInspection' },
        { label: 'WhatsApp Directo', type: 'whatsapp', text: 'Hola Inmosec, estuve consultando en la web y deseo asesoría.' }
      ]
    };
  }

  // 1. Verificar cotizaciones dinámicas exactas (cercos por metro, CCTV/Portón por specs, pack nombrado)
  const dynamicQuoteOrProd = findDynamicSiteAnswer(norm);
  if (dynamicQuoteOrProd && (dynamicQuoteOrProd.sourceType === 'quote' || dynamicQuoteOrProd.sourceType === 'pack' || dynamicQuoteOrProd.exactModelMatch)) {
    return dynamicQuoteOrProd;
  }

  // 2. Puntuación tolerante sobre Base de Conocimiento (FAQ + Secciones)
  const queryTokens = norm.split(' ').filter(t => t.length >= 2 && !INMOBOT_STOPWORDS.has(t));
  const scoredEntries = INMOBOT_KB.map(entry => {
    let score = 0;
    entry.phrases.forEach(phrase => {
      if (norm.includes(phrase)) score += 12;
    });
    entry.keywords.forEach(kw => {
      if (queryTokens.includes(kw)) {
        score += 5;
      } else if (queryTokens.some(t => isFuzzyTokenMatch(t, kw))) {
        score += 3;
      }
    });
    return { entry, score };
  }).sort((a, b) => b.score - a.score);

  const best = scoredEntries[0];
  const second = scoredEntries[1];

  if (best && best.score >= 5) {
    if (best.entry.id === 'site-cotizador-cctv') inmobotContext.lastTopic = 'cctv';
    else if (best.entry.id === 'site-cotizador-cerco') inmobotContext.lastTopic = 'cercos';
    else if (best.entry.id === 'site-cotizador-porton') inmobotContext.lastTopic = 'porton';
    else if (best.entry.id === 'site-packs') inmobotContext.lastTopic = 'packs';
    else if (best.entry.id === 'site-alarmas-monitoreo') inmobotContext.lastTopic = 'alarmas';

    if (dynamicQuoteOrProd && best.score < 12) {
      return dynamicQuoteOrProd;
    }

    if (second && second.score >= 12 && (best.score - second.score) <= 6) {
      const mergedActions = [...(best.entry.actions || [])];
      (second.entry.actions || []).forEach(a => {
        if (!mergedActions.some(x => x.label === a.label) && mergedActions.length < 3) {
          mergedActions.push(a);
        }
      });
      return {
        answer: `${best.entry.answer}\n\n${second.entry.answer}`,
        actions: mergedActions
      };
    }
    return { answer: best.entry.answer, actions: best.entry.actions || [] };
  }

  if (dynamicQuoteOrProd) {
    return dynamicQuoteOrProd;
  }

  // 3. Fallback dinámico sobre #faqAccordion en el DOM
  const domFaqMatch = findDomFaqAnswer(queryTokens);
  if (domFaqMatch) {
    return domFaqMatch;
  }

  // Fallback general útil con derivación a WhatsApp pre-llenada
  return {
    answer: 'No encontré una respuesta exacta para esa consulta específica, pero nuestros técnicos en Maracaibo pueden confirmártelo de inmediato. También puedes explorar nuestros cotizadores o enviar esta misma pregunta por WhatsApp:',
    actions: [
      { label: 'Enviar consulta por WhatsApp', type: 'whatsapp', text: `Hola Inmosec, tengo esta consulta desde la web: "${rawQuery}"` },
      { label: 'Agendar Inspección Gratis', type: 'openInspection' },
      { label: 'Ver Preguntas Frecuentes', type: 'scroll', target: 'faq' }
    ]
  };
}

function executeInmobotAction(action) {
  if (!action || !action.type) return;
  const isNarrow = window.innerWidth < 640;

  if (action.type === 'ask' && action.query) {
    askInmobot(action.query);
    return;
  }
  if (action.type === 'scroll' && action.target) {
    const el = document.getElementById(action.target);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (isNarrow) closeInmobot();
    return;
  }
  if (action.type === 'quoteTab' && action.tab) {
    switchQuoteTab(action.tab, true);
    if (isNarrow) closeInmobot();
    return;
  }
  if (action.type === 'fenceMeters' && action.meters) {
    switchQuoteTab('cercos', true);
    setFenceMeters(action.meters);
    if (isNarrow) closeInmobot();
    return;
  }
  if (action.type === 'filterCatalog' && action.category) {
    filterCatalog(action.category);
    if (isNarrow) closeInmobot();
    return;
  }
  if (action.type === 'openProduct' && action.productId) {
    closeInmobot();
    openProductModal(action.productId);
    return;
  }
  if (action.type === 'openInspection') {
    openInspectionModal(action.service);
    return;
  }
  if (action.type === 'branch' && action.branch) {
    startInmobotBranch(action.branch);
    return;
  }
  if (action.type === 'presetOrder' && action.preset) {
    requestPresetViaInmobot(action.preset);
    return;
  }
  if (action.type === 'applyCctv' && action.cctv) {
    cctvState = { ...cctvState, ...action.cctv };
    switchQuoteTab('cctv', true);
    updateCctvPlannerUI();
    if (isNarrow) closeInmobot();
    return;
  }
  if (action.type === 'applyGate' && action.gateType && action.gateWeight) {
    switchQuoteTab('porton', true);
    selectGateType(action.gateType);
    selectGateWeight(action.gateWeight);
    if (isNarrow) closeInmobot();
    return;
  }
  if (action.type === 'openCart') {
    closeInmobot();
    openCart();
    return;
  }
  if (action.type === 'whatsapp') {
    const url = `https://wa.me/584121089607?text=${encodeURIComponent(action.text || 'Hola Inmosec, solicito asesoría.')}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

function appendInmobotMessage(role, text, actions = [], actionLayout = 'chips') {
  const container = document.getElementById('inmobotMessages');
  if (!container) return;

  const wrapper = document.createElement('div');
  if (role === 'user') {
    wrapper.className = 'flex justify-end';
    const bubble = document.createElement('div');
    bubble.className = 'max-w-[85%] bg-brand-cyan bg-gradient-to-r from-brand-blue to-brand-cyan text-slate-950 font-semibold text-xs px-3.5 py-2.5 rounded-2xl rounded-br-sm shadow-md break-words';
    bubble.textContent = text;
    wrapper.appendChild(bubble);
  } else {
    wrapper.className = 'flex items-start gap-2';
    const avatar = document.createElement('div');
    avatar.className = 'w-7 h-7 rounded-full bg-slate-900 border border-cyan-500/50 flex items-center justify-center shrink-0 mt-0.5';
    avatar.innerHTML = `
      <svg viewBox="42 32 128 80" class="w-5 h-5" aria-hidden="true">
        <polygon points="122,42 162,38 164,89 124,104" fill="#00b4d8" />
        <polygon points="54,54 106,36 162,38 122,50" fill="#38bdf8" />
        <polygon points="48,60 66,57 68,103 55,95" fill="#05070b" />
        <polygon points="65,57 122,50 124,101 68,99" fill="#ffffff" />
        <circle cx="98" cy="77" r="14.5" fill="#05070b" />
        <circle cx="98" cy="77" r="6" fill="#22d3ee" />
        <circle cx="100.5" cy="74" r="2" fill="#ffffff" />
      </svg>`;

    const bodyCol = document.createElement('div');
    bodyCol.className = 'max-w-[90%] flex-1 min-w-0 space-y-2';

    const bubble = document.createElement('div');
    bubble.className = 'bg-slate-900/95 border border-slate-800 text-slate-200 text-xs leading-relaxed px-3.5 py-2.5 rounded-2xl rounded-tl-sm shadow-sm break-words';
    bubble.innerHTML = formatBotRichText(text);
    bodyCol.appendChild(bubble);

    if (actions && actions.length > 0) {
      const actionsRow = document.createElement('div');
      if (actionLayout === 'grid') {
        actionsRow.className = 'grid grid-cols-2 gap-1.5';
      } else if (actionLayout === 'list') {
        actionsRow.className = 'flex flex-col gap-1.5';
      } else {
        actionsRow.className = 'flex flex-wrap gap-1.5';
      }

      const styleClasses = {
        whatsapp: 'bg-emerald-950/80 hover:bg-emerald-900 border-emerald-500/50 text-emerald-300',
        danger: 'bg-red-950/70 hover:bg-red-900/80 border-red-500/50 text-red-200 hover:text-white',
        success: 'bg-emerald-950/70 hover:bg-emerald-900/80 border-emerald-500/50 text-emerald-300 hover:text-white',
        neutral: 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-brand-cyan',
        primary: 'bg-cyan-950/70 hover:bg-cyan-900 border-cyan-500/45 text-brand-cyan hover:text-white'
      };

      actions.forEach(act => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const variant = act.style || (act.type === 'whatsapp' ? 'whatsapp' : 'primary');
        const layoutCls = actionLayout === 'grid'
          ? 'px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-0.5 active:scale-95'
          : (actionLayout === 'list'
            ? 'px-3 py-2 rounded-xl border text-left text-[11px] font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2'
            : 'px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold transition-colors cursor-pointer');
        btn.className = `${layoutCls} ${styleClasses[variant] || styleClasses.primary}`;

        if (actionLayout === 'grid' && act.sublabel) {
          const titleSpan = document.createElement('span');
          titleSpan.className = 'text-xs font-bold leading-tight';
          titleSpan.textContent = act.label;
          const subSpan = document.createElement('span');
          subSpan.className = 'text-[10px] opacity-80 leading-tight font-normal';
          subSpan.textContent = act.sublabel;
          btn.appendChild(titleSpan);
          btn.appendChild(subSpan);
        } else {
          btn.textContent = act.label;
        }

        btn.addEventListener('click', () => {
          if (typeof act.onSelect === 'function') {
            act.onSelect();
          } else {
            executeInmobotAction(act);
          }
        });
        actionsRow.appendChild(btn);
      });
      bodyCol.appendChild(actionsRow);
    }

    wrapper.appendChild(avatar);
    wrapper.appendChild(bodyCol);
  }

  container.appendChild(wrapper);
  container.scrollTop = container.scrollHeight;
  inmobotHistory.push({ role, text });
}

// ==========================================
// FLUJO GUIADO EN 4 RAMAS + CAPTURA CLIENTE/GPS
// ==========================================
let inmobotWizard = {
  branch: null,
  category: '',
  detail: '',
  propertyType: '',
  payment: '',
  estimatedUsd: null,
  coords: null
};
let inmobotFormSeq = 0;

function resetInmobotWizardState() {
  inmobotWizard = {
    branch: null,
    category: '',
    detail: '',
    propertyType: '',
    payment: '',
    estimatedUsd: null,
    coords: null
  };
}

function generateInmobotOrderId() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `INM-${yy}${mm}${dd}-${rand}`;
}

function validateClientPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function sanitizeMapsUrl(rawUrl) {
  const val = String(rawUrl || '').trim();
  if (!val) return { valid: true, url: '' };
  try {
    const parsed = new URL(val);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return { valid: true, url: parsed.toString() };
    }
    return { valid: false, url: '' };
  } catch (e) {
    return { valid: false, url: '' };
  }
}

// Configuración Firebase Plan Spark para enviar reportes de órdenes (Fase 2)
// Completa projectId y apiKey con los de tu proyecto Firebase Console
const INMOBOT_FIREBASE_CONFIG = {
  projectId: 'inmosec-bot-reportes',
  apiKey: 'AIzaSyBhDnpot1dYfrV0Nrm7lUWf7Zi5W3pUEic'
};

function buildFirestoreFieldsFromOrder(orderPayload) {
  const c = orderPayload.client || {};
  const estNum = Number(orderPayload.estimatedUsd);
  const hasEst = orderPayload.estimatedUsd !== null && orderPayload.estimatedUsd !== undefined && Number.isFinite(estNum);
  const createdMs = Number(orderPayload.createdAtMs || Date.now());

  return {
    fields: {
      orderId: { stringValue: String(orderPayload.orderId || '') },
      createdAt: { stringValue: String(orderPayload.createdAt || new Date().toISOString()) },
      createdAtMs: { integerValue: String(Math.floor(createdMs)) },
      branch: { stringValue: String(orderPayload.branch || 'Presupuesto') },
      category: { stringValue: String(orderPayload.category || 'Consulta General').slice(0, 100) },
      detail: { stringValue: String(orderPayload.detail || '').slice(0, 300) },
      propertyType: { stringValue: String(orderPayload.propertyType || '').slice(0, 80) },
      paymentMethod: { stringValue: String(orderPayload.paymentMethod || '').slice(0, 80) },
      estimatedUsd: hasEst ? { doubleValue: estNum } : { nullValue: null },
      status: { stringValue: 'nuevo' },
      source: { stringValue: 'inmosec_web_bot' },
      targetNumber: { stringValue: String(orderPayload.targetNumber || '584121089607') },
      client: {
        mapValue: {
          fields: {
            name: { stringValue: String(c.name || '').slice(0, 80) },
            phone: { stringValue: String(c.phone || '').slice(0, 20) },
            sector: { stringValue: String(c.sector || '').slice(0, 100) },
            address: { stringValue: String(c.address || '').slice(0, 240) },
            mapsUrl: { stringValue: String(c.mapsUrl || '').slice(0, 300) },
            notes: { stringValue: String(c.notes || '').slice(0, 160) }
          }
        }
      }
    }
  };
}

function dispatchInmobotOrderReport(orderPayload) {
  const enriched = {
    ...orderPayload,
    createdAtMs: orderPayload.createdAtMs || Date.now(),
    status: 'nuevo',
    source: 'inmosec_web_bot'
  };

  try {
    const raw = localStorage.getItem('inmosec_bot_orders');
    const existing = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(existing) ? existing : [];
    list.unshift(enriched);
    localStorage.setItem('inmosec_bot_orders', JSON.stringify(list.slice(0, 20)));
  } catch (e) {}

  // 1. Envío directo a Cloud Firestore (Plan Spark $0 vía REST createDocument)
  const fbCfg = (window.INMOBOT_FIREBASE_CONFIG && typeof window.INMOBOT_FIREBASE_CONFIG === 'object')
    ? window.INMOBOT_FIREBASE_CONFIG
    : INMOBOT_FIREBASE_CONFIG;
  const projectId = String(fbCfg.projectId || '').trim();
  const apiKey = String(fbCfg.apiKey || '').trim();

  if (projectId && apiKey && projectId !== 'TU_PROJECT_ID' && apiKey !== 'TU_API_KEY' && typeof fetch === 'function') {
    const firestoreUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/bot_orders?documentId=${encodeURIComponent(enriched.orderId)}&key=${encodeURIComponent(apiKey)}`;
    try {
      fetch(firestoreUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildFirestoreFieldsFromOrder(enriched)),
        keepalive: true
      }).catch(() => {});
    } catch (e) {}
  }

  // 2. Hook genérico opcional para backend propio / Cloud Function / Apps Script
  const reportEndpoint = typeof window.INMOBOT_REPORT_ENDPOINT === 'string'
    ? window.INMOBOT_REPORT_ENDPOINT.trim()
    : '';
  if (reportEndpoint && /^https?:\/\//i.test(reportEndpoint) && typeof fetch === 'function') {
    try {
      fetch(reportEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enriched),
        keepalive: true
      }).catch(() => {});
    } catch (e) {}
  }
}

function bindGpsCapture(gpsBtn, gpsStatus, mapsInput, onCoords) {
  if (!gpsBtn || !gpsStatus || !mapsInput) return;
  gpsBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      gpsStatus.textContent = 'Tu navegador no soporta GPS; pega el enlace manualmente.';
      gpsStatus.className = 'text-[11px] font-mono text-amber-300';
      return;
    }
    gpsBtn.disabled = true;
    gpsStatus.textContent = 'Obteniendo ubicación GPS…';
    gpsStatus.className = 'text-[11px] font-mono text-brand-cyan';

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        gpsBtn.disabled = false;
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        const acc = Math.round(pos.coords.accuracy || 0);
        if (typeof onCoords === 'function') {
          onCoords({ lat: Number(lat), lng: Number(lng), accuracy: acc });
        }
        mapsInput.value = `https://maps.google.com/?q=${lat},${lng}`;
        gpsStatus.textContent = `✓ GPS capturado (±${acc}m): ${lat}, ${lng}`;
        gpsStatus.className = 'text-[11px] font-mono text-emerald-400';
      },
      () => {
        gpsBtn.disabled = false;
        gpsStatus.textContent = 'No se pudo obtener GPS (permiso denegado o sin señal). Pega el enlace de Maps o escribe tu dirección.';
        gpsStatus.className = 'text-[11px] font-mono text-amber-300';
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
}

function buildInmobotWhatsAppText(orderPayload, extraWhatsappLines = []) {
  const branchTag = (orderPayload.branch || 'SOLICITUD').toUpperCase();
  const lines = [
    `🛡️ *SOLICITUD INMOSEC BOT (${branchTag})*`,
    `🆔 *Orden:* ${orderPayload.orderId}`,
    `📌 *Tipo:* ${orderPayload.branch}`,
    `🔧 *Categoría:* ${orderPayload.category}`
  ];
  if (orderPayload.detail) lines.push(`📋 *Detalle:* ${orderPayload.detail}`);
  if (orderPayload.propertyType) lines.push(`🏢 *Propiedad:* ${orderPayload.propertyType}`);
  if (orderPayload.paymentMethod) lines.push(`💳 *Pago preferido:* ${orderPayload.paymentMethod}`);
  if (orderPayload.estimatedUsd !== null && orderPayload.estimatedUsd !== undefined) {
    lines.push(`💰 *Referencia estimada:* $${Number(orderPayload.estimatedUsd).toFixed(2)} USD`);
  }
  if (Array.isArray(extraWhatsappLines) && extraWhatsappLines.length > 0) {
    lines.push('---------------------------------------');
    extraWhatsappLines.forEach(line => lines.push(line));
  }
  lines.push('---------------------------------------');
  lines.push(`👤 *Cliente:* ${orderPayload.client.name}`);
  lines.push(`📱 *Teléfono:* ${orderPayload.client.phone}`);
  lines.push(`🏘️ *Sector:* ${orderPayload.client.sector}`);
  lines.push(`📍 *Dirección:* ${orderPayload.client.address}`);
  lines.push(`🗺️ *Google Maps:* ${orderPayload.client.mapsUrl || 'No adjunto'}`);
  if (orderPayload.client.notes) lines.push(`📝 *Notas:* ${orderPayload.client.notes}`);
  lines.push('---------------------------------------');
  lines.push('✅ *Solicitud generada desde InmoBot Web (Maracaibo / San Francisco).*');
  return lines.join('\n');
}

function submitUnifiedOrder({
  name,
  phone,
  sector,
  address,
  mapsRaw,
  notes = '',
  targetNumber = '584121089607',
  branch = 'Presupuesto',
  category = 'Consulta General',
  detail = '',
  propertyType = '',
  paymentMethod = '',
  estimatedUsd = null,
  extraWhatsappLines = []
}) {
  const cleanName = String(name || '').trim().slice(0, 80);
  const compactPhone = String(phone || '').trim().replace(/[()]/g, '').replace(/\s+/g, ' ');
  const cleanPhone = compactPhone.length > 20 ? compactPhone.replace(/\D/g, '').slice(0, 20) : compactPhone;
  const cleanSector = (String(sector || 'Maracaibo').trim() || 'Maracaibo').slice(0, 100);
  const cleanAddress = String(address || '').trim().slice(0, 240);
  const cleanNotes = String(notes || '').trim().slice(0, 160);
  const safeTarget = ['584121089607', '584246130418'].includes(targetNumber) ? targetNumber : '584121089607';
  const safeBranch = ['Presupuesto', 'Falla', 'Compra'].includes(branch) ? branch : 'Presupuesto';
  const mapsCheck = sanitizeMapsUrl(mapsRaw);

  const errors = [];
  if (cleanName.length < 2) errors.push('Ingresa tu nombre (mínimo 2 letras).');
  if (!validateClientPhone(cleanPhone) || cleanPhone.length < 10) errors.push('Ingresa un teléfono celular válido (10 a 15 dígitos).');
  if (cleanAddress.length < 5) errors.push('Ingresa tu dirección exacta y punto de referencia.');
  if (!mapsCheck.valid) errors.push('El enlace de Google Maps debe iniciar con https:// o http://.');

  if (errors.length > 0) {
    return { ok: false, error: errors[0] };
  }

  const estNum = Number(estimatedUsd);
  const safeEst = (estimatedUsd !== null && estimatedUsd !== undefined && Number.isFinite(estNum) && estNum >= 0 && estNum <= 100000)
    ? estNum
    : null;

  const orderId = generateInmobotOrderId();
  const orderPayload = {
    orderId,
    createdAt: new Date().toISOString(),
    createdAtMs: Date.now(),
    branch: safeBranch,
    category: (String(category || 'Consulta General').trim() || 'Consulta General').slice(0, 100),
    detail: String(detail || '').trim().slice(0, 300),
    propertyType: String(propertyType || '').trim().slice(0, 80),
    paymentMethod: String(paymentMethod || '').trim().slice(0, 80),
    estimatedUsd: safeEst,
    client: {
      name: cleanName,
      phone: cleanPhone,
      sector: cleanSector,
      address: cleanAddress,
      mapsUrl: mapsCheck.url.slice(0, 300),
      notes: cleanNotes
    },
    targetNumber: safeTarget
  };

  dispatchInmobotOrderReport(orderPayload);

  const waText = buildInmobotWhatsAppText(orderPayload, extraWhatsappLines);
  const waUrl = `https://wa.me/${safeTarget}?text=${encodeURIComponent(waText)}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');

  return { ok: true, orderPayload, waUrl };
}

function showInmobotMainMenu() {
  resetInmobotWizardState();
  setInmobotVisualState('idle');
  appendInmobotMessage(
    'bot',
    '¡Hola! Soy **InmoBot** de **INMOSEC C.A.**\nElige una de estas **4 opciones** para atenderte paso a paso (o escribe tu pregunta abajo):',
    [
      {
        label: '💰 Presupuesto',
        sublabel: 'CCTV, Cercos, Portones, Packs',
        style: 'primary',
        onSelect: () => startInmobotBranch('Presupuesto')
      },
      {
        label: '🚨 Falla / Soporte',
        sublabel: 'Urgencias, reparaciones, rescate',
        style: 'danger',
        onSelect: () => startInmobotBranch('Falla')
      },
      {
        label: '🛒 Compra',
        sublabel: 'Packs, catálogo o tu carrito',
        style: 'success',
        onSelect: () => startInmobotBranch('Compra')
      },
      {
        label: '❓ Preguntas (FAQ)',
        sublabel: 'Pagos BCV, luz, garantía, zonas',
        style: 'neutral',
        onSelect: () => startInmobotBranch('FAQ')
      }
    ],
    'grid'
  );
}

function proceedToInmobotClientForm(introText) {
  setInmobotVisualState('replying');
  appendInmobotMessage('bot', introText);
  appendInmobotClientForm();
  setTimeout(() => setInmobotVisualState('idle'), 1400);
}

function openBudgetCategoryOptions(catKey) {
  inmobotWizard.branch = 'Presupuesto';
  if (catKey === 'cctv') {
    inmobotWizard.category = 'Cámaras CCTV';
    appendInmobotMessage('user', '🎥 Cámaras CCTV');
    const p2 = calculateCctvPrice(2, 'fhd', '500gb');
    const p4 = calculateCctvPrice(4, 'colorvu', '500gb');
    const p8 = calculateCctvPrice(8, 'colorvu', '500gb');
    const p16 = calculateCctvPrice(16, 'colorvu', '500gb');
    appendInmobotMessage('bot', '¿Cuántas cámaras y tecnología necesitas aproximadamente?', [
      { label: `2 Cámaras Full HD (~${formatBotPrice(p2)}+)`, onSelect: () => selectBudgetPropertyStep('2 Cámaras Full HD 1080p', p2) },
      { label: `4 Cámaras Full Color 24/7 (~${formatBotPrice(p4)}+)`, onSelect: () => selectBudgetPropertyStep('4 Cámaras Full Color 24/7', p4) },
      { label: `8 Cámaras Full Color 24/7 (~${formatBotPrice(p8)}+)`, onSelect: () => selectBudgetPropertyStep('8 Cámaras Full Color 24/7', p8) },
      { label: `16 Cámaras Corporativo (~${formatBotPrice(p16)}+)`, onSelect: () => selectBudgetPropertyStep('16 Cámaras Corporativo', p16) },
      { label: 'Híbrido con Domo PTZ 360°', onSelect: () => selectBudgetPropertyStep('Kit Híbrido + Domo PTZ 360°', null) },
      { label: 'No estoy seguro (Asesoría en sitio)', onSelect: () => selectBudgetPropertyStep('Requiere evaluación en sitio', null) }
    ], 'list');
    return;
  }
  if (catKey === 'cercos') {
    inmobotWizard.category = 'Cerco Eléctrico Linseg';
    appendInmobotMessage('user', '⚡ Cerco Eléctrico Linseg');
    const fencePresets = [
      { meters: 15, tag: 'Hasta 15 metros' },
      { meters: 30, tag: '30 metros estándar' },
      { meters: 50, tag: '50 metros quinta' },
      { meters: 80, tag: '80 metros o más' }
    ].map(opt => {
      const est = calculateFenceTotal(opt.meters);
      return {
        label: `${opt.tag} (~$${est.toFixed(2)})`,
        onSelect: () => selectDirectDetailAndForm(`${opt.meters} metros lineales`, est)
      };
    });
    fencePresets.push({
      label: 'No sé los metros (Medición Gratis)',
      onSelect: () => selectDirectDetailAndForm('Medición técnica gratuita en sitio', null)
    });
    appendInmobotMessage('bot', '¿Cuál es el metraje aproximado de tu perímetro?', fencePresets, 'list');
    return;
  }
  if (catKey === 'porton') {
    inmobotWizard.category = 'Motor de Portón Eléctrico';
    appendInmobotMessage('user', '🚪 Motor de Portón Eléctrico');
    const gateOpts = [
      ...Object.entries(GATE_DATA.corredizo).map(([, g]) => ({
        label: `${g.title} (${formatBotPrice(g.price)})`,
        onSelect: () => selectDirectDetailAndForm(`${g.title} (Corredizo)`, g.price)
      })),
      ...Object.entries(GATE_DATA.batiente).map(([, g]) => ({
        label: `${g.title} (${formatBotPrice(g.price)})`,
        onSelect: () => selectDirectDetailAndForm(`${g.title} (Batiente)`, g.price)
      }))
    ];
    appendInmobotMessage('bot', '¿Qué tipo y capacidad de portón necesitas automatizar?', gateOpts, 'list');
    return;
  }
  if (catKey === 'alarma') {
    inmobotWizard.category = 'Alarmas y Monitoreo';
    appendInmobotMessage('user', '🔔 Alarma y Monitoreo 24/7');
    const alarmProducts = PRODUCTS.filter(p => p.category === 'alarmas' || p.category === 'monitoreo');
    const alarmOpts = alarmProducts.map(p => ({
      label: `${p.name} (${formatBotPrice(p.price)}${p.category === 'monitoreo' ? '/mes' : ''})`,
      onSelect: () => selectDirectDetailAndForm(p.name, p.price)
    }));
    alarmOpts.splice(1, 0, {
      label: 'Central + Sensores Antimascotas (A medida)',
      onSelect: () => selectDirectDetailAndForm('Kit Alarma + Sensores PIR Antimascotas', null)
    });
    appendInmobotMessage('bot', 'Elige la solución de alarma o monitoreo:', alarmOpts, 'list');
    return;
  }
  if (catKey === 'packs') {
    inmobotWizard.category = 'Pack Todo Incluido';
    appendInmobotMessage('user', '📦 Pack «Todo Incluido»');
    const packOpts = Object.values(PACKS_DATA).map(pack => ({
      label: `${pack.shortName || pack.name} (${formatBotPrice(pack.price)})`,
      onSelect: () => selectDirectDetailAndForm(pack.name, pack.price)
    }));
    appendInmobotMessage('bot', 'Selecciona el Pack llave en mano que te interesa:', packOpts, 'list');
  }
}

function startInmobotBranch(branch) {
  const win = document.getElementById('inmobotWindow');
  if (win && win.classList.contains('hidden')) {
    openInmobot();
  }

  resetInmobotWizardState();
  inmobotWizard.branch = branch;

  if (branch === 'Presupuesto') {
    appendInmobotMessage('user', '💰 Solicitar Presupuesto');
    setInmobotVisualState('replying');
    appendInmobotMessage(
      'bot',
      '¿Qué sistema deseas presupuestar para tu propiedad?',
      [
        { label: '🎥 Cámaras CCTV', onSelect: () => openBudgetCategoryOptions('cctv') },
        { label: '⚡ Cerco Eléctrico Linseg', onSelect: () => openBudgetCategoryOptions('cercos') },
        { label: '🚪 Motor de Portón Eléctrico', onSelect: () => openBudgetCategoryOptions('porton') },
        { label: '🔔 Alarma y Monitoreo 24/7', onSelect: () => openBudgetCategoryOptions('alarma') },
        { label: '📦 Pack «Todo Incluido»', onSelect: () => openBudgetCategoryOptions('packs') }
      ],
      'list'
    );
  } else if (branch === 'Falla') {
    appendInmobotMessage('user', '🚨 Reportar Falla / Soporte');
    setInmobotVisualState('replying');
    appendInmobotMessage(
      'bot',
      'Atendemos fallas técnicas en Maracaibo y San Francisco. ¿Qué equipo presenta el problema?',
      [
        { label: '⚡ Cerco disparado / Sirena no para', style: 'danger', onSelect: () => selectFaultPriority('Cerco Eléctrico disparado / Sirena activa') },
        { label: '🚪 Portón atascado / No abre / Control', style: 'danger', onSelect: () => selectFaultPriority('Motor de Portón trabado o sin respuesta') },
        { label: '🎥 Cámaras sin señal / DVR no graba', style: 'primary', onSelect: () => selectFaultPriority('Cámaras CCTV sin señal / Falla DVR') },
        { label: '🔔 Alarma pitando / Falla de batería', style: 'primary', onSelect: () => selectFaultPriority('Central de Alarma pitando / Batería') },
        { label: '🔧 Mantenimiento preventivo / Otra falla', style: 'neutral', onSelect: () => selectFaultPriority('Mantenimiento o revisión técnica general') }
      ],
      'list'
    );
  } else if (branch === 'Compra') {
    appendInmobotMessage('user', '🛒 Realizar Compra');
    setInmobotVisualState('replying');

    const buyOptions = [];
    if (cart.length > 0) {
      const count = cart.reduce((s, i) => s + i.quantity, 0);
      const total = getCartUsdTotal();
      buyOptions.push({
        label: `🛒 Comprar mi Carrito actual (${count} ítem(s) • $${total.toFixed(2)})`,
        style: 'success',
        onSelect: () => {
          inmobotWizard.category = 'Pedido de Carrito Web';
          const itemsSummary = cart.map(i => `${i.quantity}x ${i.name}`).join(', ');
          selectPaymentMethodStep(itemsSummary, total);
        }
      });
    }

    const monitoringPlans = PRODUCTS.filter(p => p.category === 'monitoreo');
    const catalogEquipment = PRODUCTS.filter(p => p.category !== 'monitoreo');
    const monMin = monitoringPlans.length ? Math.min(...monitoringPlans.map(p => p.price)) : 25;
    const monMax = monitoringPlans.length ? Math.max(...monitoringPlans.map(p => p.price)) : 45;

    buyOptions.push(
      {
        label: `📦 Packs Todo Incluido (${getPacksPriceRangeText()})`,
        style: 'primary',
        onSelect: () => {
          inmobotWizard.category = 'Compra de Pack Todo Incluido';
          appendInmobotMessage('user', '📦 Packs Todo Incluido');
          appendInmobotMessage(
            'bot',
            '¿Cuál pack deseas ordenar?',
            Object.values(PACKS_DATA).map(pack => ({
              label: `${pack.shortName || pack.name} (${formatBotPrice(pack.price)})`,
              onSelect: () => selectPaymentMethodStep(pack.name, pack.price)
            })),
            'list'
          );
        }
      },
      {
        label: `🛠️ Equipos y Kits del Catálogo (${catalogEquipment.length} disponibles)`,
        style: 'primary',
        onSelect: () => {
          inmobotWizard.category = 'Compra de Equipo Individual';
          appendInmobotMessage('user', '🛠️ Equipos y Kits del Catálogo');
          appendInmobotMessage(
            'bot',
            'Elige el equipo o kit que deseas comprar:',
            catalogEquipment.map(p => ({
              label: `${p.name} (${formatBotPrice(p.price)})`,
              onSelect: () => selectPaymentMethodStep(p.name, p.price)
            })),
            'list'
          );
        }
      },
      {
        label: `📡 Contratar Monitoreo 24/7 ($${monMin.toFixed(0)}-$${monMax.toFixed(0)}/mes)`,
        style: 'neutral',
        onSelect: () => {
          inmobotWizard.category = 'Plan de Monitoreo 24/7';
          appendInmobotMessage('user', '📡 Contratar Monitoreo 24/7');
          appendInmobotMessage(
            'bot',
            'Selecciona tu plan de monitoreo:',
            monitoringPlans.map(p => ({
              label: `${p.name} (${formatBotPrice(p.price)}/mes)`,
              onSelect: () => selectPaymentMethodStep(p.name, p.price)
            })),
            'list'
          );
        }
      }
    );

    appendInmobotMessage('bot', '¿Qué producto o servicio deseas comprar?', buyOptions, 'list');
  } else if (branch === 'FAQ') {
    appendInmobotMessage('user', '❓ Preguntas Frecuentes (FAQ)');
    setInmobotVisualState('replying');
    appendInmobotMessage(
      'bot',
      'Elige el tema que quieres consultar (o escribe cualquier duda abajo):',
      [
        { label: '💡 ¿Funciona sin luz / apagones?', onSelect: () => askInmobot('¿Qué pasa si se va la luz?') },
        { label: '💳 Métodos de pago y tasa BCV', onSelect: () => askInmobot('¿Qué métodos de pago y tasa BCV aceptan?') },
        { label: '🎥 Cámaras sin internet / Celular', onSelect: () => askInmobot('¿Puedo ver mis cámaras sin internet o fuera de Venezuela?') },
        { label: '⚡ ¿Cerco es legal y seguro p/ mascotas?', onSelect: () => askInmobot('¿El cerco eléctrico es legal y seguro para mascotas?') },
        { label: '🛡️ Garantía por escrito y RIF', onSelect: () => askInmobot('¿Ofrecen garantía por escrito y cuál es su RIF?') },
        { label: '⏱️ Tiempos e inspección gratuita', onSelect: () => askInmobot('¿Cuánto tiempo toma la instalación y la visita tiene costo?') },
        { label: '📍 Cobertura Maracaibo y San Fco.', onSelect: () => askInmobot('¿En qué zonas de Maracaibo y San Francisco trabajan?') },
        { label: '🔧 ¿Reparan equipos de terceros?', onSelect: () => askInmobot('¿Reparan cercos instalados por otra empresa?') }
      ],
      'list'
    );
  }
}

function selectBudgetPropertyStep(detailText, estPrice) {
  inmobotWizard.detail = detailText;
  inmobotWizard.estimatedUsd = estPrice;
  appendInmobotMessage('user', detailText);
  appendInmobotMessage('bot', '¿Para qué tipo de inmueble es la instalación?', [
    { label: '🏠 Casa / Quinta / Apartamento', onSelect: () => finalizePropertyAndShowForm('Residencial (Casa / Quinta)') },
    { label: '🏪 Comercio / Farmacia / Oficina', onSelect: () => finalizePropertyAndShowForm('Comercial / Oficina') },
    { label: '🏭 Galpón / Condominio / Finca', onSelect: () => finalizePropertyAndShowForm('Industrial / Condominio') }
  ], 'list');
}

function finalizePropertyAndShowForm(propLabel) {
  inmobotWizard.propertyType = propLabel;
  appendInmobotMessage('user', propLabel);
  proceedToInmobotClientForm('Perfecto. Completa tus datos y ubicación (opcional GPS/Maps) para generar tu orden y enviarla por WhatsApp:');
}

function selectDirectDetailAndForm(detailText, estPrice) {
  inmobotWizard.detail = detailText;
  inmobotWizard.estimatedUsd = estPrice;
  appendInmobotMessage('user', detailText);
  proceedToInmobotClientForm('Excelente. Completa tus datos y ubicación para enviarte la solicitud detallada por WhatsApp:');
}

function selectFaultPriority(faultCategory) {
  inmobotWizard.category = faultCategory;
  appendInmobotMessage('user', faultCategory);
  appendInmobotMessage('bot', '¿Cuál es la urgencia y origen del equipo?', [
    { label: '🚨 Emergencia HOY (Equipo Inmosec)', style: 'danger', onSelect: () => selectDirectDetailAndForm('Emergencia HOY • Instalación Inmosec', null) },
    { label: '🚨 Emergencia HOY (Otra empresa)', style: 'danger', onSelect: () => selectDirectDetailAndForm('Emergencia HOY • Instalado por terceros', null) },
    { label: '📅 Revisión programada 24-48h', style: 'primary', onSelect: () => selectDirectDetailAndForm('Revisión técnica programada (24-48h)', null) },
    { label: '🔧 Rescate / Mantenimiento equipo de terceros', style: 'neutral', onSelect: () => selectDirectDetailAndForm('Rescate técnico de instalación de terceros', null) }
  ], 'list');
}

function selectPaymentMethodStep(detailText, estPrice) {
  inmobotWizard.detail = detailText;
  inmobotWizard.estimatedUsd = estPrice;
  appendInmobotMessage('user', detailText);
  appendInmobotMessage('bot', '¿Con qué método prefieres pagar?', [
    { label: 'Zelle', onSelect: () => finalizePaymentAndShowForm('Zelle') },
    { label: 'Pago Móvil (Tasa Oficial BCV)', onSelect: () => finalizePaymentAndShowForm('Pago Móvil (Tasa Oficial BCV)') },
    { label: 'Efectivo USD (Contra entrega)', onSelect: () => finalizePaymentAndShowForm('Efectivo USD (Fin de obra)') },
    { label: 'Binance USDT', onSelect: () => finalizePaymentAndShowForm('Binance USDT') },
    { label: 'Transferencia Banesco / Mercantil', onSelect: () => finalizePaymentAndShowForm('Transferencia Banesco / Mercantil') }
  ], 'list');
}

function finalizePaymentAndShowForm(paymentLabel) {
  inmobotWizard.payment = paymentLabel;
  appendInmobotMessage('user', paymentLabel);
  proceedToInmobotClientForm('¡Listo! Ingresa tus datos, dirección y ubicación en Google Maps para generar tu orden y abrir WhatsApp:');
}

function appendInmobotClientForm() {
  const container = document.getElementById('inmobotMessages');
  if (!container) return;

  const formContext = {
    branch: inmobotWizard.branch || 'Presupuesto',
    category: inmobotWizard.category || 'Consulta General',
    detail: inmobotWizard.detail || '',
    propertyType: inmobotWizard.propertyType || '',
    payment: inmobotWizard.payment || '',
    estimatedUsd: inmobotWizard.estimatedUsd
  };

  const seq = ++inmobotFormSeq;
  const ids = {
    name: `inmobotClientName_${seq}`,
    phone: `inmobotClientPhone_${seq}`,
    sector: `inmobotClientSector_${seq}`,
    address: `inmobotClientAddress_${seq}`,
    maps: `inmobotClientMaps_${seq}`,
    notes: `inmobotClientNotes_${seq}`,
    target: `inmobotWaTarget_${seq}`
  };

  const card = document.createElement('form');
  card.className = 'bg-slate-900/95 border border-cyan-500/45 rounded-2xl p-3.5 space-y-2.5 shadow-lg';
  card.noValidate = true;

  card.innerHTML = `
    <div class="flex items-center justify-between border-b border-slate-800 pb-2">
      <div>
        <span class="text-[10px] font-mono font-bold uppercase text-brand-cyan block">${escapeHtml(inmobotWizard.branch || 'Solicitud')}</span>
        <span class="text-xs font-bold text-white">${escapeHtml(inmobotWizard.category || 'Datos de contacto')}</span>
      </div>
      <span class="text-[10px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 px-2 py-0.5 rounded-full">Paso Final</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
      <div>
        <label for="${ids.name}" class="block text-[11px] text-slate-300 font-semibold mb-1">Nombre completo *</label>
        <input id="${ids.name}" type="text" required maxlength="80" placeholder="Ej. Carlos Mendoza"
          class="w-full bg-slate-950 border border-slate-700 focus:border-brand-cyan text-white text-xs rounded-lg px-2.5 py-2 focus:outline-none">
      </div>
      <div>
        <label for="${ids.phone}" class="block text-[11px] text-slate-300 font-semibold mb-1">Teléfono celular *</label>
        <input id="${ids.phone}" type="tel" required maxlength="20" placeholder="Ej. 0412-1234567"
          class="w-full bg-slate-950 border border-slate-700 focus:border-brand-cyan text-white text-xs rounded-lg px-2.5 py-2 focus:outline-none">
      </div>
    </div>

    <div>
      <label for="${ids.sector}" class="block text-[11px] text-slate-300 font-semibold mb-1">Sector / Zona *</label>
      <select id="${ids.sector}"
        class="w-full bg-slate-950 border border-slate-700 focus:border-brand-cyan text-white text-xs rounded-lg px-2.5 py-2 focus:outline-none">
        <option value="Maracaibo Norte / Este (Bella Vista, La Lago, 5 de Julio)">Mcbo Norte / Bella Vista / La Lago</option>
        <option value="Maracaibo Oeste / Centro (La Limpia, Delicias, C1-C3)">Mcbo Oeste / La Limpia / Delicias</option>
        <option value="San Francisco (La Coromoto, Los Cortijos, Sierra Maestra)">San Francisco / Zona Sur</option>
        <option value="Zona Industrial / Comercial">Zona Industrial / Comercial</option>
        <option value="Otro sector del Edo. Zulia">Otro sector del Edo. Zulia</option>
      </select>
    </div>

    <div>
      <label for="${ids.address}" class="block text-[11px] text-slate-300 font-semibold mb-1">Dirección exacta y punto de referencia *</label>
      <textarea id="${ids.address}" rows="2" required maxlength="240" placeholder="Av./Calle, urb., casa/edificio, punto de referencia..."
        class="w-full bg-slate-950 border border-slate-700 focus:border-brand-cyan text-white text-xs rounded-lg px-2.5 py-1.5 focus:outline-none resize-none"></textarea>
    </div>

    <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-2.5 space-y-2">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] font-semibold text-slate-200">Ubicación Google Maps</span>
        <button type="button" data-gps-btn="1"
          class="px-2.5 py-1 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-brand-cyan text-[11px] font-bold transition-colors cursor-pointer shrink-0">
          📍 Usar mi GPS
        </button>
      </div>
      <div data-gps-status="1" class="hidden text-[11px] font-mono"></div>
      <label for="${ids.maps}" class="sr-only">Enlace de Google Maps</label>
      <input id="${ids.maps}" type="url" maxlength="300" placeholder="Opcional: pega enlace https://maps.google.com/..."
        class="w-full bg-slate-900 border border-slate-700 focus:border-brand-cyan text-white text-xs rounded-lg px-2.5 py-1.5 focus:outline-none">
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
      <div>
        <label for="${ids.notes}" class="block text-[11px] text-slate-400 mb-1">Notas (Opcional)</label>
        <input id="${ids.notes}" type="text" maxlength="160" placeholder="Horario o detalle extra"
          class="w-full bg-slate-950 border border-slate-700 focus:border-brand-cyan text-white text-xs rounded-lg px-2.5 py-2 focus:outline-none">
      </div>
      <div>
        <label for="${ids.target}" class="block text-[11px] text-slate-400 mb-1">Enviar a línea:</label>
        <select id="${ids.target}"
          class="w-full bg-slate-950 border border-slate-700 focus:border-brand-cyan text-white text-xs rounded-lg px-2 py-2 focus:outline-none">
          <option value="584121089607">0412-1089607 (Principal)</option>
          <option value="584246130418">0424-6130418 (Secundaria)</option>
        </select>
      </div>
    </div>

    <div data-form-error="1" class="hidden text-[11px] text-red-400 bg-red-950/60 border border-red-500/40 rounded-lg px-2.5 py-1.5"></div>

    <div class="flex items-center gap-2 pt-1">
      <button type="submit"
        class="flex-1 bg-emerald-500 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer">
        Enviar Solicitud por WhatsApp
      </button>
      <button type="button" data-back-menu="1"
        class="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer">
        Menú
      </button>
    </div>
  `;

  const gpsBtn = card.querySelector('[data-gps-btn="1"]');
  const gpsStatus = card.querySelector('[data-gps-status="1"]');
  const mapsInput = card.querySelector(`#${ids.maps}`);
  const errorBox = card.querySelector('[data-form-error="1"]');
  const backBtn = card.querySelector('[data-back-menu="1"]');

  if (backBtn) {
    backBtn.addEventListener('click', () => showInmobotMainMenu());
  }

  if (gpsBtn && gpsStatus && mapsInput) {
    bindGpsCapture(gpsBtn, gpsStatus, mapsInput, (coords) => {
      inmobotWizard.coords = coords;
    });
  }

  card.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = card.querySelector(`#${ids.name}`);
    const phoneEl = card.querySelector(`#${ids.phone}`);
    const sectorEl = card.querySelector(`#${ids.sector}`);
    const addrEl = card.querySelector(`#${ids.address}`);
    const notesEl = card.querySelector(`#${ids.notes}`);
    const targetEl = card.querySelector(`#${ids.target}`);

    const result = submitUnifiedOrder({
      name: nameEl ? nameEl.value : '',
      phone: phoneEl ? phoneEl.value : '',
      sector: sectorEl ? sectorEl.value : 'Maracaibo',
      address: addrEl ? addrEl.value : '',
      mapsRaw: mapsInput ? mapsInput.value : '',
      notes: notesEl ? notesEl.value : '',
      targetNumber: targetEl ? targetEl.value : '584121089607',
      branch: formContext.branch,
      category: formContext.category,
      detail: formContext.detail,
      propertyType: formContext.propertyType,
      paymentMethod: formContext.payment,
      estimatedUsd: formContext.estimatedUsd
    });

    if (!result.ok) {
      if (errorBox) {
        errorBox.textContent = result.error;
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (errorBox) errorBox.classList.add('hidden');
    const { orderPayload, waUrl } = result;
    if (formContext.branch === 'Compra' && formContext.category === 'Pedido de Carrito Web') {
      lastCartOrderConfirmation = {
        orderId: orderPayload.orderId,
        waUrl
      };
      clearCart(true);
    }
    const submitBtn = card.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = `✓ Orden ${orderPayload.orderId} generada`;
      submitBtn.className = 'flex-1 bg-slate-800 text-emerald-400 border border-emerald-500/40 font-bold text-xs py-2.5 px-3 rounded-xl cursor-default';
    }

    appendInmobotMessage(
      'bot',
      `✅ **Solicitud ${orderPayload.orderId} lista**\n• **Tipo:** ${orderPayload.branch} (${orderPayload.category})\n• **Cliente:** ${orderPayload.client.name} (${orderPayload.client.phone})\n• **Ubicación:** ${orderPayload.client.sector}${orderPayload.client.mapsUrl ? ' • Con pin Google Maps' : ''}\n\nSi WhatsApp no se abrió automáticamente, usa el botón de abajo:`,
      [
        {
          label: '📲 Abrir WhatsApp con mi Solicitud',
          style: 'whatsapp',
          onSelect: () => window.open(waUrl, '_blank', 'noopener,noreferrer')
        },
        {
          label: '🏠 Hacer otra consulta',
          style: 'neutral',
          onSelect: () => showInmobotMainMenu()
        }
      ]
    );
  });

  container.appendChild(card);
  container.scrollTop = container.scrollHeight;
}

function resetInmobotChat() {
  const container = document.getElementById('inmobotMessages');
  if (!container) return;
  container.innerHTML = '';
  inmobotHistory = [];
  inmobotContext = createDefaultInmobotContext();
  showInmobotMainMenu();
}

async function askInmobot(queryText) {
  const clean = String(queryText || '').trim();
  if (!clean) return;

  const win = document.getElementById('inmobotWindow');
  if (win && win.classList.contains('hidden')) {
    openInmobot();
  }

  appendInmobotMessage('user', clean);
  setInmobotVisualState('scanning');

  const reply = await resolveInmobotReply(clean);
  setInmobotVisualState('replying');
  const actions = Array.isArray(reply.actions) ? [...reply.actions] : [];
  if (!actions.some(a => a.label && a.label.includes('Menú'))) {
    actions.push({ label: '🏠 Menú (4 opciones)', style: 'neutral', onSelect: () => showInmobotMainMenu() });
  }
  appendInmobotMessage('bot', reply.answer, actions);
  setTimeout(() => setInmobotVisualState('idle'), 1800);
}

function openInmobot() {
  const win = document.getElementById('inmobotWindow');
  const fab = document.getElementById('inmobotFab');
  const input = document.getElementById('inmobotInput');
  if (!win) return;
  if (inmobotHistory.length === 0) {
    resetInmobotChat();
  }
  win.classList.remove('hidden');
  if (fab) fab.setAttribute('aria-expanded', 'true');
  refreshIcons();
  if (input && window.innerWidth >= 640) {
    input.focus();
  }
}

function closeInmobot() {
  const win = document.getElementById('inmobotWindow');
  const fab = document.getElementById('inmobotFab');
  if (!win) return;
  win.classList.add('hidden');
  if (fab) fab.setAttribute('aria-expanded', 'false');
}

function toggleInmobot() {
  const win = document.getElementById('inmobotWindow');
  if (!win) return;
  if (win.classList.contains('hidden')) {
    openInmobot();
  } else {
    closeInmobot();
  }
}

function setupInmobot() {
  const form = document.getElementById('inmobotForm');
  const input = document.getElementById('inmobotInput');
  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      askInmobot(q);
    });
  }
  resetInmobotChat();
}

// INICIALIZACIÓN
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  hydratePricingInDOM();
  renderProducts();
  updateCartBadge();
  setupFenceCalculator();
  setupCctvPlanner();
  updateGateQuote();
  setupQuoteCenter();
  setupTrabajosLightbox();
  setupCalidadComparator();
  setupCartCheckoutForm();
  setupScrollSpyAndProgress();
  setupScrollRevealAndCounters();
  setupBackToTop();
  setupCarousel();
  setupInmobot();

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const cat = btn.getAttribute('data-category');
      filterCatalog(cat);
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  const cartBtn = document.getElementById('cartBtn');
  if (cartBtn) cartBtn.addEventListener('click', openCart);
  const closeCartBtn = document.getElementById('closeCartBtn');
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  const cartBackdrop = document.getElementById('cartBackdrop');
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
  const sendWhatsAppOrderBtn = document.getElementById('sendWhatsAppOrderBtn');
  if (sendWhatsAppOrderBtn) sendWhatsAppOrderBtn.addEventListener('click', checkoutViaWhatsApp);

  const copyQuoteBtn = document.getElementById('copyQuoteBtn');
  if (copyQuoteBtn) {
    copyQuoteBtn.addEventListener('click', copyQuoteToClipboard);
  }
  const clearCartBtn = document.getElementById('clearCartBtn');
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      clearCart(false);
      showToast('Carrito vaciado.');
    });
  }

  const bcvRateInput = document.getElementById('bcvRateInput');
  if (bcvRateInput) {
    try {
      const savedRate = localStorage.getItem('inmosec_bcv_rate');
      if (savedRate) bcvRateInput.value = savedRate;
    } catch (e) {}
    bcvRateInput.addEventListener('input', () => {
      try {
        localStorage.setItem('inmosec_bcv_rate', bcvRateInput.value);
      } catch (e) {}
      updateCartBcvDisplay();
    });
  }

  refreshIcons();
});
