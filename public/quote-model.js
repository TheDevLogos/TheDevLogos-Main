/* Referencias comerciales editables en MXN. No son una oferta vinculante. */
(function (root) {
  const products = [
    ['web', 'Aplicación web / PWA', 'Tu operación disponible desde cualquier navegador.', 700, 1260, ['auth']],
    ['android', 'App Android', 'Una experiencia móvil para clientes y equipos.', 4200, 9800, ['auth', 'push']],
    ['ios', 'App iOS', 'Producto móvil diseñado para iPhone y iPad.', 5600, 12600, ['auth', 'push']],
    ['sig', 'Sistema de Información Geográfica', 'Capas, mapas y datos para entender tu territorio.', 3500, 8400, ['maps', 'reports']],
    ['crm', 'CRM a medida', 'De prospecto a cliente, con seguimiento en cada etapa.', 3150, 7000, ['auth', 'clients', 'reports']],
    ['erp', 'ERP integral', 'Conecta compras, ventas, inventarios y áreas de tu empresa.', 8400, 21000, ['auth', 'clients', 'inventory', 'purchases', 'reports']],
    ['commerce', 'Sistema para comercios', 'Catálogo, ventas, existencias y control de caja.', 2450, 6300, ['inventory', 'sales']],
    ['terminal', 'Configuración de terminal TPV', 'Puesta en marcha, vinculación y capacitación de uso.', 490, 1260, []],
    ['payments', 'Pasarela de pagos en línea', 'Integra cobros y confirmación de pagos en tu sitio o app.', 1260, 3150, []]
  ].map(([id, name, description, min, max, recommended]) => ({id, name, description, min, max, recommended}));
  const modules = [
    ['auth', 'Usuarios y permisos', 'Acceso seguro y perfiles de usuario.', 560, 1260],
    ['clients', 'Clientes y seguimiento', 'Expedientes, oportunidades y tareas.', 700, 1750],
    ['inventory', 'Inventario', 'Productos, existencias y movimientos.', 1050, 2450],
    ['sales', 'Ventas y caja', 'Tickets, cortes y registro de ventas.', 840, 2100],
    ['purchases', 'Compras y proveedores', 'Órdenes, recepción y proveedores.', 1050, 2450],
    ['reports', 'Reportes y dashboard', 'Indicadores, filtros y exportaciones.', 630, 1400],
    ['maps', 'Mapas y capas SIG', 'Ubicaciones, capas y consulta territorial.', 1260, 3150],
    ['payments', 'Cobros en línea', 'Una pasarela y confirmaciones de pago.', 1260, 3150],
    ['push', 'Notificaciones', 'Avisos para usuarios y administradores.', 490, 1260],
    ['booking', 'Agenda y reservaciones', 'Disponibilidad, citas y seguimiento.', 840, 2100],
    ['api', 'Integración con otro sistema', 'Conexión con una API existente.', 1050, 2800],
    ['migration', 'Migración de datos', 'Importación y organización de datos existentes.', 840, 2100]
  ].map(([id, name, description, min, max]) => ({id, name, description, min, max}));
  const scales = {small: {label:'Un equipo / una sucursal', factor:1}, medium:{label:'Varias áreas / 2 a 5 sucursales', factor:1.3}, large:{label:'Operación de mayor escala', factor:1.7}};
  const deadlines = {flexible:'Flexible / por etapas', quarter:'En los próximos 3 meses', soon:'Lo antes posible'};
  const difficulties = {simple:{label:'Sencilla · procesos estándar', weight:0}, medium:{label:'Intermedia · flujos personalizados', weight:0.5}, complex:{label:'Alta · reglas e integraciones avanzadas', weight:1}};
  const urgency = {flexible:0, quarter:0.5, soon:1};
  const mobileApproval = 'Para proyectos Android e iOS reservamos un mínimo de 45 días naturales para gestión y aprobación en tiendas, adicionales al desarrollo. La aprobación depende de la revisión de cada tienda; la urgencia no reduce este periodo.';
  const money = n => new Intl.NumberFormat('es-MX', {style:'currency', currency:'MXN', maximumFractionDigits:0}).format(n);
  function estimate(state) {
    const product = products.find(p => p.id === state.product);
    if (!product) return null;
    // Cobros ya forman parte del servicio de pasarela; evita cobrarlos dos veces.
    const selected = modules.filter(m => state.modules.includes(m.id) && !(product.id === 'payments' && m.id === 'payments'));
    const factor = (scales[state.scale] || scales.small).factor;
    const min = Math.round((product.min + selected.reduce((n,m) => n + m.min, 0)) * factor);
    const max = Math.round((product.max + selected.reduce((n,m) => n + m.max, 0)) * factor);
    const difficulty = difficulties[state.difficulty] || difficulties.medium;
    const position = 0.15 + 0.5 * difficulty.weight + 0.3 * (urgency[state.deadline] ?? 0);
    const suggested = Math.round(min + (max - min) * position);
    return {product, selected, min, max, suggested};
  }
  function advice(state) {
    const notes = [];
    if (state.product === 'terminal') notes.push('Confirma marca, modelo, conectividad y proveedor de tu terminal para validar compatibilidad.');
    if (state.product === 'payments' || state.modules.includes('payments')) notes.push('Necesitarás una cuenta de comercio aprobada por la pasarela; sus comisiones se pagan por separado.');
    if (['android','ios'].includes(state.product)) notes.push(mobileApproval + ' Se requiere tu cuenta de desarrollador; las cuotas de tienda no están incluidas.');
    if (state.product === 'erp') notes.push('Recomendamos una implementación por áreas, empezando por los procesos de mayor impacto.');
    if (state.modules.includes('maps')) notes.push('Define tus fuentes de datos, capas y cobertura; las licencias de cartografía se revisan por separado.');
    if (state.deadline === 'soon') notes.push('Priorizaremos una primera versión; la viabilidad del plazo se confirma al revisar el alcance. El precio sugerido considera la urgencia dentro del rango mostrado.');
    if (!notes.length) notes.push('Comienza con las funciones esenciales y amplía el proyecto conforme crezca tu operación.');
    return notes;
  }
  function summary(state, details = {}) {
    const e = estimate(state);
    if (!e) return '';
    return ['Hola The Dev Logos, me gustaría cotizar este proyecto.', details.name && `Nombre: ${details.name}`, details.company && `Empresa: ${details.company}`, details.email && `Correo: ${details.email}`, `Solución: ${e.product.name}`, `Módulos: ${e.selected.map(m=>m.name).join(', ') || 'Alcance base'}`, `Escala: ${scales[state.scale].label}`, `Dificultad: ${(difficulties[state.difficulty] || difficulties.medium).label}`, `Plazo deseado: ${deadlines[state.deadline]}`, `Estimación orientativa: ${money(e.min)} a ${money(e.max)} MXN, antes de IVA.`, `Precio sugerido según dificultad y urgencia: ${money(e.suggested)} MXN, antes de IVA.`, details.notes && `Necesidades: ${details.notes}`, 'Sujeto a diagnóstico y propuesta formal. No incluye hardware, hosting, dominios, licencias, cuotas de tiendas, comisiones de pasarela ni servicios de terceros.', ...advice(state)].filter(Boolean).join('\n');
  }
  root.QuoteModel = {products, modules, scales, deadlines, difficulties, mobileApproval, money, estimate, advice, summary};
  if (typeof module !== 'undefined') module.exports = root.QuoteModel;
})(typeof window !== 'undefined' ? window : globalThis);
