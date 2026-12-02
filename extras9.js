/* Builds Warframes — aba RELÍQUIAS (o que tem dentro e onde cai, levando ao mapa) + relíquias dentro de cada planeta */
(function () {
  const R = window.RELIQUIAS || [];
  const IMG = t => `img/reliquias/${['Lith', 'Meso', 'Neo', 'Axi', 'Requiem'].includes(t) ? t : 'Lith'}.png`;
  const COR = { Common: '#d8b48a', Uncommon: '#dfe6ee', Rare: '#ffd36a' };
  const NOMER = { Common: 'Comum', Uncommon: 'Incomum', Rare: 'Rara' };
  const css = document.createElement('style');
  css.textContent = `
  #reliquias{background:radial-gradient(ellipse at 50% 30%,#2a2210 0%,#05080f 70%)}
  #reliquias .grade{height:calc(100vh - 240px)}
  .rl-abas{display:flex;justify-content:center;gap:6px;margin:-4px 0 10px;flex-wrap:wrap}
  .rl-abas button{padding:8px 14px;border:1px solid var(--line);font-size:14px;color:var(--dim);letter-spacing:.1em}
  .rl-abas button.on{color:#fff;border-color:var(--gold);background:rgba(226,189,110,.15)}
  .gr{position:relative;height:210px;border:1px solid rgba(226,189,110,.35);overflow:hidden;cursor:pointer;background:radial-gradient(circle at 50% 40%,rgba(226,189,110,.22),#05080f 70%);transition:.25s}
  .gr:hover{border-color:var(--gold);box-shadow:0 0 22px rgba(226,189,110,.45);transform:translateY(-3px)}
  .gr img{position:absolute;left:50%;top:8%;height:58%;transform:translateX(-50%);filter:drop-shadow(0 0 14px rgba(255,210,122,.6));transition:transform .5s}
  .gr:hover img{transform:translateX(-50%) scale(1.1)}
  .gr .nm{position:absolute;left:0;right:0;bottom:0;padding:10px;text-align:center;background:linear-gradient(0deg,rgba(2,5,10,.95),transparent)}
  .gr .nm small{display:block;font-size:12px;margin-top:3px;color:#c8d6e2}
  .gr .fora{position:absolute;right:8px;top:8px;font-size:11px;padding:2px 7px;border:1px solid #ff8f8f;color:#ffb0b0;letter-spacing:.08em}
  .dentro{display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-bottom:1px solid rgba(95,230,255,.12);font-size:15px;cursor:pointer}
  .dentro:hover{background:rgba(95,230,255,.08)}
  .onde-pl{margin-bottom:10px}.onde-pl b{display:block;font-size:13px;letter-spacing:.15em;color:var(--cy);margin:8px 0 4px;text-transform:uppercase}`;
  document.head.appendChild(css);

  document.querySelector('#guias').insertAdjacentHTML('beforebegin', `<section class="tela" id="reliquias"><div class="topo">${TOPO}</div>
    <div class="busca-wf"><input id="buscaRl" placeholder="Relíquia ou item dentro dela (ex.: Lith A1, Saryn Prime…)" autocomplete="off"><div class="sugest" id="sugestRl"></div></div>
    <div class="rl-abas" id="rlAbas"></div><div class="grade" id="gradeRl"></div></section>`);
  document.querySelectorAll('#reliquias .topo .voltar').forEach(b => { b.removeAttribute('onclick'); b.innerHTML = '← VOLTAR'; b.addEventListener('click', e => { e.preventDefault(); voltar(); }); });
  document.querySelectorAll('#reliquias .topo .marca').forEach(mk => mk.addEventListener('click', () => { ir('capa'); }));
  let tier = 'todas', soAtivas = true, termoR = '';
  const ABAS_R = [['todas', 'Todas'], ['Lith', 'Lith'], ['Meso', 'Meso'], ['Neo', 'Neo'], ['Axi', 'Axi'], ['Requiem', 'Requiem']];
  function abas() {
    document.getElementById('rlAbas').innerHTML = ABAS_R.map(([k, n]) => `<button class="${k === tier ? 'on' : ''}" data-k="${k}">${n}</button>`).join('') +
      `<button class="${soAtivas ? 'on' : ''}" data-at="1">${soAtivas ? '✔ Só as que caem agora' : 'Mostrar só as que caem agora'}</button>`;
    document.querySelectorAll('#rlAbas button').forEach(b => b.onclick = () => { if (b.dataset.at) soAtivas = !soAtivas; else tier = b.dataset.k; abas(); desenha(); });
  }
  function bate(r, q) { if (!q) return true; const n = norm(q); return norm(r.n).includes(n) || r.dentro.some(d => norm(d.n).includes(n)); }
  function desenha() {
    const l = R.filter(r => (tier === 'todas' || r.t === tier) && (!soAtivas || r.ativa) && bate(r, termoR));
    document.getElementById('gradeRl').innerHTML = l.slice(0, 300).map(r => `<div class="gr" onclick="abrirReliquia('${r.n}')">${r.ativa ? '' : '<span class="fora">FORA DE ROTAÇÃO</span>'}<img loading="lazy" src="${IMG(r.t)}" alt=""><div class="nm"><div class="nome-luz" style="--c:#ffcf6a">${r.n.toUpperCase()}</div><small>${r.ativa ? r.onde.length + ' missões · ' + [...new Set(r.onde.map(o => o.p))].slice(0, 3).join(', ') : 'Só de quem já tem / Market'}</small></div></div>`).join('') || '<p style="grid-column:1/-1;text-align:center;color:#8396a8">Nenhuma relíquia encontrada.</p>';
  }
  const inp = document.getElementById('buscaRl'), sug = document.getElementById('sugestRl');
  inp.oninput = () => {
    termoR = inp.value.trim().length >= 2 ? inp.value.trim() : ''; desenha();
    if (!termoR) { sug.classList.remove('on'); return; }
    const l = R.filter(r => bate(r, termoR)).slice(0, 8);
    sug.innerHTML = l.map(r => `<div data-n="${r.n}"><img src="${IMG(r.t)}"><span>${r.n}${r.ativa ? '' : ' <small style="color:#ff9b9b">(fora de rotação)</small>'}</span></div>`).join('');
    sug.classList.toggle('on', l.length > 0);
    sug.querySelectorAll('div').forEach(d => d.onclick = () => { sug.classList.remove('on'); abrirReliquia(d.dataset.n); });
  };
  abas(); desenha();

  window.abrirReliquia = nome => {
    const r = R.find(x => x.n === nome); if (!r) return;
    const dentro = `<div class="cartao hud"><h4>O que tem dentro (Intacta)</h4>${r.dentro.map(d => `<div class="dentro" onclick="window.open('${MK(d.n.replace(' Blueprint', ''))}','_blank')"><span style="color:${COR[d.r] || '#fff'}">${d.n}</span><small style="color:${COR[d.r] || '#8396a8'}">${NOMER[d.r] || d.r}</small></div>`).join('') || '<p>Sem informação.</p>'}
      <p style="font-size:13px;color:#8396a8;margin-top:8px">Clique num item para abrir no Warframe Market. Abra a relíquia numa Fissura do Vazio do mesmo tipo (${r.t}).</p></div>`;
    const porPl = {};
    r.onde.forEach(o => (porPl[o.p] = porPl[o.p] || []).push(o));
    const onde = r.ativa ? `<div class="cartao hud"><h4>Onde farmar a ${r.n}</h4><button class="mod" style="font-size:15px!important;padding:10px 14px!important;margin-bottom:8px" onclick="verReliquiaNoMapa('${r.n}')">🪐 Ver no mapa</button>
        ${Object.entries(porPl).map(([p, os]) => `<div class="onde-pl"><b>${p}</b>${os.map(o => `<div class="linha"><span>${o.no} · ${o.r}${o.rot ? ' · rotação ' + o.rot : ''}</span><b>${o.ch ? o.ch + '%' : ''}</b></div>`).join('')}</div>`).join('')}</div>`
      : `<div class="cartao hud"><h4>Fora de rotação</h4><p>Esta relíquia não cai em nenhuma missão agora ("vaulted"). Dá para comprar de outros jogadores no Warframe Market.</p><button class="mod" style="margin-top:8px" onclick="window.open('${MK(r.n + ' Relic')}','_blank')">🛒 Procurar no Warframe Market</button></div>`;
    textoFala = `Relíquia ${r.n}. ${r.ativa ? 'Cai em ' + [...new Set(r.onde.map(o => o.p))].join(', ') : 'Está fora de rotação'}.`;
    abrirDet(r.n, r.ativa ? `${r.onde.length} missões` : 'Fora de rotação', IMG(r.t), [['Conteúdo', dentro], ['Onde farmar', onde]]);
  };
  window.verReliquiaNoMapa = nome => { const r = R.find(x => x.n === nome); if (r) abrirMapa(nome + ' (relíquia)', r.onde); };

  /* relíquias dentro de cada planeta (nova aba no detalhe do planeta) */
  const _abrirPl = abrirPlanetaInfo;
  abrirPlanetaInfo = function (en) {
    _abrirPl(en);
    const p = (window.PLANETAS || []).find(x => x.en === en); if (!p) return;
    const rels = R.filter(r => r.onde.some(o => o.pe === en));
    const html = `<div class="cartao hud"><h4>Relíquias que caem em ${p.pt} (${rels.length})</h4>${rels.map(r => `<div class="linha" style="cursor:pointer" onclick="abrirReliquia('${r.n}')"><span><img src="${IMG(r.t)}" style="width:28px;vertical-align:middle;margin-right:8px">${r.n}</span><b>${r.onde.filter(o => o.pe === en).map(o => o.no).join(', ')}</b></div>`).join('') || '<p>Nenhuma relíquia cai neste planeta agora.</p>'}</div>`;
    const abasEl = document.getElementById('abas'), cont = document.getElementById('conteudo');
    abasEl.insertAdjacentHTML('beforeend', `<button onclick="aba(${abasEl.children.length})">Relíquias</button>`);
    cont.insertAdjacentHTML('beforeend', `<div class="secao">${html}</div>`);
  };

  /* menu do topo e cartão na tela principal */
  document.querySelectorAll('.topo nav').forEach(n => { if (!n.querySelector('[data-t="reliquias"]')) { const b = document.createElement('button'); b.dataset.t = 'reliquias'; b.textContent = 'Relíquias'; b.onclick = () => ir('reliquias'); const pl = n.querySelector('[data-t="planetas"]'); pl ? pl.insertAdjacentElement('afterend', b) : n.appendChild(b); } });
  const op = document.querySelector('#capa .opcoes');
  if (op && !op.querySelector('[data-rl]')) op.insertAdjacentHTML('beforeend', `<button class="op" data-rl="1" onclick="ir('reliquias')" style="--c:#ffcf6a"><div class="arte" style="background-image:url(img/fundos/f04.jpg)"></div><img class="fg" src="img/reliquias/Axi.png" alt=""><div class="rot"><b>Relíquias</b><small>Conteúdo · Onde farmar</small></div></button>`);
})();
