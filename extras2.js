/* Builds Warframes — aura por elemento, aviso/Baro, áudio dos mods, imagens configuráveis, app Android (PWA) */

/* ---------- imagens escolhidas no painel admin ---------- */
if (D.carregamento) document.querySelector('#carregamento .fundo').style.backgroundImage = `url(${D.carregamento})`;
/* ---------- pódio: aura na cor do elemento de cada Warframe ---------- */
const _podio = podio;
podio = function (cat, btn) {
  _podio(cat, btn);
  if (cat !== 'warframes') return;
  document.querySelectorAll('#podio .pd').forEach((pd, k) => {
    const nome = (D.ranking.warframes || [])[ORDEM[k] - 1];
    const w = D.warframes.find(x => x.en === nome); if (!w) return;
    pd.style.setProperty('--c', w.cor);
    const sm = pd.querySelector('.nm small'); if (sm) sm.textContent = `${w.el} · nota ${w.nota.toFixed(2)}`;
  });
};
podio('warframes');

/* ---------- faixa de avisos (mensagem do admin + Baro Ki'Teer automático) ---------- */
const faixaCss = document.createElement('style');
faixaCss.textContent = `.faixa{position:absolute;left:0;right:0;top:58px;height:34px;z-index:19;overflow:hidden;background:linear-gradient(90deg,rgba(60,40,10,.85),rgba(20,14,4,.75));border-bottom:1px solid #e2bd6e88;display:flex;align-items:center}
.faixa .rol{white-space:nowrap;font-size:14px;color:#ffe2a8;letter-spacing:.06em;animation:rolar 32s linear infinite;padding-left:100%}
.faixa .rol b{color:#fff}@keyframes rolar{to{transform:translateX(-100%)}}`;
document.head.appendChild(faixaCss);
function textoBaro(b) {
  if (!b || !b.chega) return '';
  const agora = new Date(), ch = new Date(b.chega), sa = new Date(b.sai);
  const local = (b.local || '').replace(/(\S+) Relay/, 'Relé $1').replace('(Mercury)', '(Mercúrio)').replace('(Earth)', '(Terra)').replace('(Pluto)', '(Plutão)').replace('(Saturn)', '(Saturno)').replace('(Venus)', '(Vênus)').replace('(Jupiter)', '(Júpiter)');
  const d = x => x.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' às ' + x.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  if (agora < ch) { const dias = Math.ceil((ch - agora) / 864e5); return `🛸 <b>Baro Ki'Teer</b> chega em ${dias} dia(s) — ${d(ch)} no ${local}. Junte Ducats e se prepare!`; }
  if (agora < sa) return `🛸 <b>Baro Ki'Teer ESTÁ AQUI</b> no ${local} até ${d(sa)}. Corra!`;
  return '';
}
function montarFaixa(baro) {
  const partes = [D.aviso, D.baro_ativo === false ? '' : textoBaro(baro)].filter(Boolean);
  document.querySelectorAll('.faixa').forEach(f => f.remove());
  if (!partes.length) return;
  const html = `<div class="faixa"><div class="rol">${partes.join(' &nbsp; ✦ &nbsp; ')}</div></div>`;
  document.querySelector('#capa').insertAdjacentHTML('beforeend', html);
}
montarFaixa(D.baro);
/* tenta pegar a informação mais nova do Baro direto da internet */
fetch('https://api.warframestat.us/pc/voidTrader?language=pt').then(r => r.json())
  .then(b => montarFaixa({ chega: b.activation, sai: b.expiry, local: b.location })).catch(() => { });

/* ---------- áudio dos mods: Português (Brasil) e Inglês (EUA) ---------- */
const PT = [['Critical Chance', 'de Chance Crítica'], ['Critical Damage', 'de Dano Crítico'], ['Status Chance', 'de Chance de Status'], ['Status Duration', 'de Duração de Status'],
  ['Fire Rate', 'de Cadência de Tiro'], ['Attack Speed', 'de Velocidade de Ataque'], ['Reload Speed', 'de Velocidade de Recarga'], ['Ability Strength', 'de Força de Habilidade'],
  ['Ability Duration', 'de Duração de Habilidade'], ['Ability Range', 'de Alcance de Habilidade'], ['Ability Efficiency', 'de Eficiência de Habilidade'], ['Energy Max', 'de Energia Máxima'],
  ['Multishot', 'de Multishot'], ['Damage', 'de Dano'], ['Health', 'de Vida'], ['Shield Capacity', 'de Escudo'], ['Armor', 'de Armadura'], ['Toxin', 'de Tóxico'], ['Electricity', 'Elétrico'],
  ['Heat', 'de Fogo'], ['Cold', 'de Gelo'], ['Range', 'de Alcance'], ['Melee', 'corpo a corpo'], ['Magazine Capacity', 'de Munição no pente']];
function traduzirStat(t) { let s = t || ''; PT.forEach(([a, b]) => { s = s.split(a).join(b); }); return s.replace(/\+/g, 'mais ').replace(/-(\d)/g, 'menos $1'); }
function falarMod(n, lang) {
  const info = D.mods[n] || {};
  const fontes = (info.drops || []).filter(d => d.p).map(d => d.p);
  let txt;
  if (lang === 'en') {
    txt = `${n}. ${info.txt || ''}. ${info.trade === false ? 'This mod cannot be traded.' : 'You can buy it on Warframe Market.'} ${fontes.length ? 'You can farm it on ' + [...new Set(fontes)].slice(0, 3).join(', ') + '.' : ''}`;
  } else {
    txt = `${info.pt || n}. ${traduzirStat(info.txt || '')}. ${info.trade === false ? 'Este mod não pode ser comprado.' : 'Dá para comprar no Warframe Market.'} ${fontes.length ? 'Você pode farmar em ' + [...new Set(fontes)].slice(0, 3).join(', ') + '.' : ''}`;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt);
  u.lang = lang === 'en' ? 'en-US' : 'pt-BR';
  const voz = speechSynthesis.getVoices().find(v => v.lang === u.lang) || speechSynthesis.getVoices().find(v => v.lang.startsWith(lang === 'en' ? 'en' : 'pt'));
  if (voz) u.voice = voz;
  speechSynthesis.speak(u);
}
const _pop = pop;
pop = function (e, n) {
  _pop(e, n);
  const info = D.mods[n];
  const ef = info && info.txt ? `<div style="font-size:13px;color:var(--cy2);margin:6px 0">${traduzirStat(info.txt).replace(/^mais /, '+').replace(/ mais /g, ' +')}</div>` : '';
  document.querySelector('#pop .popmod').insertAdjacentHTML('afterend', `${ef}<div class="popmod"><button onclick="falarMod('${esc(n)}','pt')">🔊 Português (BR)</button><button onclick="falarMod('${esc(n)}','en')">🔊 English (US)</button></div>`);
};

/* ---------- versão Android: app instalável que se atualiza sozinho ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
let pedidoInstalar = null;
addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); pedidoInstalar = e;
  if (!document.getElementById('btnInstalar')) document.querySelector('#capa').insertAdjacentHTML('beforeend',
    `<button id="btnInstalar" class="btn" style="position:absolute;right:20px;top:104px;width:auto;margin:0;padding:10px 16px;z-index:21;font-size:13px;letter-spacing:.15em" onclick="pedidoInstalar.prompt()">📱 Instalar app</button>`);
});
