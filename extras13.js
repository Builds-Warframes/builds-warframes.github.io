/* Builds Warframes — ONDE FARMAR (pedido do Lucas, 03/12/2026; TODOS os itens do jogo em 07/12/2026)
   Página no menu principal com TODOS os itens do Warframe (recursos, relíquias, mods, arcanos, peças Prime, peças de
   Warframe e de arma, companheiros, Railjack/Archwing, peixes, cosméticos e outros), cada um ligado aos planetas e
   missões onde cai (tabela oficial de drops da Digital Extremes, montada pelo motor/farm.py em site/dados/farm.js).
   O farm.js é grande: só carrega quando a pessoa abre esta página. Clicou no item: abre o painel "Onde conseguir"
   (missões com planeta, rotação e chance; recompensas; inimigos; relíquias) e o botão 🪐 Ver no mapa, que abre o
   mapa do sistema com os planetas PISCANDO. Se o farm.js falhar, volta para as listas antigas (recursos/relíquias/mods). */
(function () {
  const $q = s => document.querySelector(s);
  const chave = n => (n || '').replace(/[^A-Za-z0-9]/g, '');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CATS = [['todos', 'Todos'], ['rec', 'Recursos'], ['rel', 'Relíquias'], ['mod', 'Mods'], ['arc', 'Arcanos'], ['prime', 'Peças Prime'],
    ['wf', 'Warframes'], ['arma', 'Armas'], ['comp', 'Companheiros'], ['veic', 'Railjack e Archwing'], ['pesca', 'Peixes'], ['cosm', 'Cosméticos'], ['outro', 'Outros']];
  const NOME_CAT = Object.fromEntries(CATS);
  const COR = { rec: '#5fe6ff', rel: '#d9c4ff', mod: '#5fe6ff', arc: '#7dffb0', prime: '#ffcf6a', wf: '#ff9b6a', arma: '#e2bd6e', comp: '#9dffbd', veic: '#8fd0ff', pesca: '#6ad7ff', cosm: '#ff9bd2', outro: '#c8d6e2' };
  const TIPO_L = { p: '🪐 Planeta', m: '🎯 Missão', r: '🏆 Recompensa', i: '👾 Inimigo' };
  const PAGINA = 150;
  const sem = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();   // busca sem acento
  const jsq = s => esc(String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));   // texto dentro de onclick='...'

  /* ---------- listas antigas (reserva se o farm.js não carregar) ---------- */
  function antigas() {
    const r = {}, out = [];
    (window.PLANETAS || []).forEach(P => (P.recursos || []).forEach(x => { (r[x.en] = r[x.en] || { en: x.en, pt: x.pt || x.en, pl: [] }).pl.includes(P.pt) || r[x.en].pl.push(P.pt); }));
    Object.values(r).forEach(x => out.push({ en: x.en, pt: x.pt, cat: 'rec', img: `img/recursos/${chave(x.en)}.png`, fontes: x.pl.map(p => ({ p, l: 'Recurso/' + p + ' (cai em todas as missões)', t: 'p' })), rels: [] }));
    const D = window.D || window.DADOS || {};
    Object.keys(D.mods || {}).forEach(n => { const i = D.mods[n]; if ((i.drops || []).length) out.push({ en: n, pt: i.pt || n, cat: 'mod', img: `img/mods/${chave(n)}.png`, fontes: i.drops.map(d => ({ ...d, t: d.p ? 'm' : 'i' })), rels: [] }); });
    return out;
  }

  /* ---------- dados completos (farm.js) ---------- */
  let ITENS = null, PORNOME = {}, FILHOS = {}, carregando = false;
  function montar() {
    const F = window.FARM; if (!F) return false;
    const L = F.L;
    ITENS = F.I.map(x => {
      const [en, pt, cat, img, pai, fs, rels, info] = x;
      return { en, pt: pt || en, cat, img: img || '', pai: pai || '', info: info || '', rels: (rels || []).map(r => ({ n: r[0], ch: r[1], rad: r[2] })),
        fontes: (fs || []).map(f => { const lg = L[f[0]]; return { p: lg[0], l: lg[1], t: lg[2], ch: f[1] || 0, r: f[2] || '' }; }) };
    });
    PORNOME = {}; FILHOS = {};
    ITENS.forEach(it => { PORNOME[it.en] = it; if (it.pai) (FILHOS[it.pai] = FILHOS[it.pai] || []).push(it); });
    return true;
  }
  function carregar() {
    if (ITENS || carregando) return;
    if (montar()) { desenhar(); return; }
    carregando = true;
    $q('#gradeFarmar').innerHTML = '<p style="color:var(--cy2);padding:30px;font-size:16px">⏳ Carregando todos os itens do jogo…</p>';
    const s = document.createElement('script');
    const v = ((document.querySelector('script[src*="dados/dados.js"]') || {}).src || '').split('v=')[1] || Date.now();
    s.src = 'dados/farm.js?v=' + v;   // mesmo número de versão do resto do app (muda a cada atualização)
    s.onload = () => { carregando = false; if (!montar()) ITENS = antigas(); desenhar(); };
    s.onerror = () => { carregando = false; ITENS = antigas(); desenhar(); };
    document.body.appendChild(s);
  }

  /* resumo para o cartão: quantos planetas / relíquias */
  const planetasDe = it => [...new Set(it.fontes.filter(f => f.p).map(f => f.p))];
  function resumo(it) {
    const pl = planetasDe(it), rs = it.rels.length, outros = it.fontes.filter(f => !f.p).length;
    const filhos = FILHOS[it.en] || [];
    const partes = [];
    if (pl.length) partes.push(`${pl.length} planeta${pl.length > 1 ? 's' : ''}: ${pl.slice(0, 3).join(', ')}${pl.length > 3 ? '…' : ''}`);
    if (rs) partes.push(`sai de ${rs} relíquia${rs > 1 ? 's' : ''}`);
    if (!pl.length && outros) partes.push(`${outros} lugar${outros > 1 ? 'es' : ''} (inimigos/recompensas)`);
    if (filhos.length && !partes.length) partes.push(`${filhos.length} peças para farmar`);
    if (!partes.length && it.info) partes.push(it.info.split(':')[0].split('(')[0].trim());
    return partes.join(' · ');
  }

  /* ---------- tela ---------- */
  if (!$q('#farmar')) {
    const ref = $q('#armas');
    ref.insertAdjacentHTML('afterend', `<section class="tela" id="farmar">
      <div class="estrelas" style="opacity:.25"></div><div class="topo"></div>
      <div class="cat-armas"><h2>Onde farmar</h2><div class="filtros" id="catFarmar"></div></div>
      <div class="busca-wf" style="margin-top:118px"><input id="buscaFarmar" placeholder="Digite qualquer item do jogo (ex.: Ferrita, Saryn Prime, Lith A1, Serration, Energização)…" autocomplete="off"></div>
      <div class="grade" id="gradeFarmar" style="height:calc(100vh - 250px)"></div>
      <div class="rodape-sel"><span id="contaFarmar"></span><span>CLIQUE NUM ITEM: ONDE CONSEGUIR + PLANETAS PISCANDO NO MAPA</span></div></section>`);
    const topoArmas = ref.querySelector('.topo'), topoF = $q('#farmar .topo');
    if (topoArmas && topoF) topoF.innerHTML = topoArmas.innerHTML;
  }
  document.head.insertAdjacentHTML('beforeend', `<style>
    #catFarmar{flex-wrap:wrap;max-width:min(1100px,92vw)} #catFarmar button{font-size:12px;padding:6px 10px}
    .fm-mais{grid-column:1/-1;margin:14px auto;padding:12px 26px;border:1px solid #7cc8ff;border-radius:6px;background:linear-gradient(180deg,#2c7fc0,#14507e);color:#fff;cursor:pointer;font:inherit;letter-spacing:.1em}
    .fm-l{display:flex;justify-content:space-between;gap:12px;padding:7px 4px;border-bottom:1px solid rgba(95,230,255,.12);font-size:13px}
    .fm-l b{color:#ffe08a;white-space:nowrap;font-weight:400}.fm-l small{color:#8fb3c4}.fm-l .pl{color:var(--cy);cursor:pointer}
    .fm-rel{cursor:pointer}.fm-rel:hover{background:rgba(95,230,255,.08)}
    .fm-bt{margin:4px 6px 4px 0;padding:9px 14px;border:1px solid #7cc8ff;border-radius:5px;background:linear-gradient(180deg,#2c7fc0,#14507e);color:#fff;cursor:pointer;font:inherit;font-size:13px}
  </style>`);
  $q('#catFarmar').innerHTML = CATS.map(([k, n]) => `<button data-c="${k}" class="${k === 'rec' ? 'on' : ''}">${n}</button>`).join('');

  let cat = 'rec', limite = PAGINA, filtrados = [];
  function desenhar() {
    if (!ITENS) return;
    const q = sem($q('#buscaFarmar').value).trim();
    const usa = q ? 'todos' : cat;   // buscando: procura em todas as categorias
    filtrados = ITENS.filter(x => (usa === 'todos' || x.cat === usa) && (!q || (x.b = x.b || sem(x.pt + ' | ' + x.en)).includes(q)));
    if (q) filtrados.sort((a, b) => (sem(b.pt).startsWith(q) || sem(b.en).startsWith(q)) - (sem(a.pt).startsWith(q) || sem(a.en).startsWith(q)));
    const vis = filtrados.slice(0, limite);
    $q('#gradeFarmar').innerHTML = vis.map((x, i) => {
      const cor = COR[x.cat] || '#5fe6ff', ehMod = x.cat === 'mod' || x.cat === 'arc';
      return `<div class="ga ${x.cat === 'prime' ? 'prime' : ''}" onclick="abrirFarm(${i})">
      <div class="raios"></div>${x.img ? `<img class="agua" loading="lazy" src="${esc(x.img)}" alt="" onerror="this.style.display='none'">` : ''}
      ${x.img ? `<img class="arma" loading="lazy" src="${esc(x.img)}" alt="" style="object-fit:contain;padding:${ehMod ? '6px 30px' : '20px'}" onerror="this.style.opacity=.15">` : `<div class="arma" style="display:flex;align-items:center;justify-content:center;font-size:46px;opacity:.5">📦</div>`}
      <div class="selos"><span class="selo" style="background:${cor};color:#061018">${(NOME_CAT[x.cat] || 'Item').toUpperCase()}</span></div>
      <div class="nm"><div class="nome-luz" style="--c:${cor}">${esc(x.pt.toUpperCase())}</div><small>${x.pt !== x.en ? esc(x.en) + ' · ' : ''}${esc(resumo(x))}</small></div></div>`;
    }).join('') + (filtrados.length > limite ? `<button class="fm-mais" onclick="maisFarm()">Mostrar mais (${filtrados.length - limite} restantes)</button>` : '')
      || '<p style="color:var(--dim);padding:20px">Nenhum item com esse nome.</p>';
    $q('#contaFarmar').textContent = `${filtrados.length} ${q ? 'ITENS ENCONTRADOS' : (NOME_CAT[cat] || '').toUpperCase()}${window.FARM ? ' · DROPS OFICIAIS ' + window.FARM.gerado : ''}`;
  }
  window.maisFarm = () => { limite += PAGINA; const g = $q('#gradeFarmar'), y = g.scrollTop; desenhar(); g.scrollTop = y; };

  /* ---------- painel "Onde conseguir" ---------- */
  const linhaF = f => `<div class="fm-l"><span>${f.p ? `<span class="pl" onclick="mapaPlaneta('${jsq(f.p)}')">🪐 ${esc(f.p)}</span> · ` : ''}${esc(f.p ? f.l.split('/').slice(1).join('/') || f.l : f.l)}${f.r ? ` <small>· ${esc(f.r)}</small>` : ''}</span><b>${f.ch ? f.ch + '%' : ''}</b></div>`;
  function blocoFontes(it) {
    const grupos = { p: [], m: [], r: [], i: [] };
    it.fontes.forEach(f => (grupos[f.t] || grupos.r).push(f));
    let h = '';
    if (grupos.p.length) h += `<div class="cartao hud"><h4>🪐 Recurso do planeta (cai em todas as missões dele)</h4>${grupos.p.map(linhaF).join('')}</div>`;
    if (grupos.m.length) h += `<div class="cartao hud"><h4>🎯 Missões (planeta, rotação e chance)</h4>${grupos.m.map(linhaF).join('')}</div>`;
    if (grupos.r.length) h += `<div class="cartao hud"><h4>🏆 Recompensas (cidades, sindicatos, eventos, Duviri…)</h4>${grupos.r.map(linhaF).join('')}</div>`;
    if (grupos.i.length) h += `<div class="cartao hud"><h4>👾 Inimigos que deixam cair</h4>${grupos.i.map(linhaF).join('')}</div>`;
    if (it.rels.length) h += `<div class="cartao hud"><h4>💠 Sai destas relíquias (Intacta → Radiante)</h4><p style="font-size:12px;color:var(--dim)">Abra a relíquia numa Fissura do Vazio. Clique numa relíquia para ver onde ela cai.</p>
      ${it.rels.map(r => { const ri = PORNOME[r.n + ' Relic'], ativa = ri && ri.fontes.length; return `<div class="fm-l fm-rel" onclick="abrirFarmNome('${jsq(r.n + ' Relic')}')"><span>💠 ${esc(r.n)} ${ativa ? `<small style="color:#7dffb0">· cai em ${planetasDe(ri).length} planeta(s)</small>` : '<small style="color:#ff9b9b">· fora das missões (Cofre)</small>'}</span><b>${r.ch || 0}% → ${r.rad || 0}%</b></div>`; }).join('')}</div>`;
    if (!h) h = `<div class="cartao hud"><h4>Onde conseguir</h4><p>${esc(it.info || 'Este item não cai em missões.')}</p></div>`;
    else if (it.info) h += `<div class="cartao hud"><p>${esc(it.info)}</p></div>`;
    return h;
  }
  /* planetas para o mapa: os da própria fonte; peça Prime usa os planetas onde as relíquias caem */
  function fontesMapaDe(it) {
    let fs = it.fontes.filter(f => f.p);
    if (!fs.length && it.rels.length) it.rels.forEach(r => { const ri = PORNOME[r.n + ' Relic']; if (ri) fs = fs.concat(ri.fontes.filter(f => f.p).map(f => ({ ...f, r: 'relíquia ' + r.n + (f.r ? ' · ' + f.r : '') }))); });
    if (!fs.length) (FILHOS[it.en] || []).forEach(p => { fs = fs.concat(p.fontes.filter(f => f.p).map(f => ({ ...f, r: p.pt + (f.r ? ' · ' + f.r : '') }))); });
    return fs.sort((a, b) => (b.ch || 0) - (a.ch || 0)).map(f => ({ p: f.p, l: f.l, ch: f.ch, r: f.r }));
  }
  let atualIt = null;
  window.mapaPlaneta = p => { if (!atualIt) return; abrirMapa(atualIt.pt, fontesMapaDe(atualIt)); if (typeof abrirPlaneta === 'function') setTimeout(() => abrirPlaneta(p), 50); };
  window.mapaFarm = () => { if (atualIt) abrirMapa(atualIt.pt, fontesMapaDe(atualIt)); };
  function abrirItem(it) {
    atualIt = it;
    const fsMapa = fontesMapaDe(it), pls = [...new Set(fsMapa.map(f => f.p))];
    const wiki = 'https://wiki.warframe.com/w/' + encodeURIComponent((it.pai || it.en).replace(/ /g, '_'));
    const comoEn = window.COMO && (window.COMO[it.en] ? it.en : window.COMO[it.pai] ? it.pai : '');   // guia "Como conseguir" (extras18.js)
    const botoes = `<div style="margin-bottom:10px">${comoEn ? `<button class="fm-bt" style="background:linear-gradient(180deg,#d6a84a,#8c6520);color:#140c00;font-weight:700" onclick="abrirComoNome('${jsq(comoEn)}')">📘 Como conseguir: passo a passo, peças e mapa</button>` : ''}${pls.length ?`<button class="fm-bt" onclick="mapaFarm()">🪐 Ver no mapa (${pls.length} planeta${pls.length > 1 ? 's' : ''} piscando)</button>` : ''}
      ${it.pai ? `<button class="fm-bt" onclick="abrirFarmNome('${jsq(it.pai)}')">↑ Ver ${esc((PORNOME[it.pai] || {}).pt || it.pai)} inteiro</button>` : ''}
      <button class="fm-bt" onclick="window.open('${wiki}','_blank')">📖 Ver na Wiki oficial</button>
      ${typeof MKACHA === 'function' && MKACHA(it.en) ? `<button class="fm-bt" style="background:linear-gradient(180deg,#2c9f6a,#14603e);color:#fff" onclick="window.open('${MK(it.en)}','_blank')">🛒 Comprar no Warframe Market</button>` : ''}</div>`;
    const abas = [['Onde conseguir', botoes + blocoFontes(it)]];
    const filhos = FILHOS[it.en] || [];
    if (filhos.length) abas.push(['Peças (' + filhos.length + ')', filhos.map(p => `<div class="cartao hud"><h4 class="fm-rel" onclick="abrirFarmNome('${jsq(p.en)}')" style="cursor:pointer">${esc(p.pt)} ›</h4>${typeof MKACHA === 'function' && MKACHA(p.en) ? `<button class="fm-bt" style="margin:4px 0 8px" onclick="window.open('${MK(p.en)}','_blank')">🛒 Comprar esta peça no Warframe Market</button>` : ''}${blocoFontes(p)}</div>`).join('')]);
    abrirDet(esc(it.pt), esc((NOME_CAT[it.cat] || '') + (it.pt !== it.en ? ' · ' + it.en : '')), it.img, abas);
  }
  window.abrirFarm = i => { const it = filtrados[i]; if (it) abrirItem(it); };
  window.abrirFarmNome = n => { const it = PORNOME[n]; if (it) abrirItem(it); };

  document.querySelectorAll('#catFarmar button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#catFarmar button').forEach(z => z.classList.remove('on')); b.classList.add('on'); cat = b.dataset.c; limite = PAGINA;
    $q('#buscaFarmar').value = ''; $q('#gradeFarmar').scrollTop = 0; desenhar();
  });
  $q('#buscaFarmar').oninput = () => { limite = PAGINA; desenhar(); };

  /* carrega a lista completa só quando abrir a página (ou quando alguém buscar algo dela) */
  const _ir = window.ir;
  window.ir = function (id) { const r = _ir.apply(this, arguments); if (id === 'farmar') carregar(); return r; };
  $q('#buscaFarmar').addEventListener('focus', carregar);

  /* ---------- menu do topo e cartão na tela principal ---------- */
  document.querySelectorAll('.topo nav').forEach(nv => {
    if (nv.querySelector('[data-t="farmar"]')) return;
    const b = document.createElement('button'); b.dataset.t = 'farmar'; b.textContent = 'Onde farmar'; b.onclick = () => ir('farmar');
    const arm = nv.querySelector('[data-t="armas"]'); arm ? arm.insertAdjacentElement('afterend', b) : nv.appendChild(b);
  });
  const opc = $q('#capa .opcoes');
  if (opc && !opc.querySelector('[data-farm]')) opc.insertAdjacentHTML('beforeend', `<button class="op" data-farm="1" onclick="ir('farmar')" style="--c:#ffcf6a"><div class="arte" style="background-image:url(img/capa.jpg)"></div><img class="fg" src="img/recursos/OrokinCell.png" alt="" style="object-fit:contain"><div class="rot"><b>Onde farmar</b><small>Todos os itens do jogo: onde cada um cai, com planeta, missão e chance</small></div></button>`);
})();
