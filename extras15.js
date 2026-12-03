/* Builds Warframes — CELULAR EM PÉ E DEITADO (pedido do Lucas, 03/12/2026)
   No Android o Chrome aplica o tamanho de letra do sistema como zoom da página: a tela "virtual" fica estreita (~300 px)
   e as janelas que ficavam soltas por cima umas das outras se encavalavam. Aqui tudo passa a seguir o fluxo da tela:
   - Rankings: o 1º grande em cima, 2º a 5º em duas colunas, rolando para baixo; título no topo.
   - Warframe: a build sugerida entra logo abaixo da imagem, os mods quebram linha e as habilidades ficam em 2 colunas.
   - Mapa "Onde encontrar": a imagem inteira na altura da tela e você arrasta para o lado; já abre no planeta piscando.
   - Janelas (Archwing, Necramech, armas): botão Fechar e "Ouvir explicação" não ficam mais por cima do conteúdo.
   No PC nada muda. */
(function () {
  const EM_PE = '(orientation:portrait) and (max-width:820px)';
  const DEITADO = '(orientation:landscape) and (max-height:520px)';
  const css = document.createElement('style');
  css.textContent = `
  @media ${EM_PE}{
    /* ---------- Rankings ---------- */
    #rankings .rk-titulo{top:104px!important;bottom:auto!important;font-size:14px!important;white-space:nowrap;z-index:6}
    #rankings .podio{display:grid!important;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(250px,40vh);gap:6px;top:144px!important;bottom:0!important;
      left:0!important;right:0!important;padding:0 6px 90px;overflow-y:auto!important;overflow-x:hidden!important}
    #rankings .pd{flex:none!important;min-width:0;border:1px solid rgba(255,255,255,.08);border-radius:6px}
    #rankings .pd.primeiro{grid-column:1/-1;order:1}
    #rankings .pd:nth-child(4){order:2}#rankings .pd:nth-child(2){order:3}#rankings .pd:nth-child(5){order:4}#rankings .pd:nth-child(1){order:5}
    #rankings .pd img{height:58%!important;bottom:22%!important;max-width:96%!important}
    #rankings .pd .pos{font-size:30px!important;top:5%!important}
    #rankings .pd .orn{top:1%!important}
    #rankings .pd .nm{left:4px!important;right:4px!important;bottom:6px!important}
    #rankings .pd .nm b{font-size:13px!important;letter-spacing:.04em!important}#rankings .pd .nm small{font-size:11px!important}

    /* ---------- Warframe: build sugerida dentro da tela ---------- */
    #wfBuild{position:relative!important;left:auto!important;bottom:auto!important;transform:none!important;top:52px!important;width:auto!important;margin:8px 8px 0!important;padding:10px!important}
    #wfBuild .wb-cab{gap:6px!important}
    #wfBuild .wb-cab b{width:100%}
    #wfBuild .wb-op{flex:1 1 100%;text-align:center;padding:7px 8px!important}
    #wfBuild .wb-atr{margin-left:0!important;width:100%;line-height:1.5}
    #wfBuild .wb-cartas{flex-wrap:wrap!important;justify-content:center;overflow:visible!important}
    #wfBuild .wb-c{flex:0 0 23%!important;width:23%!important}
    #wfBuild .wb-c img{width:100%!important;height:auto!important;aspect-ratio:80/112}
    #wfBuild .wb-sep{width:100%!important;height:1px;margin:4px 0!important}
    #wfBuild .wb-habs{grid-template-columns:1fr 1fr!important}
    #wfBuild .wb-hab div{font-size:12px!important}

    /* ---------- Janelas: Fechar e Ouvir explicação ---------- */
    .det-corpo>.fechar{position:relative!important;top:auto!important;right:auto!important;display:block;margin:6px 0 6px auto}
    .btnaudio,.barra-fala{left:auto!important;right:10px!important;bottom:12px!important;top:auto!important;width:50px!important;height:50px!important;padding:0!important;
      justify-content:center!important;font-size:0!important;border-radius:50%!important;position:fixed!important;z-index:40!important}
    .btnaudio::before,.barra-fala::before{content:'🔊';font-size:20px}
    .btCriarGrande{position:relative!important;left:auto!important;right:auto!important;bottom:auto!important;display:block;margin:10px auto 0;width:92%;font-size:15px!important;padding:12px!important}
    .det-heroi{height:auto!important;min-height:38vh}

    /* ---------- Mapa "Onde encontrar": imagem inteira, arrastar para o lado ---------- */
    #mapa .mapa-real{inset:auto!important;top:52px!important;left:var(--mx,0px)!important;height:calc(100% - 52px)!important;width:calc((100vh - 52px)*1.7778)!important;touch-action:none}
    #mapa .bemvindo{top:58px!important;left:10px!important;right:10px!important;padding:8px 12px!important;z-index:5;background:rgba(3,8,16,.6)}
    #mapa .bemvindo h2{font-size:20px!important;letter-spacing:.2em!important}#mapa .bemvindo p{font-size:13px!important;margin:2px 0 0!important}
    #mapa .arrasta{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:5;padding:6px 14px;border:1px solid rgba(95,230,255,.4);border-radius:20px;
      background:rgba(3,8,16,.75);color:#bfefff;font-size:12px;letter-spacing:.1em;pointer-events:none;white-space:nowrap}
    .lado-mapa{left:0!important;right:0!important;width:auto!important;top:auto!important;bottom:0!important;max-height:68vh;overflow-y:auto;transform:translateY(105%)!important;border-left:0!important;border-top:1px solid var(--cy)}
    .lado-mapa.on{transform:none!important}
    .lado-mapa h3{font-size:22px!important}
    .lista-sem-lugar{left:10px!important;right:10px!important;bottom:56px!important;max-width:none!important}
  }
  @media ${DEITADO}{
    #wfBuild{width:min(1080px,92vw)!important;bottom:6px!important;padding:6px 10px!important}
    #wfBuild .wb-c{width:58px!important;flex-basis:58px!important}#wfBuild .wb-c img{width:58px!important;height:80px!important}
    #wfBuild .wb-habs{display:none!important}
    .btnaudio{font-size:0!important;width:44px;height:44px;padding:0!important;justify-content:center;border-radius:50%;bottom:8px!important;right:8px!important}
    .btnaudio::before{content:'🔊';font-size:18px}
    .btCriarGrande{bottom:3%!important;font-size:13px!important;padding:8px!important}
    .lado-mapa{width:min(52vw,440px)!important;overflow-y:auto}
    #mapa .bemvindo{top:52px!important;padding:6px 10px!important}#mapa .bemvindo h2{font-size:18px!important}
  }`;
  document.head.appendChild(css);

  /* o botão "Criar build com <arma>" ficava preso na tela seguinte (aparecia "Criar build com Acceltra" na Archwing) */
  if (typeof abrirDet === 'function') {
    const _det = abrirDet;
    window.abrirDet = abrirDet = function () { document.querySelectorAll('#detalhe .btCriarGrande').forEach(b => b.remove()); return _det.apply(this, arguments); };
  }

  /* mapa em pé: arrastar com o dedo e abrir já mostrando o planeta piscando */
  const emPe = () => matchMedia(EM_PE).matches;
  const mapa = document.getElementById('mapa'), caixa = document.getElementById('mapaReal');
  if (!mapa || !caixa) return;
  mapa.insertAdjacentHTML('beforeend', '<div class="arrasta">⟷ arraste para ver o mapa todo</div>');
  let mx = 0;
  const limite = () => Math.min(0, innerWidth - caixa.offsetWidth);
  const poe = v => { mx = Math.max(limite(), Math.min(0, v)); mapa.style.setProperty('--mx', mx + 'px'); dispatchEvent(new Event('resize')); };
  let x0 = null, m0 = 0;
  mapa.addEventListener('pointerdown', e => { if (!emPe() || e.target.closest('.lado-mapa,.bemvindo,.topo,.lista-sem-lugar')) return; x0 = e.clientX; m0 = mx; });
  addEventListener('pointermove', e => { if (x0 === null) return; if (Math.abs(e.clientX - x0) > 4) poe(m0 + e.clientX - x0); });
  addEventListener('pointerup', () => { x0 = null; });
  addEventListener('pointercancel', () => { x0 = null; });
  function centraliza() {
    if (!emPe()) { mapa.style.removeProperty('--mx'); return; }
    const XY = { 'Mercúrio': 832, 'Vênus': 1056, 'Terra': 1243, 'Lua': 1340, 'Marte': 1185, 'Deimos': 1045, 'Ceres': 755, 'Júpiter': 530, 'Europa': 363, 'Saturno': 657,
      'Urano': 955, 'Netuno': 1452, 'Plutão': 1688, 'Sedna': 1277, 'Éris': 960, 'Vazio': 150, 'Fortaleza Kuva': 440 };
    const xs = [...document.querySelectorAll('#hots .hot')].map(h => XY[h.dataset.n]).filter(Boolean);
    const alvo = xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 960, s = caixa.offsetWidth / 1920;
    poe(innerWidth / 2 - alvo * s);
  }
  if (typeof abrirMapa === 'function') {
    const _am = abrirMapa;
    window.abrirMapa = abrirMapa = function () { const r = _am.apply(this, arguments); requestAnimationFrame(() => requestAnimationFrame(centraliza)); return r; };
  }
  addEventListener('orientationchange', () => setTimeout(centraliza, 350));
})();
