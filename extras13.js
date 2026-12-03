/* Builds Warframes — ONDE FARMAR (pedido do Lucas, 03/12/2026)
   Página no menu principal com os itens do jogo (Recursos, Relíquias, Mods) em cartões no mesmo design das Armas.
   Clicou no item: abre o mapa do sistema com os planetas onde ele cai PISCANDO. Clicou no planeta: abre o MAPA REAL
   daquele planeta (capturas do jogo) com os pontos exatos piscando. */
(function () {
  const $q = s => document.querySelector(s);
  const chave = n => (n || '').replace(/[^A-Za-z0-9]/g, '');
  const RARIDADE = {
    comum: ['Ferrite', 'Alloy Plate', 'Rubedo', 'Polymer Bundle', 'Salvage', 'Nano Spores'],
    incomum: ['Plastids', 'Circuits', 'Cryotic', 'Oxium', 'Fieldron Sample', 'Mutagen Sample', 'Detonite Injector'],
    raro: ['Neurodes', 'Morphics', 'Control Module', 'Gallium', 'Argon Crystal', 'Orokin Cell', 'Neural Sensors', 'Tellurium']
  };
  const raridade = en => Object.keys(RARIDADE).find(k => RARIDADE[k].includes(en)) || 'comum';
  const COR = { comum: '#5fe6ff', incomum: '#9dffbd', raro: '#ffcf6a', reliquia: '#d9c4ff', mod: '#5fe6ff' };

  /* ---------- listas montadas com os dados reais dos planetas ---------- */
  function listaRecursos() {
    const r = {};
    (window.PLANETAS || []).forEach(P => (P.recursos || []).forEach(x => {
      const it = r[x.en] = r[x.en] || { en: x.en, pt: x.pt || x.en, pl: [] };
      if (!it.pl.includes(P.pt)) it.pl.push(P.pt);
    }));
    return Object.values(r).map(x => ({ ...x, tipo: 'recurso', rar: raridade(x.en), img: `img/recursos/${chave(x.en)}.png`,
      fontes: x.pl.map(p => ({ p, l: 'Recurso/' + p + ' (cai em todas as missões)' })) }))
      .sort((a, b) => ['comum', 'incomum', 'raro'].indexOf(a.rar) - ['comum', 'incomum', 'raro'].indexOf(b.rar) || a.pt.localeCompare(b.pt));
  }
  function listaReliquias() {
    const r = {};
    (window.PLANETAS || []).forEach(P => P.missoes.forEach(m => m.r.forEach(x => {
      if (x.k !== 'reliquia') return;
      const it = r[x.n] = r[x.n] || { en: x.n, pt: x.n.replace(/ Relic$/, ''), pl: [], fontes: [] };
      if (!it.pl.includes(P.pt)) it.pl.push(P.pt);
      it.fontes.push({ p: P.pt, l: 'Missão/' + m.no + (m.tipo ? ' (' + m.tipo + ')' : ''), ch: x.c, r: x.rot ? 'rotação ' + x.rot : '' });
    })));
    const ERA = ['Lith', 'Meso', 'Neo', 'Axi', 'Requiem'];
    return Object.values(r).map(x => ({ ...x, tipo: 'reliquia', rar: 'reliquia', img: `img/reliquias/${x.en.split(' ')[0]}.png` }))
      .sort((a, b) => ERA.indexOf(a.en.split(' ')[0]) - ERA.indexOf(b.en.split(' ')[0]) || a.pt.localeCompare(b.pt, undefined, { numeric: true }));
  }
  function listaMods() {
    const D = window.D || window.DADOS || {};
    return Object.keys(D.mods || {}).filter(n => (D.mods[n].drops || []).some(d => d.p)).map(n => {
      const info = D.mods[n], pl = [...new Set(info.drops.filter(d => d.p).map(d => d.p))];
      return { en: n, pt: info.pt || n, pl, tipo: 'mod', rar: 'mod', img: `img/mods/${chave(n)}.png`, fontes: info.drops };
    }).sort((a, b) => a.pt.localeCompare(b.pt));
  }
  const LISTAS = { rec: listaRecursos, rel: listaReliquias, mod: listaMods }, cache = {};
  const lista = k => cache[k] = cache[k] || LISTAS[k]();

  /* ---------- tela ---------- */
  if (!$q('#farmar')) {
    const ref = $q('#armas');
    ref.insertAdjacentHTML('afterend', `<section class="tela" id="farmar">
      <div class="estrelas" style="opacity:.25"></div><div class="topo"></div>
      <div class="cat-armas"><h2>Onde farmar</h2>
        <div class="filtros" id="catFarmar"><button class="on" data-c="rec">Recursos</button><button data-c="rel">Relíquias</button><button data-c="mod">Mods</button></div></div>
      <div class="busca-wf" style="margin-top:118px"><input id="buscaFarmar" placeholder="Digite o nome do item (ex.: Ferrita, Plastídios, Lith A1, Serration)…" autocomplete="off"></div>
      <div class="grade" id="gradeFarmar" style="height:calc(100vh - 250px)"></div>
      <div class="rodape-sel"><span id="contaFarmar"></span><span>CLIQUE NUM ITEM: OS PLANETAS ONDE ELE CAI PISCAM NO MAPA</span></div></section>`);
    const topoArmas = ref.querySelector('.topo'), topoF = $q('#farmar .topo');
    if (topoArmas && topoF) topoF.innerHTML = topoArmas.innerHTML;
  }
  let cat = 'rec';
  function desenhar() {
    const q = ($q('#buscaFarmar').value || '').toLowerCase().trim();
    const l = lista(cat).filter(x => !q || x.pt.toLowerCase().includes(q) || x.en.toLowerCase().includes(q));
    $q('#gradeFarmar').innerHTML = l.map((x, i) => `<div class="ga ${x.rar === 'raro' ? 'prime' : ''}" onclick="abrirFarm('${cat}',${lista(cat).indexOf(x)})">
      <div class="raios"></div><img class="agua" loading="lazy" src="${x.img}" alt="" onerror="this.style.display='none'">
      <img class="arma" loading="lazy" src="${x.img}" alt="${x.pt}" style="object-fit:contain;padding:${x.tipo === 'mod' ? '6px 30px' : '20px'}" onerror="this.style.opacity=.15">
      <div class="selos"><span class="selo" style="background:${COR[x.rar]};color:#061018">${x.tipo === 'recurso' ? x.rar.toUpperCase() : x.tipo === 'reliquia' ? 'RELÍQUIA' : 'MOD'}</span></div>
      <div class="nm"><div class="nome-luz" style="--c:${COR[x.rar]}">${x.pt.toUpperCase()}</div>
      <small>${x.pt !== x.en ? x.en + ' · ' : ''}${x.pl.length} planeta${x.pl.length > 1 ? 's' : ''}: ${x.pl.slice(0, 4).join(', ')}${x.pl.length > 4 ? '…' : ''}</small></div></div>`).join('')
      || '<p style="color:var(--dim);padding:20px">Nenhum item com esse nome.</p>';
    $q('#contaFarmar').textContent = `${l.length} ${cat === 'rec' ? 'RECURSOS' : cat === 'rel' ? 'RELÍQUIAS' : 'MODS'}${q ? ' · BUSCA' : ''}`;
  }
  window.abrirFarm = (c, i) => {
    const x = lista(c)[i]; if (!x) return;
    if (typeof abrirMapa === 'function') abrirMapa(x.tipo === 'reliquia' ? x.en : x.pt, x.fontes);
  };
  document.querySelectorAll('#catFarmar button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#catFarmar button').forEach(z => z.classList.remove('on')); b.classList.add('on'); cat = b.dataset.c; desenhar();
  });
  $q('#buscaFarmar').oninput = desenhar;
  desenhar();

  /* ---------- menu do topo e cartão na tela principal ---------- */
  document.querySelectorAll('.topo nav').forEach(nv => {
    if (nv.querySelector('[data-t="farmar"]')) return;
    const b = document.createElement('button'); b.dataset.t = 'farmar'; b.textContent = 'Onde farmar'; b.onclick = () => ir('farmar');
    const arm = nv.querySelector('[data-t="armas"]'); arm ? arm.insertAdjacentElement('afterend', b) : nv.appendChild(b);
  });
  const opc = $q('#capa .opcoes');
  if (opc && !opc.querySelector('[data-farm]')) opc.insertAdjacentHTML('beforeend', `<button class="op" data-farm="1" onclick="ir('farmar')" style="--c:#ffcf6a"><div class="arte" style="background-image:url(img/capa.jpg)"></div><img class="fg" src="img/recursos/OrokinCell.png" alt="" style="object-fit:contain"><div class="rot"><b>Onde farmar</b><small>Recursos, relíquias e mods: veja no mapa onde cada um cai</small></div></button>`);
})();
