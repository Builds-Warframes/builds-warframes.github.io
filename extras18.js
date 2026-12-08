/* Builds Warframes — COMO CONSEGUIR (pedido do Lucas, 08/12/2026)
   Para itens que NÃO caem em missão (armas, Warframes, companheiros, Amps, Archwing, Necramech, K-Drive, Railjack):
   onde ir, com quem falar, requisito (rank/missão), custo, peças de fabricação, mapa e o texto da Wiki.
   Dados: site/dados/como_conseguir.js (motor/como_conseguir.py lê a Wiki oficial). Só carrega quando a página abre.
   Botão "Já tenho" fica salvo no aparelho (localStorage) e o filtro "Só o que falta" esconde o que você já tem. */
(function () {
  const $q = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const jsq = s => esc(String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
  const sem = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const IMG = n => n ? 'https://cdn.warframestat.us/img/' + n : '';
  const CLASSES = [['todos', 'Tudo'], ['wf', '🛡 Warframes'], ['arma', '🔫 Armas'], ['comp', '🐾 Companheiros'], ['amp', '💠 Amps'],
    ['veic', '🪽 Archwing'], ['necra', '🤖 Necramech'], ['kdrive', '🛹 K-Drive'], ['railjack', '🚀 Railjack']];
  const TIPO = { npc: ['🗣', 'Vendedor / NPC', '#7dffb0'], dojo: ['🏯', 'Dojo do clã', '#d9c4ff'], loja: ['💰', 'Mercado', '#ffcf6a'],
    mundo: ['🌍', 'Mundo aberto', '#5fe6ff'], reliquia: ['💠', 'Relíquia', '#d9c4ff'], nightwave: ['🎖', 'Nightwave', '#ff9bd2'],
    ovo: ['🥚', 'Ovo + Incubadora', '#9dffbd'], railjack: ['🚀', 'Railjack', '#8fd0ff'], missao_historia: ['📜', 'Missão de história', '#ffb38a'],
    missao: ['🎯', 'Missão', '#5fe6ff'], outro: ['❔', 'Outro', '#c8d6e2'] };
  /* mapas oficiais (Wiki) baixados em img/mapas_mundo; [nome, imagem, proporção, x%, y% da cidade/NPC, nome da cidade] */
  const MAPAS = { deimos: ['Cambion Drift · Deimos', 'img/mapas_mundo/deimos.webp', '1600/1143', 15, 57, 'Necralisk'],
    cetus: ['Planícies de Eidolon · Terra', 'img/mapas_mundo/cetus.webp', '1/1', 52.5, 82, 'Cetus (portão)'],
    fortuna: ['Vale Orbe · Vênus', 'img/mapas_mundo/fortuna.webp', '1/1', 87, 86, 'Fortuna (elevador)'],
    railjack: ['Railjack · Proxima', 'img/railjack.jpg', '16/9', 50, 50, 'Missões Proxima'],
    zariman: ['Zariman', 'img/fundos_telas/espaco.jpg', '16/9', 50, 50, 'Chrysalith'], sanctum: ['Sanctum Anatomica', 'img/mundo/deimos.jpg', '16/9', 50, 50, 'Sanctum'],
    duviri: ['Duviri', 'img/fundos_telas/espaco.jpg', '16/9', 50, 50, 'Dormizone'] };
  const PAGINA = 120;
  const tenho = () => { try { return JSON.parse(localStorage.bw_tenho || '{}'); } catch (e) { return {}; } };

  let ITENS = null, carregando = false, classe = 'todos', origem = '', soFalta = false, limite = PAGINA, filtrados = [];

  /* ---------- tela ---------- */
  if (!$q('#conseguir')) {
    const ref = $q('#farmar') || $q('#armas');
    ref.insertAdjacentHTML('afterend', `<section class="tela" id="conseguir">
      <div class="estrelas" style="opacity:.25"></div><div class="topo"></div>
      <div class="cc-cab"><h2>Como conseguir</h2><p>Onde ir, com quem falar, o que precisa e como fabricar — com mapa.</p></div>
      <div class="cc-busca"><span>🔍</span><input id="ccBusca" placeholder="Digite o nome de qualquer coisa: Vulpaphyla, Prisma Granmu, Feverspine, Gara, Amesha…" autocomplete="off"><button id="ccLimpa" title="Limpar">✕</button></div>
      <div class="cc-filtros" id="ccClasses"></div>
      <div class="cc-filtros cc-orig" id="ccOrigens"></div>
      <div class="grade cc-grade" id="ccGrade"></div>
      <div class="rodape-sel"><span id="ccConta"></span><span>CLIQUE NUM ITEM: PASSO A PASSO + PEÇAS + MAPA</span></div></section>`);
    const tA = (ref.querySelector('.topo') || {}).innerHTML; if (tA) $q('#conseguir .topo').innerHTML = tA;
  }
  document.head.insertAdjacentHTML('beforeend', `<style>
    #conseguir .cc-cab{position:absolute;left:3vw;top:70px;z-index:3}
    #conseguir .cc-cab h2{font-family:'WFLogo',serif;font-size:30px;letter-spacing:.14em;color:#ffcf6a;margin:0}
    #conseguir .cc-cab p{color:#9fb6c6;font-size:15px;margin:2px 0 0}
    .cc-busca{position:relative;z-index:3;display:flex;align-items:center;gap:10px;margin:150px 3vw 8px;padding:10px 16px;border:2px solid #5fe6ff;border-radius:12px;background:rgba(4,16,26,.95);box-shadow:0 0 26px rgba(95,230,255,.15)}
    .cc-busca span{font-size:22px}.cc-busca input{flex:1;background:none;border:0;outline:0;color:#fff;font:inherit;font-size:21px}
    .cc-busca button{background:none;border:0;color:#9fb6c6;font-size:20px;cursor:pointer}
    .cc-filtros{position:relative;z-index:3;display:flex;flex-wrap:wrap;gap:8px;margin:6px 3vw}
    .cc-filtros button{font:inherit;font-size:15px;font-weight:600;padding:8px 14px;border-radius:8px;border:1px solid rgba(95,230,255,.35);background:rgba(10,30,45,.75);color:#dfefff;cursor:pointer}
    .cc-filtros button.on{background:linear-gradient(180deg,#d6a84a,#8c6520);color:#140c00;border-color:#ffd98a}
    .cc-orig button{font-size:13px;padding:6px 11px;border-radius:20px}.cc-orig button.on{background:rgba(95,230,255,.18);color:#5fe6ff;border-color:#5fe6ff}
    .cc-orig .falta.on{background:rgba(125,255,176,.18);color:#7dffb0;border-color:#7dffb0}
    #ccGrade{height:calc(100vh - 330px)}
    .cc-onde{display:block;margin-top:4px;font-size:13px;color:#7dffb0}.cc-tem{position:absolute;top:8px;left:8px;z-index:3;font-size:12px;font-weight:700;padding:3px 8px;border-radius:4px;background:#7dffb0;color:#04210f}
    .ga.cc-ja{opacity:.55}
    .cc-fatos{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}
    .cc-fato{padding:12px 14px;border-radius:8px;background:rgba(0,0,0,.35);border-left:4px solid #5fe6ff}
    .cc-fato small{display:block;font-size:12px;letter-spacing:.14em;color:#9fb6c6}.cc-fato b{font-size:19px;line-height:1.3;font-weight:600}
    .cc-passo{display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-bottom:1px solid rgba(95,230,255,.1);font-size:17px;line-height:1.45}
    .cc-passo i{flex:none;width:32px;height:32px;border-radius:50%;background:#ffcf6a;color:#1b1200;font-style:normal;font-weight:700;display:flex;align-items:center;justify-content:center}
    .cc-passo em{color:#7dffb0;font-style:normal;font-weight:600}
    .cc-pc{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid rgba(95,230,255,.1);font-size:16px}
    .cc-pc b{color:#ffcf6a;font-size:18px}.cc-pc small{display:block;color:#9fb6c6;font-size:13px;margin-top:2px}
    .cc-wiki{font-size:15px;line-height:1.65;color:#cfe3ee;white-space:pre-line;user-select:text}
    .cc-mapa{position:relative;height:min(52vh,460px);border-radius:10px;overflow:hidden;background:#06101a center/cover;border:1px solid rgba(95,230,255,.3)}
    .cc-mapa:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,10,16,.15),rgba(4,10,16,.55))}
    .cc-mk{position:absolute;z-index:2;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:10px;align-items:center;font-size:18px;font-weight:700;color:#ffcf6a;text-shadow:0 2px 4px #000}
    .cc-mk i{width:24px;height:24px;border-radius:50%;background:#ffcf6a;border:3px solid #fff;animation:ccp 1.6s infinite}
    @keyframes ccp{0%{box-shadow:0 0 0 0 rgba(255,255,255,.8)}100%{box-shadow:0 0 0 22px rgba(255,255,255,0)}}
    .cc-bt{margin:4px 6px 8px 0;padding:10px 16px;border:1px solid #7cc8ff;border-radius:6px;background:linear-gradient(180deg,#2c7fc0,#14507e);color:#fff;cursor:pointer;font:inherit;font-size:15px}
    .cc-bt.ouro{background:linear-gradient(180deg,#ffd98a,#d6a84a);color:#1a1200;border-color:#ffe7b0;font-weight:700}
    .cc-est{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start}
    .cc-estm{position:relative;flex:1 1 560px;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:url(img/mapa/mapa_estelar.jpg) center/cover;border:1px solid rgba(95,230,255,.35)}
    .cc-estm:before{content:'';position:absolute;inset:0;background:rgba(2,8,14,.4)}
    .cc-lado{flex:1 1 280px;display:flex;flex-direction:column;gap:10px}
    .cc-cx{padding:12px 14px;border-radius:10px;background:rgba(8,22,34,.9);border:1px solid rgba(95,230,255,.25)}
    .cc-cx h5{font-size:13px;letter-spacing:.18em;color:#5fe6ff;margin:0 0 6px}
    .cc-no{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid rgba(95,230,255,.12);font-size:16px}
    .cc-no b{color:#ffcf6a;text-align:right}.cc-no small{display:block;color:#9fb6c6;font-size:13px;margin-top:2px}
    .cc-ol{margin:0;padding-left:20px;font-size:15px;line-height:1.6;color:#d7e8f2}
    .cc-alvo{position:absolute;z-index:3;width:0;height:0}
    .cc-alvo i{position:absolute;left:-21px;top:-21px;width:42px;height:42px;border-radius:50%;background:radial-gradient(circle,#fff 0 18%,#ffcf6a 19% 55%,rgba(255,207,106,.2) 56%);box-shadow:0 0 28px 8px rgba(255,207,106,.8);animation:ccbr 1.3s infinite}
    .cc-alvo i:before,.cc-alvo i:after{content:'';position:absolute;inset:-6px;border-radius:50%;border:3px solid #ffcf6a;animation:ccon 1.6s infinite}
    .cc-alvo i:after{animation-delay:.8s}
    @keyframes ccon{0%{transform:scale(.6);opacity:1}100%{transform:scale(2.6);opacity:0}}
    @keyframes ccbr{50%{filter:brightness(1.7)}}
    .cc-alvo b{position:absolute;left:30px;top:0;transform:translateY(-50%);white-space:nowrap;background:rgba(0,0,0,.85);border:2px solid #ffcf6a;border-radius:8px;padding:6px 10px;font-size:15px;color:#fff;font-weight:700}
    .cc-alvo.esq b{left:auto;right:30px}.cc-alvo.baixo b{transform:none;top:6px}.cc-alvo.cima b{transform:translateY(-100%);top:-6px}.cc-alvo b{white-space:normal;width:max-content;max-width:min(300px,38vw)}
    .cc-alvo b small{display:block;color:#ffcf6a;font-size:12.5px;margin-top:2px}.cc-alvo b em{color:#7dffb0;font-style:normal}
    .cc-bt.tem{background:none;border-color:#7dffb0;color:#7dffb0;font-weight:700}.cc-bt.tem.on{background:#7dffb0;color:#04210f}
  </style>`);
  $q('#ccClasses').innerHTML = CLASSES.map(([k, n]) => `<button data-c="${k}" class="${k === 'todos' ? 'on' : ''}">${n}</button>`).join('');
  $q('#ccOrigens').innerHTML = `<button data-o="" class="on">Todas as origens</button>` +
    ['npc', 'mundo', 'dojo', 'loja', 'ovo', 'railjack', 'missao_historia', 'reliquia'].map(k => `<button data-o="${k}">${TIPO[k][0]} ${TIPO[k][1]}</button>`).join('') +
    `<button class="falta" id="ccFalta">✔ Só o que me falta</button>`;

  /* ---------- dados ---------- */
  function montar() {
    if (!window.COMO) return false;
    ITENS = Object.entries(window.COMO).map(([en, x]) => ({ en, ...x, pt: x.pt || en }))
      .filter(x => x.onde || x.quem || (x.pecas && x.pecas.length) || x.wiki_en)
      .sort((a, b) => a.pt.localeCompare(b.pt));
    return true;
  }
  function carregar(depois) {
    if (ITENS) { depois && depois(); return; }
    if (montar()) { desenhar(); depois && depois(); return; }
    if (carregando) return; carregando = true;
    $q('#ccGrade').innerHTML = '<p style="color:var(--cy2);padding:30px;font-size:17px">⏳ Carregando o guia de todos os itens…</p>';
    const s = document.createElement('script');
    const v = ((document.querySelector('script[src*="dados/dados.js"]') || {}).src || '').split('v=')[1] || Date.now();
    s.src = 'dados/como_conseguir.js?v=' + v;
    s.onload = () => { carregando = false; montar(); desenhar(); depois && depois(); };
    s.onerror = () => { carregando = false; $q('#ccGrade').innerHTML = '<p style="padding:30px;color:#ff9b9b;font-size:16px">Ainda não há guia gerado. No menu ADMIN, clique em Atualizar dados.</p>'; };
    document.body.appendChild(s);
  }
  window.carregarComo = carregar;

  function desenhar() {
    if (!ITENS) return;
    const q = sem($q('#ccBusca').value).trim(), t = tenho();
    filtrados = ITENS.filter(x => (q || classe === 'todos' || x.classe === classe) && (!origem || (x.tipo || []).includes(origem))
      && (!soFalta || !t[x.en]) && (!q || (x._b = x._b || sem(x.pt + ' | ' + x.en)).includes(q)));
    if (q) filtrados.sort((a, b) => (sem(b.pt).startsWith(q) || sem(b.en).startsWith(q)) - (sem(a.pt).startsWith(q) || sem(a.en).startsWith(q)));
    const vis = filtrados.slice(0, limite);
    $q('#ccGrade').innerHTML = vis.map((x, i) => {
      const tp = TIPO[(x.tipo || [])[0]] || TIPO.outro;
      return `<div class="ga ${t[x.en] ? 'cc-ja' : ''}" onclick="abrirComoI(${i})"><div class="raios"></div>
        ${t[x.en] ? '<span class="cc-tem">✔ JÁ TENHO</span>' : ''}
        ${x.img ? `<img class="agua" loading="lazy" src="${esc(IMG(x.img))}" alt="" onerror="this.style.display='none'">` : ''}
        ${x.img ? `<img class="arma" loading="lazy" src="${esc(IMG(x.img))}" alt="" style="object-fit:contain;padding:18px" onerror="this.style.opacity=.15">` : '<div class="arma" style="display:flex;align-items:center;justify-content:center;font-size:46px;opacity:.5">📦</div>'}
        <div class="selos"><span class="selo" style="background:${tp[2]};color:#061018">${tp[0]} ${tp[1].toUpperCase()}</span></div>
        <div class="nm"><div class="nome-luz" style="--c:${tp[2]}">${esc(x.pt.toUpperCase())}</div><small>${x.pt !== x.en ? esc(x.en) : ''}<span class="cc-onde">📍 ${esc(x.onde || x.quem || 'veja as peças')}</span></small></div></div>`;
    }).join('') + (filtrados.length > limite ? `<button class="fm-mais" onclick="maisComo()">Mostrar mais (${filtrados.length - limite} restantes)</button>` : '')
      || '<p style="color:var(--dim);padding:20px;font-size:16px">Nada encontrado com esse nome.</p>';
    const nt = Object.keys(t).filter(k => window.COMO && window.COMO[k]).length;
    $q('#ccConta').textContent = `${filtrados.length} ITENS · VOCÊ MARCOU ${nt} COMO "JÁ TENHO"`;
  }
  window.maisComo = () => { limite += PAGINA; const g = $q('#ccGrade'), y = g.scrollTop; desenhar(); g.scrollTop = y; };

  /* ---------- detalhe ---------- */
  function passos(x) {
    const p = [];
    const req = x.requisito || '';
    const miss = (req.match(/Missões: ([^·]+)/) || [])[1];
    if (miss) p.push(`Conclua a(s) missão(ões) <em>${esc(miss.trim())}</em>.`);
    const rep = (req.match(/(Rank [^·]+|Reputação com [^·]+)/) || [])[1];
    if (x.quem && /Dojo/.test(x.onde)) p.push(`No <em>Dojo do seu clã</em>, pesquise a planta no <em>${esc(x.onde.split('·')[1] || 'laboratório')}</em> (ou entre num clã que já tenha).`);
    else if (x.quem && x.quem.startsWith('Corrida')) p.push(`Vá para <em>${esc(x.onde)}</em> e complete a <em>Corrida de K-Drive</em> do dia que dá esta planta.`);
    else if (x.quem) {
      if (rep) p.push(`Suba a reputação: <em>${esc(rep.trim())}</em>.`);
      p.push(`Vá até <em>${esc(x.onde)}</em> e fale com <em>${esc(x.quem)}</em> para pegar a planta.`);
    } else if (x.onde) p.push(`Vá para <em>${esc(x.onde)}</em>.`);
    const pecasDrop = (x.pecas || []).filter(c => c.onde && c.onde.length && c.n !== 'Blueprint');
    if (pecasDrop.length) p.push(`Farme as peças (veja a lista ao lado: cada uma mostra onde cai).`);
    if ((x.pecas || []).length) p.push(`Junte tudo e fabrique na <em>Forja</em> da sua nave.`);
    if (x.custo && /Platina/.test(x.custo)) p.push(`Ou, se preferir, compre pronto: <em>${esc(x.custo)}</em>.`);
    if (!p.length) p.push('Veja a explicação completa da Wiki na aba ao lado.');
    return p.map((t, i) => `<div class="cc-passo"><i>${i + 1}</i><div>${t}</div></div>`).join('');
  }
  /* ---------- MAPA ESTELAR: missão exata piscando (pedido do Lucas, 08/12/2026) ----------
     Lê o "onde cai" de cada peça (ex.: "Venus/Fossa (Assassination) (38,72%)") e vira ponto no mapa img/mapa/mapa_estelar.jpg (1920x1080). */
  const PL = { Mercury: ['Mercúrio', 43.3, 60.2], Venus: ['Vênus', 55, 68.8], Earth: ['Terra', 64.7, 50], Lua: ['Lua', 69.8, 49.8], Mars: ['Marte', 61.7, 31.5],
    Deimos: ['Deimos', 54.4, 35.5], Phobos: ['Fobos', 57.5, 27.5], Ceres: ['Ceres', 39.3, 26.2], Jupiter: ['Júpiter', 27.6, 49.4], Europa: ['Europa', 18.9, 49.8],
    Saturn: ['Saturno', 34.2, 77.3], Uranus: ['Urano', 49.7, 89.8], Neptune: ['Netuno', 75.6, 81.5], Pluto: ['Plutão', 87.9, 49.5], Sedna: ['Sedna', 66.5, 22.7],
    Eris: ['Éris', 50, 8.3], Void: ['Vazio', 7.8, 50.7], 'Kuva Fortress': ['Fortaleza Kuva', 22.9, 57.4], Zariman: ['Zariman', 8.3, 73.5], 'Höllvania': ['Höllvania (1999)', 68, 58], Rele: ['Relé (Simaris)', 30, 66] };
  const MISS = { Assassination: 'Assassinato', Defense: 'Defesa', Survival: 'Sobrevivência', Disruption: 'Disrupção', Excavation: 'Escavação', Spy: 'Espionagem',
    Capture: 'Captura', Exterminate: 'Extermínio', Rescue: 'Resgate', Sabotage: 'Sabotagem', 'Mobile Defense': 'Defesa Móvel', Interception: 'Interceptação',
    Hijack: 'Sequestro', 'Infested Salvage': 'Salvamento Infestado', Defection: 'Deserção', Hive: 'Colmeia', 'Dark Sector Survival': 'Setor Sombrio · Sobrevivência',
    'Dark Sector Defense': 'Setor Sombrio · Defesa', 'Dark Sector Excavation': 'Setor Sombrio · Escavação', 'Dark Sector Disruption': 'Setor Sombrio · Disrupção',
    Pursuit: 'Perseguição (Archwing)', Rush: 'Corrida (Archwing)', Skirmish: 'Escaramuça (Railjack)', Volatile: 'Volátil (Railjack)', Orphix: 'Orphix',
    Alchemy: 'Alquimia', 'Mirror Defense': 'Defesa Espelhada', Assault: 'Assalto', 'Void Flood': 'Inundação do Vazio', 'Void Cascade': 'Cascata do Vazio',
    'Void Armageddon': 'Armagedom do Vazio', Arena: 'Arena', Caches: 'Esconderijos', Sanctuary: 'Santuário', Conjunction: 'Conjunção', Netracells: 'Netracells' };
  const CHEFE = { 'Mercury/Tolstoj': 'Capitão Vor', 'Venus/Fossa': 'Jackal', 'Earth/Oro': 'Vay Hek', 'Mars/War': 'Tenente Lech Kril', 'Ceres/Exta': 'Lech Kril e Vor',
    'Jupiter/Themisto': 'Alad V', 'Saturn/Tethys': 'Sargas Ruk', 'Uranus/Titania': 'Tyl Regor', 'Neptune/Psamathe': 'Hyena Pack', 'Pluto/Hades': 'Ambulas',
    'Sedna/Merrow': 'Kela De Thaym', 'Europa/Naamah': 'Raptors', 'Phobos/Iliad': 'O Sargento', 'Lua/Plato': 'Lephantis', 'Eris/Mutalist Alad V': 'Alad V Mutalista' };
  const rot = s => (s.match(/Rotation ([A-C])/) || [])[1];
  const chance = s => (s.match(/\(([\d.,]+%)\)\s*$/) || [])[1] || '';
  function lerLugar(s) {
    let m = s.match(/^([A-Za-z ]+?)\/([^(,]+?)\s*\(([^)]+)\)/);
    if (m && PL[m[1].trim()]) {
      const pl = m[1].trim(), no = m[2].trim(), tp = m[3].trim(), ch = CHEFE[pl + '/' + no];
      return { pl, no, tipo: (MISS[tp] || tp) + (ch ? ' · chefe ' + ch : ''), r: rot(s), ch: chance(s), l: `${PL[pl][0]}/${no} (${MISS[tp] || tp})` };
    }
    if (/Mutalist Alad V/.test(s)) return { pl: 'Eris', no: 'Mutalist Alad V', tipo: 'Assassinato · use a Coordenada Mutalist', r: rot(s), ch: chance(s), l: 'Éris/Mutalist Alad V (Assassinato)' };
    if (/Vay Hek Frequency Triangulator/.test(s)) return { pl: 'Earth', no: 'Oro', tipo: 'Assassinato · Triangulador de Frequência (Vay Hek)', r: rot(s), ch: chance(s), l: 'Terra/Oro (Assassinato)' };
    if (/Sanctuary Onslaught/.test(s)) return { pl: 'Rele', no: (/Elite/.test(s) ? 'Elite ' : '') + 'Investida do Santuário', tipo: 'fale com Cephalon Simaris no Relé', r: rot(s), ch: chance(s) };
    if (/^Cephalon Simaris/.test(s)) { const q = (s.match(/Complete (.+?)\s*\(/) || [])[1]; return { pl: 'Rele', no: 'Cephalon Simaris', tipo: q ? `Planta: termine a missão "${q}"` : 'compre a planta com reputação', ch: chance(s) }; }
    m = s.match(/Void Storm \((\w+)\)/); if (m && PL[m[1]]) return { pl: m[1], no: 'Tempestade do Vazio', tipo: 'Railjack · Proxima de ' + PL[m[1]][0], r: rot(s), ch: chance(s) };
    m = s.match(/^H\u00f6llvania(?:\/([^(,]+))?/); if (m) return { pl: 'H\u00f6llvania', no: m[1] ? m[1].trim() : 'Höllvania', tipo: (t => MISS[t] || t)((s.match(/\(([A-Za-z ]+)\)/) || [])[1] || ''), r: rot(s), ch: chance(s), l: '' };
    if (/Wolf Of Saturn Six/.test(s)) return { pl: 'Saturn', no: 'Lobo de Saturno Seis', tipo: 'chefe que aparece no Nightwave (Saturno)', ch: chance(s) };
    if (/^Zariman/.test(s)) return { pl: 'Zariman', no: 'Chrysalith (contratos)', tipo: 'Contratos do Zariman', r: rot(s), ch: chance(s) };
    if (/Kuva Fortress|Taveuni|Rotuma|Nabuk|Koro|Pago|Tamu|Garus/.test(s) && !/\//.test(s)) return { pl: 'Kuva Fortress', no: 'Fortaleza Kuva', tipo: '', r: rot(s), ch: chance(s) };
    return null;
  }
  const PECA_PT = { Blueprint: 'Planta', Chassis: 'Chassi', Neuroptics: 'Neuroptics', Systems: 'Sistemas', Barrel: 'Cano', Receiver: 'Receptor', Stock: 'Coronha',
    Blade: 'Lâmina', Handle: 'Cabo', Hilt: 'Empunhadura', Head: 'Cabeça', Carapace: 'Carapaça', Cerebrum: 'Cérebro' };
  function lugaresEstelar(x) {
    const mapa = new Map();
    (x.pecas || []).forEach(c => (c.onde || []).forEach(s => {
      if (/Relic/.test(s)) return;
      const L = lerLugar(s); if (!L) return;
      const k = L.pl + '|' + L.no;
      const e = mapa.get(k) || { ...L, pecas: new Set(), rots: new Set(), best: 0 };
      e.pecas.add(PECA_PT[c.n] || c.n); if (L.r) e.rots.add(L.r);
      const v = parseFloat((L.ch || '0').replace(',', '.')); if (v > e.best) { e.best = v; e.ch = L.ch; }
      mapa.set(k, e);
    }));
    return [...mapa.values()].sort((a, b) => (a.pl === 'Rele') - (b.pl === 'Rele') || b.best - a.best);
  }
  function blocoEstelar(x, L) {
    const porPl = new Map(); L.forEach(e => { if (!porPl.has(e.pl)) porPl.set(e.pl, []); porPl.get(e.pl).push(e); });
    const alvos = [...porPl.entries()].slice(0, 8).map(([pl, es], i) => {
      const P = PL[pl], e = es[0], dir = (P[1] > 50 ? 'esq' : '') + (P[2] < 15 ? ' baixo' : P[2] > 85 ? ' cima' : '');
      return `<div class="cc-alvo ${dir}" style="left:${P[1]}%;top:${P[2]}%;animation-delay:${i * .15}s"><i></i><b>📍 ${esc(P[0].toUpperCase())} · ${esc(e.no)}${es.length > 1 ? ` <em>+${es.length - 1}</em>` : ''}<small>${esc([e.tipo, e.rots.size ? 'Rotação ' + [...e.rots].sort().join('/') : '', e.ch].filter(Boolean).join(' · '))}</small></b></div>`;
    }).join('');
    const lista = L.map(e => `<div class="cc-no"><span>${esc(PL[e.pl][0])} · ${esc(e.no)}<small>${esc([e.tipo, e.rots.size ? 'Rotação ' + [...e.rots].sort().join('/') : '', e.ch].filter(Boolean).join(' · '))}</small></span><b>${esc([...e.pecas].join(' · '))}</b></div>`).join('');
    const p1 = L[0], noRele = p1.pl === 'Rele';
    const chegar = noRele ? `<li>Vá a <b>qualquer Relé</b> e fale com <b>Cephalon Simaris</b>.</li><li>${esc(p1.tipo)}.</li>`
      : `<li>Na nave, abra a <b>Navegação</b> (mapa estelar).</li><li>Vá até <b>${esc(PL[p1.pl][0])}</b> e clique em <b>${esc(p1.no)}</b>.</li><li>${/Assassinato/.test(p1.tipo) ? 'Mate o chefe e repita até cair a peça.' : p1.rots.size ? `Fique até a <b>rotação ${[...p1.rots].sort().pop()}</b> (A, A, B, C…).` : 'Complete a missão e repita até cair a peça.'}</li>`;
    window._ccFontes = L.filter(e => e.pl !== 'Rele' && e.l).map(e => ({ p: PL[e.pl][0], l: e.l, ch: e.ch ? e.ch.replace('%', '') : '', r: e.rots.size ? 'Rot. ' + [...e.rots].sort().join('/') : '' }));
    window._ccFala = `${x.pt}: ` + L.slice(0, 4).map(e => `${e.pecas.size ? [...e.pecas].join(' e ') + ' em ' : ''}${PL[e.pl][0]}, ${e.no}${e.tipo ? ', ' + e.tipo : ''}`).join('. ') + '.';
    return `<div class="cartao hud"><h4>🪐 Mapa Estelar · onde fazer a missão</h4><div class="cc-est">
      <div class="cc-estm">${alvos}</div>
      <div class="cc-lado"><div class="cc-cx"><h5>ONDE FAZER</h5>${lista}</div>
        <div class="cc-cx"><h5>COMO CHEGAR</h5><ol class="cc-ol">${chegar}</ol></div>
        ${window._ccFontes.length ? `<button class="cc-bt ouro" onclick="abrirMapa('${jsq(x.pt)}', window._ccFontes)">🪐 Abrir no Mapa Estelar grande</button>` : ''}
        <button class="cc-bt" onclick="falarTexto(window._ccFala)">🔊 Ouvir onde fica</button></div></div></div>`;
  }

  function abrirComo(x) {
    if (!x) return;
    const estelar = lugaresEstelar(x), temMapa = estelar.length || (x.mapa && MAPAS[x.mapa]);
    const t = tenho(), ja = !!t[x.en];
    const tipos = (x.tipo || []).map(k => TIPO[k] ? `<span class="selo" style="background:${TIPO[k][2]};color:#061018;margin-right:6px">${TIPO[k][0]} ${TIPO[k][1].toUpperCase()}</span>` : '').join('');
    const wiki = 'https://wiki.warframe.com/w/' + encodeURIComponent((x.pagina || x.en).replace(/ /g, '_'));
    const fatos = `<div style="margin-bottom:10px">${tipos}</div><div class="cc-fatos">
      <div class="cc-fato" style="border-color:#7dffb0"><small>ONDE</small><b>${esc(x.onde || '—')}</b></div>
      <div class="cc-fato" style="border-color:#ffcf6a"><small>COM QUEM FALAR</small><b>${esc(x.quem || '—')}</b></div>
      <div class="cc-fato" style="border-color:#d9c4ff"><small>REQUISITO</small><b>${esc(x.requisito || 'Nenhum especial')}</b></div>
      <div class="cc-fato"><small>CUSTO</small><b>${esc(x.custo || '—')}</b></div></div>
      <button class="cc-bt tem ${ja ? 'on' : ''}" onclick="comoTenho('${jsq(x.en)}',this)">${ja ? '✔ JÁ TENHO' : '☐ JÁ TENHO'}</button>
      ${temMapa ? `<button class="cc-bt ouro" onclick="aba(2)">🗺 Ver no mapa onde fica</button>` : ''}
      <button class="cc-bt" onclick="window.open('${wiki}','_blank')">📖 Abrir na Wiki</button>`;
    const pecas = (x.pecas || []).length ? x.pecas.map(c => `<div class="cc-pc"><span>${esc(c.n === 'Blueprint' ? 'Planta (Blueprint)' : c.n)}<small>${c.onde && c.onde.length ? '📍 ' + c.onde.map(esc).join(' · ') : (c.n === 'Blueprint' ? 'com o vendedor / lugar acima' : 'recurso: veja em Onde farmar')}</small></span><b>×${c.q}</b></div>`).join('')
      : '<p class="cc-wiki">Não precisa fabricar: segue o processo do passo a passo.</p>';
    const abas = [['Como conseguir', fatos + `<div class="cartao hud"><h4>Passo a passo</h4>${passos(x)}</div>`],
      ['Peças (' + (x.pecas || []).length + ')', `<div class="cartao hud"><h4>Como fabricar</h4>${pecas}</div>`]];
    if (temMapa) {
      let html = estelar.length ? blocoEstelar(x, estelar) : '';
      if (x.mapa && MAPAS[x.mapa] && !(estelar.length && /railjack|zariman|sanctum|duviri/.test(x.mapa))) {
        const M = MAPAS[x.mapa], quem = x.quem && !/Planta|Corrida|Pesquisa|Mercado/.test(x.quem) ? x.quem : '';
        const comoChegar = /Cetus|Fortuna|Necralisk/.test(M[5]) ? `<p style="font-size:16px;margin:10px 0 0;color:#cfe3ee">📍 O ponto piscando é <b>${esc(M[5])}</b>: é lá que ficam os vendedores e onde começam as missões (Bounties). ${quem ? `Fale com <b>${esc(quem)}</b> dentro da cidade.` : ''}</p>` : '';
        html += `<div class="cartao hud"><h4>🗺 ${esc(M[0])}</h4><div class="cc-mapa" style="aspect-ratio:${M[2]};height:auto;max-height:68vh;background-size:contain;background-repeat:no-repeat;background-image:url(${M[1]})"><div class="cc-alvo ${M[3] > 62 ? 'esq' : ''}" style="left:${M[3]}%;top:${M[4]}%"><i></i><b>📍 ${esc(M[5].toUpperCase())}<small>${esc(quem ? 'Fale com ' + quem : x.onde || '')}</small></b></div></div>${comoChegar}</div>`;
        if (!estelar.length) window._ccFala = `${x.pt}: vá para ${x.onde || M[0]}${quem ? ' e fale com ' + quem : ''}.`;
      }
      abas.push(['🗺 Mapa', html]);
    }
    abas.push(['Wiki (inglês)', `<div class="cartao hud"><h4>Explicação completa da Wiki</h4><p class="cc-wiki">${esc(x.wiki_en || 'A Wiki não tem um texto de aquisição para este item.')}</p></div>`]);
    abrirDet(esc(x.pt), esc((x.pt !== x.en ? x.en + ' · ' : '') + 'Como conseguir'), IMG(x.img), abas);
    window.textoFala = `${x.pt}. Onde: ${x.onde || 'veja as peças'}. ${x.quem ? 'Fale com ' + x.quem + '.' : ''} ${x.requisito ? 'Requisito: ' + x.requisito + '.' : ''} ${x.custo ? 'Custo: ' + x.custo + '.' : ''}`;
    try { textoFala = window.textoFala; } catch (e) {}
  }
  window.abrirComoI = i => abrirComo(filtrados[i]);
  window.abrirComoNome = en => carregar(() => abrirComo(ITENS.find(x => x.en === en)));
  window.comoTenho = (en, b) => {
    const t = tenho(); if (t[en]) delete t[en]; else t[en] = 1; localStorage.bw_tenho = JSON.stringify(t);
    if (b) { b.classList.toggle('on', !!t[en]); b.textContent = t[en] ? '✔ JÁ TENHO' : '☐ JÁ TENHO'; }
    desenhar();
  };

  /* ---------- filtros ---------- */
  document.querySelectorAll('#ccClasses button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#ccClasses button').forEach(z => z.classList.remove('on')); b.classList.add('on');
    classe = b.dataset.c; limite = PAGINA; $q('#ccGrade').scrollTop = 0; desenhar();
  });
  document.querySelectorAll('#ccOrigens button[data-o]').forEach(b => b.onclick = () => {
    document.querySelectorAll('#ccOrigens button[data-o]').forEach(z => z.classList.remove('on')); b.classList.add('on');
    origem = b.dataset.o; limite = PAGINA; desenhar();
  });
  $q('#ccFalta').onclick = () => { soFalta = !soFalta; $q('#ccFalta').classList.toggle('on', soFalta); limite = PAGINA; desenhar(); };
  $q('#ccBusca').oninput = () => { limite = PAGINA; carregar(); desenhar(); };
  $q('#ccLimpa').onclick = () => { $q('#ccBusca').value = ''; desenhar(); $q('#ccBusca').focus(); };

  const _ir = window.ir;
  window.ir = function (id) { const r = _ir.apply(this, arguments); if (id === 'conseguir') { carregar(); setTimeout(() => $q('#ccBusca').focus(), 80); } else if (id === 'farmar') carregar(); return r; };

  /* ---------- menu do topo e cartão na tela inicial ---------- */
  document.querySelectorAll('.topo nav').forEach(nv => {
    if (nv.querySelector('[data-t="conseguir"]')) return;
    const b = document.createElement('button'); b.dataset.t = 'conseguir'; b.textContent = 'Como conseguir'; b.onclick = () => ir('conseguir');
    const ref = nv.querySelector('[data-t="farmar"]') || nv.querySelector('[data-t="armas"]'); ref ? ref.insertAdjacentElement('afterend', b) : nv.appendChild(b);
  });
  const opc = $q('#capa .opcoes');
  if (opc && !opc.querySelector('[data-como]')) opc.insertAdjacentHTML('beforeend', `<button class="op" data-como="1" onclick="ir('conseguir')" style="--c:#7dffb0"><div class="arte" style="background-image:url(img/mundo/deimos.jpg)"></div><img class="fg" src="img/comp/KavatBreedCrescentVulpaphyla.png" alt="" style="object-fit:contain"><div class="rot"><b>Como conseguir</b><small>Onde ir, com quem falar, requisitos, peças e mapa de cada item</small></div></button>`);
})();
