/* Builds Warframes — TELA DE CADA WARFRAME (pedido do Lucas, 03/12/2026)
   - cada Warframe com a SUA arte atrás dele (img/wf_fundo/<Nome>.jpg, baixada da wiki oficial);
   - a BUILD SUGERIDA sempre aparece embaixo: Opção 1, 2, 3 (cada Warframe tem as dele), 8 mods com foto,
     os 2 arcanos, Força/Duração/Alcance/Eficiência e as 4 habilidades com o que cada uma faz. */
(function () {
  const $q = s => document.querySelector(s);
  const chave = n => (n || '').replace(/[^A-Za-z0-9]/g, '');
  const Dd = window.DADOS || {};
  const arcImg = n => { const a = (window.ARCANOS || []).find(x => x.n === n); return a ? a.img : `img/mods/${chave(n)}.png`; };
  const css = document.createElement('style');
  css.textContent = `
  #detalhe.wf-arte{background-size:cover!important;background-position:center 22%!important}
  #detalhe.wf-arte .ceu{background:transparent!important}
  #wfBuild{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:min(1080px,64vw);z-index:30;padding:10px 14px 12px;
    border:1px solid rgba(95,230,255,.45);border-radius:6px;background:linear-gradient(180deg,rgba(6,18,32,.9),rgba(2,8,16,.96));
    box-shadow:0 0 30px rgba(0,180,255,.25);color:#dce8f2}
  #wfBuild .wb-cab{display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap}
  #wfBuild .wb-cab b{letter-spacing:.2em;color:#5fe6ff;font-size:13px}
  #wfBuild .wb-op{all:unset;box-sizing:border-box;padding:3px 10px;font-size:12px;border:1px solid rgba(95,230,255,.35);background:rgba(0,30,50,.5);color:#cfe;border-radius:3px;cursor:pointer}
  #wfBuild .wb-op.on{background:linear-gradient(180deg,rgba(95,230,255,.35),rgba(42,168,255,.2));border-color:#5fe6ff;color:#fff}
  #wfBuild .wb-atr{margin-left:auto;font-size:12px;color:#9fb2c8}#wfBuild .wb-atr b{color:#fff}
  #wfBuild .wb-cartas{display:flex;gap:6px;align-items:flex-start;overflow-x:auto}
  #wfBuild .wb-c{width:80px;flex:0 0 80px;text-align:center;cursor:pointer}
  #wfBuild .wb-c img{width:80px;height:112px;object-fit:contain}
  #wfBuild .wb-c small{display:block;font-size:10px;line-height:1.15;color:#cfe}
  #wfBuild .wb-sep{width:1px;align-self:stretch;background:rgba(255,207,106,.5);margin:0 4px}
  #wfBuild .wb-habs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}
  #wfBuild .wb-hab{border:1px solid rgba(95,230,255,.25);padding:5px 8px;border-radius:4px;background:rgba(0,30,50,.45)}
  #wfBuild .wb-hab b{color:#ffcf6a;font-size:12px}#wfBuild .wb-hab div{font-size:11px;color:#b8c8da;line-height:1.3}
  #wfBuild .wb-min{all:unset;position:absolute;top:6px;right:8px;background:none;border:0;color:#9fb2c8;cursor:pointer;font-size:14px}
  #wfBuild.fechado .wb-cartas,#wfBuild.fechado .wb-habs{display:none}`;
  document.head.appendChild(css);

  function painel(w, i) {
    const b = w.builds[i] || w.builds[0], H = (window.HABILIDADES || {})[w.en.replace(/ Prime$/, '')] || (window.HABILIDADES || {})[w.en] || [];
    const atr = b.atr ? `<span class="wb-atr">Força <b>${b.atr.forca}</b> · Duração <b>${b.atr.dur}</b> · Alcance <b>${b.atr.alc}</b> · Eficiência <b>${b.atr.efi}</b> · ${b.formas} Formas</span>` : '';
    const arcs = (b.arc || []).slice(0, 2);
    return `<button class="wb-min" title="Mostrar/esconder" onclick="this.parentNode.classList.toggle('fechado')">▾</button>
      <div class="wb-cab"><b>BUILD SUGERIDA</b>${w.builds.map((x, k) => `<button class="wb-op ${k === i ? 'on' : ''}" onclick="wfOpcao(${k})">Opção ${k + 1} · ${x.nome}</button>`).join('')}${atr}</div>
      <div class="wb-cartas">${b.mods.map(n => `<div class="wb-c" title="${n}" onclick="pop&&pop(event,'${n.replace(/'/g, "\\'")}')"><img src="img/mods/${chave(n)}.png" loading="lazy" onerror="this.style.opacity=.15"><small>${(Dd.mods && Dd.mods[n] && Dd.mods[n].pt) || n}</small></div>`).join('')}
        ${arcs.length ? `<div class="wb-sep"></div>${arcs.map(n => `<div class="wb-c" title="${n}"><img src="${arcImg(n)}" loading="lazy" onerror="this.style.opacity=.15"><small>${n}</small></div>`).join('')}` : '<div class="wb-sep"></div><small style="color:var(--dim);align-self:center">Build iniciante: sem arcanos</small>'}</div>
      <div class="wb-habs">${(w.hab || []).slice(0, 4).map((h, k) => { const d = (H.find(x => x.n === h) || H[k] || {}).d || ''; return `<div class="wb-hab"><b>${k + 1} · ${h}</b><div>${d}</div></div>`; }).join('')}</div>`;
  }
  let atualWF = null;
  window.wfOpcao = i => { if (!atualWF) return; const el = $q('#wfBuild'); if (el) el.innerHTML = painel(atualWF, i); };

  const _abrir = window.abrirWF;
  if (typeof _abrir !== 'function') return;
  window.abrirWF = abrirWF = function (nome) {
    const r = _abrir.apply(this, arguments);
    const w = (Dd.warframes || []).find(x => x.en === nome) || (Dd.warframes || [])[0];
    atualWF = w;
    const det = $q('#detalhe');
    det.classList.remove('wf-arte'); det.style.backgroundImage = '';
    const arte = `img/wf_fundo/${chave(w.en)}.jpg`, alt = `img/wf_fundo/${chave(w.en.replace(/ Prime$/, ''))}.jpg`;
    const usa = src => { det.classList.add('wf-arte'); det.style.backgroundImage = `linear-gradient(90deg,rgba(4,8,16,.82),rgba(4,8,16,.05) 30%,rgba(4,8,16,.05) 70%,rgba(4,8,16,.82)),linear-gradient(180deg,rgba(4,8,16,.25),transparent 40%,rgba(4,8,16,.9) 78%),url(${src})`; };
    const im = new Image(); im.onload = () => atualWF === w && usa(arte);
    im.onerror = () => { const i2 = new Image(); i2.onload = () => atualWF === w && usa(alt); i2.src = alt; };
    im.src = arte;
    let el = $q('#wfBuild'); if (!el) { el = document.createElement('div'); el.id = 'wfBuild'; }
    /* logo depois da imagem do Warframe: no celular em pé a build fica no fluxo da tela, abaixo dele */
    const heroi = det.querySelector('.det-heroi'); if (heroi) heroi.after(el); else det.appendChild(el);
    if (w.builds && w.builds.length) el.innerHTML = painel(w, 0); else el.remove();
    /* celular deitado (tela baixa): começa recolhida para não tampar o Warframe; o ▾ abre */
    el.classList.toggle('fechado', matchMedia('(orientation:landscape) and (max-height:520px)').matches);
    return r;
  };
  /* sair do Warframe (arma, outra tela): o painel e a arte somem */
  const _fd = window.fecharDet;
  if (typeof _fd === 'function') window.fecharDet = fecharDet = function () { atualWF = null; const el = $q('#wfBuild'); if (el) el.remove(); const det = $q('#detalhe'); if (det) { det.classList.remove('wf-arte'); det.style.backgroundImage = ''; } return _fd.apply(this, arguments); };
})();
