/* Builds Warframes — cartões do menu principal com arte de fundo, letra que cresce e imagem mais viva ao passar o mouse */
(function () {
  const ARTE = {
    rankings: { bg: 'img/fundos/f14.jpg', fg: 'img/wf/PaxDuviricus.png', cor: '#ff4a4a' },
    criar: { bg: 'img/mundo/criar_fundo.jpg', cor: '#e2bd6e', pos: '70% 30%' },
    warframes: { bg: 'img/carregamento.webp', cor: '#5fe6ff' },
    armas: { bg: 'img/menu/armas.jpg', cor: '#e2bd6e' },
    railjack: { bg: 'img/menu/railjack_b.jpg', cor: '#5fe6ff' },
    archwing: { bg: 'img/mapa/mapa_estelar.jpg', fg: 'img/aw/OdonataPrime.png', cor: '#7fd9ff' },
    amps: { bg: 'img/menu/amp.jpg', cor: '#3fe0ff', pos: '30% 50%' },
    necramech: { bg: 'img/menu/necra_a.jpg', cor: '#ff7a2a' },
  };
  const css = document.createElement('style');
  css.textContent = `
  #capa .opcoes .op{background:#05080f!important;border:1px solid color-mix(in srgb,var(--c) 45%,transparent)!important;--c:#5fe6ff;transition:transform .35s cubic-bezier(.2,.9,.3,1.2),box-shadow .35s,border-color .35s!important}
  #capa .opcoes .op .arte{position:absolute;inset:0;background-size:cover;background-position:var(--pos,center);filter:brightness(.55) saturate(.85);transform:scale(1.02);transition:transform .7s ease,filter .5s ease}
  #capa .opcoes .op::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(0deg,rgba(2,5,10,.95) 0%,rgba(2,5,10,.35) 45%,rgba(2,5,10,.1) 100%);transition:opacity .5s}
  #capa .opcoes .op::after{content:"";position:absolute;inset:0;z-index:1;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 30%,transparent),inset 0 -60px 80px -40px color-mix(in srgb,var(--c) 45%,transparent);opacity:.6;transition:opacity .4s}
  #capa .opcoes .op>img{z-index:2!important;transition:transform .5s ease,filter .5s ease!important}
  #capa .opcoes .op>img.fg{position:absolute;inset:auto;left:50%;bottom:22%;height:68%;width:auto;max-width:90%;transform:translateX(-50%);object-fit:contain;padding:0!important;filter:drop-shadow(0 0 2px var(--c)) drop-shadow(0 0 22px var(--c))!important}
  #capa .opcoes .op .rot{z-index:3!important;background:none!important;padding:16px 18px!important}
  #capa .opcoes .op .rot b{font-family:'LogoB',sans-serif!important;font-weight:400!important;font-size:clamp(15px,1.5vw,22px)!important;letter-spacing:.14em!important;color:#fff!important;text-shadow:0 0 6px rgba(255,255,255,.6),0 0 16px var(--c),0 2px 3px #000!important;transition:font-size .35s ease,letter-spacing .35s ease,text-shadow .35s!important}
  #capa .opcoes .op .rot small{font-size:13px!important;color:#dce8f2!important;text-shadow:0 1px 3px #000;transition:color .3s}
  #capa .opcoes .op:hover{transform:translateY(-6px) scale(1.03)!important;border-color:var(--c)!important;box-shadow:0 0 34px color-mix(in srgb,var(--c) 60%,transparent),0 18px 40px rgba(0,0,0,.6)!important}
  #capa .opcoes .op:hover .arte{transform:scale(1.12);filter:brightness(1.05) saturate(1.35)}
  #capa .opcoes .op:hover::before{opacity:.75}
  #capa .opcoes .op:hover::after{opacity:1}
  #capa .opcoes .op:hover>img.fg{transform:translateX(-50%) scale(1.1);filter:drop-shadow(0 0 3px var(--c)) drop-shadow(0 0 34px var(--c)) brightness(1.15)!important}
  #capa .opcoes .op:hover .rot b{font-size:clamp(19px,1.95vw,28px)!important;letter-spacing:.18em!important;text-shadow:0 0 8px #fff,0 0 24px var(--c),0 0 44px var(--c),0 2px 3px #000!important}
  #capa .opcoes .op:hover .rot small{color:#fff!important}`;
  document.head.appendChild(css);
  document.querySelectorAll('#capa .opcoes .op').forEach(op => {
    const oc = op.getAttribute('onclick') || '';
    const k = oc.includes('abrirCriar') ? 'criar' : (oc.match(/ir\('(\w+)'\)/) || [])[1];
    const a = ARTE[k]; if (!a) return;
    op.style.setProperty('--c', a.cor);
    if (a.pos) op.style.setProperty('--pos', a.pos);
    const velha = op.querySelector(':scope > img');
    if (velha) velha.remove();
    op.insertAdjacentHTML('afterbegin', `<div class="arte" style="background-image:url(${a.bg})"></div>${a.fg ? `<img class="fg" src="${a.fg}" alt="">` : ''}`);
  });
})();
