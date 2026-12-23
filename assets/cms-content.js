/* IV Simposio 2027 - contenido administrable */
(function () {
  const script = document.currentScript;
  const url = script && script.dataset.content;
  if (!url) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
  function markdown(md) {
    const lines = String(md || '').replace(/\r/g,'').split('\n');
    let out = [], list = false, para = [];
    const flush = () => { if (para.length) { out.push('<p>'+para.map(esc).join(' ')+'</p>'); para=[]; } };
    const closeList = () => { if (list) { out.push('</ul>'); list=false; } };
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { flush(); closeList(); continue; }
      const h = line.match(/^(#{1,4})\s+(.*)$/);
      if (h) { flush(); closeList(); const n=h[1].length; out.push('<h'+n+'>'+esc(h[2])+'</h'+n+'>'); continue; }
      if (/^-\s+/.test(line)) { flush(); if (!list) {out.push('<ul>');list=true;} out.push('<li>'+esc(line.slice(2))+'</li>'); continue; }
      closeList(); para.push(line);
    }
    flush(); closeList(); return out.join('\n');
  }
  fetch(url, {cache:'no-store'}).then(r => { if (!r.ok) throw new Error('No se pudo leer el contenido'); return r.json(); }).then(data => {
    const target = document.querySelector('[data-cms-content]');
    if (!target || !data.contenido_completo) return;
    target.innerHTML = data.contenido_completo;
    target.dataset.cmsLoaded = 'true';
    target.classList.add('cms-rendered-content');
    if (Array.isArray(data.ejes) && data.ejes.length) {
      const grid = document.createElement('div'); grid.className='ejes-grid';
      data.ejes.forEach((e,i) => { const card=document.createElement('article'); card.className='eje-card'; card.innerHTML='<span class="eje-numero">'+String(i+1).padStart(2,'0')+'</span><h3>'+esc(e.titulo||e.nombre||'')+'</h3><p>'+esc(e.descripcion||'')+'</p>'; grid.appendChild(card); });
      target.appendChild(grid);
    }
    if (Array.isArray(data.hitos) && data.hitos.length) {
      const list = document.createElement('div'); list.className='cms-hitos';
      data.hitos.forEach((h,i) => { const item=document.createElement('article'); item.className='cms-hito'; item.innerHTML='<span class="eje-numero">'+String(i+1).padStart(2,'0')+'</span><p>'+esc(h.detalle||h.actividad||'')+'</p>'; list.appendChild(item); });
      target.appendChild(list);
    }
  }).catch(err => console.warn('CMS: se conserva el contenido HTML original.', err));
})();
