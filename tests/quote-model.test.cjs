const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../public/quote-model.js');

test('all solutions and operation scales produce consistent ranges', () => {
  for (const product of M.products) for (const scale of Object.keys(M.scales)) {
    const state = {product:product.id, modules:[], scale, deadline:'flexible'};
    const base = M.estimate(state);
    const full = M.estimate({...state, modules:M.modules.map(m=>m.id)});
    assert(base.min > 0 && base.max >= base.min);
    assert(full.min >= base.min && full.max >= base.max);
    assert(M.summary(state).includes(M.scales[scale].label));
  }
});
test('payment service does not charge its core integration twice', () => {
  const state = {product:'payments', modules:[], scale:'small', deadline:'flexible'};
  assert.deepEqual(M.estimate(state), M.estimate({...state, modules:['payments']}));
});
test('unselected solution cannot generate a quote', () => {
  const state = {product:'', modules:[], scale:'small', deadline:'flexible'};
  assert.equal(M.estimate(state), null);
  assert.equal(M.summary(state), '');
});
test('WhatsApp round trip preserves client details and selected requirements', () => {
  const state = {product:'erp', modules:['auth','reports'], scale:'medium', deadline:'soon'};
  const message = M.summary(state, {name:'María & hijos', notes:'SIG + pagos\nDos sucursales'});
  assert.equal(new URL('https://wa.me/526391773234?text='+encodeURIComponent(message)).searchParams.get('text'), message);
  assert(message.includes('Usuarios y permisos'));
  assert(message.includes('antes de IVA'));
  assert(M.advice(state).some(n=>n.includes('áreas')));
  assert(M.advice(state).some(n=>n.includes('viabilidad')));
});
