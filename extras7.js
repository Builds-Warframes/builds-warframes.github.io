/* Builds Warframes — aba PLANETAS, mapa com planetas no lugar certo, logo volta ao início */
(function () {
  const P = window.PLANETAS || [];
  const CUT = { Mercury: 1, Venus: 1, Earth: 1, Lua: 1, Mars: 1, Phobos: 1, Deimos: 1, Ceres: 1, Jupiter: 1, Europa: 1, Saturn: 1, Uranus: 1, Neptune: 1, Pluto: 1, Sedna: 1, Eris: 1, Void: 1, Zariman: 1 };
  const imgPl = p => CUT[p.en.replace(' ', '')] || CUT[p.img] ? `img/mapa/${p.img}Cutout.png` : 'img/mapa/VoidCutout.png';
  const css = document.createElement('style');
  css.textContent = `
  #planetas{background:radial-gradient(ellipse at 50% 30%,#10233a 0%,#03060c 70%)}
  #planetas .grade{height:calc(100vh - 190px)}
  .gp{position:relative;height:250px;border:1px solid var(--line);overflow:hidden;cursor:pointer;background:radial-gradient(circle at 50% 45%,rgba(95,230,255,.18),#05080f 70%);transition:.25s}
  .gp:hover{border-color:var(--cy);box-shadow:0 0 22px rgba(95,230,255,.45);transform:translateY(-3px)}
  .gp img{position:absolute;left:50%;top:10%;height:62%;transform:translateX(-50%);object-fit:contain;filter:drop-shadow(0 0 18px rgba(95,230,255,.4));transition:transform .5s}
  .gp:hover img{transform:translateX(-50%) scale(1.08) rotate(4deg)}
  .gp .nm{position:absolute;left:0;right:0;bottom:0;padding:10px;text-align:center;background:linear-gradient(0deg,rgba(2,5,10,.95),transparent)}
  .gp .nm small{display:block;font-size:12px;color:var(--gold);margin-top:3px}
  .missao{padding:14px;margin-bottom:12px}
  .missao h4{display:flex;justify-content:space-between;align-items:center}
  .missao h4 span{font-size:12px;color:var(--gold);letter-spacing:.1em}
  .grupo-r{margin-top:8px}.grupo-r b{display:block;font-size:12px;letter-spacing:.18em;color:var(--cy);margin:8px 0 4px;text-transform:uppercase}
  .ritem{display:inline-flex;align-items:center;gap:6px;margin:3px 6px 3px 0;padding:5px 9px;border:1px solid var(--line);background:rgba(0,0,0,.35);font-size:13px;cursor:pointer}
  .ritem:hover{border-color:var(--cy)}.ritem i{font-style:normal;color:var(--dim);font-size:11px}
  .ritem.mod{border-color:rgba(226,189,110,.45);color:#f3e4c0}.ritem.reliquia{border-color:rgba(255,210,122,.5);color:#ffd98a}.ritem.recurso{border-color:rgba(125,255,176,.4);color:#c8ffd9}
  .rec-pl{display:inline-block;margin:4px 6px 4px 0;padding:8px 12px;border:1px solid rgba(125,255,176,.45);background:rgba(20,60,40,.35);color:#c8ffd9;font-size:14px}
  .marca{cursor:pointer}`;
  document.head.appendChild(css);

  /* tela Planetas */
  document.querySelector('#guias').insertAdjacentHTML('beforebegin', `<section class="tela" id="planetas"><div class="topo">${TOPO}</div>
    <div class="busca-wf"><input id="buscaPl" placeholder="Digite o planeta (ex.: ter, mar, plu…)" autocomplete="off"><div class="sugest" id="sugestPl"></div></div>
    <div class="grade" id="gradePl"></div></section>`);
  const tp = document.querySelector('#planetas .topo');
  tp.querySelectorAll('.voltar').forEach(b => { b.removeAttribute('onclick'); b.innerHTML = '← VOLTAR'; b.addEventListener('click', e => { e.preventDefault(); voltar(); }); });
  const desenhaPl = (q = '') => {
    const l = P.filter(p => !q || Math.max(parecido(p.en, q), parecido(p.pt, q)) > 0);
    document.getElementById('gradePl').innerHTML = l.map(p => `<div class="gp" onclick="abrirPlanetaInfo('${p.en}')"><img loading="lazy" src="${imgPl(p)}" alt=""><div class="nm"><div class="nome-luz">${p.pt.toUpperCase()}</div><small>${p.missoes.length} missões · ${p.recursos.length} recursos</small></div></div>`).join('');
  };
  P.forEach(p => { p.img_ = imgPl(p); });
  ligarBusca(document.getElementById('buscaPl'), document.getElementById('sugestPl'), () => P.map(p => ({ en: p.en, pt: p.pt, img: p.img_ })), x => abrirPlanetaInfo(x.en), q => desenhaPl(q));
  desenhaPl();

  window.abrirPlanetaInfo = en => {
    const p = P.find(x => x.en === en); if (!p) return;
    const nomeK = { mod: 'Mods', reliquia: 'Relíquias', recurso: 'Recursos', outro: 'Outros itens' };
    const item = r => `<span class="ritem ${r.k}" onclick="${r.k === 'mod' ? `pop(event,'${esc(r.n)}')` : `window.open('${MK(r.n)}','_blank')`}">${r.n}${r.rot ? ` <i>rot. ${r.rot}</i>` : ''}${r.c ? ` <i>${r.c}%</i>` : ''}</span>`;
    const missoes = p.missoes.map(m => {
      const grupos = ['mod', 'reliquia', 'recurso', 'outro'].map(k => { const l = m.r.filter(r => r.k === k); return l.length ? `<div class="grupo-r"><b>${nomeK[k]}</b>${l.map(item).join('')}</div>` : ''; }).join('');
      return `<div class="cartao hud missao"><h4>${m.no}<span>${m.tipo}</span></h4>${grupos}</div>`;
    }).join('');
    const mods = [...new Set(p.missoes.flatMap(m => m.r.filter(r => r.k === 'mod').map(r => r.n)))].sort();
    const recursos = `<div class="cartao hud"><h4>Recursos que caem em ${p.pt}</h4>${p.recursos.length ? p.recursos.map(r => `<span class="rec-pl">${r.pt}${r.pt !== r.en ? ` <i style="color:#8396a8;font-style:normal">(${r.en})</i>` : ''}</span>`).join('') : '<p>Sem lista de recursos para este lugar.</p>'}</div>
      <div class="cartao hud"><h4>Todos os mods deste planeta (${mods.length})</h4><div class="mods cartas">${mods.map(n => m(n)).join('')}</div></div>`;
    textoFala = `${p.pt}. ${p.missoes.length} missões. Recursos: ${p.recursos.map(r => r.pt).join(', ')}.`;
    abrirDet(p.pt, `${p.missoes.length} missões · ${p.recursos.length} recursos`, imgPl(p), [['Recursos e mods', recursos], ['Missões e recompensas', missoes]]);
  };

  /* botão no menu do topo e cartão na tela principal */
  document.querySelectorAll('.topo nav').forEach(n => { if (!n.querySelector('[data-t="planetas"]')) { const b = document.createElement('button'); b.dataset.t = 'planetas'; b.textContent = 'Planetas'; b.onclick = () => ir('planetas'); const mapa = n.querySelector('[data-t="mapa"]'); mapa ? mapa.insertAdjacentElement('beforebegin', b) : n.appendChild(b); } });
  const op = document.querySelector('#capa .opcoes');
  if (op && !op.querySelector('[data-pl]')) {
    op.insertAdjacentHTML('beforeend', `<button class="op" data-pl="1" onclick="ir('planetas')" style="--c:#7fd9ff"><div class="arte" style="background-image:url(img/mapa/mapa_estelar.jpg)"></div><img class="fg" src="img/mapa/EarthCutout.png" alt=""><div class="rot"><b>Planetas</b><small>Missões · Recursos · Mods</small></div></button>`);
  }

  /* logo BUILDS WARFRAMES: volta para o início */
  document.querySelectorAll('.topo .marca').forEach(mk => { mk.title = 'Voltar ao início'; mk.addEventListener('click', () => { fecharDet(); if (document.getElementById('criar')) document.getElementById('criar').classList.remove('on'); ir('capa'); const c = document.getElementById('capa'); if (c) c.scrollTo({ top: 0, behavior: 'smooth' }); }); });

  /* MAPA: planetas no lugar exato da imagem (calcula o recorte "cover" da imagem 1920x1080) */
  const XY = { 'Mercúrio': [832, 650], 'Vênus': [1056, 743], 'Terra': [1243, 540], 'Lua': [1340, 538], 'Marte': [1185, 340], 'Deimos': [1045, 383],
    'Ceres': [755, 283], 'Júpiter': [530, 533], 'Europa': [363, 538], 'Saturno': [657, 835], 'Urano': [955, 970], 'Netuno': [1452, 880],
    'Plutão': [1688, 535], 'Sedna': [1277, 245], 'Éris': [960, 88], 'Vazio': [150, 548], 'Fortaleza Kuva': [440, 620] };
  function posicionar() {
    const box = document.getElementById('mapaReal'); if (!box) return;
    const r = box.getBoundingClientRect(); if (!r.width) return;
    const s = Math.max(r.width / 1920, r.height / 1080), ox = r.left + (r.width - 1920 * s) / 2, oy = r.top + (r.height - 1080 * s) / 2;
    document.querySelectorAll('#hots .hot').forEach(h => {
      const xy = XY[h.dataset.n];
      if (!xy) { h.style.display = 'none'; return; }
      h.style.display = ''; h.style.left = (ox + xy[0] * s) + 'px'; h.style.top = (oy + xy[1] * s) + 'px';
      h.style.width = h.style.height = Math.max(34, 70 * s) + 'px';
    });
  }
  document.getElementById('hots').style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:4';
  const estiloHot = document.createElement('style'); estiloHot.textContent = '#hots .hot{position:fixed!important;pointer-events:auto}';
  document.head.appendChild(estiloHot);
  const _abrirMapa = abrirMapa;
  abrirMapa = function (item, fontes) {
    _abrirMapa(item, fontes);
    /* planetas sem lugar fixo no mapa aparecem numa lista ao lado */
    const sem = [...new Set((fontes || []).filter(d => d.p && !XY[d.p]).map(d => d.p))];
    document.querySelectorAll('.lista-sem-lugar').forEach(e => e.remove());
    if (sem.length) document.getElementById('mapa').insertAdjacentHTML('beforeend', `<div class="lista-sem-lugar hud" style="position:absolute;left:24px;bottom:24px;z-index:6;padding:10px 14px;max-width:320px"><b style="font-size:12px;letter-spacing:.15em;color:var(--cy)">TAMBÉM CAI EM</b><div style="margin-top:6px">${sem.map(p => `<span class="ritem" onclick="abrirPlaneta('${p}')">${p}</span>`).join('')}</div></div>`);
    requestAnimationFrame(posicionar);
  };
  addEventListener('resize', posicionar);
  const _ir2 = ir; ir = function (id) { _ir2(id); if (id === 'mapa') requestAnimationFrame(posicionar); };
})();
