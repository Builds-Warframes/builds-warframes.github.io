/* Builds Warframes — VÍDEOS LEVES (pedido do Lucas, 08/12/2026: "deixar o app muito mais fluido")
   Antes: 17 vídeos tocando ao mesmo tempo, inclusive os escondidos (fundos repetidos, cartões fora da tela,
   vídeo do carregamento que já tinha sumido) — uns 50 MB baixados na abertura e o PC/celular travando.
   Agora: cada vídeo com data-auto="1" só carrega e toca quando está de fato na tela; o resto fica pausado.
   O próximo slide do fundo é pré-carregado para a troca continuar suave. */
(function () {
  const naTela = v => {
    if (document.visibilityState !== 'visible' || !v.isConnected) return false;
    if (v.checkVisibility && !v.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const t = v.closest('.tela'); if (t && !t.classList.contains('ativa')) return false;
    const sl = v.closest('.slides > div'); if (sl && !sl.classList.contains('on')) return false;
    const r = v.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  };
  function conferir() {
    document.querySelectorAll('video[data-auto]').forEach(v => {
      if (naTela(v)) {
        if (v.preload !== 'auto') v.preload = 'auto';
        if (v.paused) v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    });
    /* pré-carrega o vídeo do PRÓXIMO slide do fundo visível (para não aparecer tela preta na troca) */
    document.querySelectorAll('.slides > div.on').forEach(on => {
      const prox = on.nextElementSibling || on.parentNode.firstElementChild;
      const pv = prox && prox.querySelector('video[data-auto]');
      if (pv && pv.preload === 'none' && !on.closest('.tela:not(.ativa)')) pv.preload = 'auto';
    });
  }
  // autoplay que outra parte do app ainda criar: vira vídeo controlado também
  new MutationObserver(ms => {
    let novo = false;
    ms.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType !== 1) return;
      (n.tagName === 'VIDEO' ? [n] : n.querySelectorAll ? n.querySelectorAll('video[autoplay]') : []).forEach(v => {
        if (!v.hasAttribute('autoplay') && !v.dataset.auto) return;
        v.removeAttribute('autoplay'); v.dataset.auto = '1'; if (!v.muted) v.muted = true; novo = true;
        if (!naTela(v)) { v.pause(); v.preload = 'none'; }
      });
    }));
    if (novo) conferir();
  }).observe(document.body, { childList: true, subtree: true });

  const _ir = window.ir;
  window.ir = function () { const r = _ir.apply(this, arguments); setTimeout(conferir, 30); return r; };
  document.addEventListener('visibilitychange', conferir);
  addEventListener('scroll', () => { clearTimeout(conferir.t); conferir.t = setTimeout(conferir, 120); }, true);
  addEventListener('resize', conferir);
  setInterval(conferir, 800);   // troca de slide, carregamento sumindo, painéis abrindo
  conferir();
})();
