/* Builds Warframes — COMPRAR (pedido do Lucas, 10/12/2026)
   Tudo que dá para comprar com platina: mods, arcanos, peças, conjuntos, relíquias, armas, rivens e outros.
   Cada item abre direto no Warframe Market (endereço exato do catálogo oficial); os rivens abrem também no Riven Market.
   Dados: site/dados/mercado.js (motor/mercado.py, roda junto com "Atualizar dados e builds agora"). */
(function () {
  const M = window.MERCADO || { itens: [], rivens: [] };
  const $q = s => document.querySelector(s);
  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sem = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const WFM = s => 'https://warframe.market/items/' + s;
  const NOME = { mod: 'Mod', arc: 'Arcano', pec: 'Peça', set: 'Conjunto', rel: 'Relíquia', arm: 'Arma', out: 'Outro', riv: 'Riven' };
  const TIPO_RV = { rifle: 'fuzil', shotgun: 'escopeta', pistol: 'pistola', melee: 'corpo a corpo', zaw: 'Zaw', kitgun: 'Kitgun' };
  const CATS = [['tudo', 'Tudo'], ['mod', 'Mods'], ['arc', 'Arcanos'], ['pec', 'Peças'], ['set', 'Conjuntos'], ['rel', 'Relíquias'], ['arm', 'Armas'], ['riv', 'Rivens'], ['out', 'Outros']];
  const PAGINA = 120;
  /* uma lista só: itens do catálogo + rivens (r = riven) */
  const TODOS = M.itens.map(r => ({ en: r[0], slug: r[1], c: r[2], pt: r[3], k: sem(r[0] + ' ' + r[3]) }))
    .concat(M.rivens.map(r => ({ en: r[0], slug: r[1], c: 'riv', rm: r[2], disp: r[3], tipo: r[4], k: sem('riven ' + r[0]) })));
  const conta = c => c === 'tudo' ? TODOS.length : TODOS.filter(x => x.c === c).length;
  let cat = 'tudo', limite = PAGINA;

  document.head.insertAdjacentHTML('beforeend', `<style>
  #comprar{background:linear-gradient(180deg,rgba(3,6,12,.84),rgba(3,6,12,.95)),url(img/capa.jpg) center/cover}
  #comprar .cp-caixa{position:absolute;top:92px;left:0;right:0;bottom:0;overflow-y:auto;padding:10px 3vw 40px}
  #comprar h2{font-size:26px;letter-spacing:.2em;color:#fff;text-align:center;margin:6px 0 2px}
  #comprar .cp-sub{text-align:center;color:#a9d8e8;font-size:13px;margin-bottom:12px}
  #comprar .cp-busca{display:block;width:min(640px,94%);margin:0 auto 12px;padding:11px 14px;border:1px solid rgba(120,220,255,.45);border-radius:6px;background:rgba(6,18,32,.85);color:#fff;font:inherit;font-size:15px}
  #comprar .cp-abas{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}
  #comprar .cp-abas button{padding:8px 14px;border:1px solid rgba(120,220,255,.4);background:rgba(10,30,50,.7);color:#dce8f2;cursor:pointer;letter-spacing:.06em;border-radius:4px;font:inherit;font-size:13px}
  #comprar .cp-abas button small{color:#8fb6c8;margin-left:4px}
  #comprar .cp-abas button.on{background:linear-gradient(180deg,#2c7fc0,#14507e);border-color:#7cc8ff;color:#fff;box-shadow:0 0 12px rgba(95,230,255,.5)}
  .cp-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;max-width:1300px;margin:0 auto}
  .cp-it{border:1px solid rgba(120,220,255,.25);border-radius:8px;background:linear-gradient(180deg,rgba(14,40,66,.85),rgba(6,18,32,.85));padding:10px 12px;display:flex;flex-direction:column;gap:4px}
  .cp-it b{color:#fff;font-size:14px;line-height:1.25}
  .cp-it small{color:#8fb6c8;font-size:12px}
  .cp-it .cp-bts{display:flex;gap:6px;margin-top:auto;padding-top:6px}
  .cp-it button{flex:1;padding:7px 8px;border:1px solid #6fd3a0;border-radius:5px;background:linear-gradient(180deg,#2c9f6a,#14603e);color:#fff;cursor:pointer;font:inherit;font-size:12px}
  .cp-it button.rm{border-color:#c79bff;background:linear-gradient(180deg,#7a4fc0,#46277e)}
  .cp-mais{display:block;margin:16px auto;padding:10px 22px;border:1px solid #7cc8ff;border-radius:5px;background:rgba(10,30,50,.8);color:#fff;cursor:pointer;font:inherit}
  .cp-nota{max-width:1100px;margin:18px auto 0;color:#8fb6c8;font-size:12px;text-align:center;line-height:1.6}
  </style>`);

  if (!$q('#comprar')) {
    const ref = $q('#rankings');
    ref.insertAdjacentHTML('afterend', `<section class="tela" id="comprar"><div class="topo"></div>
      <div class="cp-caixa"><h2>COMPRAR</h2>
      <div class="cp-sub">${M.itens.length ? `Tudo que dá para comprar com platina · ${TODOS.length.toLocaleString('pt-BR')} itens · lista de ${h(M.gerado || '—')}` : 'Ainda sem a lista. O administrador atualiza pelo painel.'}</div>
      <input class="cp-busca" id="cpBusca" placeholder="Procurar: Arcane Energize, Soma Prime, Lith A2, Riven Rubico…">
      <div class="cp-abas" id="cpAbas">${CATS.map((c, i) => `<button data-c="${c[0]}" class="${i ? '' : 'on'}">${c[1]}<small>${conta(c[0]).toLocaleString('pt-BR')}</small></button>`).join('')}</div>
      <div class="cp-grade" id="cpGrade"></div><div id="cpMais"></div>
      <div class="cp-nota">Os botões abrem o <b>Warframe Market</b> (warframe.market), onde os jogadores vendem itens por platina, e, nos rivens, também o <b>Riven Market</b> (riven.market).
      A compra é combinada com o vendedor dentro do jogo (mensagem privada e troca no Dojo/Maroo). Lista oficial do Warframe Market, atualizada pelo administrador.</div></div></section>`);
    const t1 = ref.querySelector('.topo'), t2 = $q('#comprar .topo');
    if (t1 && t2) t2.innerHTML = t1.innerHTML;
  }

  function cartao(x) {
    if (x.c === 'riv') {
      const sub = 'Riven' + (x.tipo ? ' · ' + (TIPO_RV[x.tipo] || x.tipo) : '') + (x.disp ? ' · disposição ' + String(x.disp).replace('.', ',') : '');
      return `<div class="cp-it"><b>Riven de ${h(x.en)}</b><small>${h(sub)}</small><div class="cp-bts">
        <button onclick="window.open('https://warframe.market/auctions/search?type=riven&weapon_url_name=${x.slug}','_blank')">🛒 Warframe Market</button>
        ${x.rm ? `<button class="rm" onclick="window.open('https://riven.market/list/PC/${x.rm}','_blank')">🛒 Riven Market</button>` : ''}</div></div>`;
    }
    return `<div class="cp-it"><b>${h(x.en)}</b><small>${h(NOME[x.c])}${x.pt ? ' · ' + h(x.pt) : ''}</small><div class="cp-bts">
      <button onclick="window.open('${WFM(x.slug)}','_blank')">🛒 Warframe Market</button></div></div>`;
  }

  function desenhar() {
    const termos = sem($q('#cpBusca').value).split(/\s+/).filter(Boolean);
    const lista = TODOS.filter(x => (cat === 'tudo' || x.c === cat) && termos.every(t => x.k.includes(t)));
    $q('#cpGrade').innerHTML = lista.slice(0, limite).map(cartao).join('') ||
      '<p style="grid-column:1/-1;text-align:center;color:#a9d8e8;padding:30px">Nada encontrado. Se o item não está aqui, ele não pode ser vendido entre jogadores (só farmando ou no Mercado do jogo).</p>';
    $q('#cpMais').innerHTML = lista.length > limite ? `<button class="cp-mais" id="cpBtMais">Mostrar mais (${(lista.length - limite).toLocaleString('pt-BR')} restantes)</button>` : '';
    const bm = $q('#cpBtMais'); if (bm) bm.onclick = () => { limite += PAGINA * 2; desenhar(); };
  }
  document.querySelectorAll('#cpAbas button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#cpAbas button').forEach(z => z.classList.remove('on')); b.classList.add('on');
    cat = b.dataset.c; limite = PAGINA; $q('#comprar .cp-caixa').scrollTop = 0; desenhar();
  });
  $q('#cpBusca').oninput = () => { limite = PAGINA; desenhar(); };
  desenhar();

  /* ---------- menu do topo e cartão na tela principal ---------- */
  document.querySelectorAll('.topo nav').forEach(nv => {
    if (nv.querySelector('[data-t="comprar"]')) return;
    const b = document.createElement('button'); b.dataset.t = 'comprar'; b.textContent = 'Comprar'; b.onclick = () => ir('comprar');
    const fm = nv.querySelector('[data-t="farmar"]'); fm ? fm.insertAdjacentElement('afterend', b) : nv.appendChild(b);
  });
  const opc = $q('#capa .opcoes');
  if (opc && !opc.querySelector('[data-comprar]')) opc.insertAdjacentHTML('beforeend', `<button class="op" data-comprar="1" onclick="ir('comprar')" style="--c:#6fd3a0"><div class="arte" style="background-image:url(img/capa.jpg)"></div><div class="rot"><b>Comprar</b><small>Mods, arcanos, peças, relíquias e rivens por platina</small></div></button>`);
})();
