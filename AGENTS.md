# INMOSEC C.A. — Web Pública e InmoBot (`inmosec_web`)

## Arquitectura y Contexto
- Sitio estático (`index.html`, `app.js`, `assets/`) desplegado en GitHub Pages (`https://jvelazco1.github.io/inmosec/`, repo `jvelazco1/inmosec`, rama `main`).
- Incluye el asistente flotante **InmoBot** (flujo de 4 ramas: `Presupuesto`, `Falla`, `Compra`, `FAQ`, captura GPS/Google Maps) conectado vía REST `createDocument` al proyecto Firebase `inmosec-bot-reportes` (panel en `../app_inmosec_reportes_bot`).

## Invariantes Técnicos y Hallazgos Verificados
- **Contrato Firestore REST (`buildFirestoreFieldsFromOrder`):** Enviar exactamente los campos validados por `../app_inmosec_reportes_bot/firestore.rules` (sin propiedades extra como `coords` dentro de `client`). Mantener `dispatchInmobotOrderReport` con `keepalive: true` y ejecutar `window.open(..., '_blank', 'noopener,noreferrer')` de forma síncrona al enviar el formulario para no activar bloqueadores de popups.
- **Carrito y almacenamiento:** Toda función que modifique `cart` (`addToCart`, `addPackToCart`, `addCurrentCctvKitToCart`, `addCurrentGateToCart`) debe persistir con `saveCart()`. Proteger `localStorage` y `JSON.parse` con `try/catch` y validar esquemas al cargar.
- **Resiliencia UI/CSS (Tailwind v3 CDN + Extensiones):**
  - No usar clases fuera del CDN base (`bg-radial-at-*`, `animate-in`, `fade-in`, `zoom-in`).
  - Combinar siempre degradados con color sólido de respaldo (ej. `bg-brand-cyan bg-gradient-to-r ...`) para sobrevivir a extensiones como Dark Reader.
  - Declarar `scrollbar-width: thin; scrollbar-color: #334155 #0a101d;` en `.custom-scrollbar`.
  - Verificar ausencia de desbordamiento horizontal a `375px` en el `<header>` móvil y mantener `pinnedPairIdx` en `#calidad` para evitar conflicto `mouseenter`/`click`.
- **Despliegue:** Al modificar `app.js`, incrementar el query string `?v=X.Y` en `index.html` para invalidar caché en GitHub Pages y validar con `node --check app.js`.
