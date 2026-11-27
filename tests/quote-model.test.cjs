const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../public/quote-model.js');

test('all base and module rate bounds are reduced exactly 30 percent', () => {
  const original = [[1000,1800],[6000,14000],[8000,18000],[5000,12000],[4500,10000],[12000,30000],[3500,9000],[700,1800],[1800,4500],[800,1800],[1000,2500],[1500,3500],[1200,3000],[1500,3500],[900,2000],[1800,4500],[1800,4500],[700,1800],[1200,3000],[1500,4000],[1200,3000]];
  [...M.products, ...M.modules].forEach((item, i) => {
    assert.equal(item.min, Math.round(original[i][0] * 0.7));
    assert.equal(item.max, Math.round(original[i][1] * 0.7));
  });
});

test('suggested price stays in range and rises with difficulty and urgency', () => {
  for (const product of M.products) for (const scale of Object.keys(M.scales)) {
    let previousDifficulty = 0;
    for (const difficulty of Object.keys(M.difficulties)) {
      let previousUrgency = 0;
      for (const deadline of Object.keys(M.deadlines)) {
        const state = {product:product.id, modules:['auth','reports'], scale, difficulty, deadline};
        const e = M.estimate(state);
        assert(e.suggested >= e.min && e.suggested <= e.max);
        assert(e.suggested >= previousUrgency);
        previousUrgency = e.suggested;
      }
      assert(previousUrgency >= previousDifficulty);
      previousDifficulty = previousUrgency;
    }
  }
});

test('mobile approval minimum is preserved even for urgent projects', () => {
  for (const product of ['android','ios']) for (const deadline of Object.keys(M.deadlines)) {
    const state = {product, modules:[], scale:'small', difficulty:'simple', deadline};
    assert(M.summary(state).includes('45 días naturales'));
    assert(M.summary(state).includes('urgencia no reduce'));
    assert(M.summary(state).includes('Precio sugerido'));
  }
});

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
