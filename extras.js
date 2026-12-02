/* Builds Warframes — fundo trocando, pódios, ajuda do Helminth, Crie sua build e Sobre o criador */

/* fundo: 15 artes oficiais, troca a cada 7 s com transição suave */
const FUNDOS = (D.fundos && D.fundos.length) ? D.fundos.slice() : Array.from({ length: 15 }, (_, i) => `img/fundos/f${String(i + 1).padStart(2, '0')}.jpg`);
function iniciarSlides(id) {
  const box = document.getElementById(id); if (!box) return;
  box.innerHTML = FUNDOS.map(f => `<div style="background-image:url(${f})"></div>`).join('');
  const ds = box.querySelectorAll('div'); let i = Math.floor(Math.random() * ds.length);
  ds[i].classList.add('on');
  setInterval(() => { ds[i].classList.remove('on'); i = (i + 1) % ds.length; ds[i].classList.add('on'); }, 7000);
}
iniciarSlides('slides'); iniciarSlides('slides2');

/* menu do topo: Rankings, Crie sua build e Criador */
document.querySelectorAll('.topo nav').forEach(n => {
  n.insertAdjacentHTML('afterbegin', `<button data-t="rankings" onclick="ir('rankings')">Rankings</button><button onclick="abrirCriar()">Criar build</button>`);
  n.insertAdjacentHTML('beforeend', `<button data-t="sobre" onclick="ir('sobre')">Criador</button>`);
});
const CANAL = (D.canal || '').trim();   // endereço do canal: o admin coloca no painel
$('#btnCanal').onclick = () => CANAL ? window.open(CANAL, '_blank') : alert('O endereço do canal ainda vai ser colocado.');
$('#btnMembro').onclick = () => CANAL ? window.open(CANAL.replace(/\/$/, '') + '/join', '_blank') : alert('O endereço do canal ainda vai ser colocado.');

/* pódio 5-3-1-2-4 (1º no meio, vermelho) */
const CORES = { 1: '#ff3b3b', 2: '#e8b84a', 3: '#ff8a2a', 4: '#a35cff', 5: '#33d6e8' };
const ORDEM = [5, 3, 1, 2, 4];
const RK_ABAS = [['warframes', 'Warframes', 'TOP 5 WARFRAMES'], ['pri', 'Primárias', 'TOP 5 PRIMÁRIAS'], ['sec', 'Secundárias', 'TOP 5 SECUNDÁRIAS'], ['mel', 'Corpo a corpo', 'TOP 5 CORPO A CORPO'], ['agun', 'Arch-guns', 'TOP 5 ARCH-GUNS']];
$('#rkAbas').innerHTML = RK_ABAS.map((a, i) => `<button class="${i ? '' : 'on'}" onclick="podio('${a[0]}',this)">${a[1]}</button>`).join('');
function podio(cat, btn) {
  if (btn) { document.querySelectorAll('#rkAbas button').forEach(b => b.classList.remove('on')); btn.classList.add('on'); }
  const lista = D.ranking[cat] || [];
  const ehWF = cat === 'warframes';
  $('#rkTitulo').textContent = RK_ABAS.find(a => a[0] === cat)[2];
  $('#rkNota').textContent = ehWF ? 'Nota = força no Steel Path + sobrevivência (vida, escudo, armadura) + ajuda ao grupo. Atualiza sozinho.' : 'Ordem pelo DPS calculado com a build Nuke (números reais do jogo). Atualiza sozinho a cada patch.';
  $('#podio').innerHTML = ORDEM.map(pos => {
    const nome = lista[pos - 1]; if (!nome) return '<div class="pd"></div>';
    const it = ehWF ? D.warframes.find(w => w.en === nome) : D.armas.find(a => a.en === nome);
    const acao = ehWF ? `abrirWF('${esc(nome)}')` : `abrirArma(${D.armas.indexOf(it)})`;
    const sub = ehWF ? `nota ${it.nota.toFixed(2)}` : `${fmt(it.builds[0].calc.dps)} DPS`;
    return `<div class="pd ${pos === 1 ? 'primeiro' : ''} ${ehWF ? '' : 'arma'}" style="--c:${CORES[pos]}" onclick="${acao}"><div class="bg"></div><div class="orn">✦</div><div class="pos">${pos}º</div><img src="${it.img}" alt=""><div class="nm"><b>${(ehWF ? it.en : it.pt).toUpperCase()}</b><small>${sub}</small></div></div>`;
  }).join('');
}
podio('warframes');

/* ajuda do Helminth: qual habilidade sai (número) e qual entra */
const _abrirWF = abrirWF;
abrirWF = function (nome) {
  _abrirWF(nome);
  const w = D.warframes.find(x => x.en === nome) || D.warframes[0];
  const idx = w.hab.indexOf(w.helm.troca);
  const n = idx >= 0 ? idx + 1 : '?';
  const ajuda = `<div class="cartao hud"><h4>🧬 Como fazer a troca (passo a passo)</h4>
    <div class="passo-helm"><div class="slot-hab sai"><span>${n}</span></div><div>Tire a <b style="color:#ff9b9b">habilidade ${n} — ${w.helm.troca}</b></div>
    <div style="font-size:26px">➜</div><div class="slot-hab entra"><span>${n}</span></div><div>Coloque <b style="color:#ffc4d6">${w.helm.hab}</b> no lugar</div></div>
    <ol><li>Vá até o <b>Helminth</b> no seu Orbiter.</li>
    <li>Se ainda não tem <b>${w.helm.hab}</b>: escolha "Subsumir" e entregue o Warframe que tem essa habilidade.</li>
    <li>Escolha <b>${w.en}</b> e clique no espaço da <b>habilidade ${n} (${w.helm.troca})</b>.</li>
    <li>Selecione <b>${w.helm.hab}</b> e confirme a "Infusão". Pronto: a habilidade ${n} agora é ${w.helm.hab}.</li></ol>
    ${w.helm.auto ? '<p class="auto-tag" style="margin:6px 0 0">Esta troca é uma sugestão automática — teste no jogo.</p>' : ''}</div>`;
  const sec = document.querySelectorAll('#conteudo .secao')[4];
  if (sec) sec.insertAdjacentHTML('afterbegin', ajuda);
  textoFala += ` Para a troca no Helminth: tire a habilidade ${n}, ${w.helm.troca}, e coloque ${w.helm.hab}.`;
};

/* ================= Crie sua build ================= */
let cbArma = null, cbMods = [];
$('#cbArmas').innerHTML = D.armas.map(a => `<option value="${a.en}">${a.pt !== a.en ? a.pt : ''}</option>`).join('');
function abrirCriar() {
  $('#criar').classList.add('on');
  if (!cbArma) escolherArma(D.armas.find(x => x.en === 'Torid') || D.armas[0]);
}
function escolherArma(a) {
  cbArma = a; cbMods = [];
  $('#cbArma').value = a.en;
  const sg = /shotgun/i.test(a.tipo);
  $('#cbMods').innerHTML = Object.entries(D.catalogo).filter(([n, x]) => x.c === a.c && (a.c !== 'pri' || (x.sg === 'shotgun') === sg))
    .map(([n, x]) => `<option value="${n}">${x.pt !== n ? x.pt : ''}</option>`).join('');
  calcCriar();
}
$('#cbArma').onchange = () => { const v = $('#cbArma').value.toLowerCase(); const a = D.armas.find(x => x.en.toLowerCase() === v || x.pt.toLowerCase() === v); if (a) escolherArma(a); };
$('#cbMod').onchange = () => { const v = $('#cbMod').value.trim(); if (D.catalogo[v] && cbMods.length < 8 && !cbMods.includes(v)) { cbMods.push(v); calcCriar(); } $('#cbMod').value = ''; };
function imgMod(n) { return D.mods[n] && D.mods[n].img ? `img/mods/${chave(n)}.png` : (D.catalogo[n] && D.catalogo[n].i ? D.catalogo[n].i : ''); }
function calcJS(a, mods) {
  const s = { dano: 0, multi: 0, cc: 0, cd: 0, sc: 0, fr: 0, el: 0 };
  mods.forEach(n => Object.entries((D.catalogo[n] || {}).ef || {}).forEach(([k, v]) => { if (k in s) s[k] += v; }));
  const cc = a.st.cc * (1 + s.cc), cm = a.st.cm * (1 + s.cd), crit = 1 + Math.min(cc, 10) * (cm - 1);
  const golpe = a.st.dano * (1 + s.dano) * (1 + s.el) * crit * (a.st.ms || 1) * (1 + s.multi);
  const fr = (a.st.fr || 1) * (1 + s.fr);
  let dps = golpe * fr;
  if (a.st.mun && a.st.rec && !['mel', 'amel'].includes(a.c)) dps = golpe * a.st.mun / (a.st.mun / fr + a.st.rec);
  return { golpe, dps, cc: cc * 100, cm, sc: a.st.sc * (1 + s.sc) * 100, s };
}
/* vida efetiva aproximada de um inimigo pesado (estimativa com fórmulas públicas de escala) */
function vidaInimigo(nivel, corrosivo) {
  const vida = 300 * (1 + 0.015 * Math.pow(nivel - 1, 2));
  let arm = 500 * (1 + 0.005 * Math.pow(nivel - 1, 1.75)); if (corrosivo) arm *= 0.2;
  const red = Math.min(arm / (arm + 300), 0.9);
  return vida / (1 - red);
}
function calcCriar() {
  const a = cbArma; if (!a) return;
  $('#cbSlots').innerHTML = cbMods.map((n, i) => `<div class="cb-slot"><span class="x" onclick="cbMods.splice(${i},1);calcCriar()">✕</span>${imgMod(n) ? `<img src="${imgMod(n)}" title="${n}">` : n}</div>`).join('')
    + Array.from({ length: 8 - cbMods.length }, () => '<div class="cb-slot">espaço livre<br>(digite um mod acima)</div>').join('');
  const r = calcJS(a, cbMods), ref = a.builds.find(b => b.calc && !b.manual) || a.builds[0];
  const pct = Math.round(r.dps / Math.max(ref.calc.dps, 1) * 100);
  const corr = r.s.el > 0;
  const tiros = n => Math.max(1, Math.ceil(vidaInimigo(n, corr) / Math.max(r.golpe, 1)));
  const tem = k => cbMods.some(n => (D.catalogo[n].ef[k] || 0) > 0);
  const dicas = [];
  if (!cbMods.some(n => (D.catalogo[n].ef.dano || 0) > 0.5)) dicas.push('Falta um mod de dano base (ex.: ' + (a.c === 'mel' ? 'Primed Pressure Point' : a.c === 'sec' ? 'Hornet Strike' : 'Serration') + ').');
  if (!tem('multi') && a.c !== 'mel') dicas.push('Falta multishot (ex.: ' + (a.c === 'sec' ? 'Barrel Diffusion' : 'Split Chamber') + ').');
  if (a.perfil === 'Crítico' && !tem('cd')) dicas.push('Sua arma é crítica: coloque um mod de dano crítico.');
  if (!corr) dicas.push('Sem elementos: use Tóxico + Elétrico (vira Corrosivo, bom contra armadura).');
  $('#cbRes').innerHTML = `<div class="cartao hud"><h4>Estatísticas da sua build — ${a.pt}</h4>
     <div class="calcbox"><div><b>${fmt(Math.round(r.golpe))}</b>dano por disparo</div><div><b>${fmt(Math.round(r.dps))}</b>DPS</div><div><b>${r.cc.toFixed(1)}%</b>chance crítica</div><div><b>${r.cm.toFixed(2)}x</b>multiplicador crítico</div><div><b>${r.sc.toFixed(1)}%</b>chance de status</div><div><b>${cbMods.length}/8</b>mods</div></div>
     <p style="margin-top:12px">Comparada com a build Nuke do app: <b style="color:#fff">${pct}%</b> do dano</p><div class="barra-pct"><i style="width:${Math.min(pct, 100)}%"></i></div>
     ${dicas.map(d => `<div class="dica-cb">💡 ${d}</div>`).join('')}</div>
   <div class="cartao hud"><h4>Para eliminar um inimigo pesado</h4>
     <div class="linha"><span>Nível 50</span><b>${tiros(50)} disparo(s)</b></div><div class="linha"><span>Nível 100</span><b>${tiros(100)} disparo(s)</b></div>
     <div class="linha"><span>Nível 150 (Steel Path comum)</span><b>${tiros(150)} disparo(s)</b></div><div class="linha"><span>Nível 200</span><b>${tiros(200)} disparo(s)</b></div>
     <p style="font-size:12px;color:var(--dim);margin-top:8px">Estimativa com as fórmulas públicas de vida e armadura, sem buffs de Warframe nem pontos fracos.${corr ? ' Considera que seus elementos tiram parte da armadura.' : ''}</p>
     <button class="mod" style="margin-top:8px" onclick="cbMods=ref_mods().filter(n=>D.catalogo[n]);calcCriar()">Carregar a build Nuke do app para comparar</button>
     <button class="mod" style="margin-top:6px" onclick="navigator.clipboard.writeText(cbArma.en+': '+cbMods.join(', '));this.textContent='Código copiado!'">Copiar código da minha build</button></div>`;
}
function ref_mods() { const r = cbArma.builds.find(b => b.calc && !b.manual) || cbArma.builds[0]; return [...r.mods]; }
