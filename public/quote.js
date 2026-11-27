(() => {
  const M = window.QuoteModel;
  const $ = id => document.getElementById(id);
  const state = {product:'', modules:[], scale:'small', deadline:'flexible', difficulty:'medium'};
  let step = 0;
  let productFilter = 'all', moduleFilter = 'all';
  const categories = {web:'apps',android:'apps',ios:'apps',crm:'business',erp:'business',commerce:'business',terminal:'payments',payments:'payments',sig:'geo'};
  const normalized = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  function filterOptions() {
    const pQuery = normalized($('productSearch').value);
    const mQuery = normalized($('moduleSearch').value);
    const recommended = M.products.find(p=>p.id===state.product)?.recommended || [];
    let pCount=0,mCount=0;
    document.querySelectorAll('[data-product]').forEach(button=>{
      const p=M.products.find(p=>p.id===button.dataset.product);
      button.hidden=!(productFilter==='all'||categories[p.id]===productFilter)||!normalized(p.name+' '+p.description).includes(pQuery);
      if(!button.hidden)pCount++;
    });
    document.querySelectorAll('.module-card').forEach(card=>{
      const m=M.modules.find(m=>m.id===card.dataset.module);
      const selected=state.modules.includes(m.id)||(state.product==='payments'&&m.id==='payments');
      const matches=moduleFilter==='all'||(moduleFilter==='recommended'&&recommended.includes(m.id))||(moduleFilter==='selected'&&selected);
      card.hidden=!matches||!normalized(m.name+' '+m.description).includes(mQuery);
      if(!card.hidden)mCount++;
    });
    $('productResults').textContent=`${pCount} soluciones${state.product ? ' · Elegida: '+M.products.find(p=>p.id===state.product).name : ''}`;
    $('moduleResults').textContent=`${mCount} funciones · ${state.modules.length} agregadas`;
    $('productEmpty').hidden=pCount>0;$('moduleEmpty').hidden=mCount>0;
    document.querySelectorAll('[data-product-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.productFilter===productFilter)));
    document.querySelectorAll('[data-module-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.moduleFilter===moduleFilter)));
  }
  const details = () => ({name:$('quoteName').value.trim(), company:$('quoteCompany').value.trim(), email:$('quoteEmail').value.trim(), notes:$('quoteNotes').value.trim()});
  const announce = text => { $('quoteStatus').textContent = text; };
  const range = p => `${M.money(p.min)} – ${M.money(p.max)}`;
  function chooseProduct(id) {
    if (!M.products.some(p=>p.id === id)) return;
    state.product = id;
    state.modules = state.modules.filter(key => !(id === 'payments' && key === 'payments'));
    render();
    announce('Solución seleccionada. Continúa para elegir sus funciones.');
  }
  M.products.forEach(p => {
    const card = document.createElement('article');
    card.className = 'catalog-card';
    card.innerHTML = `<h4>${p.name}</h4><p>${p.description}</p><strong>${range(p)} <small>MXN</small></strong><span>Alcance base · antes de IVA</span>${['android','ios'].includes(p.id) ? `<p class="catalog-note">${M.mobileApproval}</p>` : ''}<a class="service-link" href="#cotizador">Personalizar cotización</a>`;
    card.querySelector('a').addEventListener('click', () => {chooseProduct(p.id);go(1, false);});
    $('productCatalog').append(card);
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'quote-option'; button.dataset.product = p.id;
    button.innerHTML = `<strong>${p.name}</strong><span>${p.description}</span><small>Base ${range(p)} MXN</small>`;
    button.addEventListener('click', () => chooseProduct(p.id));
    $('quoteProducts').append(button);
  });
  M.modules.forEach(m => {
    const card = document.createElement('article');
    card.className = 'module-card'; card.draggable = true; card.dataset.module = m.id;
    card.innerHTML = `<span class="module-grip" aria-hidden="true">⠿</span><h4>${m.name}</h4><p>${m.description}</p><small>+ ${range(m)} MXN</small><button type="button" class="btn btn-ghost btn-sm">Agregar</button>`;
    card.addEventListener('dragstart', e => {e.dataTransfer.setData('text/plain',m.id); e.dataTransfer.effectAllowed = 'copy';});
    card.querySelector('button').addEventListener('click', () => {
      if(state.modules.includes(m.id)){state.modules=state.modules.filter(id=>id!==m.id);render();announce('Función eliminada del proyecto.');}
      else add(m.id);
    });
    $('moduleCatalog').append(card);
  });
  function add(id) {
    if (!state.product) {announce('Primero selecciona una solución.');go(0);return;}
    if (!M.modules.some(m=>m.id === id) || state.modules.includes(id) || (state.product === 'payments' && id === 'payments')) return;
    state.modules.push(id);render();announce('Módulo agregado. Estimación actualizada.');
  }
  const drop = $('quoteDrop');
  drop.addEventListener('dragover', e => {e.preventDefault(); e.dataTransfer.dropEffect = 'copy';drop.classList.add('drag-over');});
  drop.addEventListener('dragleave', () => drop.classList.remove('drag-over'));
  drop.addEventListener('drop', e => {e.preventDefault();drop.classList.remove('drag-over');add(e.dataTransfer.getData('text/plain'));});
  function render() {
    const e = M.estimate(state);
    document.querySelectorAll('[data-product]').forEach(b=> b.setAttribute('aria-pressed', String(b.dataset.product === state.product)));
    document.querySelectorAll('.module-card').forEach(card => {
      const included = state.product === 'payments' && card.dataset.module === 'payments';
      const selected = state.modules.includes(card.dataset.module);
      card.classList.toggle('selected', selected || included);
      card.draggable = !selected && !included;
      const b = card.querySelector('button');b.disabled = included;
      b.textContent = included ? 'Incluido en la base' : selected ? 'Quitar' : 'Agregar';
      b.setAttribute('aria-label', `${b.textContent}: ${M.modules.find(m=>m.id === card.dataset.module).name}`);
    });
    $('boardTitle').textContent = e ? e.product.name : 'Selecciona una solución';
    $('quoteBase').textContent = e ? `Alcance base: ${range(e.product)} MXN` : 'Elige tu punto de partida y después añade funciones.';
    $('quoteTotal').textContent = e ? range(e) : 'Por definir';
    $('quoteSuggested').textContent = e ? M.money(e.suggested) + ' MXN' : 'Por definir';
    $('quoteApproval').hidden = !['android','ios'].includes(state.product);
    $('quoteApproval').textContent = M.mobileApproval;
    $('quoteMobileNote').hidden=!['android','ios'].includes(state.product);
    $('quoteMobileNote').textContent='Android e iOS: mínimo 45 días naturales para gestión y aprobación en tiendas, adicionales al desarrollo.';
    $('dropHint').textContent = state.modules.length ? 'Tus módulos seleccionados' : 'Suelta aquí tus módulos o agrégalos con un clic';
    $('selectedModules').replaceChildren();
    (e?.selected || []).forEach(m => {
      const li = document.createElement('li');
      const label = document.createElement('span');label.textContent = m.name;
      const button = document.createElement('button');button.type = 'button';button.textContent = 'Quitar';button.setAttribute('aria-label', `Quitar ${m.name}`);
      button.addEventListener('click', () => {
        const idx = state.modules.indexOf(m.id);state.modules.splice(idx,1);render();announce(`${m.name}: módulo eliminado.`);
        const remaining = $('selectedModules').querySelectorAll('button');
        (remaining[Math.min(idx,remaining.length-1)] || $('quoteNext')).focus();
      });
      li.append(label,button);$('selectedModules').append(li);
    });
    $('moduleRecommendation').textContent = e ? `Sugeridos para ${e.product.name}: ${e.product.recommended.map(id=>M.modules.find(m=>m.id===id).name).join(', ') || 'podemos iniciar con el alcance base'}.` : '';
    $('quoteAdvice').replaceChildren();
    M.advice(state).forEach(note => {const p=document.createElement('p');p.textContent=note;$('quoteAdvice').append(p);});
    $('quoteSummary').value = M.summary(state, details());
    $('quoteSend').href = `https://wa.me/526391773234?text=${encodeURIComponent($('quoteSummary').value)}`;
    $('quoteNext').disabled = !state.product;
    $('quoteDockLabel').textContent=e ? `${e.product.name} · ${e.selected.length} módulos` : 'Tu proyecto · sin selección';
    $('quoteDockPrice').textContent=e ? M.money(e.suggested)+' MXN' : 'Elige una solución';
    $('openQuoteReview').disabled=!e;
    $('reviewProduct').textContent=e?.product.name || 'Selecciona una solución';
    $('reviewPrice').textContent=e ? M.money(e.suggested) : 'Por definir';
    $('reviewRange').textContent=e ? `Rango: ${range(e)} MXN · antes de IVA` : '';
    $('reviewScope').textContent=`${M.scales[state.scale].label} · ${M.deadlines[state.deadline]}`;
    $('reviewApproval').hidden=!['android','ios'].includes(state.product);
    $('reviewApproval').textContent=M.mobileApproval;
    $('reviewModules').replaceChildren();
    (e?.selected || []).forEach(m=>{
      const li=document.createElement('li');const name=document.createElement('span');name.textContent=m.name;
      const remove=document.createElement('button');remove.type='button';remove.textContent='Quitar';remove.setAttribute('aria-label',`Quitar ${m.name} del resumen`);
      remove.addEventListener('click',()=>{state.modules=state.modules.filter(id=>id!==m.id);render();$('closeQuoteReview').focus();announce('Función eliminada del proyecto.');});
      li.append(name,remove);$('reviewModules').append(li);
    });
    if(!e?.selected.length){const li=document.createElement('li');li.textContent='Alcance base, sin módulos adicionales.';$('reviewModules').append(li);}
    filterOptions();
  }
  function go(next, focus = true) {
    if (next > 0 && !state.product) {announce('Selecciona una solución para continuar.');return;}
    step = Math.max(0,Math.min(3,next));
    document.querySelectorAll('[data-panel]').forEach(p => {p.hidden = Number(p.dataset.panel) !== step;});
    document.querySelectorAll('[data-step]').forEach(b => {if(Number(b.dataset.step) === step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    $('quoteBack').hidden = step === 0;
    $('quoteNext').hidden = step === 3;
    $('quoteProgress').textContent = `Paso ${step + 1} de 4`;
    render();
    if(focus) document.querySelector(`[data-panel="${step}"] h3`).focus();
  }
  $('quoteNext').addEventListener('click', ()=>go(step+1));
  $('quoteBack').addEventListener('click', ()=>go(step-1));
  document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.step))));
  document.querySelectorAll('[data-quote-product]').forEach(a=>a.addEventListener('click',()=>{chooseProduct(a.dataset.quoteProduct);go(1,false);}));
  $('recommendModules').addEventListener('click',()=>{const p=M.products.find(p=>p.id===state.product);p?.recommended.forEach(add);announce(p?.recommended.length ? 'Módulos recomendados agregados. Puedes ajustar la selección.' : 'Esta solución puede iniciar con su alcance base.');});
  ['quoteScale','quoteDeadline','quoteDifficulty'].forEach((id,i)=>$(id).addEventListener('change',()=>{state[['scale','deadline','difficulty'][i]]=$(id).value;render();announce('Alcance actualizado.');}));
  ['quoteName','quoteCompany','quoteEmail','quoteNotes'].forEach(id=>$(id).addEventListener('input',render));
  $('quoteSend').addEventListener('click',e=>{if(!$('quoteEmail').reportValidity())e.preventDefault();});
  $('quoteReset').addEventListener('click',()=>{
    Object.assign(state,{product:'',modules:[],scale:'small',deadline:'flexible',difficulty:'medium'});
    ['quoteName','quoteCompany','quoteEmail','quoteNotes'].forEach(id=>$(id).value='');
    $('quoteDifficulty').value='medium';$('quoteScale').value='small';$('quoteDeadline').value='flexible';go(0);announce('Cotización reiniciada.');
    productFilter='all';moduleFilter='all';$('productSearch').value='';$('moduleSearch').value='';filterOptions();
  });
  ['productSearch','moduleSearch'].forEach(id=>$(id).addEventListener('input',filterOptions));
  document.querySelectorAll('[data-product-filter]').forEach(b=>b.addEventListener('click',()=>{productFilter=b.dataset.productFilter;filterOptions();}));
  document.querySelectorAll('[data-module-filter]').forEach(b=>b.addEventListener('click',()=>{moduleFilter=b.dataset.moduleFilter;filterOptions();}));
  $('clearProductFilters').addEventListener('click',()=>{productFilter='all';$('productSearch').value='';filterOptions();$('productSearch').focus();});
  $('clearModuleFilters').addEventListener('click',()=>{moduleFilter='all';$('moduleSearch').value='';filterOptions();$('moduleSearch').focus();});
  $('openQuoteReview').addEventListener('click',()=>$('quoteReview').showModal());
  $('closeQuoteReview').addEventListener('click',()=>$('quoteReview').close());
  $('reviewProposal').addEventListener('click',()=>{$('quoteReview').close();go(3);});
  const phone=matchMedia('(max-width:699px)');
  let quoteVisible=false;
  function dockVisibility(){const visible=phone.matches&&quoteVisible;$('quoteMobileDock').hidden=!visible;document.body.classList.toggle('quote-dock-visible',visible);if(!phone.matches&&$('quoteReview').open)$('quoteReview').close();}
  new IntersectionObserver(entries=>{quoteVisible=entries[0].isIntersecting;dockVisibility();},{rootMargin:'-90px 0px -100px 0px',threshold:0}).observe($('quoteApp'));
  phone.addEventListener('change',dockVisibility);
  $('quoteApp').hidden = false;
  go(0,false);
})();
