/* Builds Warframes — contador de visitas (gratuito, sem conta, sem dados pessoais).
   Conta só números: acessos, visitantes, buscas, builds criadas. Não conta o app do PC do Lucas. */
(function () {
  if (location.port === '8780' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') return;
  const BASE = 'https://abacus.jasoncameron.dev/hit/builds-warframes-github-io/';
  const conta = k => fetch(BASE + k).catch(() => { });
  if (!sessionStorage.bwContou) { sessionStorage.bwContou = 1; conta('acessos'); }
  if (!localStorage.bwVisitante) { localStorage.bwVisitante = 1; conta('visitantes'); }
  const uma = (k) => { const c = 'bwEv_' + k; if (!sessionStorage[c]) { sessionStorage[c] = 1; conta(k); } };
  document.addEventListener('input', e => { if (e.target.id && /^busca/.test(e.target.id) && e.target.value.length >= 3) uma('buscas'); }, true);
  const _criar = window.abrirCriar; if (_criar) window.abrirCriar = abrirCriar = function () { uma('builds_criadas'); return _criar.apply(this, arguments); };
  const _wf = window.abrirWF; if (_wf) window.abrirWF = abrirWF = function () { uma('warframes_vistos'); return _wf.apply(this, arguments); };
})();
