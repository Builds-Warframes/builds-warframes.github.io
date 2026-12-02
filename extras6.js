/* Builds Warframes — "Baixar o app": QR Code + instalar direto (sem nenhum acesso de administrador) */
(function () {
  const URL_SITE = 'https://builds-warframes.github.io/';
  const css = document.createElement('style');
  css.textContent = `
  .btn-baixar{display:flex;align-items:center;gap:6px;padding:7px 14px;border:1px solid #e2bd6e;border-radius:20px;background:linear-gradient(180deg,rgba(167,132,58,.45),rgba(90,68,23,.55));color:#fff;font-size:13px;letter-spacing:.12em;white-space:nowrap;box-shadow:0 0 12px rgba(226,189,110,.35);cursor:pointer}
  .btn-baixar:hover{box-shadow:0 0 22px rgba(226,189,110,.8)}
  #baixarApp{position:fixed;inset:0;z-index:600;background:rgba(0,0,0,.78);display:none;align-items:center;justify-content:center}
  #baixarApp.on{display:flex}
  #baixarApp .cx-b{width:min(860px,94vw);max-height:92vh;overflow:auto;padding:28px 30px;border:2px solid rgba(226,189,110,.8);border-radius:10px;background:linear-gradient(180deg,rgba(10,26,44,.98),rgba(4,10,20,.99));box-shadow:0 0 50px rgba(226,189,110,.25);display:grid;grid-template-columns:260px 1fr;gap:26px;position:relative}
  #baixarApp h2{grid-column:1/-1;font-family:'LogoB',sans-serif;font-weight:400;letter-spacing:.14em;font-size:24px;background:linear-gradient(180deg,#fff7d6,#f2b93c 50%,#ffd76a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 8px rgba(255,190,80,.6))}
  #baixarApp .qr{background:#fff;padding:12px;border-radius:8px;box-shadow:0 0 24px rgba(95,230,255,.35)}
  #baixarApp .qr img{width:100%;display:block}
  #baixarApp .qr small{display:block;text-align:center;color:#05080f;font-size:13px;margin-top:6px;font-weight:600}
  #baixarApp ol{padding-left:20px;font-size:15px;line-height:1.7;color:#dce8f2}
  #baixarApp h4{font-size:14px;letter-spacing:.18em;color:var(--cy);margin:4px 0 6px;text-transform:uppercase}
  #baixarApp .acoes{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}
  #baixarApp .acoes button{padding:12px 18px;border:1px solid #7cc8ff;border-radius:6px;background:linear-gradient(180deg,#2c7fc0,#14507e);color:#fff;font:600 14px 'WF',sans-serif;letter-spacing:.08em;cursor:pointer}
  #baixarApp .acoes button.ouro{background:linear-gradient(180deg,#a7843a,#5a4417);border-color:#e2bd6e}
  #baixarApp .acoes button:disabled{opacity:.45;cursor:default}
  #baixarApp .fechar-b{position:absolute;right:14px;top:12px;padding:6px 12px;border:1px solid #7cc8ff;border-radius:4px;background:#14507e;color:#fff;cursor:pointer}
  #baixarApp .seg{font-size:12px;color:#8396a8;margin-top:10px}
  @media (max-width:700px){#baixarApp .cx-b{grid-template-columns:1fr}}`;
  document.head.appendChild(css);
  document.body.insertAdjacentHTML('beforeend', `<div id="baixarApp"><div class="cx-b">
    <button class="fechar-b" onclick="document.getElementById('baixarApp').classList.remove('on')">✕</button>
    <h2>BAIXAR O APP</h2>
    <div class="qr"><img src="img/qr.png" alt="QR Code do Builds Warframes"><small>Aponte a câmera do celular</small></div>
    <div>
      <div class="acoes"><button class="ouro" id="bInstalar">📲 Instalar agora</button><button id="bCopiar">🔗 Copiar link</button><button id="bCompart">📤 Compartilhar</button></div>
      <p id="bMsg" style="font-size:14px;color:#a8f3ff;min-height:20px"></p>
      <h4>Android (Chrome)</h4><ol><li>Leia o QR Code com a câmera ou abra <b>builds-warframes.github.io</b>.</li><li>Toque em <b>"Instalar agora"</b> (ou no menu ⋮ › <b>Instalar app</b>).</li><li>Pronto: o ícone aparece na tela inicial e o app se atualiza sozinho.</li></ol>
      <h4>iPhone (Safari)</h4><ol><li>Abra o link no Safari e toque em <b>Compartilhar</b> ⬆.</li><li>Escolha <b>"Adicionar à Tela de Início"</b>.</li></ol>
      <h4>Computador (Chrome ou Edge)</h4><ol><li>Clique em <b>"Instalar agora"</b> ou no ícone de instalar na barra de endereço.</li></ol>
      <p class="seg">🔒 O app é aberto e gratuito: ninguém precisa de conta, e ele não dá acesso a nenhuma área de administrador.</p>
    </div></div></div>`);
  const modal = document.getElementById('baixarApp'), msg = document.getElementById('bMsg');
  window.abrirBaixar = () => { modal.classList.add('on'); atualizarInstalar(); };
  let pedido = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedido = e; window.pedidoInstalar = e; atualizarInstalar(); });
  addEventListener('appinstalled', () => { msg.textContent = 'App instalado! Procure o ícone "Builds WF".'; });
  const instalado = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
  function atualizarInstalar() {
    const b = document.getElementById('bInstalar');
    if (instalado) { b.disabled = true; b.textContent = '✔ Já instalado'; return; }
    b.disabled = false; b.textContent = '📲 Instalar agora';
  }
  document.getElementById('bInstalar').onclick = async () => {
    if (pedido) { pedido.prompt(); const r = await pedido.userChoice; msg.textContent = r.outcome === 'accepted' ? 'Instalando…' : 'Instalação cancelada.'; pedido = null; }
    else msg.textContent = 'Seu navegador não ofereceu a instalação automática. Use o menu do navegador › "Instalar app" ou "Adicionar à tela inicial".';
  };
  document.getElementById('bCopiar').onclick = () => { navigator.clipboard.writeText(URL_SITE); msg.textContent = 'Link copiado: ' + URL_SITE; };
  document.getElementById('bCompart').onclick = () => {
    if (navigator.share) navigator.share({ title: 'Builds Warframes', text: 'Builds Nuke do Warframe com dados reais', url: URL_SITE }).catch(() => { });
    else { navigator.clipboard.writeText(URL_SITE); msg.textContent = 'Link copiado para compartilhar.'; }
  };
  /* botão no topo de todas as telas + remove o botão antigo de instalar */
  document.querySelectorAll('.topo').forEach(t => { const chip = t.querySelector('.chipling'); const b = document.createElement('button'); b.className = 'btn-baixar'; b.innerHTML = '📱 Baixar app'; b.onclick = abrirBaixar; (chip || t).insertAdjacentElement(chip ? 'beforebegin' : 'beforeend', b); });
  const velho = document.getElementById('btnInstalar'); if (velho) velho.remove();
  new MutationObserver(() => { const v = document.getElementById('btnInstalar'); if (v) v.remove(); }).observe(document.body, { childList: true, subtree: true });
})();
