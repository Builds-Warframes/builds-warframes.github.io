/* Builds Warframes — MAIS JOGADOS (pedido do Lucas, 06/12/2026)
   Top 5 Warframes e Top 5 armas que a comunidade mais joga e mais gosta, com as builds de cada um.
   Os números vêm de site/dados/populares.js (motor/populares.py: Overframe + warframe.market + disposição de Riven).
   O admin atualiza pelos botões da aba Atualização e publica. */
(function () {
  const P = window.POPULARES, D = window.D || window.DADOS || {};
  const $q = s => document.querySelector(s);
  const chave = n => (n || '').replace(/[^A-Za-z0-9]/g, '');
  const esc2 = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = n => (n || 0).toLocaleString('pt-BR');
  const CORES = ['#ff3b3b', '#e8b84a', '#ff8a2a', '#a35cff', '#33d6e8'];
  const ABAS = [['warframes', 'Warframes'], ['geral', 'Armas (todas)'], ['pri', 'Primárias'], ['sec', 'Secundárias'], ['mel', 'Corpo a corpo']];

  document.head.insertAdjacentHTML('beforeend', `<style>
  #populares{background:linear-gradient(180deg,rgba(3,6,12,.82),rgba(3,6,12,.94)),url(img/capa.jpg) center/cover}
  #populares .pp-caixa{position:absolute;top:92px;left:0;right:0;bottom:0;overflow-y:auto;padding:10px 3vw 40px}
  #populares h2{font-size:26px;letter-spacing:.2em;color:#fff;text-align:center;margin:6px 0 2px}
  #populares .pp-sub{text-align:center;color:#a9d8e8;font-size:13px;margin-bottom:12px}
  #populares .pp-abas{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}
  #populares .pp-abas button{padding:9px 16px;border:1px solid rgba(120,220,255,.4);background:rgba(10,30,50,.7);color:#dce8f2;cursor:pointer;letter-spacing:.08em;border-radius:4px;font:inherit}
  #populares .pp-abas button.on{background:linear-gradient(180deg,#2c7fc0,#14507e);border-color:#7cc8ff;color:#fff;box-shadow:0 0 12px rgba(95,230,255,.5)}
  .pp-item{display:grid;grid-template-columns:70px 170px 1fr;gap:16px;align-items:start;border:1px solid rgba(120,220,255,.25);border-left:4px solid var(--c);border-radius:8px;
    background:linear-gradient(90deg,rgba(14,40,66,.85),rgba(6,18,32,.85));padding:14px;margin:0 auto 12px;max-width:1150px}
  .pp-pos{font-size:42px;font-weight:700;color:var(--c);text-shadow:0 0 14px var(--c);text-align:center;line-height:1}
  .pp-pos small{display:block;font-size:11px;letter-spacing:.1em;color:#a9d8e8;margin-top:6px}
  .pp-img{width:170px;height:150px;object-fit:contain;cursor:pointer;filter:drop-shadow(0 0 12px rgba(95,230,255,.35))}
  .pp-nome{font-size:20px;color:#fff;letter-spacing:.08em;cursor:pointer}.pp-nome small{font-size:12px;color:#a9d8e8;margin-left:8px;letter-spacing:0}
  .pp-barra{height:8px;background:rgba(255,255,255,.08);border-radius:4px;margin:6px 0 8px;overflow:hidden}.pp-barra i{display:block;height:100%;background:var(--c);box-shadow:0 0 8px var(--c)}
  .pp-fontes{display:flex;gap:6px;flex-wrap:wrap;font-size:12px}.pp-fontes span{border:1px solid rgba(120,220,255,.3);border-radius:12px;padding:3px 9px;color:#cfe9f5;background:rgba(0,0,0,.3)}
  .pp-mods{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 4px}.pp-mods div{width:64px;text-align:center;font-size:10px;color:#cfe9f5;line-height:1.15}
  .pp-mods img{width:60px;display:block;margin:0 auto 2px}
  .pp-h{font-size:12px;letter-spacing:.14em;color:#5fe6ff;text-transform:uppercase;margin-top:10px}
  .pp-com a{display:flex;justify-content:space-between;gap:10px;padding:6px 8px;border-bottom:1px solid rgba(95,230,255,.12);color:#dce8f2;text-decoration:none;font-size:13px}
  .pp-com a:hover{background:rgba(95,230,255,.1)}.pp-com b{color:#ffe08a;white-space:nowrap;font-weight:400}
  .pp-btn{margin-top:10px;padding:8px 14px;border:1px solid #7cc8ff;border-radius:5px;background:linear-gradient(180deg,#2c7fc0,#14507e);color:#fff;cursor:pointer;font:inherit;font-size:13px;letter-spacing:.08em}
  .pp-nota{max-width:1150px;margin:16px auto 0;font-size:12px;color:#8fb3c4;line-height:1.6}
  @media (max-width:760px){.pp-item{grid-template-columns:46px 1fr}.pp-img{width:110px;height:100px}.pp-item>div:nth-child(3){grid-column:1/-1}.pp-pos{font-size:30px}}
  </style>`);

  /* ---------- tela ---------- */
  if (!$q('#populares')) {
    const ref = $q('#rankings');
    ref.insertAdjacentHTML('afterend', `<section class="tela" id="populares"><div class="topo"></div>
      <div class="pp-caixa"><h2>MAIS JOGADOS</h2><div class="pp-sub" id="ppSub"></div>
      <div class="pp-abas" id="ppAbas">${ABAS.map((a, i) => `<button data-k="${a[0]}" class="${i ? '' : 'on'}">${a[1]}</button>`).join('')}</div>
      <div id="ppLista"></div>
      <div class="pp-nota">Como é feito: juntamos fontes reais da comunidade — <b>Overframe</b> (quantas builds os jogadores publicaram e os votos de cada build),
      <b>warframe.market</b> (quantas trocas do conjunto Prime nos últimos 90 dias) e, nas armas, a <b>disposição de Riven</b> (dado oficial da Digital Extremes: quanto menos bolinhas, mais usada).
      Cada fonte vira uma nota de 0 a 100 e a nota final é a média. As builds da comunidade abrem no Overframe; os mods mostrados são a build do app.</div></div></section>`);
    const t1 = ref.querySelector('.topo'), t2 = $q('#populares .topo');
    if (t1 && t2) t2.innerHTML = t1.innerHTML;
  }

  function buildApp(e, ehWF) {
    const it = ehWF ? D.warframes.find(w => w.en === e.en) : D.armas.find(a => a.en === e.en);
    if (!it || !it.builds || !it.builds.length) return { it, html: '' };
    const b = it.builds[0], mods = (b.mods || []).slice(0, 10);
    const html = `<div class="pp-h">Build do app: ${esc2(b.nome)}${b.formas ? ` · ${b.formas} Formas` : ''}</div><div class="pp-mods">${mods.map(n => {
      const m = (D.mods || {})[n] || {}; const nm = m.pt || n;
      return `<div title="${esc2(n)}">${m.img ? `<img loading="lazy" src="img/mods/${chave(n)}.png" alt="">` : ''}${esc2(nm)}</div>`;
    }).join('')}</div>`;
    return { it, html };
  }

  function desenhar(k) {
    const ehWF = k === 'warframes';
    const lista = ((ehWF ? P.warframes : (P.armas || {})[k]) || []).slice(0, 5);
    const q = P.quando || {};
    $q('#ppSub').textContent = ehWF ? `Top 5 Warframes da comunidade · ranking de ${q.rank_wf || '—'} · builds de ${q.builds_wf || '—'}`
      : `Top 5 armas da comunidade · ranking de ${q.rank_armas || '—'} · builds de ${q.builds_armas || '—'}`;
    $q('#ppLista').innerHTML = lista.map((e, i) => {
      const { it, html } = buildApp(e, ehWF), f = e.fontes || {};
      const abrir = it ? (ehWF ? `abrirWF('${esc2(e.en).replace(/&#39;/g, "\\'")}')` : `abrirArma(${D.armas.indexOf(it)})`) : '';
      const fontes = [f.overframe ? `🛠 ${num(f.overframe.builds)} builds no Overframe` : '', f.market ? `💠 ${num(f.market.trocas90)} trocas em 90 dias (warframe.market)` : '',
        f.disp ? `🎲 Riven ${'●'.repeat(Math.round(f.disp.valor))}${'○'.repeat(Math.max(0, 5 - Math.round(f.disp.valor)))} (oficial)` : ''].filter(Boolean);
      const com = (e.builds || []).map(b => `<a href="${esc2(b.url)}" target="_blank" rel="noopener"><span>${esc2(b.titulo)}${b.item && b.item !== e.en ? ` <small style="color:#8fb3c4">(${esc2(b.item)})</small>` : ''}<br><small style="color:#8fb3c4">por ${esc2(b.autor)} · ${b.formas || 0} Formas</small></span><b>▲ ${num(b.votos)} votos</b></a>`).join('');
      return `<div class="pp-item" style="--c:${CORES[i]}"><div class="pp-pos">${i + 1}º<small>${e.pontos} pts</small></div>
        <img class="pp-img" src="${esc2(it ? it.img : e.img)}" alt="" onclick="${abrir}" onerror="this.style.opacity=.15">
        <div><div class="pp-nome" onclick="${abrir}">${esc2((ehWF ? e.en : e.pt || e.en).toUpperCase())}${!ehWF && e.pt !== e.en ? `<small>${esc2(e.en)}</small>` : ''}</div>
        <div class="pp-barra"><i style="width:${Math.max(4, e.pontos)}%"></i></div><div class="pp-fontes">${fontes.map(x => `<span>${x}</span>`).join('')}</div>
        ${html}${com ? `<div class="pp-h">Builds mais votadas da comunidade (Overframe)</div><div class="pp-com">${com}</div>` : ''}
        ${abrir ? `<button class="pp-btn" onclick="${abrir}">Ver todas as builds, Helminth e farm ›</button>` : ''}</div></div>`;
    }).join('') || '<p style="text-align:center;color:#a9d8e8;padding:30px">Ainda sem dados. O administrador atualiza pelo painel.</p>';
  }
  document.querySelectorAll('#ppAbas button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#ppAbas button').forEach(z => z.classList.remove('on')); b.classList.add('on'); desenhar(b.dataset.k);
  });
  if (P) desenhar('warframes');
  else $q('#ppLista').innerHTML = '<p style="text-align:center;color:#a9d8e8;padding:30px">Ainda sem dados. O administrador atualiza pelo painel.</p>';

  /* ---------- menu do topo e cartão na tela principal ---------- */
  document.querySelectorAll('.topo nav').forEach(nv => {
    if (nv.querySelector('[data-t="populares"]')) return;
    const b = document.createElement('button'); b.dataset.t = 'populares'; b.textContent = 'Mais jogados'; b.onclick = () => ir('populares');
    const rk = nv.querySelector('[data-t="rankings"]'); rk ? rk.insertAdjacentElement('afterend', b) : nv.prepend(b);
  });
  const opc = $q('#capa .opcoes');
  const top1 = P && P.warframes && P.warframes[0] && D.warframes.find(w => w.en === P.warframes[0].en);
  if (opc && !opc.querySelector('[data-pop]')) {
    const rk = [...opc.querySelectorAll('.op')].find(o => (o.getAttribute('onclick') || '').includes("'rankings'"));
    const html = `<button class="op" data-pop="1" onclick="ir('populares')" style="--c:#ffe08a"><div class="arte" style="background-image:url(img/capa.jpg)"></div><img class="fg cut" src="${top1 ? top1.img : 'img/wf/PaxDuviricus.png'}" alt="" style="object-fit:contain"><div class="rot"><b>Mais jogados</b><small>Top 5 Warframes e armas da comunidade, com builds</small></div></button>`;
    rk ? rk.insertAdjacentHTML('afterend', html) : opc.insertAdjacentHTML('afterbegin', html);
  }
})();
