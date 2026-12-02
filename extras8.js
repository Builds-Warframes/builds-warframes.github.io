/* Builds Warframes — "Enviar minha build": manda a build do Crie sua build para o Formulário Google do Lucas.
   O visitante não precisa de conta e não tem acesso a nada do administrador. O Lucas confere e aprova no app do PC. */
(function () {
  const F = D.form || null;
  /* regra do jogo: não dá para usar duas versões do mesmo mod (Primed/Galvanized + normal) */
  const PARES = { 'Galvanized Chamber': 'Split Chamber', 'Galvanized Aptitude': 'Rifle Aptitude', 'Galvanized Hell': "Hell's Chamber", 'Galvanized Diffusion': 'Barrel Diffusion',
    'Galvanized Savvy': 'Shotgun Savvy', 'Galvanized Shot': 'Pistol Pestilence', 'Galvanized Scope': 'Argon Scope', 'Galvanized Crosshairs': 'Hydraulic Crosshairs',
    'Galvanized Acceleration': 'Fatal Acceleration', 'Galvanized Elementalist': 'Elementalist', 'Galvanized Steel': 'True Steel', 'Galvanized Reflex': 'Reflex Coil' };
  const familia = n => { n = PARES[n] || n; for (const p of ['Primed ', 'Amalgam ', 'Archon ', 'Umbral ', 'Flawed ', 'Spectral ']) if (n.startsWith(p)) n = n.slice(p.length); return n; };
  window.conflitoMod = (lista, novo) => lista.find(m => familia(m) === familia(novo) && m !== novo);
  const inpMod = document.getElementById('cbMod');
  inpMod.onchange = () => {
    const v = inpMod.value.trim(); inpMod.value = '';
    if (!D.catalogo[v] || cbMods.length >= 8 || cbMods.includes(v)) return;
    const c = conflitoMod(cbMods, v);
    if (c) { alert(`"${v}" não pode ficar junto com "${c}" no jogo (são versões do mesmo mod). Tire um deles.`); return; }
    cbMods.push(v); calcCriar();
  };
  const _calc = calcCriar;
  calcCriar = function () {
    _calc();
    const res = document.getElementById('cbRes'); if (!res || !cbArma) return;
    res.insertAdjacentHTML('beforeend', `<div class="cartao hud" style="grid-column:1/-1"><h4>📤 Enviar minha build</h4>
      <p style="font-size:15px;color:#c8d6e2">Montou uma build mais forte que a do app? Ela é enviada sozinha! O app confere o dano com os números reais do jogo e, se for mesmo mais forte, ela entra no app como <b>build da comunidade</b>.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><input id="cbApelido" maxlength="24" placeholder="Seu apelido (opcional)" style="flex:1;min-width:200px;padding:12px;background:rgba(0,0,0,.4);border:1px solid var(--line);color:#fff;font:16px 'WF',sans-serif;outline:0">
      <button class="mod" id="cbEnviar" style="font-size:16px!important;padding:12px 18px!important;border-color:#e2bd6e;color:#ffe2a8">📤 Enviar build</button></div>
      <p id="cbEnvMsg" style="margin-top:8px;font-size:14px;color:#a8f3ff"></p></div>`);
    document.getElementById('cbEnviar').onclick = () => enviar(false);
    /* envio automático: se a build superou a do app, manda sozinha (uma vez por build) */
    const ref = cbArma.builds.find(b => b.calc && !b.manual) || cbArma.builds[0];
    const minha = calcJS(cbArma, cbMods).dps;
    if (F && cbMods.length >= 3 && ref.calc && minha > ref.calc.dps * 1.01) {
      const assinatura = cbArma.en + '|' + [...cbMods].sort().join(';');
      const enviadas = JSON.parse(localStorage.bwEnviadas || '[]');
      if (!enviadas.includes(assinatura)) {
        clearTimeout(window.__bwAuto);
        window.__bwAuto = setTimeout(() => { enviar(true).then(ok => { if (ok) { enviadas.push(assinatura); localStorage.bwEnviadas = JSON.stringify(enviadas.slice(-200)); } }); }, 2500);
      } else document.getElementById('cbEnvMsg').innerHTML = '🏆 Esta build já foi enviada e está na fila para entrar no app.';
    }
  };
  async function enviar(auto) {
    const msg = document.getElementById('cbEnvMsg');
    if (!F) { msg.textContent = 'O envio de builds ainda está sendo preparado. Volte em breve!'; return false; }
    if (cbMods.length < 3) { msg.textContent = 'Coloque pelo menos 3 mods antes de enviar.'; return false; }
    const ultimo = +localStorage.bwUltimoEnvio || 0;
    if (Date.now() - ultimo < 30000) { msg.textContent = 'Espere alguns segundos antes de enviar outra build.'; return false; }
    const apelido = (document.getElementById('cbApelido').value || 'Anônimo').replace(/[|;]/g, ' ').slice(0, 24);
    const codigo = ['BW1', cbArma.en, cbMods.join(';'), apelido].join('|');
    try {
      const corpo = new URLSearchParams(); corpo.append(F.campo, codigo);
      await fetch(F.acao, { method: 'POST', mode: 'no-cors', body: corpo });
      localStorage.bwUltimoEnvio = Date.now();
      msg.innerHTML = auto ? '🏆 Sua build superou a do app! Ela foi enviada sozinha e vai entrar no app assim que o dano for conferido.' : '✔ Build enviada! Se ela for mais forte, entra no app depois da conferência do dano.';
      return true;
    } catch (e) { msg.textContent = 'Não consegui enviar agora. Confira a internet e tente de novo.'; return false; }
  }
})();
