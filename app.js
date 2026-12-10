/* Builds Warframes — app do site (dados reais em dados/dados.js, gerados pelo motor) */
const D = window.DADOS;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/'/g, "\\'");
const chave = n => n.replace(/[^A-Za-z0-9]/g, '');
/* Comprar: endereço EXATO do catálogo oficial do Warframe Market (dados/mercado.js, gerado pelo motor/mercado.py) */
const MKSLUG = (() => { const m = {}; ((window.MERCADO || {}).itens || []).forEach(r => { m[r[0].toLowerCase()] = r[1]; if (r[3]) m[r[3].toLowerCase()] = r[1]; }); return m; })();
const MKACHA = n => { const k = String(n || '').toLowerCase().trim(), s = k.replace(/ blueprint$/, '');
  return MKSLUG[k] || MKSLUG[k + ' set'] || MKSLUG[k + ' blueprint'] || MKSLUG[s] || MKSLUG[s + ' blueprint'] || MKSLUG[k + ' relic'] || null; };
const MK = n => 'https://warframe.market/items/' + (MKACHA(n) || String(n).toLowerCase().replace(/['’]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''));
const RIVEN = n => { const k = String(n || '').toLowerCase(), r = ((window.MERCADO || {}).rivens || []).find(x => x[0].toLowerCase() === k);
  const slug = r ? r[1] : k.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  return { wfm: 'https://warframe.market/auctions/search?type=riven&weapon_url_name=' + slug, rm: r && r[2] ? 'https://riven.market/list/PC/' + r[2] : '', disp: r ? r[3] : 0 }; };
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(2).replace('.', ',') + ' mi' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.', ',') + ' mil' : String(n);
let atual = 'carregamento', textoFala = '';

function ir(id) {
  fecharDet();
  document.querySelectorAll('.tela').forEach(t => t.classList.toggle('ativa', t.id === id));
  atual = id;
  document.querySelectorAll('.topo nav button').forEach(b => b.classList.toggle('on', b.dataset.t === id));
}

/* ---------- topo ---------- */
const TOPO = `<button class="voltar" onclick="ir('capa')">⌂</button><div class="marca">BUILDS <span>WARFRAMES</span></div>
<nav><button data-t="warframes" onclick="ir('warframes')">Warframes</button><button data-t="armas" onclick="ir('armas')">Armas</button>
<button data-t="necramech" onclick="ir('necramech')">Necramech</button><button data-t="archwing" onclick="ir('archwing')">Archwing</button>
<button data-t="amps" onclick="ir('amps')">Amps</button><button data-t="railjack" onclick="ir('railjack')">Railjack</button>
<button data-t="mapa" onclick="ir('mapa')">Mapa</button><button data-t="guias" onclick="ir('guias')">Guias</button></nav>
<div class="busca">⌕<input placeholder="Buscar em português ou inglês…" oninput="buscar(this.value)"></div><span class="chipling" id="chipLing">PT-BR</span>`;
document.querySelectorAll('.topo').forEach(t => t.innerHTML = TOPO);
$('#topoDet').innerHTML = TOPO.replace(`onclick="ir('capa')">⌂`, `onclick="fecharDet()">←`);

/* ---------- carregamento ---------- */
const etapas = ['Conectando ao servidor de dados…', `Carregando Warframes (${D.warframes.length})…`, `Carregando armas (${D.armas.length}) e mods…`,
  'Conferindo a última atualização (' + D.gerado + ')…', 'Carregando builds Nuke…', 'Preparando links do Warframe Market…', 'Pronto.'];
let cargaT, cargaTimers = [];
function iniciarCarga() {
  clearInterval(cargaT); cargaTimers.forEach(clearTimeout); cargaTimers = [];
  const TOTAL = 12000, f1 = $('#fc1'), f2 = $('#fc2');
  f1.className = 'fase-c'; f2.className = 'fase-c';
  const comecar = () => {
    const t0 = performance.now();
    cargaTimers.push(setTimeout(() => f1.classList.add('on'), 300));
    cargaTimers.push(setTimeout(() => { f1.classList.remove('on'); f1.classList.add('sai'); }, 4800));
    cargaTimers.push(setTimeout(() => f2.classList.add('on'), 6000));
    cargaT = setInterval(() => {
      const p = Math.min(100, (performance.now() - t0) / TOTAL * 100);
      $('#barra').style.width = p + '%'; $('#cargaPct').textContent = Math.floor(p) + '%';
      $('#cargaTxt').textContent = etapas[Math.min(etapas.length - 1, Math.floor(p / 100 * (etapas.length - 1)))].toUpperCase();
      if (p >= 100) { clearInterval(cargaT); setTimeout(() => ir(localStorage.idioma ? 'capa' : 'idioma'), 900); }
    }, 60);
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(comecar);
}
iniciarCarga();

/* ---------- idioma ---------- */
const LANGS = [['pt-BR', 'Português', 'Brasil'], ['pt-PT', 'Português', 'Portugal'], ['en', 'English', 'Inglês'], ['fr', 'Français', 'Francês'], ['it', 'Italiano', 'Italiano']];
let idiomaSel = localStorage.idioma || 'pt-BR';
$('#langs').innerHTML = LANGS.map(l => `<button class="lang ${l[0] === idiomaSel ? 'sel' : ''}" data-l="${l[0]}"><b>${l[1]}</b><small>${l[2]}</small></button>`).join('');
document.querySelectorAll('.lang').forEach(b => b.onclick = () => { document.querySelectorAll('.lang').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); idiomaSel = b.dataset.l; $('#idiomaLivre').value = ''; });
document.querySelector('#idioma .btn').onclick = () => {
  const livre = $('#idiomaLivre').value.trim();
  localStorage.idioma = livre || idiomaSel;
  aplicarIdioma(); ir('capa');
};
function aplicarIdioma() {
  const l = localStorage.idioma || 'pt-BR';
  $('#chipLing') && document.querySelectorAll('#chipLing').forEach(c => c.textContent = l.toUpperCase().slice(0, 8));
  if (!['pt-BR', 'pt-PT'].includes(l)) traduzirPagina(l);
}
/* Tradução automática para qualquer idioma (widget gratuito do Google Tradutor) */
function traduzirPagina(l) {
  const mapa = { en: 'en', fr: 'fr', it: 'it', deutsch: 'de', alemão: 'de', español: 'es', espanhol: 'es', '日本語': 'ja', japonês: 'ja', русский: 'ru', russo: 'ru', polski: 'pl', polonês: 'pl', 中文: 'zh-CN', chinês: 'zh-CN', 한국어: 'ko', coreano: 'ko', türkçe: 'tr', turco: 'tr' };
  const cod = mapa[l.toLowerCase()] || l.toLowerCase().slice(0, 2);
  document.cookie = `googtrans=/pt/${cod};path=/`;
  if (!window.__gt) {
    window.__gt = 1;
    window.googleTranslateElementInit = () => new google.translate.TranslateElement({ pageLanguage: 'pt', autoDisplay: false }, 'gt');
    const d = document.createElement('div'); d.id = 'gt'; d.style.display = 'none'; document.body.appendChild(d);
    const s = document.createElement('script'); s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'; document.body.appendChild(s);
  }
}
aplicarIdioma();

/* ---------- cartas de mod (imagem real) ---------- */
function m(n, c = '') {
  const info = D.mods[n];
  if (info && info.img) return `<button class="mc ${c}" title="${n}" onclick="pop(event,'${esc(n)}')"><img loading="lazy" src="img/mods/${chave(n)}.png" alt="${n}">${c === 'arc' ? `<span>${n}</span>` : ''}</button>`;
  return `<button class="mod ${c}" onclick="pop(event,'${esc(n)}')">${n}</button>`;
}
/* janela ao clicar num mod/item: Farmar ou Comprar */
function pop(e, n) {
  e.stopPropagation();
  const info = D.mods[n], p = $('#pop');
  const pode = (window.MERCADO && MERCADO.itens.length) ? !!MKACHA(n) : (info ? info.trade : true);  // o catálogo do Warframe Market decide
  const fontes = info && info.drops && info.drops.length ? info.drops : null;
  p.innerHTML = `<b>${n}${info && info.pt && info.pt !== n ? ` <small style="color:var(--dim)">(${info.pt})</small>` : ''}</b>
   <div class="popmod"><button onclick="farmar('${esc(n)}')">🪐 Farmar</button><button onclick="comprar('${esc(n)}',${pode})">🛒 Comprar</button></div>
   <div id="popInfo"></div>`;
  p.style.display = 'block';
  const r = p.getBoundingClientRect();
  p.style.left = Math.min(e.clientX, innerWidth - r.width - 10) + 'px';
  p.style.top = Math.min(e.clientY + 10, innerHeight - r.height - 60) + 'px';
}
function comprar(n, pode) {
  if (pode) { window.open(MK(n), '_blank'); return; }
  const info = D.mods[n];
  $('#popInfo').innerHTML = `<div class="tag no" style="margin-top:8px">✖ Este item NÃO pode ser comprado no Warframe Market.</div>
   <small>Como conseguir: ${info && info.drops.length ? info.drops.map(d => d.l).slice(0, 3).join(' · ') : 'recompensa especial (missão, vendedor, Sindicato ou recompensa diária)'}.</small>`;
}
function farmar(n) {
  const info = D.mods[n];
  const fontes = info ? info.drops : [];
  const planetas = [...new Set(fontes.filter(d => d.p).map(d => d.p))];
  if (planetas.length) { abrirMapa(n, fontes); return; }
  $('#popInfo').innerHTML = fontes.length
    ? `<div class="fonte-lista">${fontes.map(d => `<div><span>${d.l}</span><b>${d.ch ? d.ch + '%' : ''}</b></div>`).join('')}</div><small>Cai destes inimigos/fontes (aparecem em vários planetas).</small>`
    : `<small>Não há drop em missão para este item. Ele vem de vendedor, Sindicato, evento ou recompensa (ex.: Baro Ki'Teer, Nightwave, recompensa diária).</small>`;
}
addEventListener('click', e => { if (!e.target.closest('#pop')) $('#pop').style.display = 'none'; });
addEventListener('keydown', e => { if (e.key === 'Escape') fecharDet(); });
/* Voz natural (Thalita, escolhida pelo Lucas em 08/12/2026). No app do PC o servidor gera o MP3 com a voz neural
   (e guarda cópia para tocar sem internet). No site/celular, sem servidor: usa a voz mais natural que o aparelho tiver. */
let _audioFala = null;
function pararFala() { try { speechSynthesis.cancel(); } catch (e) {} if (_audioFala) { _audioFala.pause(); _audioFala = null; } }
function falarNavegador(txt, lang) {
  const u = new SpeechSynthesisUtterance(txt); u.lang = lang;
  const vs = speechSynthesis.getVoices().filter(v => v.lang.replace('_', '-').startsWith(lang.slice(0, 2)));
  const boa = vs.find(v => /thalita/i.test(v.name)) || vs.find(v => /francisca/i.test(v.name)) || vs.find(v => /natural|online|neural/i.test(v.name))
    || vs.find(v => /google/i.test(v.name)) || vs.find(v => v.lang.replace('_', '-') === lang) || vs[0];
  if (boa) u.voice = boa;
  speechSynthesis.speak(u);
}
function falarTexto(txt, lang) {
  pararFala();
  lang = lang || ((localStorage.idioma || 'pt-BR').length <= 5 ? (localStorage.idioma || 'pt-BR') : 'pt-BR');
  if (!txt) return;
  if (location.port === '8780') {
    const a = new Audio('/api/voz?l=' + (lang.startsWith('en') ? 'en' : 'pt') + '&v=f&t=' + encodeURIComponent(txt.slice(0, 1500)));
    _audioFala = a;
    a.onerror = () => { if (_audioFala === a) { _audioFala = null; falarNavegador(txt, lang); } };
    a.play().catch(() => { if (_audioFala === a) { _audioFala = null; falarNavegador(txt, lang); } });
    return;
  }
  falarNavegador(txt, lang);
}
function falar() { falarTexto(textoFala); }

/* ---------- Warframes ---------- */
let filtro = 'todos', termo = '';
function desenhaWF() {
  const lista = D.warframes.filter(w => (filtro === 'todos' || (filtro === 'prime') === w.prime) && (!termo || (w.en + ' ' + w.pt).toLowerCase().includes(termo)));
  let ult = '';
  $('#trilhoWF').innerHTML = lista.map(w => {
    const l = w.en[0], mostra = l !== ult; ult = l;
    return `<div class="painel" onclick="abrirWF('${esc(w.en)}')"><div class="in">${mostra ? `<div class="letra">${l}</div>` : ''}<img loading="lazy" src="${w.img}" alt=""><div class="nm">${w.en}${w.pt !== w.en ? `<small>${w.pt}</small>` : ''}${w.prime ? '<small>PRIME</small>' : ''}</div></div></div>`;
  }).join('');
  $('#contaWF').textContent = lista.length + ' WARFRAMES · COMUM E PRIME LADO A LADO · A → Z';
}
document.querySelectorAll('#warframes .filtros button').forEach(b => b.onclick = () => { document.querySelectorAll('#warframes .filtros button').forEach(x => x.classList.remove('on')); b.classList.add('on'); filtro = b.dataset.f; desenhaWF(); });
function buscar(v) { termo = v.toLowerCase().trim(); if (atual !== 'warframes' && atual !== 'armas') ir('warframes'); desenhaWF(); desenhaArmas(); }
desenhaWF();
document.querySelectorAll('.trilho,.trilho-armas').forEach(el => {
  let x0, s0, arr = false, mov = 0;
  el.addEventListener('mousedown', e => { arr = true; mov = 0; x0 = e.pageX; s0 = el.scrollLeft; el.style.scrollBehavior = 'auto'; });
  addEventListener('mouseup', () => { arr = false; el.style.scrollBehavior = ''; });
  el.addEventListener('mousemove', e => { if (!arr) return; mov += Math.abs(e.movementX); el.scrollLeft = s0 - (e.pageX - x0); });
  el.addEventListener('click', e => { if (mov > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
  el.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
});

/* ---------- Armas (todas, por categoria, comum + Prime lado a lado) ---------- */
const NOMECAT = { pri: 'Primária', sec: 'Secundária', mel: 'Corpo a corpo', agun: 'Arch-gun', amel: 'Arch-melee' };
const PREF = /^(Kuva|Tenet|Coda|MK1-|Prisma|Rakta|Sancti|Secura|Synoid|Telos|Vaykor|Dex|Mara)\s*/i;
const base = n => n.replace(/ (Prime|Vandal|Wraith)$/, '').replace(PREF, '').replace(/^-/, '').trim().toLowerCase();
const ordemVar = n => / Prime$/.test(n) ? 1 : /^(Kuva|Tenet|Coda)/.test(n) ? 3 : / (Vandal|Wraith)$/.test(n) ? 2 : PREF.test(n) ? 4 : 0;
let catArma = 'pri';
function desenhaArmas() {
  const l = D.armas.map((a, i) => [a, i]).filter(([a]) => (termo ? true : (catArma === 'inc' ? a.inc : a.c === catArma)) && (!termo || (a.en + ' ' + a.pt).toLowerCase().includes(termo)))
    .sort(([a], [b]) => base(a.en).localeCompare(base(b.en)) || ordemVar(a.en) - ordemVar(b.en) || a.en.localeCompare(b.en));
  let ult = '';
  $('#trilhoArmas').innerHTML = l.map(([a, i]) => {
    const nb = base(a.en) !== ult; ult = base(a.en);
    return `<div class="carta${nb ? ' novo-grupo' : ''}${a.prime ? ' prime' : ''}" onclick="abrirArma(${i})"><div class="selos">${a.inc ? '<span class="selo inc">INCARNON</span>' : ''}${a.rv ? '<span class="selo rv">RIVEN</span>' : ''}</div><img loading="lazy" src="${a.img}" alt=""><div class="barra-nome">${a.pt}</div><span class="rk">DPS ${fmt(a.builds[0].calc.dps)}</span><span class="tp">${NOMECAT[a.c]}</span></div>`;
  }).join('');
  $('#trilhoArmas').scrollLeft = 0;
  $('#contaArmas').textContent = (termo ? 'BUSCA: ' : '') + l.length + ' ARMAS' + (termo ? '' : ' · ' + (catArma === 'inc' ? 'INCARNON' : NOMECAT[catArma].toUpperCase())) + ' · TOTAL NO JOGO: ' + D.armas.length;
}
document.querySelectorAll('#catArmas button[data-c]').forEach(b => b.onclick = () => { document.querySelectorAll('#catArmas button').forEach(x => x.classList.remove('on')); b.classList.add('on'); catArma = b.dataset.c; desenhaArmas(); });
desenhaArmas();

/* ---------- Detalhe genérico ---------- */
function abrirDet(nome, sub, img, abas) {
  $('#detalhe').classList.remove('arsenal', 'ars2'); $('.det-corpo').classList.remove('on'); $('#arsenal').innerHTML = '';
  $('#abas').style.display = ''; document.querySelector('#detalhe .btnaudio').style.display = '';
  $('#detImg').src = img || ''; $('#detNome').innerHTML = nome + (sub ? `<small>${sub}</small>` : '');
  $('#abas').innerHTML = abas.map((a, i) => `<button class="${i ? '' : 'on'}" onclick="aba(${i})">${a[0]}</button>`).join('');
  $('#conteudo').innerHTML = abas.map((a, i) => `<div class="secao ${i ? '' : 'on'}">${a[1]}</div>`).join('');
  $('#detalhe').classList.add('aberto');
}
function aba(i) { document.querySelectorAll('#abas button').forEach((b, j) => b.classList.toggle('on', i === j)); document.querySelectorAll('.secao').forEach((s, j) => s.classList.toggle('on', i === j)); }
function fecharDet() { $('#detalhe').classList.remove('aberto'); pararFala(); }
const NOTA = `<div class="aviso" style="color:var(--cy2);border-color:var(--line)">⚙ Build calculada automaticamente com os números reais do jogo · atualizado em ${D.gerado}. Teste no jogo; se achar uma melhor, acrescente pelo app administrador.</div>`;

/* peças e onde farmar (dados reais) */
function blocoFarm(item) {
  const pecas = item.pecas || [];
  const linhas = pecas.filter(p => !/Orokin Cell|Neurodes|Morphics|Plastids|Rubedo|Argon|Alloy|Polymer|Ferrite|Circuits|Salvage|Nano|Oxium|Gallium|Control Module|Tellurium|Neural Sensors|Cryotic|Orokin/.test(p.n))
    .map(p => `<div class="cartao hud"><h4>${p.n}</h4>${p.d.length ? `<div class="fonte-lista">${p.d.map(d => `<div><span>${d.l}${d.p ? ` <b style="color:var(--cy)">· ${d.p}</b>` : ''}</span><b>${d.ch ? d.ch + '%' : ''}</b></div>`).join('')}</div>` : '<p>Construída na Fundição / comprada no Mercado do jogo.</p>'}</div>`).join('');
  const relic = pecas.some(p => p.d.some(d => /Relic/.test(d.l)));
  const comp = item.trade || relic;
  return `<div class="cartao hud"><h4>Pode comprar?</h4>${comp ? `<span class="tag ok">✔ DÁ PARA COMPRAR — com platina no Warframe Market</span><div style="margin-top:8px"><button class="mod" onclick="window.open('${MK(item.en + (item.prime ? ' Set' : ''))}','_blank')">🛒 Abrir no Warframe Market</button></div>`
    : `<span class="tag no">✖ NÃO DÁ PARA COMPRAR NO MARKET — só farmando (ou no Mercado do jogo com platina)</span>`}</div>
   ${relic ? '<p style="font-size:12px;color:var(--dim);margin:6px 0">Peças Prime vêm de <b>Relíquias</b>: abra as relíquias listadas abaixo nas Fissuras do Vazio.</p>' : ''}${linhas || '<p>Sem informação de drop para este item.</p>'}`;
}

/* ---------- Warframe: tela estilo Arsenal ---------- */
function cartaoBuildWF(b, i, w, comHelm) {
  return `<div class="build hud"><h3>${b.nome}${b.manual ? '<span class="auto-tag">✔ aprovada pelo admin</span>' : ''}<span class="rank">#${i + 1}</span></h3>
  <div class="meta"><span>Formas: <b>${b.formas}</b></span><span>Nível: <b>Steel Path</b></span></div>
  <div class="mods cartas">${b.mods.map(x => m(x)).join('')}${(b.arc || []).map(x => m(x, 'arc')).join('')}</div>
  ${comHelm ? `<div style="margin-top:8px"><button class="mod hel">🧬 Helminth: ${w.helm.hab} no lugar de ${w.helm.troca}</button></div>` : ''}
  ${b.atr ? `<div class="status"><div><b>${b.atr.forca}</b>Força</div><div><b>${b.atr.dur}</b>Duração</div><div><b>${b.atr.alc}</b>Alcance</div><div><b>${b.atr.efi}</b>Eficiência</div></div>` : ''}</div>`;
}
function blocoBuildArma(a) {
  const b = a.builds[0], bb = a.builds[a.builds.length - 1];
  const calc = c => `<div class="calcbox"><div><b>${fmt(c.golpe)}</b>dano por disparo</div><div><b>${fmt(c.dps)}</b>DPS (arma sozinha)</div><div><b>${fmt(c.roar)}</b>DPS com Roar (~300% Força)</div><div><b>${c.cc}%</b>chance crítica</div><div><b>${c.cm}x</b>multiplicador crítico</div><div><b>${c.sc}%</b>chance de status</div></div>`;
  const comum = a.builds.map((x, i) => `<div class="build hud"><h3>${x.nome}${x.manual ? '<span class="auto-tag">✔ aprovada pelo admin</span>' : ''}<span class="rank">#${i + 1}</span></h3><div class="meta"><span>Perfil: <b>${a.perfil}</b></span><span>Formas: <b>${x.formas}</b></span></div><div class="mods cartas">${x.mods.map(y => m(y)).join('')}${(x.arc || []).map(y => m(y, 'arc')).join('')}</div>${x.calc ? calc(x.calc) : ''}</div>`).join('');
  const riven = a.riven ? `<div class="build hud"><h3>Build Nuke — com Riven<span class="rank">#1</span></h3><div class="meta"><span>Disposição do Riven: <b>${'●'.repeat(Math.round(a.disp || 1))}</b></span></div>
     <p style="font-size:13px;color:#c8d6e2;margin-bottom:6px">Atributos recomendados para o Riven de <b style="color:#e2d2ff">${a.en}</b>:</p>${a.riven.pos.map(x => `<span class="rv-stat">+ ${x}</span>`).join('')}
     <p style="font-size:13px;color:#c8d6e2;margin:8px 0 6px">Negativo que não atrapalha:</p>${a.riven.neg.map(x => `<span class="rv-stat neg">− ${x}</span>`).join('')}
     <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="mod" onclick="window.open('${RIVEN(a.en).wfm}','_blank')">🛒 Riven de ${a.en} no Warframe Market</button>${RIVEN(a.en).rm ? `<button class="mod" onclick="window.open('${RIVEN(a.en).rm}','_blank')">🛒 Riven de ${a.en} no Riven Market</button>` : ''}</div>
     <p style="font-size:12px;color:var(--dim);margin-top:8px">Com Riven: troque o mod mais fraco da build (${b.mods[b.mods.length - 1]}) pelo Riven.</p></div>` : '';
  const inc = a.inc ? `<div class="cartao hud"><h4>✦ Incarnon</h4><p>Esta arma tem forma Incarnon. Adaptador: <b style="color:#ffd27a">${a.en.replace(' Prime', '')} Incarnon Genesis</b> (Circuito no Steel Path). Na build Nuke, escolha as evoluções que aumentam <b>dano base</b> e <b>${a.perfil === 'Crítico' ? 'chance crítica' : 'chance de status'}</b>.</p></div>` : '';
  const topo = a.rv ? `<div class="toggle-rv"><button class="on" onclick="trocaRv(this,0)">Mods comuns</button><button onclick="trocaRv(this,1)">Riven</button></div>` : `<div class="aviso" style="color:var(--dim);border-color:var(--line)">Esta arma não usa Riven.</div>`;
  return topo + `<div class="rv-pane">${comum}</div><div class="rv-pane" style="display:none">${riven}</div>` + inc;
}
function trocaRv(b, i) { const box = b.closest('.secao') || document; b.parentNode.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', j === i)); box.querySelectorAll('.rv-pane').forEach((p, j) => p.style.display = j === i ? '' : 'none'); }

function abrirWF(nome) {
  const w = D.warframes.find(x => x.en === nome) || D.warframes[0];
  const hab = w.hab.length ? w.hab : ['—', '—', '—', '—'];
  const arma = (c) => D.armas.find(a => a.en === (w.armas[c] || [])[0]) || D.armas.find(a => a.c === c);
  const pri = arma('pri'), sec = arma('sec'), mel = arma('mel');
  const sem = `<div class="titulo-helm">SEM HELMINTH</div><div class="builds">${w.builds.map((b, i) => cartaoBuildWF(b, i, w, false)).join('')}</div>`;
  const com = `<div class="titulo-helm" style="margin-top:18px">COM HELMINTH · ${w.helm.hab.toUpperCase()}</div><div class="builds">${w.builds.slice(0, 2).map((b, i) => cartaoBuildWF(b, i, w, true)).join('')}</div>`;
  const helminth = `<div class="lado"><div class="cartao hud"><h4>Como funciona o Helminth</h4><p>No Orbiter, você entrega um Warframe ao Helminth e ganha a habilidade dele. Depois pode colocar essa habilidade no lugar de uma das 4 habilidades de outro Warframe.</p></div>
   <div class="cartao hud"><h4>Melhor troca para ${w.en}${w.helm.auto ? '<span class="auto-tag">sugestão automática</span>' : ''}</h4><p>Colocar <b style="color:#ffc4d6">${w.helm.hab}</b> no lugar de <b>${w.helm.troca}</b>.</p><p style="margin-top:6px">${w.helm.porque}.</p></div></div>`;
  const comb = `<div class="cartao hud"><h4>Armas recomendadas para ${w.en}</h4><p>As armas com maior DPS calculado em cada categoria (com os mods da build Nuke):</p>
   <div class="lado" style="margin-top:8px">${['pri', 'sec', 'mel'].map(c => `<div><b style="color:var(--gold)">${NOMECAT[c]}</b><ol>${(w.armas[c] || []).map(n => { const a = D.armas.find(x => x.en === n); return `<li><a href="#" onclick="abrirArma(${D.armas.indexOf(a)});return false" style="color:#fff">${n}</a> — ${fmt(a.builds[0].calc.dps)} DPS</li>`; }).join('')}</ol></div>`).join('')}</div></div>
   <div class="cartao hud"><h4>Foco das habilidades</h4><p>Prioridade: ${w.foco.split('').map(l => ({ S: 'Força', R: 'Alcance', D: 'Duração', E: 'Eficiência' })[l]).join(' › ')}</p></div>`;
  textoFala = `${w.pt}. Build Nuke número um: ${w.builds[0].mods.join(', ')}. No Helminth, coloque ${w.helm.hab} no lugar de ${w.helm.troca}. Arma primária recomendada: ${pri.pt}.`;
  abrirDet(w.en, '', '', [['Build do Warframe', NOTA + sem + com], ['Primária', NOTA + blocoBuildArma(pri)], ['Secundária', NOTA + blocoBuildArma(sec)], ['Corpo a corpo', NOTA + blocoBuildArma(mel)], ['Helminth', helminth], ['Combinações', comb], ['Farmar / Comprar', blocoFarm(w)]]);
  $('#detalhe').classList.add('ars2');
  const nomesAbas = ['Build do Warframe', 'Primária', 'Secundária', 'Corpo a corpo', 'Helminth', 'Combinações', 'Farmar / Comprar'];
  window.abrirModal = i => { aba(i); $('#tituloModal').textContent = w.en + ' › ' + nomesAbas[i]; $('.det-corpo').classList.add('on'); };
  if (!$('#tituloModal')) $('.det-corpo').insertAdjacentHTML('afterbegin', '<span class="titmodal" id="tituloModal"></span><button class="fechar" onclick="this.parentNode.classList.remove(\'on\')">✕ FECHAR</button>');
  const caixa = (i, t, a, top) => `<div class="cx armabox" style="top:${top}" onclick="abrirModal(${i})"><div class="tit">${t}</div><div class="cab"><img src="${a.img}" alt=""><div><b>${a.pt}</b><small>ARMA SUGERIDA · ${a.perfil.toUpperCase()}</small><div class="bar"><i></i></div></div></div>
    <div class="st"><span>DANO <b>${a.st.dano}</b></span><span>CRIT <b>${Math.round(a.st.cc * 100)}%</b></span><span>STATUS <b>${Math.round(a.st.sc * 100)}%</b></span><span>DPS <b>${fmt(a.builds[0].calc.dps)}</b></span></div>
    <div class="icones"><button title="Ver build">⚙</button><button title="Warframe Market" onclick="event.stopPropagation();window.open('${MK(a.en)}','_blank')">🛒</button></div></div>`;
  const b0 = w.builds[0];
  $('#arsenal').innerHTML = `<div class="ceu"></div><div class="chao2"></div>
   <div class="heroi2"><img src="${w.img}" alt=""><div class="nome2">${w.en.toUpperCase()}<small>${w.pt !== w.en ? w.pt : 'BUILD NUKE #1'}</small></div></div>
   <div class="cx" style="left:24px;top:72px;width:min(26vw,330px)"><div class="tit">Warframe</div>
     <div class="cab"><img src="${w.img}" alt=""><div><b>${w.en}</b><small>${b0.nome.toUpperCase()} · ${b0.formas} FORMAS</small><div class="bar"><i></i></div></div></div>
     <div class="lhab">${hab.slice(0, 4).map(h => `<div class="${h === w.helm.troca ? 'hel' : ''}"><i></i>${h === w.helm.troca ? w.helm.hab + ' (Helminth) — no lugar de ' + h : h}</div>`).join('')}</div>
     <div class="icones"><button title="Build" onclick="abrirModal(0)">⚙</button><button title="Helminth" onclick="abrirModal(4)">🧬</button><button title="Combinações" onclick="abrirModal(5)">✦</button><button title="Farmar / Comprar" onclick="abrirModal(6)">🛒</button></div></div>
   <div class="cx" style="left:24px;top:calc(72px + 300px);width:min(26vw,330px)"><div class="tit">Arcanos</div>
     <div class="mods cartas" style="grid-template-columns:repeat(4,1fr)">${(b0.arc || []).map(x => m(x, 'arc')).join('')}</div>
     <div class="status" style="grid-template-columns:repeat(4,1fr)"><div><b>${b0.atr.forca}</b>Força</div><div><b>${b0.atr.dur}</b>Dur.</div><div><b>${b0.atr.alc}</b>Alc.</div><div><b>${b0.atr.efi}</b>Efi.</div></div></div>
   <div class="bts2"><button onclick="abrirModal(0)">Mods</button><button onclick="abrirModal(4)">Helminth</button><button onclick="abrirModal(6)">Onde encontrar</button><button onclick="falar()">🔊 Ouvir</button><button onclick="fecharDet()">Voltar</button></div>
   ${caixa(1, 'Primária', pri, '72px')}${caixa(2, 'Secundária', sec, 'calc(72px + 30vh - 20px)')}${caixa(3, 'Corpo a corpo', mel, 'calc(72px + 60vh - 40px)')}`;
}

function abrirArma(i) {
  const a = typeof i === 'number' ? D.armas[i] : i;
  textoFala = `${a.pt}. ${a.perfil}. Build Nuke: ${a.builds[0].mods.join(', ')}. DPS calculado: ${fmt(a.builds[0].calc.dps)}.`;
  abrirDet(a.en, (a.pt !== a.en ? a.pt + ' · ' : '') + NOMECAT[a.c], a.img, [['Builds', NOTA + blocoBuildArma(a)], ['Farmar / Comprar', blocoFarm(a)]]);
}

/* ---------- Archwing e Necramech ---------- */
$('#listaAW').innerHTML = D.archwings.map(a => `<button class="aw" onclick="abrirAW('${a.en}')"><img src="${a.img}" alt=""><b>${a.en}</b></button>`).join('');
function abrirAW(n) {
  const a = D.archwings.find(x => x.en === n);
  const b = `${NOTA}<div class="build hud"><h3>Build Nuke<span class="rank">#1</span></h3><div class="mods cartas">${a.mods.map(x => m(x)).join('')}</div></div>`;
  const h = `<div class="cartao hud"><h4>Habilidades de ${n} (Archwing)</h4><ol>${a.hab.map(x => `<li><b style="color:#fff">${x}</b></li>`).join('')}</ol></div>`;
  const ar = `<div class="cartao hud"><h4>Melhores armas de Archwing (DPS calculado)</h4><ol>${D.armas.filter(x => x.c === 'agun' || x.c === 'amel').sort((x, y) => y.builds[0].calc.dps - x.builds[0].calc.dps).slice(0, 8).map(x => `<li><a href="#" style="color:#fff" onclick="abrirArma(${D.armas.indexOf(x)});return false">${x.en}</a> — ${NOMECAT[x.c]} · ${fmt(x.builds[0].calc.dps)} DPS</li>`).join('')}</ol></div>`;
  textoFala = n + '. Build Nuke da Archwing.';
  abrirDet(n, 'Archwing', a.img, [['Build', b], ['Habilidades', h], ['Armas de Archwing', ar], ['Farmar / Comprar', blocoFarm(a)]]);
}
$('#imgNecraMenu').src = (D.necramechs[1] || D.necramechs[0]).img;
$('#listaNec').innerHTML = D.necramechs.map(n => `<button class="nec" onclick="abrirNec('${n.en}')"><img src="${n.img}" alt=""><div class="rot"><b>${n.en.toUpperCase()}</b><small>${n.hab.join(' · ')}</small></div></button>`).join('');
function abrirNec(n) {
  const x = D.necramechs.find(a => a.en === n);
  /* a arma mais forte para o Necramech fica JUNTO dele, com a build nuke completa (pedido do Lucas, 03/12/2026) */
  const ags = D.armas.filter(a => a.c === 'agun').sort((p, q) => q.builds[0].calc.dps - p.builds[0].calc.dps), ag = ags[0], gb = ag && ag.builds[0];
  const armaN = ag ? `<div class="build hud"><h3>Arma mais forte para ele · Build Nuke<span class="rank">${fmt(gb.calc.dps)} DPS</span></h3>
    <div style="display:flex;gap:14px;align-items:center;margin:6px 0 10px"><img src="${ag.img}" style="width:200px;max-height:90px;object-fit:contain;filter:drop-shadow(0 0 14px rgba(255,122,42,.6))"><div><b style="font-size:20px;color:#fff">${ag.en}</b><br><small style="color:var(--dim)">Arch-gun que o Necramech usa (arma pesada). Build de maior dano calculada com os números reais do jogo.</small></div></div>
    <div class="mods cartas">${gb.mods.map(y => m(y)).join('')}</div>
    <div class="meta" style="margin-top:8px"><span>Dano por golpe: <b>${fmt(gb.calc.golpe)}</b></span> <span>Crítico: <b>${gb.calc.cc}%</b></span> <span>Multiplicador: <b>${gb.calc.cm}x</b></span> <span>Formas: <b>${gb.formas}</b></span></div>
    <small style="color:var(--dim)">Outras opções fortes: ${ags.slice(1, 4).map(a => `<a href="#" style="color:#fff" onclick="abrirArma(${D.armas.indexOf(a)});return false">${a.en}</a> (${fmt(a.builds[0].calc.dps)} DPS)`).join(' · ')}</small></div>` : '';
  const b = `${NOTA}<div class="build hud"><h3>Build Nuke do Necramech<span class="rank">#1</span></h3><div class="mods cartas">${x.mods.map(y => m(y)).join('')}</div></div>${armaN}`;
  const h = `<div class="cartao hud"><h4>Habilidades de ${n}</h4><ol>${x.hab.map(a => `<li><b style="color:#fff">${a}</b></li>`).join('')}</ol></div>`;
  const ar = `<div class="cartao hud"><h4>Armas de Necramech (Arch-guns, DPS calculado)</h4><ol>${D.armas.filter(a => a.c === 'agun').sort((p, q) => q.builds[0].calc.dps - p.builds[0].calc.dps).slice(0, 8).map(a => `<li><a href="#" style="color:#fff" onclick="abrirArma(${D.armas.indexOf(a)});return false">${a.en}</a> — ${fmt(a.builds[0].calc.dps)} DPS</li>`).join('')}</ol></div>`;
  textoFala = n + '. Necramech. Build Nuke com ' + x.mods.slice(0, 3).join(', ') + (ag ? '. Arma mais forte para ele: ' + ag.en : '');
  abrirDet(n, 'Necramech', x.img, [['Build Nuke', b], ['Habilidades', h], ['Armas de Necramech', ar], ['Farmar / Comprar', blocoFarm(x)]]);
}
$('#arcAmp').innerHTML = ['Magus Elevate', 'Magus Lockdown', 'Virtuos Null', 'Virtuos Tempo'].map(x => m(x, 'arc')).join('');

/* ---------- Mapa estelar real: planetas onde o item cai ficam piscando ---------- */
const POS = { 'Terra': [64.7, 50, 'Earth'], 'Marte': [61.7, 31.5, 'Mars'], 'Júpiter': [27.6, 49.4, 'Jupiter'], 'Saturno': [34.2, 77.3, 'Saturn'], 'Urano': [49.7, 89.8, 'Uranus'],
  'Netuno': [75.6, 81.5, 'Neptune'], 'Plutão': [87.9, 49.5, 'Pluto'], 'Ceres': [39.3, 26.2, 'Ceres'], 'Europa': [19, 49.7, 'Europa'], 'Sedna': [66.5, 22.7, 'Sedna'],
  'Éris': [50, 8.3, 'Eris'], 'Fobos': [54.6, 35.6, 'Phobos'], 'Vazio': [8, 33, 'Void'], 'Lua': [69.8, 49.8, 'Lua'], 'Mercúrio': [43.3, 60.2, 'Mercury'],
  'Vênus': [55, 68.8, 'Venus'], 'Deimos': [58, 40, 'Deimos'], 'Zariman': [8.3, 73.5, 'Zariman'], 'Fortaleza Kuva': [61, 34, 'Mars'], 'Duviri': [8, 50, 'Void'], 'Proxima do Véu': [80, 30, 'Pluto'] };
let fontesMapa = [], itemMapa = '';
function abrirMapa(item, fontes) {
  itemMapa = item; fontesMapa = fontes || [];
  fecharDet(); ir('mapa'); fecharLado();
  const planetas = [...new Set(fontesMapa.filter(d => d.p).map(d => d.p))];
  $('#mapaItem').textContent = item ? `${item} — clique num planeta piscando` : 'Escolha um item e clique em Farmar';
  $('#hots').innerHTML = planetas.filter(p => POS[p]).map(p => `<div class="hot" data-n="${p}" style="left:${POS[p][0]}%;top:calc(58px + (100% - 58px)*${POS[p][1] / 100})" onclick="abrirPlaneta('${p}')"><span>${p}</span></div>`).join('');
  if (planetas.length === 1) abrirPlaneta(planetas[0]);
}
function abrirPlaneta(n) {
  const pos = POS[n] || ['', '', 'Earth'];
  document.querySelectorAll('.hot').forEach(h => h.classList.toggle('sel', h.dataset.n === n));
  $('#mapaReal').classList.add('foco');
  const aqui = fontesMapa.filter(d => d.p === n);
  const melhor = aqui[0];
  $('#ladoMapa').innerHTML = `<button class="fechar" onclick="fecharLado()">✕</button>
   <img class="pl-img" src="img/mapa/${pos[2]}Cutout.png" alt="${n}"><h3>${n.toUpperCase()}</h3>
   <div class="itm">${m(itemMapa)}<div>O item <b style="color:var(--gold)">${itemMapa}</b> pode ser encontrado em <b style="color:var(--cy)">${melhor ? melhor.l.split('/').slice(1).join('/') : n}</b>.</div></div>
   ${aqui.map(d => `<div class="linha"><span>${d.l.split('/').slice(1).join('/') || d.l}</span><b>${d.ch ? d.ch + '%' : ''} ${d.r ? '· ' + d.r : ''}</b></div>`).join('')}
   <button class="btn" style="margin-top:16px;letter-spacing:.2em" onclick="falar()">🔊 Ouvir</button>`;
  $('#ladoMapa').classList.add('on');
  textoFala = `${itemMapa} pode ser encontrado no planeta ${n}, em ${melhor ? melhor.l.split('/').slice(1).join(', ') : n}.`;
}
function fecharLado() { $('#ladoMapa').classList.remove('on'); $('#mapaReal').classList.remove('foco'); document.querySelectorAll('.hot').forEach(h => h.classList.remove('sel')); }
abrirMapa('Vital Sense', (D.mods['Vital Sense'] || {}).drops || []); ir('carregamento');

/* ---------- Guias: Steel Path, Sindicatos, Farm ---------- */
$('#guiasConteudo').innerHTML = `
<div class="cartao hud"><h4>Steel Path (Percurso de Aço)</h4><ol>
 <li><b>Como liberar:</b> complete todos os nós do Mapa Estelar (incluindo junções).</li>
 <li><b>O que muda:</b> inimigos ficam +100 níveis, com muito mais vida, escudo e armadura.</li>
 <li><b>Vantagens:</b> mais drops de recursos, mais chance de relíquias e a moeda <b>Essência de Aço</b>.</li>
 <li><b>Essência de Aço:</b> vem dos <b>Acólitos</b> que aparecem nas missões e do Circuito.</li>
 <li><b>Onde gastar:</b> com o <b>Teshin</b> (Honras do Percurso de Aço): Arcanos, Umbra Forma, Kuva, adaptadores e mais.</li>
 <li><b>Circuito (Duviri) no Steel Path:</b> dá os adaptadores <b>Incarnon Genesis</b>, que muda toda semana.</li></ol></div>
<div class="cartao hud"><h4>Subir Sindicatos rápido</h4><ol>
 <li><b>Use o Emblema (Sigil)</b> do Sindicato: toda afinidade ganha vira reputação.</li>
 <li><b>Missões de Sindicato</b> (aba do Sindicato no Mapa): dão reputação e <b>Medalhões</b>, que você entrega no Relé.</li>
 <li><b>Missões longas com muitos inimigos</b> (Defesa/Sobrevivência) dão mais afinidade = mais reputação.</li>
 <li><b>Cetus, Fortuna e Necralisk:</b> recompensas e entregas diárias (pedras, peixes, Toroids).</li>
 <li><b>Cephalon Simaris:</b> escaneie alvos para reputação e mods exclusivos (Umbral).</li>
 <li>Lembre do <b>limite diário</b> de reputação de cada Sindicato.</li></ol></div>
<div class="cartao hud"><h4>Como farmar melhor</h4><ol>
 <li>Clique em qualquer mod de uma build e escolha <b>🪐 Farmar</b>: o mapa mostra os planetas onde ele cai.</li>
 <li>Peças Prime vêm de <b>Relíquias</b>: abra nas Fissuras do Vazio (Lith, Meso, Neo, Axi).</li>
 <li>Use <b>Booster de Recurso/Afinidade</b> e companheiro com <b>Pilhagem</b> para mais drops.</li>
 <li>Em grupo, prefira missões de <b>Escavação</b> e <b>Defesa</b> por rotação (A/A/B/C).</li>
 <li>Itens <b>não negociáveis</b> (ex.: mods Umbral) só se conseguem na fonte indicada — o app avisa.</li></ol></div>`;
