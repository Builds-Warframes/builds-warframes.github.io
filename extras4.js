/* Builds Warframes — trocar o idioma clicando no selo do idioma (PT-BR) no topo */
(function () {
  const IDIOMAS = [['pt-BR', 'Português', 'Brasil', '🇧🇷'], ['pt-PT', 'Português', 'Portugal', '🇵🇹'], ['en', 'English', 'Inglês', '🇺🇸'],
    ['fr', 'Français', 'Francês', '🇫🇷'], ['it', 'Italiano', 'Italiano', '🇮🇹'], ['es', 'Español', 'Espanhol', '🇪🇸'], ['de', 'Deutsch', 'Alemão', '🇩🇪']];
  const css = document.createElement('style');
  css.textContent = `.chipling{cursor:pointer;user-select:none;transition:.2s}.chipling:hover{border-color:var(--cy)!important;box-shadow:0 0 10px rgba(95,230,255,.5);color:#fff!important}
  .chipling::after{content:" ▾"}
  #menuIdioma{position:fixed;z-index:500;display:none;min-width:240px;padding:8px;border:1px solid var(--cy);background:rgba(4,12,24,.98);box-shadow:0 10px 30px rgba(0,0,0,.6),0 0 16px rgba(95,230,255,.3)}
  #menuIdioma.on{display:block}
  #menuIdioma h6{font-size:11px;letter-spacing:.2em;color:var(--dim);margin:2px 6px 6px;font-weight:400}
  #menuIdioma button{display:flex;width:100%;align-items:center;gap:10px;padding:9px 10px;text-align:left;font-size:15px;color:#dce8f2;border-left:2px solid transparent}
  #menuIdioma button:hover{background:rgba(95,230,255,.12)}
  #menuIdioma button.sel{border-left-color:var(--cy);color:#fff;background:rgba(95,230,255,.08)}
  #menuIdioma button small{margin-left:auto;color:var(--dim);font-size:12px}
  #menuIdioma input{width:100%;margin-top:6px;padding:9px;background:rgba(0,0,0,.4);border:1px solid var(--line);color:#fff;font:14px 'WF',sans-serif;outline:0}`;
  document.head.appendChild(css);
  document.body.insertAdjacentHTML('beforeend', '<div id="menuIdioma"></div>');
  const menu = document.getElementById('menuIdioma');
  const atual = () => localStorage.idioma || 'pt-BR';

  function desenhar() {
    menu.innerHTML = `<h6>IDIOMA DO APP</h6>${IDIOMAS.map(([c, n, s, b]) => `<button data-c="${c}" class="${c === atual() ? 'sel' : ''}"><span>${b}</span>${n}<small>${s}</small></button>`).join('')}
      <input id="idiomaOutro" placeholder="Outro idioma? Digite e aperte Enter">`;
    menu.querySelectorAll('button').forEach(b => b.onclick = () => trocar(b.dataset.c));
    menu.querySelector('#idiomaOutro').onkeydown = e => { if (e.key === 'Enter' && e.target.value.trim()) trocar(e.target.value.trim()); };
  }
  function trocar(cod) {
    const antes = atual();
    localStorage.idioma = cod;
    menu.classList.remove('on');
    if (cod === antes) return;
    /* português é o idioma original: desliga a tradução automática; outros idiomas: liga */
    const apagar = d => document.cookie = `googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${d ? ';domain=' + d : ''}`;
    if (cod.startsWith('pt')) { apagar(); apagar(location.hostname); apagar('.' + location.hostname); }
    location.reload();
  }
  function abrir(e) {
    e.stopPropagation();
    desenhar();
    const r = e.currentTarget.getBoundingClientRect();
    menu.style.top = (r.bottom + 6) + 'px';
    menu.style.left = Math.max(8, Math.min(r.right - 240, innerWidth - 250)) + 'px';
    menu.classList.toggle('on');
  }
  document.querySelectorAll('.chipling').forEach(c => { c.title = 'Trocar idioma'; c.textContent = atual().toUpperCase().slice(0, 8); c.addEventListener('click', abrir); });
  addEventListener('click', e => { if (!e.target.closest('#menuIdioma')) menu.classList.remove('on'); });
  /* nomes do jogo e a marca não são traduzidos (o tradutor erra: "Builds" virava "Buildings") */
  const NAO = '.marca,.t-sub,.ouro,.nome-luz,.mc,.mod,.barra-nome,.wf-titulo,.bv1-c,.nm b,.cab b,.det-heroi h2,.pd .nm b,.mp span,.sugest span,.rk-titulo,.titmodal,.nt h5,.selo';
  const marcar = raiz => raiz.querySelectorAll && raiz.querySelectorAll(NAO).forEach(el => { el.setAttribute('translate', 'no'); el.classList.add('notranslate'); });
  marcar(document);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.matches && n.matches(NAO)) { n.setAttribute('translate', 'no'); n.classList.add('notranslate'); } marcar(n); } }))).observe(document.body, { childList: true, subtree: true });
  /* saudação dourada traduzida à mão (fica protegida do tradutor automático) */
  const SAUDA = { en: ['WELCOME, TENNO', 'WELCOME TO'], fr: ['BIENVENUE, TENNO', 'BIENVENUE SUR'], it: ['BENVENUTO, TENNO', 'BENVENUTO SU'],
    es: ['BIENVENIDO, TENNO', 'BIENVENIDO A'], de: ['WILLKOMMEN, TENNO', 'WILLKOMMEN BEI'] };
  const sd = SAUDA[atual().slice(0, 2)];
  if (sd) {
    document.querySelectorAll('.t-bv').forEach(el => { el.textContent = sd[0]; el.dataset.t = sd[0]; });
    document.querySelectorAll('.bv1-c').forEach(el => el.textContent = sd[1]);
  }
  document.title = 'Builds Warframes';
  document.querySelector('title') && document.querySelector('title').setAttribute('translate', 'no');
})();
