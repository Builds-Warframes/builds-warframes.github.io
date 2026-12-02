/* Builds Warframes — RAILJACK completa: fundo preto, botões, build Nuke com mods Plexus reais, armamentos com DPS, classes, peças e intrínsecos */
(function () {
  const RJ = window.RAILJACK; if (!RJ) return;
  const _det = abrirDet; abrirDet = function () { document.getElementById('detalhe').style.background = ''; return _det.apply(this, arguments); };
  const sec = document.getElementById('railjack');
  [...sec.children].forEach(c => { if (!c.classList.contains('topo')) c.remove(); });
  const css = document.createElement('style');
  css.textContent = `
  #railjack{background:#000!important;overflow-y:auto}
  #railjack .rj-hero{position:relative;height:46vh;min-height:300px;background:linear-gradient(0deg,#000 0%,rgba(0,0,0,.2) 55%,rgba(0,0,0,.65) 100%),url(img/menu/railjack_b.jpg) center 40%/cover}
  #railjack .rj-hero h1{position:absolute;left:0;right:0;bottom:16%;text-align:center;font-family:'LogoB',sans-serif;font-weight:400;font-size:clamp(40px,6vw,92px);letter-spacing:.2em;background:linear-gradient(180deg,#fff7d6,#ffe08a 25%,#f2b93c 50%,#a8701a 58%,#ffd76a 75%,#fff3c4);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 8px rgba(255,200,100,.8)) drop-shadow(0 0 30px rgba(255,170,60,.5))}
  #railjack .rj-hero p{position:absolute;left:0;right:0;bottom:7%;text-align:center;font-size:16px;letter-spacing:.35em;color:#cfe8f5;text-transform:uppercase}
  #railjack .rj-botoes{width:min(1150px,92vw);margin:10px auto 50px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  .rj-b{position:relative;height:170px;border:1px solid rgba(95,230,255,.35);border-radius:8px;overflow:hidden;cursor:pointer;background:linear-gradient(160deg,#0a1a2a,#000 70%);padding:22px;text-align:left;transition:.3s}
  .rj-b::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 85% 20%,rgba(95,230,255,.18),transparent 55%);pointer-events:none}
  .rj-b:hover{border-color:#e2bd6e;box-shadow:0 0 28px rgba(226,189,110,.4);transform:translateY(-4px)}
  .rj-b i{font-style:normal;font-size:38px;display:block;margin-bottom:10px;transition:transform .3s}.rj-b:hover i{transform:scale(1.15)}
  .rj-b b{display:block;font-family:'LogoB',sans-serif;font-weight:400;font-size:18px;letter-spacing:.1em;color:#fff;text-shadow:0 0 10px rgba(95,230,255,.7);transition:font-size .3s}
  .rj-b:hover b{font-size:20px}
  .rj-b small{display:block;margin-top:6px;font-size:14px;color:#a8b8c8;line-height:1.4}
  .pmod{display:flex;gap:12px;align-items:center;padding:10px;border:1px solid rgba(95,230,255,.2);border-radius:6px;background:rgba(0,0,0,.45)}
  .pmod img{width:64px;height:64px;object-fit:contain;flex:0 0 64px}
  .pmod b{display:block;color:#fff;font-size:15px}.pmod span{font-size:13.5px;color:#a8f3ff}.pmod small{display:block;font-size:12px;color:#8396a8;margin-top:2px}
  .pgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
  .rjarma{display:grid;grid-template-columns:110px 1fr auto;gap:12px;align-items:center;padding:10px;border-bottom:1px solid rgba(95,230,255,.14)}
  .rjarma img{width:110px;height:60px;object-fit:contain;filter:drop-shadow(0 0 10px rgba(95,230,255,.4))}
  .rjarma b{color:#fff;font-size:16px}.rjarma small{display:block;color:#8396a8;font-size:12.5px}.rjarma .dps{text-align:right;font-size:13px;color:#a8b8c8}.rjarma .dps b{display:block;font-size:20px;color:#ffe08a}
  .rj-filtro{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.rj-filtro button{padding:7px 12px;border:1px solid var(--line);font-size:13px;color:#8396a8}.rj-filtro button.on{color:#fff;border-color:#e2bd6e;background:rgba(226,189,110,.15)}`;
  document.head.appendChild(css);
  sec.insertAdjacentHTML('beforeend', `<div class="rj-hero"><h1>RAILJACK</h1><p>Build Nuke · Armamentos · Peças · Plexus</p></div><div class="rj-botoes">
    <div class="rj-b" data-a="build"><i>💥</i><b>Build Nuke (Plexus)</b><small>Os mods Plexus que destroem qualquer nave rápido.</small></div>
    <div class="rj-b" data-a="sobrev"><i>🛡</i><b>Build Sobrevivência</b><small>Para não perder a nave em missões longas e difíceis.</small></div>
    <div class="rj-b" data-a="armas"><i>🔫</i><b>Armamentos</b><small>${RJ.armas.length} armas da nave, do mais forte ao mais fraco (DPS calculado).</small></div>
    <div class="rj-b" data-a="classes"><i>📚</i><b>Classes de armas</b><small>Apoc, Carcinnox, Cryophon, Glazio, Laith, Photor, Pulsar, Talyn, Vort.</small></div>
    <div class="rj-b" data-a="pecas"><i>⚙</i><b>Peças e casas</b><small>Reator, Escudo, Motores · Sigma, Lavan, Vidar, Zetki · MK I a IV.</small></div>
    <div class="rj-b" data-a="intr"><i>🎓</i><b>Intrínsecos</b><small>Os 5 caminhos de habilidade da tripulação e como subir.</small></div>
    <div class="rj-b" data-a="plexus"><i>🧩</i><b>Todos os mods Plexus</b><small>${RJ.plexus.length} mods com efeito e onde conseguir.</small></div>
  </div>`);
  const cartaoMod = m => `<div class="pmod">${m.img ? `<img src="${m.img}" alt="">` : ''}<div><b>${m.n}</b><span>${m.txt || ''}</span><small>${m.drops.length ? 'Cai de: ' + m.drops.join(', ') : 'Vendedor / recompensa de missão de Railjack'}</small></div></div>`;
  const blocoBuild = b => Object.entries(b).map(([g, l]) => `<div class="cartao hud"><h4>${g}</h4><div class="pgrid">${l.map(cartaoMod).join('')}</div></div>`).join('');
  const listaArmas = (filtro = '') => RJ.armas.filter(a => !filtro || a.base === filtro).map((a, i) => `<div class="rjarma"><img loading="lazy" src="${a.img}" alt=""><div><b>${i < 3 && !filtro ? ['🥇', '🥈', '🥉'][i] + ' ' : ''}${a.n}</b><small>${a.classe} · Casa: ${a.casa} · Crítico ${Math.round(a.st.cc * 100)}% x${a.st.cm} · Status ${Math.round(a.st.sc * 100)}%</small><small>${a.drops.length ? 'Onde: ' + a.drops.slice(0, 2).join(' · ') : ''}</small></div><div class="dps"><b>${fmt(a.dps_nuke)}</b>DPS com a build Nuke<br>${fmt(a.dps)} sem mods</div></div>`).join('');
  const bases = [...new Set(RJ.armas.map(a => a.base))].sort();
  const DESC = {}; RJ.armas.forEach(a => { if (!DESC[a.base] && a.desc) DESC[a.base] = a.desc.split(':')[0]; });
  const TELAS = {
    build: () => ['Build Nuke (Plexus)', 'Mods Plexus reais', [['Build Nuke', `<div class="cartao hud"><p>Coloque estes mods no <b>Plexus</b> (no Drydock › Railjack › Plexus). Hyperstrike + Predator + Section Density multiplicam o dano das torretas; Crimson Fugue soma dano a cada nave destruída.</p></div>` + blocoBuild(RJ.build)]]],
    sobrev: () => ['Build Sobrevivência', 'Mods Plexus reais', [['Sobrevivência', blocoBuild(RJ.sobrevivencia)]]],
    armas: () => ['Armamentos', `${RJ.armas.length} armas da nave`, [['Ranking por DPS', `<div class="cartao hud"><p>DPS calculado com os números reais e com Hyperstrike + Predator + Section Density. As de casa <b>Zetki</b>, <b>Vidar</b> e <b>Lavan</b> MK III/IV são as mais fortes.</p></div><div class="cartao hud" id="rjLista">${listaArmas()}</div>`]]],
    classes: () => ['Classes de armas', 'Tipos de armamento', [['Classes', `<div class="cartao hud"><div class="rj-filtro">${bases.map(b => `<button data-b="${b}">${b}</button>`).join('')}</div><p id="rjDesc" style="margin-bottom:8px;color:#a8f3ff">Escolha uma classe para ver todas as versões (MK I a IV e casas).</p><div id="rjLista2">${bases.map(b => `<div class="linha"><span><b style="color:#fff">${b}</b> — ${DESC[b] || ''}</span><b>${RJ.armas.filter(a => a.base === b).length} versões</b></div>`).join('')}</div></div>`]]],
    pecas: () => ['Peças e casas', 'Reator · Escudo · Motores', [['Como melhorar a nave', `<div class="cartao hud"><h4>As 3 peças principais</h4><ol><li><b>Reator</b>: dá a energia das habilidades (Flux) e a força delas.</li><li><b>Escudo (Shield Array)</b>: quanto escudo a nave tem e a recarga.</li><li><b>Motores (Engines)</b>: velocidade da nave.</li></ol></div>
      <div class="cartao hud"><h4>As casas (fabricantes)</h4><ol><li><b>Sigma</b>: peças básicas que vêm com a nave.</li><li><b>Lavan</b>, <b>Vidar</b> e <b>Zetki</b>: peças melhores, cada casa com um ponto forte; a <b>Zetki</b> costuma ter os maiores números com alguma desvantagem.</li><li>Quanto maior o <b>MK</b> (I, II, III…), mais forte a peça.</li></ol></div>
      <div class="cartao hud"><h4>Como conseguir e melhorar</h4><ol><li>Peças e armas caem como <b>destroços</b> nas missões de Railjack (Proxima).</li><li>No <b>Drydock</b> do dojo, use <b>Dirac</b> para consertar e depois equipar.</li><li>Prefira <b>MK III ou maior</b> das casas Lavan, Vidar e Zetki.</li><li>Os <b>armamentos</b> também vêm em MK e casas: veja o ranking em "Armamentos".</li></ol></div>`]]],
    intr: () => ['Intrínsecos', 'Habilidades da tripulação', [['Os 5 caminhos', `<div class="cartao hud"><ol><li><b>Tático</b>: comandos rápidos e ver a nave pelo mapa.</li><li><b>Pilotagem</b>: manobras, impulso e esquiva da nave.</li><li><b>Artilharia (Gunnery)</b>: dano crítico e precisão das torretas — o mais importante para a build Nuke.</li><li><b>Engenharia</b>: consertar mais rápido e fabricar munição.</li><li><b>Comando</b>: tripulação de NPCs (pilotos, artilheiros, engenheiros).</li></ol><p style="margin-top:8px">Você ganha pontos de intrínseco jogando missões de Railjack. Comece por <b>Artilharia</b> e <b>Pilotagem</b>.</p></div>`]]],
    plexus: () => ['Mods Plexus', `${RJ.plexus.length} mods`, [['Todos', `<div class="cartao hud"><div class="pgrid">${RJ.plexus.map(cartaoMod).join('')}</div></div>`]]],
  };
  sec.querySelectorAll('.rj-b').forEach(b => b.onclick = () => {
    const [t, sub, abas] = TELAS[b.dataset.a]();
    textoFala = `Railjack. ${t}.`;
    abrirDet(t, sub, 'img/menu/railjack_b.jpg', abas);
    document.getElementById('detalhe').style.background = '#000';
    document.querySelectorAll('.rj-filtro button').forEach(x => x.onclick = () => {
      document.querySelectorAll('.rj-filtro button').forEach(y => y.classList.toggle('on', y === x));
      document.getElementById('rjDesc').textContent = (DESC[x.dataset.b] || x.dataset.b) + ' — todas as versões, da mais forte para a mais fraca:';
      document.getElementById('rjLista2').innerHTML = listaArmas(x.dataset.b);
    });
  });
})();
