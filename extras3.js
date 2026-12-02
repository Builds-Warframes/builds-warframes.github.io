/* Builds Warframes v3 — capa nova (mini pódio + notícias), seta de voltar, grades de 3 com busca, cards de arma */

/* ---------- mini pódio na tela principal (5-3-1-2-4, cor do elemento, sem cortar) ---------- */
$('#miniPodio').insertAdjacentHTML('beforeend', [5, 3, 1, 2, 4].map(p => {
  const w = D.warframes.find(x => x.en === D.ranking.warframes[p - 1]); if (!w) return '';
  return `<div class="mp ${p === 1 ? 'p1' : ''}" style="--c:${w.cor}"><b>${p}<small style="font-family:WF,sans-serif">º</small></b><img src="${w.img}" alt=""><span>${w.en}</span></div>`;
}).join(''));

/* ---------- cartão de notícias: Baro + ciclos da Terra, Deimos e Fortuna (ao vivo, com reserva) ---------- */
const fmtT = ms => { const m = Math.max(0, Math.round(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}min` : `${m} min`; };
let notTimer;
async function noticias() {
  const get = async r => { try { return await (await fetch('https://api.warframestat.us/pc/' + r + '?language=pt')).json(); } catch (e) { return null; } };
  const [bv, ce, ca, va] = await Promise.all(['voidTrader', 'cetusCycle', 'cambionCycle', 'vallisCycle'].map(get));
  const b = bv ? { chega: bv.activation, sai: bv.expiry, local: bv.location } : D.baro;
  const agora = Date.now(), itens = [];
  if (b && b.chega && D.baro_ativo !== false) {
    const ch = new Date(b.chega), sa = new Date(b.sai), dias = Math.ceil((ch - agora) / 864e5);
    const local = (b.local || '').replace(/(\S+) Relay/, 'Relé $1').replace('(Mercury)', '(Mercúrio)').replace('(Earth)', '(Terra)');
    const aqui = agora >= ch && agora < sa;
    itens.push({ img: 'img/mundo/baro_fundo.jpg', baro: true, tag: 'Comerciante do Vazio', tit: "BARO KI'TEER",
      txt: aqui ? `Está no ${local}! Corra antes que ele vá embora.` : `Chega em ${dias} dia(s) no ${local}. Junte Ducats!`,
      tempo: aqui ? 'Vai embora ' + sa.toLocaleDateString('pt-BR') : ch.toLocaleDateString('pt-BR') + ' às ' + ch.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) });
  }
  if (ce) itens.push({ img: ce.isDay ? 'img/mundo/terra_dia.jpg' : 'img/mundo/terra_noite.jpg', tag: 'Terra · Planícies de Eidolon', tit: ce.isDay ? 'DIA EM CETUS' : 'NOITE EM CETUS',
    txt: ce.isDay ? 'Bom para pescar e minerar.' : 'Eidolons à solta: hora de caçar Teralyst!', tempo: 'Muda em ' + fmtT(new Date(ce.expiry) - agora) });
  if (ca) itens.push({ img: 'img/mundo/deimos.jpg', tag: 'Deimos · Cambion Drift', tit: ca.state === 'fass' ? 'CICLO FASS' : 'CICLO VOME',
    txt: ca.state === 'fass' ? 'Fass ativo: recompensas e inimigos de Fass.' : 'Vome ativo: recompensas e inimigos de Vome.', tempo: 'Muda em ' + fmtT(new Date(ca.expiry) - agora) });
  if (va) itens.push({ img: 'img/mundo/fortuna.jpg', tag: 'Vênus · Fortuna (Orb Vallis)', tit: va.isWarm ? 'CALOR NO VALE' : 'FRIO NO VALE',
    txt: va.isWarm ? 'Quente: hora dos sapos Toroid e da pesca especial.' : 'Frio: espere o calor para os sapos Toroid.', tempo: 'Muda em ' + fmtT(new Date(va.expiry) - agora) });
  if (!itens.length) itens.push({ img: 'img/fundos/f01.jpg', tag: 'Builds Warframes', tit: 'SEM INTERNET', txt: 'As notícias do jogo aparecem quando houver conexão.', tempo: 'Builds funcionam normalmente' });
  document.querySelectorAll('#noticia .nt').forEach(n => n.remove());
  $('#noticia').insertAdjacentHTML('beforeend', itens.map((n, i) => `<div class="nt ${i ? '' : 'on'}"><div class="img" style="background-image:url(${n.img})"></div>${n.baro ? '<img class="baro" src="img/mundo/baro_retrato.png" alt="Baro Ki\'Teer">' : ''}<div class="txt"><small>${n.tag}</small><h5>${n.tit}</h5><p>${n.txt}</p><span class="tempo">${n.tempo}</span></div></div>`).join(''));
  $('#pontos').innerHTML = itens.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
  let k = 0; clearInterval(notTimer);
  notTimer = setInterval(() => { const ns = document.querySelectorAll('#noticia .nt'), ps = document.querySelectorAll('#pontos i'); if (ns.length < 2) return; ns[k].classList.remove('on'); ps[k].classList.remove('on'); k = (k + 1) % ns.length; ns[k].classList.add('on'); ps[k].classList.add('on'); }, 6000);
}
noticias(); setInterval(noticias, 5 * 60000);
/* a faixa agora mostra só a mensagem do admin (o Baro foi para o cartão) */
montarFaixa = function () {
  document.querySelectorAll('.faixa').forEach(f => f.remove());
  if (D.aviso) document.querySelector('#capa').insertAdjacentHTML('beforeend', `<div class="faixa"><div class="rol">📢 ${D.aviso}</div></div>`);
};
montarFaixa();

/* ---------- seta de voltar em todas as telas ---------- */
const _irBase = ir, pilha = [];
ir = function (id) {
  if (atual && atual !== id && !['carregamento', 'idioma'].includes(atual)) { pilha.push(atual); if (pilha.length > 30) pilha.shift(); }
  _irBase(id);
};
function voltar() {
  if ($('#criar') && $('#criar').classList.contains('on')) { $('#criar').classList.remove('on'); return; }
  if ($('.det-corpo.on')) { $('.det-corpo').classList.remove('on'); return; }
  if ($('#detalhe').classList.contains('aberto')) { fecharDet(); return; }
  if ($('#ladoMapa') && $('#ladoMapa').classList.contains('on')) { fecharLado(); return; }
  let destino = pilha.pop(); while (destino === atual) destino = pilha.pop();
  _irBase(destino || 'capa');
}
document.querySelectorAll('.topo .voltar').forEach(b => { b.removeAttribute('onclick'); b.innerHTML = '← VOLTAR'; b.addEventListener('click', e => { e.preventDefault(); voltar(); }); });
addEventListener('keydown', e => { if (e.key === 'Backspace' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) voltar(); });

/* ---------- busca com sugestões (2-3 letras, aceita nomes parecidos) ---------- */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function parecido(nome, q) {
  const n = norm(nome), b = norm(q); if (!b) return 1;
  if (n.startsWith(b)) return 4;
  if (n.split(/[\s-]/).some(p => p.startsWith(b))) return 3;
  if (n.includes(b)) return 2;
  if (n[0] !== b[0]) return 0;
  let i = 0; for (const c of n) { if (c === b[i]) i++; if (i === b.length) return 1; } return 0;
}
function ligarBusca(input, caixa, lista, abrir, redesenhar) {
  input.oninput = () => {
    const q = input.value.trim(); termo = q.length >= 2 ? norm(q) : ''; redesenhar(q.length >= 2 ? q : '');
    if (q.length < 2) { caixa.classList.remove('on'); return; }
    const l = lista().map(x => [x, Math.max(parecido(x.en, q), parecido(x.pt || '', q))]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const rx = new RegExp('(' + q.replace(/[^\w]/g, '') + ')', 'i');
    caixa.innerHTML = l.map(([x], i) => `<div data-i="${i}"><img src="${x.img}" alt=""><span>${x.en.replace(rx, '<mark>$1</mark>')}${x.pt && x.pt !== x.en ? ` <small style="color:#8396a8">(${x.pt})</small>` : ''}</span></div>`).join('');
    caixa.classList.toggle('on', l.length > 0);
    caixa.querySelectorAll('div').forEach(d => d.onclick = () => { caixa.classList.remove('on'); abrir(l[+d.dataset.i][0]); });
  };
  input.onkeydown = e => { if (e.key === 'Enter') { const p = caixa.querySelector('div'); if (p) p.click(); } };
  addEventListener('click', e => { if (!e.target.closest('.busca-wf')) caixa.classList.remove('on'); });
}

/* ---------- Warframes: grade de 3 por linha ---------- */
desenhaWF = function (q = '') {
  const l = D.warframes.filter(w => (filtro === 'todos' || (filtro === 'prime') === w.prime) && (!q || Math.max(parecido(w.en, q), parecido(w.pt, q)) > 0));
  $('#gradeWF').innerHTML = l.map(w => `<div class="gw" style="--c:${w.cor}" onclick="abrirWF('${esc(w.en)}')"><img loading="lazy" src="${w.img}" alt=""><div class="nm"><div class="nome-luz" style="--c:${w.cor}">${w.en.toUpperCase()}</div><small>${w.el}${w.prime ? ' · PRIME' : ''}${w.pt !== w.en ? ' · ' + w.pt : ''}</small></div></div>`).join('');
  $('#contaWF').textContent = l.length + ' WARFRAMES · COMUM E PRIME LADO A LADO · ROLE PARA BAIXO';
};
ligarBusca($('#buscaWF'), $('#sugestWF'), () => D.warframes, w => abrirWF(w.en), q => desenhaWF(q));
desenhaWF();

/* ---------- Armas: grade de 3 por linha com fundo (comum = marca d'água; Prime = dourado) ---------- */
desenhaArmas = function (q = '') {
  const l = D.armas.map((a, i) => [a, i]).filter(([a]) => (q ? true : (catArma === 'inc' ? a.inc : a.c === catArma)) && (!q || Math.max(parecido(a.en, q), parecido(a.pt, q)) > 0))
    .sort(([a], [b]) => base(a.en).localeCompare(base(b.en)) || ordemVar(a.en) - ordemVar(b.en) || a.en.localeCompare(b.en));
  const g = $('#gradeArmas'); if (!g) return;
  g.innerHTML = l.map(([a, i]) => `<div class="ga ${a.prime ? 'prime' : ''}" onclick="abrirArma(${i})"><div class="raios"></div><img class="agua" loading="lazy" src="${a.img}" alt=""><img class="arma" loading="lazy" src="${a.img}" alt="">
     <div class="selos">${a.inc ? '<span class="selo inc">INCARNON</span>' : ''}${a.rv ? '<span class="selo rv">RIVEN</span>' : ''}</div>
     <div class="nm"><div class="nome-luz" style="--c:${a.prime ? '#ffcf6a' : '#5fe6ff'}">${a.pt.toUpperCase()}</div><small>${NOMECAT[a.c]} · DPS ${fmt(a.builds[0].calc.dps)}</small></div></div>`).join('');
  g.scrollTop = 0;
  $('#contaArmas').textContent = (q ? 'BUSCA: ' : '') + l.length + ' ARMAS' + (q ? '' : ' · ' + (catArma === 'inc' ? 'INCARNON' : NOMECAT[catArma].toUpperCase())) + ' · TOTAL NO JOGO: ' + D.armas.length;
};
ligarBusca($('#buscaArma'), $('#sugestArma'), () => D.armas, a => abrirArma(D.armas.indexOf(a)), q => desenhaArmas(q));
document.querySelectorAll('#catArmas button[data-c]').forEach(b => b.onclick = () => { document.querySelectorAll('#catArmas button').forEach(x => x.classList.remove('on')); b.classList.add('on'); catArma = b.dataset.c; $('#buscaArma').value = ''; desenhaArmas(); });
desenhaArmas();
/* a busca do topo também usa a busca nova */
buscar = function (v) { const q = v.trim(); if (atual !== 'armas') { ir('warframes'); $('#buscaWF').value = q; $('#buscaWF').oninput(); } else { $('#buscaArma').value = q; $('#buscaArma').oninput(); } };
