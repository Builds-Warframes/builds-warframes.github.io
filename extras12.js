/* Builds Warframes — pacote visual 12 (aprovado pelo Lucas na prévia em 02/12/2026):
   fundos trocáveis por tela, janelas transparentes, menu fixo com zoom, cartas de mod completas, início (título, bolinhas, Android, assinatura),
   Rank maior, Crie sua build (arcanos, Riven, inimigos normal × Percurso de Aço, Warframe), Companheiros, Necramech, Archwing, Amps,
   Railjack, planeta girando com missões piscando. */
const VERSAO12 = ((document.currentScript && document.currentScript.src.match(/\?v=(\d+)/)) || [])[1] || '';
(function () {
  const N = window.NOVOS || { comp: [], ini: [], cw: [], amp: [], arcAmp: [], awHab: {} };
  const $q = s => document.querySelector(s);
  const ch = n => n.replace(/[^A-Za-z0-9]/g, '');
  const aspas = n => String(n).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const fmtN = v => v >= 1e6 ? (v / 1e6).toFixed(1).replace('.', ',') + ' mi' : v >= 1e4 ? (v / 1e3).toFixed(1).replace('.', ',') + ' mil' : Math.round(v).toLocaleString('pt-BR');

  /* ================= FUNDOS DE CADA TELA (o admin troca em Artes e imagens) ================= */
  const FUNDO_PADRAO = {
    rankings: 'img/capa.jpg', criar: 'img/mundo/criar_fundo.jpg', armas: 'img/menu/armas.jpg', companheiros: 'img/capa.jpg',
    necramech: 'img/mundo/deimos.jpg', necra_tit: 'img/menu/necra_a.jpg', archwing: 'img/fundos_telas/espaco.jpg', archwing_det: 'img/fundos_telas/archwing_janela.jpg',
    amps: 'img/fundos_telas/amps.jpg', railjack: 'img/menu/railjack_b.jpg', railjack_in: 'img/railjack.jpg',
    planetas: 'img/fundos_telas/espaco.jpg', planeta: 'img/fundos_telas/espaco.jpg', reliquias: 'img/fundos_telas/espaco.jpg',
    warframes: 'img/capa.jpg', farmar: 'img/fundos_telas/espaco.jpg', sobre: 'img/capa.jpg', guias: 'img/fundos_telas/espaco.jpg' };
  const FT = Object.assign({}, FUNDO_PADRAO, window.TELAS_FUNDO || {});
  window.FUNDOS_TELAS = FT; window.FUNDOS_PADRAO = FUNDO_PADRAO;
  const raiz = document.documentElement;
  Object.entries(FT).forEach(([k, v]) => raiz.style.setProperty('--f-' + k, `url("${v}")`));
  const VEU = 'linear-gradient(rgba(2,6,12,.30),rgba(2,6,12,.62))';

  /* ================= ESTILO ================= */
  const css = document.createElement('style');
  css.textContent = `
  /* fundos por tela */
  #rankings{background:${VEU},var(--f-rankings) center/cover!important}
  #armas{background:${VEU},var(--f-armas) center/cover!important}
  #warframes{background:${VEU},var(--f-warframes) center/cover!important}
  #farmar{background:${VEU},var(--f-farmar) center/cover!important}
  #guias{background:${VEU},var(--f-guias) center/cover!important}
  #sobre{background:${VEU},var(--f-sobre) center/cover!important}
  ${(window.TELAS_FUNDO || {}).sobre ? '#sobre .slides{display:none!important}' : ''}
  #necramech{background:${VEU},var(--f-necramech) center/cover!important}
  #archwing{background:${VEU},var(--f-archwing) center/cover!important}
  #amps{background:${VEU},var(--f-amps) center/cover!important}
  #planetas{background:${VEU},var(--f-planetas) center/cover!important}
  #reliquias{background:${VEU},var(--f-reliquias) center/cover!important}
  #companheiros{background:${VEU},var(--f-companheiros) center/cover!important}
  #criar .jan{background:linear-gradient(90deg,rgba(3,7,14,.82) 0%,rgba(3,7,14,.55) 45%,rgba(3,7,14,.25) 100%),var(--f-criar) right center/cover no-repeat!important}
  #railjack .rj-hero{background:linear-gradient(0deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.15) 55%,rgba(0,0,0,.55) 100%),var(--f-railjack) center 40%/cover!important}
  #railjack{background:${VEU},var(--f-railjack) center/cover fixed!important}
  #detalhe.fundo-aw{background:linear-gradient(90deg,rgba(3,8,15,.88),rgba(3,8,15,.35)),var(--f-archwing_det) center/cover!important}
  #detalhe.fundo-rj{background:linear-gradient(rgba(2,8,14,.55),rgba(2,8,14,.75)),var(--f-railjack_in) center/cover!important}
  #planetas .estrelas,#reliquias .estrelas,#armas .estrelas{opacity:.35}

  /* janelas transparentes: o fundo aparece por trás */
  .hud{background:linear-gradient(135deg,rgba(20,40,60,.32),rgba(6,10,18,.45))!important;backdrop-filter:blur(3px)}
  .cx{background:linear-gradient(180deg,rgba(14,40,66,.45),rgba(6,18,32,.55))!important;backdrop-filter:blur(3px)}
  #criar .cartao{background:rgba(4,12,24,.42)!important}

  /* menu do topo: fica sempre em cima (também no Crie sua build) e a palavra vem para frente com o mouse */
  #criar{top:58px!important;z-index:15!important}
  #criar .jan{height:calc(100vh - 58px)!important}
  .topo{z-index:60!important}
  /* menu com rolagem para o lado invisível (a barra não aparece) e letras maiores */
  .topo nav{min-width:0;overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none;padding:10px 6px!important;align-items:center}
  .topo nav::-webkit-scrollbar{display:none}
  .topo nav button{flex:none;font-size:16px!important;letter-spacing:.16em!important;padding:8px 10px!important}
  .topo nav button.android{color:#7dffb0!important;border:1px solid rgba(61,220,132,.55)!important;border-radius:4px;padding:6px 12px!important;margin-left:6px;background:rgba(61,220,132,.1)}
  .topo nav button.android:hover{border-color:#3ddc84!important;text-shadow:0 0 6px #fff,0 0 14px #3ddc84}
  .btn-baixar{display:none!important}
  .topo nav button{position:relative;transition:transform .2s ease,color .2s,text-shadow .2s}
  .topo nav button:hover{transform:scale(1.2);z-index:5;color:#fff;text-shadow:0 0 6px #fff,0 0 14px var(--cy),0 6px 10px rgba(0,0,0,.9)}

  /* cartas de mod: crescem com o mouse; as sem carta ganham moldura */
  .mods.cartas{overflow:visible}
  .mc{transition:transform .18s ease;position:relative}
  .mc:hover{transform:scale(1.55);z-index:40}
  .carta2{--c:#c9d3dc;width:92px;height:134px;position:relative;flex:none;border-radius:6px;border:2px solid var(--c);background:rgba(10,13,18,.92);overflow:hidden;box-shadow:0 0 0 1px #000,inset 0 0 12px #000,0 3px 8px #000a;text-align:center}
  .carta2::before{content:"";position:absolute;left:8px;right:8px;top:-2px;height:5px;background:var(--c);clip-path:polygon(0 0,100% 0,92% 100%,8% 100%)}
  .carta2 .arte{position:absolute;left:4px;right:4px;top:6px;height:66px;background:center/cover;border-radius:3px;-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}
  .carta2 .arte.sem{background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 45%,transparent),transparent 70%)}
  .carta2 .dr{position:absolute;top:5px;right:6px;font-size:10px;font-weight:700;color:var(--c);text-shadow:0 0 3px #000}
  .carta2 .nm{position:absolute;left:3px;right:3px;top:70px;font-size:9.5px;font-weight:700;line-height:1.1;color:#fff;text-shadow:0 1px 2px #000}
  .carta2 .tx{position:absolute;left:4px;right:4px;top:94px;font-size:7.5px;line-height:1.15;color:#cbd5df}
  .carta2.Common{--c:#c08a5a}.carta2.Uncommon{--c:#cfd8e0}.carta2.Rare{--c:#ecc65f}.carta2.Legendary{--c:#e9e4ff}.carta2.Riven{--c:#b78cff}
  .carta2.Riven{background:linear-gradient(160deg,rgba(40,18,70,.95),rgba(12,6,24,.95))}
  .carta2.Riven .arte{background:url(img/mods/RivenMod.png) center/contain no-repeat;-webkit-mask-image:none;mask-image:none;opacity:.85}
  .mc .carta2{width:100%;height:auto;aspect-ratio:92/134}

  /* janela do mod: nome em inglês maior + planetas com desenho */
  #pop>b{display:block;font-family:'WFLogo',serif;font-size:21px;font-weight:700;line-height:1.15;color:#fff;letter-spacing:.03em}
  #pop>b small{display:block;font-family:'WF',sans-serif;font-size:12px;font-weight:400;margin-top:3px}
  .pop-pl{display:flex;flex-direction:column;gap:3px;margin-top:8px;max-height:210px;overflow:auto}
  .pop-pl div{display:flex;align-items:center;gap:10px;padding:4px 6px;cursor:pointer;border:1px solid transparent}
  .pop-pl img{width:34px;height:34px;object-fit:contain;transition:transform .15s}
  .pop-pl div:hover{border-color:var(--line);background:rgba(14,33,54,.5)}.pop-pl div:hover img{transform:scale(1.6)}
  .pop-pl small{display:block;color:var(--dim);font-size:11px}

  /* início */
  #capa .t-bv{font-family:'WFLogo',serif!important;font-weight:900!important;font-size:clamp(40px,5.6vw,92px)!important;letter-spacing:.12em!important;white-space:nowrap;
    background:linear-gradient(180deg,#fff 0%,#fff3c9 30%,#f2b93c 50%,#a8701a 56%,#ffd76a 72%,#fff6d8 100%)!important;-webkit-background-clip:text!important;background-clip:text!important;
    filter:drop-shadow(0 2px 0 #5a3a0c) drop-shadow(0 0 3px rgba(255,240,200,.9)) drop-shadow(0 0 26px rgba(255,180,60,.55))!important}
  #pontos i{cursor:pointer;position:relative;transition:transform .15s}
  #pontos i::before{content:"";position:absolute;inset:-6px}
  #pontos i:hover{transform:scale(1.5);background:#fff}
  .bt-android{display:inline-grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center;text-align:left;margin-top:16px;padding:10px 24px;cursor:pointer;color:#fff;
    background:linear-gradient(135deg,rgba(61,220,132,.28),rgba(6,14,26,.6));border:1px solid #3ddc84;box-shadow:0 0 18px rgba(61,220,132,.35);transition:transform .2s,box-shadow .2s}
  .bt-android span{grid-row:span 2;font-size:28px}.bt-android b{font:400 14px 'LogoB',sans-serif;letter-spacing:.18em}.bt-android small{color:#bfe8cf;font-size:12px}
  .bt-android:hover{transform:scale(1.06);box-shadow:0 0 30px rgba(61,220,132,.7)}
  .rodape-direitos b{color:var(--gold)}

  /* Rank: caixas e armas maiores */
  #arsenal .armabox{width:min(31vw,410px)!important;padding:12px 14px 14px!important}
  #arsenal .armabox .cab img{width:160px!important;height:90px!important;object-fit:contain}
  #arsenal .armabox .cab b{font-size:19px!important}
  #arsenal .armabox .st{font-size:13.5px!important}
  #arsenal .cx[style*="left:24px"]{width:min(30vw,390px)!important}
  #arsenal .cx .cab img{width:84px!important;height:84px!important;object-fit:cover;object-position:top}
  #arsenal .cx[style*="72px + 300px"]{top:calc(72px + 336px)!important}
  #arsenal .cx .cab b{font-size:20px!important}
  #arsenal .lhab div{font-size:15px!important;padding:8px 6px!important}
  #arsenal .cx .mods.cartas .mc.arc img,#arsenal .cx .mods.cartas .arc img{transform:scale(1.25)}
  #arsenal .status div{font-size:12px!important}#arsenal .status b{font-size:19px!important}

  /* ===== Crie sua build ===== */
  #criar #cbSlots{display:none}
  .cb2-modo{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0 12px}
  .cb2-modo button,.b2{background:rgba(10,26,44,.55);color:#dce8f2;border:1px solid var(--line);padding:9px 16px;cursor:pointer;font-size:14px;letter-spacing:.08em}
  .cb2-modo button.on,.b2.on{border-color:var(--cy);color:var(--cy);box-shadow:0 0 10px rgba(95,230,255,.35)}
  .cb2-modo input{font-size:16px;padding:10px;min-width:240px;background:rgba(0,0,0,.4);border:1px solid var(--line);color:#fff}
  .up2{display:grid;grid-template-columns:260px 1fr;gap:18px;margin-bottom:14px}
  .up2 .st2{padding:14px}
  .st2 .cap{display:flex;justify-content:space-between;font-weight:700;border-bottom:1px solid var(--line);padding-bottom:6px;margin-bottom:6px}.st2 .cap span{color:var(--gold)}
  .st2 .l{display:flex;justify-content:space-between;padding:4px 0;font-size:14px}.st2 .l b{color:#fff;font-weight:500}.st2 .l b.up{color:#7dffb0}
  .slots2{display:grid;grid-template-columns:repeat(4,104px) 30px 104px;gap:12px;align-items:start}
  .slots2 .esp{grid-column:5}.slots2 .arcs2{grid-column:6;grid-row:1 / span 2;display:flex;flex-direction:column;gap:30px;align-items:center}
  .sl2{width:104px;height:150px;position:relative;cursor:pointer}
  .sl2>img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2px 4px #000);transition:transform .18s}
  .sl2 .carta2{width:104px;height:150px}
  .sl2:hover>img,.sl2:hover .carta2{transform:scale(1.35);z-index:30;position:relative}
  .sl2.vazio{border:1px dashed rgba(95,212,255,.35);border-radius:6px;background:rgba(4,10,18,.25);display:flex;align-items:center;justify-content:center;color:#7fb3d6;font-size:11px;text-align:center}
  .asl2{width:100px;height:100px;border-radius:50%;border:1px dashed rgba(95,212,255,.4);display:flex;align-items:center;justify-content:center;font-size:10px;color:#7fb3d6;text-align:center;position:relative;cursor:pointer}
  .asl2 img{width:96px;height:96px;object-fit:contain;filter:drop-shadow(0 0 6px #3fe0d088)}
  .asl2 span{position:absolute;bottom:-18px;left:-20px;right:-20px;font-size:10px;color:#fff;text-align:center}
  .rec2{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:20px}
  .rec2 button{display:flex;gap:6px;align-items:center;background:rgba(11,34,40,.5);border:1px solid #2c7d78;color:#9ff3e8;padding:4px 10px 4px 4px;cursor:pointer;font-size:12px}
  .rec2 button img{width:28px;height:28px;object-fit:contain}.rec2 button.usado{opacity:.4}
  .bib2{display:flex;flex-wrap:wrap;gap:8px;padding:14px;max-height:420px;overflow:auto;background:rgba(3,8,15,.25);border:1px solid var(--line)}
  .bib2 .m2{width:92px;height:134px;cursor:pointer;transition:transform .18s;position:relative;flex:none}
  .bib2 .m2 img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2px 4px #000)}
  .bib2 .m2:hover{transform:scale(1.8);z-index:30}
  .rv2{border-color:rgba(183,140,255,.45)!important}.rv2 h4{color:#c9a8ff!important}
  .rv2 .tipos{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.rv2 .tipos span{border:1px solid rgba(183,140,255,.4);padding:4px 9px;font-size:12px;background:rgba(40,18,70,.35)}
  .rv2 select{background:rgba(20,10,36,.7);color:#eee;border:1px solid rgba(183,140,255,.5);padding:6px;margin:3px 6px 3px 0;font-size:14px}
  .ini2 .modo{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
  .ini2 .b2.sp.on{border-color:#ff5a5a;color:#ff8a8a;box-shadow:0 0 12px #ff3b3b66}
  .ini2 .grupos{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .ini2 h5{margin:0 0 8px;font-size:14px;letter-spacing:.12em;text-transform:uppercase;padding:6px 10px;border-left:3px solid var(--g);background:linear-gradient(90deg,color-mix(in srgb,var(--g) 25%,transparent),transparent)}
  .ini2 .g1{--g:#5dff9a}.ini2 .g2{--g:#ffd25a}.ini2 .g3{--g:#ff6060}
  .ini2 .it{display:grid;grid-template-columns:70px 1fr;gap:10px;align-items:center;padding:8px;border:1px solid rgba(95,212,255,.15);background:rgba(0,0,0,.18);margin-bottom:8px}
  .ini2 .it img{width:70px;height:70px;object-fit:contain}.ini2 .it b{display:block;font-size:14px;color:#fff}.ini2 .it small{display:block;color:#a9bccd;font-size:12px;line-height:1.4}
  .ini2 .barra{height:6px;background:rgba(255,255,255,.12);margin-top:5px}.ini2 .barra i{display:block;height:100%;background:var(--g)}
  .ini2 .num{color:var(--g);font-weight:700}

  /* ===== Companheiros ===== */
  #companheiros{overflow-y:auto}
  #companheiros .corpo{padding:76px 3vw 40px}
  .cmp-fil{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 14px}
  .cmp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
  .cmp{border:1px solid rgba(95,212,255,.25);background:rgba(4,10,18,.3);text-align:center;padding:8px 6px;cursor:pointer;transition:transform .15s,border-color .15s}
  .cmp img{width:100%;height:100px;object-fit:contain;filter:drop-shadow(0 0 8px rgba(95,212,255,.3))}
  .cmp b{display:block;font-size:13px;margin-top:4px;color:#fff}.cmp small{color:var(--dim);font-size:10px;letter-spacing:.1em;text-transform:uppercase}
  .cmp:hover{transform:translateY(-4px) scale(1.05);border-color:var(--cy)}.cmp.on{border-color:var(--gold);box-shadow:0 0 14px rgba(226,189,110,.4)}
  .cmp-det{display:grid;grid-template-columns:300px 1fr;gap:18px;margin-top:18px}
  .cmp-det .foto{text-align:center;padding:14px}.cmp-det .foto img{width:100%;max-height:300px;object-fit:contain;filter:drop-shadow(0 0 30px rgba(95,212,255,.4))}
  .atr4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}
  .atr4 div{border:1px solid var(--line);text-align:center;padding:8px 2px;font-size:17px;font-weight:700;background:rgba(0,0,0,.15);color:#fff}.atr4 small{display:block;font-size:11px;color:var(--dim);font-weight:400}
  .slots10{display:grid;grid-template-columns:repeat(5,104px);gap:10px}

  /* ===== Necramech ===== */
  #necramech .bemvindo{left:24px!important;right:24px;max-width:none!important;padding:22px 26px;background:linear-gradient(90deg,rgba(5,3,2,.85) 0%,rgba(5,3,2,.25) 60%,transparent),var(--f-necra_tit) center 35%/cover;border:1px solid rgba(255,122,42,.45)}
  #necramech .bemvindo h2{text-shadow:0 0 10px #ff7a2a,0 0 30px #ff7a2a!important}
  #necramech .lista-nec{top:calc(11vh + 150px)!important}
  .nec{background:#05080f!important}
  .nec .arte{position:absolute;inset:0;background:center/cover;filter:brightness(.7) saturate(1.1);transition:transform .8s,filter .5s}
  .nec::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,3,2,.92) 4%,transparent 45%);pointer-events:none}
  .nec img{z-index:2;filter:drop-shadow(0 0 3px #ffb070) drop-shadow(0 0 26px rgba(255,122,42,.6))!important}
  .nec .rot{z-index:3}
  .nec:hover .arte{transform:scale(1.08);filter:brightness(.95) saturate(1.3)}

  /* ===== Archwing: Warframe recortado, maior, sem a bolinha ===== */
  #archwing .nave{width:min(44vw,560px)!important;top:44%!important;border-radius:0!important}
  #archwing .nave .halo{display:none!important}
  #archwing .nave img{inset:0!important;width:100%!important;height:100%!important;border-radius:0!important;mix-blend-mode:normal!important;
    filter:drop-shadow(0 0 4px #bff4ff) drop-shadow(0 0 40px rgba(95,212,255,.55))!important;animation:voa12 6s ease-in-out infinite}
  @keyframes voa12{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-14px) rotate(1deg)}}
  #archwing .aw{background:rgba(4,10,18,.35)!important}
  .habs4{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
  .hab4{border:1px solid rgba(95,212,255,.3);background:rgba(4,10,18,.45);overflow:hidden}
  .hab4 .demo{height:150px;background:center/cover;position:relative;transition:transform .4s}.hab4:hover .demo{transform:scale(1.05)}
  .hab4 .demo img{position:absolute;left:8px;bottom:8px;width:40px;height:40px;padding:5px;border-radius:50%;background:rgba(3,8,15,.8);border:1px solid var(--cy)}
  .hab4 b{display:block;padding:8px 10px 2px;font-size:15px;color:#fff}.hab4 small{display:block;padding:0 10px 10px;color:#c5d4e2;font-size:13px;line-height:1.4}

  /* ===== Amps ===== */
  #amps>.cx,#amps .amp-centro{display:none!important}
  #amps{overflow-y:auto}
  .amp2{position:relative;padding:calc(11vh + 70px) 24px 40px;display:grid;grid-template-columns:440px 1fr;gap:20px;align-items:start}
  .amp2 .pc{display:grid;grid-template-columns:120px 1fr;gap:12px;align-items:center;padding:10px;border:1px solid rgba(95,212,255,.25);background:rgba(0,0,0,.2);margin-bottom:10px}
  .amp2 .pc img{width:120px;height:86px;object-fit:contain;filter:drop-shadow(0 0 10px rgba(63,224,255,.5))}
  .amp2 .pc b{display:block;font:400 17px 'LogoB',sans-serif;letter-spacing:.12em;color:#fff}
  .amp2 .pc small{color:var(--cy);font-size:11px;letter-spacing:.15em;text-transform:uppercase}.amp2 .pc i{display:block;font-style:normal;color:#ffe2a8;font-size:12.5px;margin-top:4px}
  .amp2 select{width:100%;margin-top:6px;background:rgba(4,10,18,.6);color:#fff;border:1px solid rgba(95,212,255,.4);padding:5px;font-size:14px}
  .top3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .tb3{border:1px solid rgba(95,212,255,.3);background:rgba(4,10,18,.45);padding:14px 12px 12px;cursor:pointer;position:relative;transition:transform .2s}
  .tb3:hover,.tb3.on{transform:translateY(-3px);border-color:var(--gold);box-shadow:0 0 16px rgba(226,189,110,.35)}
  .tb3 .pos{position:absolute;top:-14px;left:12px;font:900 24px 'WFLogo',serif;color:var(--gold);text-shadow:0 0 10px #000}
  .tb3 .pecas{display:flex;justify-content:space-around;margin:8px 0}.tb3 .pecas img{width:76px;height:56px;object-fit:contain}
  .tb3 b{font-size:13px;color:#fff}.tb3 small{display:block;color:#a9bccd;margin-top:4px;font-size:12px}
  .tb3 .bar{height:8px;background:rgba(255,255,255,.12);margin-top:8px}.tb3 .bar i{display:block;height:100%;background:linear-gradient(90deg,#3fe0ff,#e2bd6e)}
  .aslots{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin:10px 0 16px}
  .arclist{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px;max-height:340px;overflow:auto;padding:6px}
  .arcx{text-align:center;cursor:pointer;padding:6px 2px;border:1px solid transparent;transition:transform .15s}
  .arcx img{width:64px;height:64px;object-fit:contain}.arcx b{display:block;font-size:11px;color:#fff}
  .arcx:hover{transform:scale(1.12);border-color:rgba(95,212,255,.4);background:rgba(4,10,18,.5)}.arcx.usado{opacity:.35}

  /* ===== Railjack: estilo nave, tecnológico ===== */
  #railjack .rj-hero h1{font-family:'LogoC','LogoB',sans-serif!important;font-weight:700!important;letter-spacing:.32em!important;background:none!important;color:#e8fbff!important;
    -webkit-background-clip:border-box!important;background-clip:border-box!important;filter:none!important;text-shadow:0 0 2px #fff,0 0 14px #5fe6ff,0 0 40px rgba(95,230,255,.5)}
  #railjack .rj-hero p{font-family:'LogoB',sans-serif!important;color:#ffb46b!important;letter-spacing:.5em!important}
  #railjack .rj-hero::after{content:"";position:absolute;left:50%;width:min(900px,90%);height:2px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,#5fe6ff,transparent);animation:scan12 3s ease-in-out infinite;opacity:.7}
  @keyframes scan12{0%,100%{top:45%}50%{top:85%}}
  .rj-b{border-radius:0!important;background:linear-gradient(135deg,rgba(10,40,60,.55),rgba(3,10,18,.55))!important;border:1px solid rgba(95,230,255,.45)!important;
    clip-path:polygon(0 0,calc(100% - 22px) 0,100% 22px,100% 100%,22px 100%,0 calc(100% - 22px))}
  .rj-b::before{content:"";position:absolute;left:0;top:0;width:40%;height:2px;background:#5fe6ff;box-shadow:0 0 10px #5fe6ff}
  .rj-b b{font-family:'LogoC','LogoB',sans-serif!important;font-weight:700!important;font-size:15px!important;letter-spacing:.14em!important;text-transform:uppercase}
  .rj-b:hover b{font-size:16px!important}
  .rj-b i{font-size:0!important;width:46px;height:3px;margin-bottom:22px!important;background:#ffb46b;box-shadow:0 0 10px #ffb46b}
  .rj-b small{color:#a9d8e8!important}
  .rj-b:hover{border-color:#5fe6ff!important;box-shadow:0 0 26px rgba(95,230,255,.45)!important}
  .rjarma{cursor:pointer}.rjarma:hover{background:rgba(95,230,255,.08)}
  .rjonde{margin:4px 0 12px;border:1px solid #ffb46b;background:rgba(20,10,2,.55);padding:12px}
  .rjonde table{width:100%;border-collapse:collapse;font-size:13px}.rjonde td,.rjonde th{padding:5px 8px;border-bottom:1px solid rgba(255,180,107,.2);text-align:left}
  .rjonde th{color:#ffb46b;font-weight:400;letter-spacing:.1em}
  .prox12{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.prox12 div{border:1px solid rgba(95,230,255,.3);padding:12px;background:rgba(4,14,24,.5)}
  .prox12 b{display:block;font:400 13px 'LogoB',sans-serif;color:#fff}.prox12 span{color:#ffb46b}

  /* ===== Planetas: inteiros, brilhando ===== */
  #gradePl .gp img.pl12{object-fit:contain!important;filter:drop-shadow(0 0 14px var(--g,#5fd4ff))!important;animation:flut12 7s ease-in-out infinite}
  @keyframes flut12{50%{translate:0 -6px}}
  /* PEDIDO DO LUCAS: só UMA luz forte piscando no centro do planeta (sem anéis, sem bolas, nada saindo do planeta) */
  .hot{animation:none!important;box-shadow:none!important;background:none!important}
  .hot::after{display:none!important}
  .hot::before{inset:auto!important;left:50%!important;top:50%!important;width:14px!important;height:14px!important;margin:-7px 0 0 -7px;border:0!important;
    background:radial-gradient(circle,#fff 0,#dffaff 30%,#5fe6ff 60%,rgba(95,230,255,0) 72%)!important;
    box-shadow:0 0 10px 3px rgba(150,240,255,.9),0 0 22px 6px rgba(95,230,255,.55)!important;animation:luzPlaneta 1s ease-in-out infinite!important;transform:none!important}
  .hot.sel::before{animation:none!important;opacity:1!important}
  @keyframes luzPlaneta{0%,100%{opacity:.15}50%{opacity:1}}

  /* vista do planeta (como no mapa do jogo): planeta girando + missões + alerta piscando */
  #pvista{position:fixed;left:0;right:0;top:58px;bottom:0;z-index:70;display:none;overflow:auto;background:${VEU},var(--f-planeta) center/cover}
  #pvista.on{display:block}
  #pvista .pv{display:grid;grid-template-columns:1fr 430px;gap:16px;align-items:start;padding:16px 24px 30px}
  .mapa-pl{position:relative;width:100%;aspect-ratio:1000/860;max-height:calc(100vh - 110px);margin:0 auto}
  .mapa-real12{position:relative;width:100%;aspect-ratio:16/9;max-height:calc(100vh - 110px);margin:0 auto;background:#070b14 center/100% 100% no-repeat;border:1px solid rgba(95,230,255,.25);border-radius:6px;box-shadow:0 0 30px rgba(0,0,0,.6)}
  .mapa-real12 .pr{position:absolute;width:3.4%;aspect-ratio:1;transform:translate(-50%,-50%);border:0;background:transparent;cursor:pointer;padding:0;min-width:0;height:auto}
  .mapa-real12 .pr i{position:absolute;inset:22%;border-radius:50%}
  .mapa-real12 .pr:hover i{box-shadow:0 0 0 2px #5fe6ff,0 0 12px #5fe6ff}
  .mapa-real12 .pr.alvo i{inset:auto;left:50%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;background:radial-gradient(circle,#fff 0,#fff1c8 35%,#ffcf6a 60%,rgba(255,207,106,0) 72%);
    box-shadow:0 0 10px 3px rgba(255,220,140,.9),0 0 20px 6px rgba(255,190,80,.5);animation:luzPlaneta 1s ease-in-out infinite}
  .globo{position:absolute;left:15%;top:13%;width:60%;aspect-ratio:1;border-radius:50%;overflow:hidden;background:var(--tex) 0 0/auto 100% repeat-x;animation:gira12 90s linear infinite;
    box-shadow:0 0 60px color-mix(in srgb,var(--g) 55%,transparent),0 0 140px color-mix(in srgb,var(--g) 18%,transparent)}
  @keyframes gira12{to{background-position-x:-200%}}
  .globo::before{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.18),transparent 45%),radial-gradient(circle at 70% 65%,rgba(0,0,0,.85),transparent 62%),radial-gradient(circle,transparent 58%,rgba(0,0,0,.75) 72%)}
  .globo::after{content:"";position:absolute;inset:-2px;border-radius:50%;box-shadow:inset 0 0 40px color-mix(in srgb,var(--g) 60%,transparent),inset 8px 6px 20px rgba(200,230,255,.3)}
  .mapa-pl svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .no{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:7px;cursor:pointer;z-index:3;white-space:nowrap}
  .no i{width:10px;height:10px;background:#fff;transform:rotate(45deg);box-shadow:0 0 4px #000;flex:none}
  .no span{font:600 13px 'WF',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#fff;text-shadow:0 0 3px #000,0 0 8px #000}
  .no em{display:none;position:absolute;left:18px;top:18px;background:rgba(3,8,15,.92);border:1px solid var(--cy);padding:4px 8px;font-size:11px;font-style:normal;color:#cfe;white-space:nowrap;z-index:9}
  .no:hover em{display:block}
  .no.rj i{background:#ffb46b}
  .no.junc i{width:18px;height:18px;background:none;border:2px solid #fff;box-shadow:0 0 0 3px rgba(255,255,255,.25)}
  .no.alvo i{background:var(--g);animation:alerta12 1s ease-out infinite}
  .no.alvo span{color:var(--g);text-shadow:0 0 6px var(--g),0 0 3px #000}
  .no.alvo::before{content:"";position:absolute;left:-13px;top:50%;width:36px;height:36px;margin-top:-18px;border-radius:50%;border:2px solid var(--g);animation:onda12 1.2s ease-out infinite}
  @keyframes alerta12{50%{box-shadow:0 0 0 8px transparent,0 0 18px var(--g)}}
  @keyframes onda12{from{transform:scale(.3);opacity:1}to{transform:scale(1.6);opacity:0}}
  .pl-nome{position:absolute;left:36%;top:5%;font:400 20px 'WF',sans-serif;letter-spacing:.5em;color:#fff;text-shadow:0 0 8px #000}
  .lado-pl{padding:12px}
  .lado-pl .abas2{display:flex;gap:4px;margin-bottom:10px;flex-wrap:wrap}
  .lado-pl .abas2 button{flex:1;background:rgba(10,26,44,.5);color:#dce8f2;border:1px solid var(--line);padding:7px 6px;cursor:pointer;font-size:11.5px;letter-spacing:.06em}
  .lado-pl .abas2 button.on{border-color:var(--cy);color:var(--cy)}
  .modsimg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:4px}
  .mi{cursor:pointer;transition:transform .15s;position:relative}.mi img{width:100%;display:block;filter:drop-shadow(0 2px 3px #000)}
  .mi .carta2{width:100%;height:auto;aspect-ratio:92/134}
  .mi:hover{transform:scale(1.5);z-index:20}.mi.sel{outline:2px solid var(--g);outline-offset:2px}
  .itp{display:flex;justify-content:space-between;gap:8px;padding:7px 8px;border-bottom:1px solid rgba(95,212,255,.12);cursor:pointer;font-size:13px}
  .itp:hover,.itp.sel{background:rgba(95,212,255,.1)}.itp.sel{border-left:3px solid var(--g)}.itp small{color:var(--dim)}
  .onde12{margin-top:10px;font-size:13px}.onde12 b{color:var(--g)}.onde12 div{padding:4px 0;border-bottom:1px dashed rgba(95,212,255,.15)}
  .credito12{font-size:10px;color:rgba(200,220,235,.45);margin-top:10px}`;
  document.head.appendChild(css);

  /* ================= CARTAS DE MOD ================= */
  const RARO = r => /legend|primed/i.test(r || '') ? 'Legendary' : /rare|raro/i.test(r || '') ? 'Rare' : /uncommon|incomum/i.test(r || '') ? 'Uncommon' : /riven/i.test(r || '') ? 'Riven' : 'Common';
  function moldura(n, info, arte) {
    info = info || {};
    return `<div class="carta2 ${RARO(info.raridade || info.r)}"><div class="arte ${arte ? '' : 'sem'}" ${arte ? `style="background-image:url('${arte}')"` : ''}></div><div class="dr">${info.dr || info.d || ''}</div><div class="nm">${n}</div><div class="tx">${(info.txtpt || info.txt || info.t || '').slice(0, 70)}</div></div>`;
  }
  window.moldura12 = moldura;
  /* imagem quadrada = só o desenho: vira carta com moldura */
  window.cartaQuadrada = img => {
    if (img.naturalWidth !== img.naturalHeight || img.dataset.ok) return;
    img.dataset.ok = 1; const n = img.alt || img.title || '';
    img.insertAdjacentHTML('afterend', moldura(n, D.mods[n] || (D.catalogo || {})[n], img.src)); img.style.display = 'none';
  };
  document.addEventListener('load', e => { const t = e.target; if (t.tagName === 'IMG' && /img\/mods\//.test(t.src) && t.closest('.mc,.m2,.sl2,.mi')) cartaQuadrada(t); }, true);
  const temCarta = n => D.mods[n] && D.mods[n].img;
  function cartaHTML(n, onclick, cls = 'm2') {
    if (n === 'Riven') return `<div class="${cls}" onclick="${onclick}">${moldura('Riven', { r: 'Riven', d: 18, t: rivenTexto() })}</div>`;
    if (temCarta(n)) return `<div class="${cls}" onclick="${onclick}" title="${n}"><img loading="lazy" src="img/mods/${ch(n)}.png" alt="${n}"></div>`;
    const c = (D.catalogo || {})[n];
    return `<div class="${cls}" onclick="${onclick}" title="${n}">${moldura(n, D.mods[n] || (c ? { raridade: '', dr: c.dr, txt: '' } : {}), c && c.i ? c.i : '')}</div>`;
  }

  /* ================= JANELA DO MOD: nome grande + planetas com desenho ================= */
  const PL_EN = {}; (window.PLANETAS || []).forEach(p => PL_EN[p.pt] = p.en);
  Object.entries(typeof POS !== 'undefined' ? POS : {}).forEach(([pt, v]) => { if (!PL_EN[pt]) PL_EN[pt] = v[2]; });
  const PL_IMG = en => `img/pl/${en}.png`;
  const _pop = pop;
  pop = function (e, n) {
    _pop(e, n);
    const info = D.mods[n], p = $q('#pop');
    const fontes = info && info.drops ? info.drops : [];
    const pls = [...new Set(fontes.filter(d => d.p).map(d => d.p))];
    if (pls.length) {
      p.querySelector('#popInfo').insertAdjacentHTML('beforebegin', `<div class="pop-pl">${pls.map(pt => { const d = fontes.find(x => x.p === pt);
        return `<div onclick="event.stopPropagation();abrirPlanetaItem('${aspas(PL_EN[pt] || '')}','${aspas(n)}',D.mods['${aspas(n)}'].drops)"><img src="${PL_IMG(PL_EN[pt] || 'Earth')}" onerror="this.style.visibility='hidden'"><div><b>${pt}</b><small>${(d.l.split('/')[1] || d.l)}${d.ch ? ' · ' + d.ch + '%' : ''}</small></div></div>`; }).join('')}</div>`);
    }
    const r = p.getBoundingClientRect();
    p.style.top = Math.max(10, Math.min(parseFloat(p.style.top), innerHeight - r.height - 20)) + 'px';
  };

  /* ================= INÍCIO ================= */
  /* bolinhas do cartão de notícias: clicáveis (continua passando sozinho) */
  function irNoticia(i) {
    const ns = [...document.querySelectorAll('#noticia .nt')], ps = [...document.querySelectorAll('#pontos i')]; if (!ns.length) return;
    ns.forEach((x, j) => x.classList.toggle('on', j === i)); ps.forEach((x, j) => x.classList.toggle('on', j === i));
    let k = i; clearInterval(notTimer);
    notTimer = setInterval(() => { const a = document.querySelectorAll('#noticia .nt'), b = document.querySelectorAll('#pontos i'); if (a.length < 2) return; a[k].classList.remove('on'); b[k].classList.remove('on'); k = (k + 1) % a.length; a[k].classList.add('on'); b[k].classList.add('on'); }, 6000);
  }
  const ligarPontos = () => document.querySelectorAll('#pontos i').forEach((p, i) => p.onclick = ev => { ev.stopPropagation(); irNoticia(i); });
  const pontos = $q('#pontos'); if (pontos) { new MutationObserver(ligarPontos).observe(pontos, { childList: true }); ligarPontos(); }
  /* assinatura (o "Baixar no Android" fica no menu do topo, no fim deste arquivo) */
  const rod = $q('#capa .rodape-direitos');
  if (rod) rod.innerHTML = `© 2026 <b>Lucas</b> · Builds Warframes · Criado e desenvolvido por Lucas. Código, design, textos e organização das builds: todos os direitos reservados.<br>App de fã gratuito, sem ligação oficial com a Digital Extremes. Warframe, seus nomes e imagens © Digital Extremes Ltd. · Texturas de planetas: Solar System Scope (CC BY 4.0) e NASA.`;

  /* ================= NAVEGAÇÃO: Companheiros no menu e na tela principal ================= */
  document.querySelectorAll('.topo nav').forEach(nv => { if (!nv.querySelector('[data-t="companheiros"]')) { const b = document.createElement('button'); b.dataset.t = 'companheiros'; b.textContent = 'Companheiros'; b.onclick = () => ir('companheiros'); const ref = nv.querySelector('[data-t="necramech"]'); ref ? nv.insertBefore(b, ref) : nv.appendChild(b); } });
  const opc = $q('#capa .opcoes');
  if (opc && !opc.querySelector('[data-cmp]')) opc.insertAdjacentHTML('beforeend', `<button class="op" data-cmp="1" onclick="ir('companheiros')" style="--c:#9dffbd"><div class="arte" style="background-image:url(img/fundos/f05.jpg)"></div><img class="fg" src="img/comp/KavatBreedSmeeta.png" alt=""><div class="rot"><b>Companheiros</b><small>Builds de Sentinelas, Kubrows, Kavats e mais</small></div></button>`);
  /* qualquer tela fecha a vista do planeta */
  const _ir = ir; ir = function (id) { const pv = $q('#pvista'); if (pv) pv.classList.remove('on'); return _ir.apply(this, arguments); };
  const _det = abrirDet; abrirDet = function () { const d = $q('#detalhe'); d.classList.remove('fundo-aw', 'fundo-rj'); return _det.apply(this, arguments); };

  /* ================= CRIE SUA BUILD ================= */
  const RV_TIPOS = [['Rifle', 'primárias'], ['Shotgun', 'escopetas'], ['Pistol', 'secundárias'], ['Melee', 'corpo a corpo'], ['Zaw', 'Zaws'], ['Kitgun', 'Kitguns'], ['Archgun', 'Arch-guns'], ['Companion Weapon', 'armas de companheiro']];
  const RV_ATR = { 'Dano': [165, 'dano'], 'Multishot': [90, 'multi'], 'Chance crítica': [150, 'cc'], 'Dano crítico': [120, 'cd'], 'Chance de status': [90, 'sc'], 'Cadência': [60, 'fr'], 'Velocidade de ataque': [55, 'fr'],
    'Tóxico': [90, 'el'], 'Elétrico': [90, 'el'], 'Calor': [90, 'el'], 'Frio': [90, 'el'], 'Dano contra Grineer': [45, ''], 'Dano contra Corpus': [45, ''], 'Dano contra Infestados': [45, ''],
    'Recarga': [50, ''], 'Pente': [50, ''], 'Zoom': [80, ''], 'Recuo': [90, ''], 'Alcance': [60, ''] };
  const DISPF = { 1: .6, 2: .8, 3: 1, 4: 1.2, 5: 1.4 };
  const rvVal = (pos, neg, disp) => { const f = DISPF[Math.round(disp) || 3] || 1, mult = (pos.length <= 2 ? .99 : .75) * (neg ? 1.25 : 1);
    return { p: pos.map(a => [a, Math.round((RV_ATR[a] || [60])[0] * f * mult * 10) / 10]), g: neg ? [neg, Math.round((RV_ATR[neg] || [60])[0] * f * .6 * 10) / 10] : null }; };
  const cb2 = { modo: 'arma', arc: [], wf: null, wfMods: [], sp: 0, niv: 30, rv: null, busca: '' };
  window.cb2 = cb2;
  function rivenTexto() { if (!cb2.rv) return ''; const v = rvVal(cb2.rv.pos.filter(Boolean), cb2.rv.neg, cb2.rv.disp); return v.p.map(([a, x]) => `+${x}% ${a}`).join(' · ') + (v.g ? ` · −${v.g[1]}% ${v.g[0]}` : ''); }
  function aplicaRiven() {
    const a = cbArma; if (!a || !cb2.rv) return;
    const v = rvVal(cb2.rv.pos.filter(Boolean), cb2.rv.neg, cb2.rv.disp), ef = {};
    v.p.forEach(([k, x]) => { const c = (RV_ATR[k] || [0, ''])[1]; if (c) ef[c] = (ef[c] || 0) + x / 100; });
    if (v.g) { const c = (RV_ATR[v.g[0]] || [0, ''])[1]; if (c) ef[c] = (ef[c] || 0) - v.g[1] / 100; }
    D.catalogo.Riven = { pt: 'Riven', c: a.c, sg: '', ef, i: 'img/mods/RivenMod.png', dr: 18, pol: '', t: 'Riven' };
  }
  const jan = $q('#criar .jan');
  if (jan && !$q('#cb2')) {
    $q('#criar .cb-topo').insertAdjacentHTML('afterend', `<div class="cb2-modo"><button class="btOuro" onclick="cbMostraTipos()">↺ Escolher o tipo</button><button data-m="arma" class="on">ARMA</button><button data-m="wf">WARFRAME</button><button data-m="comp">COMPANHEIRO</button><button data-m="rj">RAILJACK</button>
      <input id="cbWF" list="cbWFs" placeholder="Escolha o Warframe…" style="display:none"><datalist id="cbWFs">${D.warframes.map(w => `<option value="${w.en}">${w.pt !== w.en ? w.pt : ''}</option>`).join('')}</datalist></div><div id="cb2"></div>`);
    $q('#cbRes').insertAdjacentHTML('afterend', '<div id="cb2Ini"></div>');
    document.querySelectorAll('.cb2-modo button[data-m]').forEach(b => b.onclick = () => cbModo(b.dataset.m));
    $q('#cbWF').onchange = () => { const v = $q('#cbWF').value.toLowerCase(); const w = D.warframes.find(x => x.en.toLowerCase() === v || x.pt.toLowerCase() === v); if (w) { cb2.wf = w; cb2.wfMods = []; cb2.arc = []; calcCriar(); } };
  }
  const TIPOMOD = { pri: /^(Rifle|Shotgun|Bow|Sniper|Launcher|Primary|Assault Rifle)$/i, sec: /^(Pistol|Secondary|Dual Pistols)$/i, mel: /^Melee$/i, agun: /^(Archgun|Arch-Gun)$/i, amel: /^Archmelee$/i };
  const compat = a => {
    const sg = /shotgun/i.test(a.tipo), tm = TIPOMOD[a.c];
    const doCat = Object.entries(D.catalogo).filter(([n, x]) => n !== 'Riven' && x.c === a.c && (a.c !== 'pri' || (x.sg === 'shotgun') === sg)).map(([n]) => n);
    const todos = tm ? Object.keys(D.mods).filter(n => D.mods[n].img && !D.mods[n].arcano && tm.test(D.mods[n].tipo || '') && (a.c !== 'pri' || /shotgun/i.test(D.mods[n].tipo || '') === sg || !/shotgun|rifle/i.test(D.mods[n].tipo || ''))) : [];
    return [...new Set([...doCat, ...todos])].sort();
  };
  const arcRec = () => { const b = cb2.modo === 'wf' ? cb2.wf.builds[0] : (cbArma.builds.find(x => x.calc && !x.manual) || cbArma.builds[0]); return (b.arc || []).slice(0, 4); };
  const arcImg = n => { const a = (window.ARCANOS || []).find(x => x.n === n); return a ? a.img : (N.arcAmp.find(x => x.n === n) || {}).img || `img/mods/${ch(n)}.png`; };
  function slotsHTML(lista, tirar) {
    const sl = []; for (let i = 0; i < 8; i++) { sl.push(lista[i] ? cartaHTML(lista[i], `${tirar}(${i})`, 'sl2') : '<div class="sl2 vazio">espaço<br>livre</div>'); if (i === 3) sl.push('<div class="esp"></div>'); }
    sl.push(`<div class="arcs2">${[0, 1].map(i => cb2.arc[i] ? `<div class="asl2" onclick="cb2TiraArc(${i})"><img src="${arcImg(cb2.arc[i])}" onerror="this.style.opacity=.2"><span>${cb2.arc[i]}</span></div>` : '<div class="asl2">espaço de<br>arcano</div>').join('')}</div>`);
    return `<div class="slots2">${sl.join('')}</div><div class="rec2"><span style="color:var(--dim);font-size:12px;letter-spacing:.1em">ARCANOS RECOMENDADOS:</span>${arcRec().map(n => `<button class="${cb2.arc.includes(n) ? 'usado' : ''}" onclick="cb2PoeArc('${aspas(n)}')"><img src="${arcImg(n)}" onerror="this.style.opacity=.2">${n}</button>`).join('') || '<small style="color:var(--dim)">—</small>'}
      <button class="b2" style="margin-left:auto" onclick="cb2Nuke()">Carregar a build Nuke do app</button></div>`;
  }
  window.cb2PoeArc = n => { if (cb2.arc.includes(n)) return; if (cb2.arc.length < 2) cb2.arc.push(n); else cb2.arc[1] = n; calcCriar(); };
  window.cb2TiraArc = i => { cb2.arc.splice(i, 1); calcCriar(); };
  window.cb2Tira = i => { cbMods.splice(i, 1); calcCriar(); };
  window.cb2Poe = n => { if (cbMods.includes(n)) return; if (!D.catalogo[n]) D.catalogo[n] = { pt: (D.mods[n] || {}).pt || n, c: cbArma.c, sg: '', ef: {}, i: '', dr: (D.mods[n] || {}).dr || 0, pol: '', t: '' }; const c = window.conflitoMod ? conflitoMod(cbMods, n) : null; if (c) { alert(`"${n}" não pode ficar junto com "${c}" no jogo (são versões do mesmo mod). Tire um deles.`); return; } if (cbMods.length >= 8) return; cbMods.push(n); calcCriar(); };
  window.cb2Nuke = () => { if (cb2.modo === 'wf') { cb2.wfMods = [...cb2.wf.builds[0].mods]; } else { cbMods = ref_mods().filter(n => D.catalogo[n]); } cb2.arc = arcRec().slice(0, 2); calcCriar(); };
  window.cb2Busca = v => { cb2.busca = v.toLowerCase(); desenhaBib(); };
  function desenhaBib() {
    const el = $q('#cb2Bib'); if (!el) return;
    const tArc = cb2.modo === 'wf' ? ['warframe'] : cb2.modo === 'arma' ? (cbArma.c === 'mel' ? ['corpo a corpo'] : ['arma']) : [];
    const arcs = (window.ARCANOS || []).filter(a => tArc.includes(a.t));
    if (!el.previousElementSibling || !el.previousElementSibling.classList.contains('abas12')) el.insertAdjacentHTML('beforebegin', '<div class="abas12" style="display:flex;gap:6px;margin:0 0 8px"></div>');
    el.previousElementSibling.innerHTML = `<button class="b2 ${cb2.aba !== 'arc' ? 'on' : ''}" onclick="cb2.aba='mods';desenhaBib()">🃏 Mods</button>` + (arcs.length ? `<button class="b2 ${cb2.aba === 'arc' ? 'on' : ''}" onclick="cb2.aba='arc';desenhaBib()">✦ Arcanos (${arcs.length})</button>` : '');
    if (cb2.aba === 'arc' && arcs.length) {
      el.innerHTML = arcs.filter(a => !cb2.busca || a.n.toLowerCase().includes(cb2.busca)).map(a => `<div class="m2" title="${a.n}: ${(a.d || '').replace(/"/g, '')}" onclick="cb2PoeArc('${aspas(a.n)}')" style="height:auto"><img loading="lazy" src="${a.img}" style="height:92px;object-fit:contain" alt=""><small style="display:block;text-align:center;font-size:10px;color:#cfe">${a.n}</small></div>`).join('') || '<span style="color:var(--dim)">Nenhum arcano.</span>';
      return;
    }
    const lista = cb2.modo === 'wf' ? modsWF() : compat(cbArma), usados = cb2.modo === 'wf' ? cb2.wfMods : cbMods;
    el.innerHTML = lista.filter(n => !usados.includes(n) && (!cb2.busca || n.toLowerCase().includes(cb2.busca) || ((D.mods[n] || D.catalogo[n] || {}).pt || '').toLowerCase().includes(cb2.busca)))
      .map(n => cartaHTML(n, `${cb2.modo === 'wf' ? 'cb2PoeWF' : 'cb2Poe'}('${aspas(n)}')`)).join('') || '<span style="color:var(--dim)">Nenhum mod.</span>';
  }
  function rivenHTML() {
    const a = cbArma; if (!a.rv) return `<div class="cartao hud rv2"><h4>Riven</h4><p>Esta arma não aceita Riven.</p></div>`;
    if (!cb2.rv || cb2.rv.arma !== a.en) { const r = a.riven || {}; cb2.rv = { arma: a.en, pos: (r.pos || ['Dano crítico', 'Chance crítica', 'Multishot']).slice(0, 3), neg: (r.neg || ['Zoom'])[0], disp: a.disp || 3 }; }
    const opts = (sel, vazio) => (vazio ? '<option value="">— nenhum —</option>' : '') + Object.keys(RV_ATR).map(k => `<option ${k === sel ? 'selected' : ''}>${k}</option>`).join('');
    return `<div class="cartao hud rv2"><h4>Riven · ${a.pt} · disposição ${'●'.repeat(Math.round(cb2.rv.disp))}${'○'.repeat(5 - Math.round(cb2.rv.disp))}</h4>
      <div class="tipos">${RV_TIPOS.map(([t, d]) => `<span><b style="color:#d9c4ff">${t} Riven</b> · ${d}</span>`).join('')}</div>
      <div style="display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:start"><div>${moldura('Riven de ' + a.en, { r: 'Riven', d: 18, t: rivenTexto() })}</div><div>
       <small style="color:#d9c4ff">Atributos bons (2 ou 3)</small><br>${[0, 1, 2].map(i => `<select onchange="cb2.rv.pos[${i}]=this.value;cb2RivenMuda()">${opts(cb2.rv.pos[i], i === 2)}</select>`).join('')}<br>
       <small style="color:#d9c4ff">Atributo ruim (opcional: deixa os bons mais fortes)</small><br><select onchange="cb2.rv.neg=this.value;cb2RivenMuda()">${opts(cb2.rv.neg, 1)}</select>
       <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="b2 on" onclick="cb2PoeRiven()">Colocar na build</button><button class="b2" onclick="cb2.rv=null;calcCriar()">Usar o Riven recomendado do app</button></div>
       <small style="display:block;color:var(--dim);margin-top:8px">Valores aproximados de um Riven no rank máximo, pela disposição da arma.</small></div></div></div>`;
  }
  window.cb2RivenMuda = () => { if (cbMods.includes('Riven')) aplicaRiven(); calcCriar(); };
  window.cb2PoeRiven = () => { aplicaRiven(); if (!cbMods.includes('Riven')) { if (cbMods.length >= 8) cbMods.pop(); cbMods.push('Riven'); } calcCriar(); };

  /* inimigos: normal × Percurso de Aço */
  const liso = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function escala(base, niv, tipo) {
    const x = Math.max(0, niv - 1); let lo, hi, s;
    if (tipo === 'hp') { lo = 1 + .015 * x ** 2; hi = 1 + (24 * Math.sqrt(5) / 5) * x ** .5; s = liso(x, 70, 80); }
    else if (tipo === 'ar') { lo = 1 + .005 * x ** 1.75; hi = 1 + .4 * x ** .75; s = liso(x, 60, 80); }
    else { lo = 1 + .02 * x ** 1.75; hi = 1 + 1.6 * x ** .75; s = liso(x, 70, 80); }
    return base * ((1 - s) * lo + s * hi);
  }
  window.cb2Modo = v => { cb2.sp = v; calcCriar(); };
  window.cb2Niv = v => { cb2.niv = +v; desenhaInimigos(cb2.ultDano); };
  function desenhaInimigos(dano) {
    cb2.ultDano = dano; const el = $q('#cb2Ini'); if (!el) return;
    const nivel = cb2.niv + (cb2.sp ? 100 : 0), mult = cb2.sp ? 2.5 : 1, un = cb2.modo === 'wf' ? 'conjuração' : 'tiro', uns = cb2.modo === 'wf' ? 'conjurações' : 'tiros';
    const lista = N.ini.map(e => { const hp = escala(e.hp, nivel, 'hp') * mult, sh = escala(e.sh, nivel, 'sh') * mult, ar = Math.min(2700, escala(e.ar, nivel, 'ar'));
      const red = ar / (ar + 300), dv = dano * (1 - red), tot = hp + sh, tiros = Math.max(1, Math.ceil(sh / Math.max(1, dano) + hp / Math.max(1, dv)));
      const pct = Math.min(100, (sh ? Math.min(dano, sh) + Math.max(0, dano - sh) * (1 - red) : dv) / tot * 100); return { ...e, hp, sh, ar, red, dv, tiros, pct }; }).sort((a, b) => a.tiros - b.tiros);
    const G = [['g1', 'Mata na hora', '1 ataque', x => x.tiros <= 1], ['g2', 'Um pouco devagar', '2 a 5 ataques', x => x.tiros > 1 && x.tiros <= 5], ['g3', 'Demora bastante', 'mais de 5 ataques', x => x.tiros > 5]];
    el.innerHTML = `<div class="cartao hud ini2"><h4>Contra quais inimigos esta build funciona</h4>
      <div class="modo"><button class="b2 ${cb2.sp ? '' : 'on'}" onclick="cb2Modo(0)">JOGO NORMAL</button><button class="b2 sp ${cb2.sp ? 'on' : ''}" onclick="cb2Modo(1)">PERCURSO DE AÇO (Steel Path)</button>
       <span style="margin-left:14px;font-size:15px">Nível dos inimigos: <b style="color:#fff">${nivel}${cb2.sp ? ` (${cb2.niv} + 100 do Percurso de Aço)` : ''}</b></span>
       <input type="range" min="1" max="150" value="${cb2.niv}" oninput="cb2Niv(this.value)" style="width:180px">${cb2.sp ? '<small style="color:var(--dim)">Percurso de Aço: +100 níveis, vida e escudo ×2,5</small>' : ''}</div>
      <div class="grupos">${G.map(([c, t, sub, f]) => { const l = lista.filter(f); return `<div class="${c}"><h5>${t} <small style="color:var(--dim);letter-spacing:0;text-transform:none">· ${sub}</small></h5>${l.map(e => `<div class="it"><img src="${e.img}" onerror="this.style.opacity=.15"><div><b>${e.n}</b>
        <small>${e.f} · nível ${nivel} · vida ${fmtN(e.hp)}${e.sh ? ` + escudo ${fmtN(e.sh)}` : ''} · armadura ${fmtN(e.ar)} (−${Math.round(e.red * 100)}% dano)</small>
        <small>Dano por ${un}: <span class="num">${fmtN(e.dv)}</span> · tira <span class="num">${e.pct.toFixed(e.pct < 10 ? 1 : 0)}%</span> da vida · <span class="num">${e.tiros}</span> ${e.tiros > 1 ? uns : un}</small>
        <div class="barra"><i style="width:${e.pct}%"></i></div></div></div>`).join('') || '<small style="color:var(--dim)">Nenhum inimigo neste grupo.</small>'}</div>`; }).join('')}</div>
      <p style="font-size:12px;color:var(--dim);margin-top:8px">Estimativa com as fórmulas públicas de vida, escudo e armadura por nível. Não conta pontos fracos, tiros na cabeça nem buffs do Warframe.</p></div>`;
  }
  /* Warframe no Crie sua build */
  const modsWF = () => Object.keys(D.mods).filter(n => /^(Warframe|Aura)$/i.test(D.mods[n].tipo || '') && D.mods[n].img).sort();
  window.cb2PoeWF = n => { if (cb2.wfMods.includes(n) || cb2.wfMods.length >= 8) return; const c = window.conflitoMod ? conflitoMod(cb2.wfMods, n) : null; if (c) { alert(`"${n}" não pode ficar junto com "${c}".`); return; } cb2.wfMods.push(n); calcCriar(); };
  window.cb2TiraWF = i => { cb2.wfMods.splice(i, 1); calcCriar(); };
  function statsWF() {
    const w = cb2.wf, st = w.st, s = { Vida: +st.vida, Escudo: +st.escudo, Armadura: +st.armadura, Energia: +st.energia, Força: 100, Duração: 100, Eficiência: 100, Alcance: 100 };
    const soma = rx => cb2.wfMods.reduce((a, n) => { const t = ((D.mods[n] || {}).txt || ''); let x = 0; t.replace(rx, (_, v) => { x += parseFloat(v); }); return a + x; }, 0);
    s.Vida *= 1 + soma(/\+([\d.]+)% Health/g) / 100; s.Escudo *= 1 + soma(/\+([\d.]+)% Shield Capacity/g) / 100; s.Armadura *= 1 + soma(/\+([\d.]+)% Armor/g) / 100; s.Energia *= 1 + soma(/\+([\d.]+)% Energy Max/g) / 100;
    s.Força += soma(/\+([\d.]+)% Ability Strength/g) - soma(/-([\d.]+)% Ability Strength/g) + (cb2.arc.includes('Molt Augmented') ? 60 : 0);
    s.Duração += soma(/\+([\d.]+)% Ability Duration/g) - soma(/-([\d.]+)% Ability Duration/g);
    s.Eficiência += soma(/\+([\d.]+)% Ability Efficiency/g) - soma(/-([\d.]+)% Ability Efficiency/g);
    s.Alcance += soma(/\+([\d.]+)% Ability Range/g) - soma(/-([\d.]+)% Ability Range/g);
    return s;
  }
  function painelStats(linhas, cap) { return `<div class="cartao hud st2"><h4>Estatísticas</h4><div class="cap">CAPACIDADE <span>${cap}/60</span></div>${linhas}</div>`; }
  function desenhaWF() {
    const w = cb2.wf, s = statsWF(), base = { Vida: +w.st.vida, Escudo: +w.st.escudo, Armadura: +w.st.armadura, Energia: +w.st.energia, Força: 100, Duração: 100, Eficiência: 100, Alcance: 100 };
    const cap = cb2.wfMods.reduce((a, n) => a + ((D.mods[n] || {}).dr || 0), 0);
    const linhas = Object.entries(s).map(([k, v]) => `<div class="l">${k}<b class="${v > base[k] + .01 ? 'up' : ''}">${fmtN(v)}${['Força', 'Duração', 'Eficiência', 'Alcance'].includes(k) ? '%' : ''}</b></div>`).join('') + `<div class="l" style="border-top:1px solid var(--line);margin-top:6px;padding-top:6px">Dano da habilidade<b class="up">${fmtN(1000 * s.Força / 100)}</b></div>`;
    $q('#cb2').innerHTML = `<div class="up2">${painelStats(linhas, cap)}<div class="cartao hud" style="padding:14px"><h4>Upgrades: ${w.en}</h4>${slotsHTML(cb2.wfMods, 'cb2TiraWF')}</div></div>
      <div style="display:flex;gap:10px;align-items:center;margin:4px 0 8px"><input placeholder="Buscar mod…" oninput="cb2Busca(this.value)" value="${cb2.busca}" style="padding:9px;font-size:15px;background:rgba(0,0,0,.4);border:1px solid var(--line);color:#fff;width:260px"><small style="color:var(--dim)">Clique num mod para colocar · passe o mouse para ver grande</small></div><div class="bib2" id="cb2Bib"></div>`;
    desenhaBib(); desenhaInimigos(1000 * s.Força / 100);
  }
  const _calcCriar = calcCriar;
  calcCriar = function () {
    if (cb2.modo === 'wf') { desenhaWF(); return; }
    if (cb2.modo === 'comp' || cb2.modo === 'rj') { desenhaSimples(); return; }
    if (cbMods.includes('Riven')) aplicaRiven();
    _calcCriar();
    const a = cbArma; if (!a) return;
    const res = $q('#cbRes'); const cards = res ? res.querySelectorAll(':scope > .cartao') : [];
    if (cards[1] && /inimigo pesado/i.test(cards[1].textContent)) cards[1].remove();
    const r = calcJS(a, cbMods), cap = cbMods.reduce((s, n) => s + ((D.catalogo[n] || {}).dr || 0), 0);
    const linhas = [['Dano por disparo', fmtN(r.golpe)], ['DPS', fmtN(r.dps)], ['Chance crítica', r.cc.toFixed(1) + '%'], ['Mult. crítico', r.cm.toFixed(2) + 'x'], ['Chance de status', r.sc.toFixed(1) + '%'], ['Mods', cbMods.length + '/8']].map(([k, v]) => `<div class="l">${k}<b>${v}</b></div>`).join('');
    $q('#cb2').innerHTML = `<div class="up2">${painelStats(linhas, cap)}<div class="cartao hud" style="padding:14px"><h4>Upgrades: ${a.pt}</h4>${slotsHTML(cbMods, 'cb2Tira')}</div></div>${rivenHTML()}
      <div style="display:flex;gap:10px;align-items:center;margin:4px 0 8px"><input placeholder="Buscar mod…" oninput="cb2Busca(this.value)" value="${cb2.busca}" style="padding:9px;font-size:15px;background:rgba(0,0,0,.4);border:1px solid var(--line);color:#fff;width:260px"><small style="color:var(--dim)">Clique num mod para colocar · passe o mouse para ver grande</small></div><div class="bib2" id="cb2Bib"></div>`;
    desenhaBib(); desenhaInimigos(r.golpe);
  };
  const _esc = escolherArma; escolherArma = function (a) { cb2.arc = []; cb2.rv = null; return _esc.apply(this, arguments); };

  /* ================= COMPANHEIROS ================= */
  const MC = { 'Primed Animal Instinct': ['Legendary', 10, '+60% radar de itens e inimigos'], 'Link Health': ['Uncommon', 7, 'Ganha 60% da vida do Warframe'], 'Link Armor': ['Uncommon', 7, 'Ganha 60% da armadura do Warframe'],
    'Link Shields': ['Uncommon', 7, 'Ganha 60% do escudo do Warframe'], 'Bite': ['Rare', 10, '+Chance e dano crítico'], 'Maul': ['Uncommon', 9, '+Dano corpo a corpo'], 'Primed Pack Leader': ['Legendary', 10, 'Golpes corpo a corpo curam o companheiro'],
    'Fetch': ['Uncommon', 2, 'Pega itens perto de você'], 'Vacuum': ['Common', 2, 'Puxa itens a 11 m'], 'Primed Regen': ['Legendary', 10, 'Revive o companheiro 5 vezes'], 'Guardian': ['Uncommon', 4, 'Restaura o escudo do Warframe'],
    'Enhanced Vitality': ['Common', 7, '+Vida'], 'Calculated Redirection': ['Rare', 7, '+Escudo'], 'Metal Fiber': ['Rare', 7, '+Armadura'], 'Sacrifice': ['Rare', 4, 'Revive o Warframe'], 'Tenacious Bond': ['Rare', 7, '+Crítico após reviver'] };
  const PRECEITO = { Carrier: 'Ammo Case', Dethcube: 'Vaporize', Helios: 'Investigate', Shade: 'Ghost', Wyrm: 'Crowd Dispersion', Djinn: 'Fatal Attraction', Diriga: 'Electro Pulse', Oxylus: 'Scan Aquatic Lifeforms', Taxon: 'Molecular Conversion', Nautilus: 'Cordon',
    'Smeeta Kavat': 'Charm', 'Adarza Kavat': "Cat's Eye", 'Vasca Kavat': 'Transfusion', 'Chesa Kubrow': 'Retrieve', 'Huras Kubrow': 'Stalk', 'Raksa Kubrow': 'Protect', 'Sahasa Kubrow': 'Dig', 'Sunika Kubrow': 'Unleashed', 'Helminth Charger': 'Infested Impact' };
  const TIPOS = ['Todos', 'Sentinela', 'Kubrow', 'Kavat', 'Vulpaphyla', 'Predasite', 'Moa', 'Hound', 'Charger'];
  let cpTipo = 'Todos', cpSel = null, cpBuild = [], cwSel = null;
  const cartaC = (n, oc) => temCarta(n) ? `<div class="sl2" onclick="${oc}" title="${n}"><img src="img/mods/${ch(n)}.png" alt="${n}"></div>` : `<div class="sl2" onclick="${oc}">${moldura(n, MC[n] ? { r: MC[n][0], d: MC[n][1], t: MC[n][2] } : { r: 'Rare', d: 6, t: 'Habilidade própria deste companheiro' })}</div>`;
  function buildRec(c) {
    const robo = ['Sentinela', 'Moa', 'Hound'].includes(c.t), base = c.n.replace(' Prime', '').replace('Prisma ', ''), pre = PRECEITO[c.n] || PRECEITO[base];
    const l = c.t === 'Sentinela' ? ['Primed Regen', 'Vacuum', 'Primed Animal Instinct', 'Guardian', 'Calculated Redirection', 'Enhanced Vitality', 'Metal Fiber', 'Sacrifice']
      : ['Link Health', 'Link Armor', 'Primed Animal Instinct', 'Bite', 'Maul', 'Primed Pack Leader', robo ? 'Vacuum' : 'Fetch', 'Tenacious Bond'];
    if (pre) l.unshift(pre); return l.slice(0, 10);
  }
  const recArma = w => w.cc >= 15 ? { pos: ['Chance crítica', 'Dano crítico', 'Multishot'], neg: 'Zoom', mods: ['Serration', 'Split Chamber', 'Point Strike', 'Vital Sense', 'Hammer Shot', 'Malignant Force', 'High Voltage'], perfil: 'Crítico' }
    : w.sc >= 25 ? { pos: ['Multishot', 'Chance de status', 'Tóxico'], neg: 'Recuo', mods: ['Serration', 'Split Chamber', 'Galvanized Aptitude', 'Malignant Force', 'High Voltage', 'Infected Clip', 'Stormbringer'], perfil: 'Status' }
      : { pos: ['Dano', 'Multishot', 'Dano crítico'], neg: 'Zoom', mods: ['Serration', 'Split Chamber', 'Heavy Caliber', 'Vital Sense', 'Malignant Force', 'High Voltage', 'Hellfire'], perfil: 'Dano bruto' };
  if (!$q('#companheiros')) {
    const sc = document.createElement('section'); sc.className = 'tela'; sc.id = 'companheiros';
    sc.innerHTML = `<div class="estrelas" style="opacity:.3"></div><div class="topo">${($q('#armas .topo') || {}).innerHTML || TOPO}</div><div class="corpo"><div class="bemvindo" style="position:static;max-width:none"><h2>COMPANHEIROS</h2><p>Builds para os ${N.comp.length} companheiros do jogo · clique num companheiro</p></div>
      <div class="cmp-fil" id="cmpFil"></div><div class="cartao hud" style="padding:12px"><div class="cmp-grid" id="cmpGrid"></div></div><div id="cmpDet"></div></div>`;
    document.body.appendChild(sc);
    /* a cópia do topo perde os cliques: liga de novo */
    sc.querySelectorAll('.topo nav button[data-t]').forEach(b => b.onclick = () => ir(b.dataset.t));
    const vt = sc.querySelector('.topo .voltar'); if (vt) vt.onclick = e => { e.preventDefault(); typeof voltar === 'function' ? voltar() : ir('capa'); };
    const mk = sc.querySelector('.topo .marca'); if (mk) mk.onclick = () => ir('capa');
    const bx = sc.querySelector('.topo .btn-baixar'); if (bx) bx.onclick = () => (window.abrirBaixar || function () { })();
    sc.querySelectorAll('.topo nav').forEach(nv => nv.querySelectorAll('button[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === 'companheiros')));
  }
  function desenhaComp() {
    $q('#cmpFil').innerHTML = TIPOS.map(t => `<button class="b2 ${t === cpTipo ? 'on' : ''}" onclick="cmpTipo('${t}')">${t === 'Todos' ? 'TODOS' : t.toUpperCase()} (${t === 'Todos' ? N.comp.length : N.comp.filter(c => c.t === t).length})</button>`).join('');
    $q('#cmpGrid').innerHTML = N.comp.filter(c => cpTipo === 'Todos' || c.t === cpTipo).map(c => `<div class="cmp ${cpSel === c ? 'on' : ''}" onclick="cmpAbre('${aspas(c.n)}')"><img loading="lazy" src="${c.img}" onerror="this.style.opacity=.1"><b>${c.n}</b><small>${c.t}</small></div>`).join('');
  }
  window.cmpTipo = t => { cpTipo = t; desenhaComp(); };
  window.cmpAbre = n => { cpSel = N.comp.find(c => c.n === n); cpBuild = buildRec(cpSel); cwSel = null; desenhaComp(); desenhaCpDet(); $q('#cmpDet').scrollIntoView({ behavior: 'smooth' }); };
  window.cmpTira = i => { cpBuild.splice(i, 1); desenhaCpDet(); };
  window.cmpPoe = n => { if (cpBuild.length < 10 && !cpBuild.includes(n)) { cpBuild.push(n); desenhaCpDet(); } };
  window.cmpArma = n => { cwSel = N.cw.find(w => w.n === n); desenhaCpDet(); };
  function armaComp(c) {
    if (!['Sentinela', 'Moa', 'Hound'].includes(c.t)) return `<div class="cartao hud"><h4>Arma do companheiro</h4><p>${c.t} ataca com garras e mordida: a força vem dos mods acima (Bite, Maul…). Riven de companheiro vai nas armas de Sentinela, MOA e Hound.</p></div>`;
    const lista = N.cw.filter(w => c.t === 'Hound' ? /ten$/.test(w.n) : !/ten$/.test(w.n));
    if (!cwSel || !lista.includes(cwSel)) cwSel = lista.find(w => w.n === 'Verglas Prime') || lista[0];
    const w = cwSel, r = recArma(w), v = rvVal(r.pos, r.neg, w.disp);
    const rt = v.p.map(([a, x]) => `+${x}% ${a}`).join(' · ') + ` · −${v.g[1]}% ${v.g[0]}`;
    return `<div class="cartao hud"><h4>Arma do companheiro · aceita Riven (Companion Weapon Riven)</h4>
      <div style="display:flex;gap:10px;flex-wrap:wrap">${lista.map(x => `<div class="cmp ${x === w ? 'on' : ''}" style="width:120px" onclick="cmpArma('${aspas(x.n)}')"><img src="${x.img}" style="height:70px"><b>${x.n}</b><small>${'●'.repeat(x.disp)}</small></div>`).join('')}</div>
      <div style="display:grid;grid-template-columns:240px 1fr;gap:16px;margin-top:14px;align-items:start"><div><img src="${w.img}" style="width:100%;max-height:120px;object-fit:contain"><h3 style="color:#fff">${w.n}</h3>
       <div class="atr4"><div>${w.dano}<small>Dano</small></div><div>${w.cc}%<small>Crit</small></div><div>${w.cd}x<small>Mult.</small></div><div>${w.sc}%<small>Status</small></div></div>
       <small style="display:block;color:var(--dim);margin-top:6px">Perfil: <b style="color:var(--gold)">${r.perfil}</b> · disposição do Riven ${'●'.repeat(w.disp)}${'○'.repeat(5 - w.disp)}</small></div>
       <div><h4>Build recomendada com Riven</h4><div style="display:flex;flex-wrap:wrap;gap:8px">${r.mods.map(n => cartaHTML(n, `pop(event,'${aspas(n)}')`, 'sl2')).join('')}<div class="sl2">${moldura(w.n + ' Riven', { r: 'Riven', d: 18, t: rt })}</div></div></div></div></div>`;
  }
  function desenhaCpDet() {
    const c = cpSel; if (!c) return;
    const sl = []; for (let i = 0; i < 10; i++) sl.push(cpBuild[i] ? cartaC(cpBuild[i], `cmpTira(${i})`) : '<div class="sl2 vazio">espaço<br>livre</div>');
    const resto = Object.keys(MC).filter(n => !cpBuild.includes(n) && !(c.t === 'Sentinela' && /^(Link|Bite|Maul|Fetch|Primed Pack|Tenacious)/.test(n)));
    $q('#cmpDet').innerHTML = `<div class="cmp-det"><div class="cartao hud foto"><h4>${c.t}</h4><img src="${c.img}"><h2 style="font-size:22px;color:#fff">${c.n}</h2>
      <div class="atr4"><div>${c.hp ?? '—'}<small>Vida</small></div><div>${c.sh ?? '—'}<small>Escudo</small></div><div>${c.ar ?? '—'}<small>Armadura</small></div><div>${cpBuild.reduce((a, n) => a + ((MC[n] || [0, 6])[1]), 0)}<small>Capac.</small></div></div></div>
      <div><div class="cartao hud"><h4>Build recomendada · clique num mod para tirar</h4><div class="slots10">${sl.join('')}</div></div>
      <div class="cartao hud"><h4>Mods de companheiro · clique para colocar</h4><div style="display:flex;flex-wrap:wrap;gap:8px">${resto.map(n => cartaC(n, `cmpPoe('${aspas(n)}')`)).join('') || '<small style="color:var(--dim)">Todos os mods indicados já estão na build. Tire um mod de cima para trocar.</small>'}</div></div>${armaComp(c)}</div></div>`;
  }
  desenhaComp();

  /* ================= NECRAMECH: arte atrás de cada robô ================= */
  const ARTE_NEC = { Bonewidow: ['img/necra/BonewidowFull.png', 'var(--f-necramech)'], Voidrig: ['img/necra/Voidrig.png', 'url(img/menu/necra_a.jpg)'] };
  document.querySelectorAll('#listaNec .nec').forEach(b => {
    const n = (b.getAttribute('onclick') || '').match(/abrirNec\('([^']+)'/); const a = n && ARTE_NEC[n[1]]; if (!a) return;
    b.insertAdjacentHTML('afterbegin', `<div class="arte" style="background-image:${a[1]}"></div>`); b.querySelector('img').src = a[0];
  });

  /* ================= ARCHWING: Warframe recortado + habilidades com demonstração ================= */
  const awImg = $q('#archwing .nave img'); if (awImg) awImg.src = 'img/aw/OdonataPrime.png';
  const _aw = abrirAW;
  abrirAW = function (n) {
    _aw(n); $q('#detalhe').classList.add('fundo-aw');
    const habs = N.awHab[n.replace(' Prime', '')] || []; if (!habs.length) return;
    const secs = document.querySelectorAll('#conteudo .secao');
    if (secs[1]) secs[1].innerHTML = `<div class="cartao hud"><h4>Habilidades de ${n} · demonstração</h4><div class="habs4">${habs.map((h, i) => `<div class="hab4"><div class="demo" style="background-image:url(${h.demo})">${h.ico ? `<img src="${h.ico}">` : ''}</div><b>${i + 1} · ${h.n}</b><small>${(h.d || '').replace(/\n/g, ' ').slice(0, 170)}</small></div>`).join('')}</div></div>`;
  };

  /* ================= AMPS: componentes e build maiores, Top 3 e arcanos ================= */
  const vend = n => /Raplak|Shwaak|Granmu|Rahn|Pencha|Shraksun|Klebrik|Clapkra|Juttni|Lohrin|Anspatha/.test(n) ? 'Onkko (Cetus) · reputação dos Quills' : /Propa|Certus/.test(n) ? 'Necraloid / Loid (Deimos)' : 'Little Duck (Fortuna) · reputação Vox Solaris';
  const PA = N.amp.map(p => ({ ...p, t: /Prism$/.test(p.n) ? 'Prisma' : /Scaffold$/.test(p.n) ? 'Andaime' : 'Suporte', nome: p.n.replace(/(Prism|Scaffold|Brace)$/, '') }));
  const TOP = [{ p: ['KlamoraPrism', 'ShraksunScaffold', 'CertusBrace'], a: ['Virtuos Strike', 'Virtuos Surge', 'Magus Elevate', 'Magus Melt'], pot: 100, txt: 'Maior dano: feixe crítico que derrete o Percurso de Aço.' },
    { p: ['CanticPrism', 'ExardScaffold', 'LohrinBrace'], a: ['Virtuos Ghost', 'Virtuos Null', 'Magus Lockdown', 'Magus Elevate'], pot: 78, txt: 'Muito forte e mais fácil de montar.' },
    { p: ['RaplakPrism', 'PenchaScaffold', 'ClapkraBrace'], a: ['Virtuos Tempo', 'Virtuos Null', 'Magus Elevate', 'Magus Vigor'], pot: 61, txt: 'Boa para começar: peças baratas de Cetus.' }];
  let ampSel = 0, ampArc = [...TOP[0].a], ampPecas = [...TOP[0].p], slotSel = 0;
  const pimg = n => (PA.find(x => x.n === n) || {}).img;
  const ampsSec = $q('#amps');
  if (ampsSec && PA.length && !$q('#amp2')) ampsSec.insertAdjacentHTML('beforeend', `<div class="amp2" id="amp2"><div class="cx" style="position:relative;left:auto;top:auto;padding:14px" id="ampComp"></div><div><div class="cx" style="position:relative;left:auto;top:auto;padding:14px 14px 18px"><div class="tit">Build Nuke do Amp · Top 3</div><div class="top3" id="ampTop" style="margin-top:16px"></div></div>
    <div class="cx" style="position:relative;left:auto;top:auto;padding:14px;margin-top:14px"><div class="tit">Arcanos</div><div class="aslots" id="ampSlots"></div><div class="arclist" id="ampLista"></div></div></div></div>`);
  function desenhaAmp() {
    if (!$q('#ampComp')) return;
    $q('#ampComp').innerHTML = `<div class="tit">Componentes do Amp</div>` + ['Prisma', 'Andaime', 'Suporte'].map((t, i) => { const n = ampPecas[i], p = PA.find(x => x.n === n) || {};
      return `<div class="pc"><img src="${p.img}"><div><small>${t}</small><b>${(p.nome || '').toUpperCase()}</b><i>Onde conseguir: ${vend(n)}</i><select onchange="ampPeca(${i},this.value)">${PA.filter(x => x.t === t).map(x => `<option value="${x.n}" ${x.n === n ? 'selected' : ''}>${x.nome}</option>`).join('')}</select></div></div>`; }).join('');
    $q('#ampTop').innerHTML = TOP.map((b, i) => `<div class="tb3 ${i === ampSel ? 'on' : ''}" onclick="ampTop(${i})"><span class="pos">${i + 1}º</span><div class="pecas">${b.p.map(n => `<img src="${pimg(n)}" title="${n}">`).join('')}</div>
      <b>${b.p.map(n => n.replace(/(Prism|Scaffold|Brace)$/, '')).join(' · ')}</b><small>${b.txt}</small><small style="color:#9ff3e8">${b.a.join(' · ')}</small><div class="bar"><i style="width:${b.pot}%"></i></div><small style="color:var(--gold)">Potência ${b.pot}%</small></div>`).join('');
    const nomes = ['Amp 1', 'Amp 2', 'Operador 1', 'Operador 2'];
    $q('#ampSlots').innerHTML = ampArc.map((n, i) => { const a = N.arcAmp.find(x => x.n === n); return `<div class="asl2" style="${i === slotSel ? 'border-color:#e2bd6e;border-style:solid' : ''}" onclick="ampSlot(${i})">${a ? `<img src="${a.img}"><span>${n}</span>` : nomes[i]}</div>`; }).join('')
      + `<small style="color:var(--dim);max-width:280px;font-size:13px">Espaços 1 e 2: arcanos do Amp (Virtuos). 3 e 4: do Operador (Magus). Clique no espaço e depois no arcano. Escolhido: <b style="color:var(--gold)">${nomes[slotSel]}</b></small>`;
    $q('#ampLista').innerHTML = N.arcAmp.filter(a => a.tipo === (slotSel < 2 ? 'amp' : 'operador')).map(a => `<div class="arcx ${ampArc.includes(a.n) ? 'usado' : ''}" title="${(a.d || '').replace(/"/g, '')}" onclick="ampPoe('${aspas(a.n)}')"><img src="${a.img}"><b>${a.n}</b></div>`).join('');
  }
  window.ampTop = i => { ampSel = i; ampPecas = [...TOP[i].p]; ampArc = [...TOP[i].a]; desenhaAmp(); };
  window.ampPeca = (i, v) => { ampPecas[i] = v; desenhaAmp(); };
  window.ampSlot = i => { slotSel = i; desenhaAmp(); };
  window.ampPoe = n => { ampArc[slotSel] = n; slotSel = Math.min(3, slotSel + 1); desenhaAmp(); };
  desenhaAmp();

  /* ================= RAILJACK: onde conseguir cada arma + missões e níveis ================= */
  const RJ = window.RAILJACK || { armas: [] };
  const nivelDe = s => { const m = s.match(/Level (\d+) - (\d+)/); return m ? [+m[1], +m[2]] : null; };
  const regiao = n => !n ? 'Proxima (qualquer)' : n[0] >= 50 ? 'Véu Proxima (Veil)' : n[0] >= 30 ? 'Plutão / Netuno Proxima' : n[0] >= 20 ? 'Saturno / Vênus Proxima' : 'Terra Proxima';
  const PROX = [['Terra Proxima', '15 – 25', 'Grineer'], ['Vênus Proxima', '20 – 30', 'Corpus'], ['Saturno Proxima', '25 – 35', 'Grineer'], ['Netuno Proxima', '30 – 40', 'Corpus'], ['Plutão Proxima', '35 – 45', 'Corpus'], ['Véu Proxima (Veil)', '40 – 100+', 'Grineer e Corpus · armas MK IV']];
  const botoes = $q('#railjack .rj-botoes');
  if (botoes && !botoes.querySelector('[data-a="missoes"]')) {
    botoes.insertAdjacentHTML('beforeend', `<div class="rj-b" data-a="missoes"><i></i><b>Missões e níveis</b><small>Onde jogar: cada Proxima e o nível dos inimigos.</small></div>`);
    botoes.querySelector('[data-a="missoes"]').onclick = () => { abrirDet('Missões de Railjack', 'Proxima e nível dos inimigos', 'img/menu/railjack_b.jpg', [['Onde jogar', `<div class="cartao hud"><p>As armas e peças caem como destroços nas missões de Railjack. Quanto mais alto o nível, melhores as peças (MK III e MK IV).</p></div><div class="cartao hud"><div class="prox12">${PROX.map(r => `<div><b>${r[0]}</b><span>Nível ${r[1]}</span><small style="display:block;color:#a9d8e8">${r[2]}</small></div>`).join('')}</div><p style="font-size:12px;color:var(--dim);margin-top:8px">Níveis aproximados.</p></div>`]]); $q('#detalhe').classList.add('fundo-rj'); };
  }
  document.querySelectorAll('#railjack .rj-b').forEach(b => b.addEventListener('click', () => setTimeout(() => { const d = $q('#detalhe'); d.style.background = ''; d.classList.add('fundo-rj'); }, 0)));
  document.addEventListener('click', e => {
    const row = e.target.closest('.rjarma'); if (!row) return;
    const prox = row.nextElementSibling; if (prox && prox.classList.contains('rjonde')) { prox.remove(); return; }
    const nome = (row.querySelector('b') || {}).textContent || '', a = RJ.armas.find(x => nome.includes(x.n)); if (!a) return;
    row.insertAdjacentHTML('afterend', `<div class="rjonde"><b style="font:700 13px 'LogoC','LogoB',sans-serif;letter-spacing:.15em;color:#ffb46b">${a.n.toUpperCase()} · ONDE CONSEGUIR</b>
      <p style="font-size:13px;margin:6px 0">Cai como <b>destroço</b> ao destruir estes inimigos. Depois leve ao Drydock do dojo para consertar. <b>Comprar:</b> não dá para trocar com jogadores.</p>
      <table><tr><th>INIMIGO</th><th>NÍVEL</th><th>ONDE JOGAR</th></tr>${(a.drops || []).map(d => { const nv = nivelDe(d); return `<tr><td>${d.replace(/\s*\(Level.*\)/, '')}</td><td>${nv ? nv[0] + ' – ' + nv[1] : '—'}</td><td>${regiao(nv)}</td></tr>`; }).join('')}</table></div>`);
  });

  /* ================= PLANETAS: inteiros, brilhando; vista girando com missões piscando ================= */
  const COR = { Mercury: '#ffb070', Venus: '#ffd27a', Earth: '#5fd4ff', Lua: '#c9c3ff', Mars: '#ff7a5a', Phobos: '#d2a27a', Ceres: '#9fd4ff', Jupiter: '#ffbf80', Europa: '#a8f3ff', Saturn: '#ffd98a', Uranus: '#7affe2', Neptune: '#6f9bff', Pluto: '#e0c0a8', Eris: '#c08aff', Sedna: '#ff7080', Void: '#ffe07a', Deimos: '#ff8a6a' };
  const TEX = { Mercury: ['mercury'], Venus: ['venus_atmosphere'], Earth: ['earth'], Lua: ['moon'], Mars: ['mars'], Phobos: ['moon', 'sepia(.7) saturate(1.4)'], Deimos: ['mars', 'brightness(.65)'], Ceres: ['ceres_fictional'], Jupiter: ['jupiter'],
    Europa: ['moon', 'hue-rotate(170deg) saturate(2.2) brightness(1.15)'], Saturn: ['saturn'], Uranus: ['uranus'], Neptune: ['neptune'], Pluto: ['eris_fictional', 'sepia(.6)'], Eris: ['eris_fictional'], Sedna: ['haumea_fictional'], Void: ['venus_atmosphere', 'hue-rotate(15deg) saturate(1.6) brightness(1.2)'] };
  const temPl = new Set(Object.keys(COR));
  const gradePl = $q('#gradePl');
  const arrumaGrade = () => gradePl.querySelectorAll('.gp').forEach(g => { const en = ((g.getAttribute('onclick') || '').match(/abrirPlanetaInfo\('([^']+)'/) || [])[1]; const im = g.querySelector('img');
    if (en && im && temPl.has(en) && !im.classList.contains('pl12')) { im.src = `img/pl/${en}.png`; im.classList.add('pl12'); g.style.setProperty('--g', COR[en]); } });
  if (gradePl) { new MutationObserver(arrumaGrade).observe(gradePl, { childList: true }); arrumaGrade(); }
  document.body.insertAdjacentHTML('beforeend', '<div id="pvista"></div>');
  const POS_TERRA = { 'Lith': [40, 26], 'Mantle': [29, 51], 'Cambria': [29, 76], 'Everest': [62, 41], 'Pacific': [68, 88], 'Gaia': [38, 64], 'Cervantes': [73, 48], 'Oro': [66, 68], 'Coba': [69, 33], 'Erpo': [80, 60], 'Tikal': [52, 63], "Saya's Visions": [47, 40],
    'Sover Strait': [10, 16], 'Iota Temple': [8, 86], 'Ogal Cluster': [90, 20], "Korm's Belt": [91, 82], 'Bendar Cluster': [60, 8] };
  const LIG_TERRA = [['_marte', 'Lith'], ['Lith', "Saya's Visions"], ["Saya's Visions", 'Everest'], ['Everest', 'Coba'], ['Everest', 'Cervantes'], ['Cervantes', '_lua'], ['Cervantes', 'Erpo'], ['Erpo', 'Oro'], ['Oro', 'Tikal'], ['Lith', 'Mantle'], ['Mantle', 'Gaia'], ['Gaia', 'Cambria'], ['Cambria', '_venus'], ['Gaia', 'Pacific'], ['Tikal', 'Gaia']];
  const JUN_TERRA = { _marte: [46, 3, 'A MARTE'], _venus: [37, 97, 'A VÊNUS'], _lua: [96, 50, 'A LUA'] };
  const baseNo = no => no.replace(/\s*\((Extra|Caches|Bounty|Rotation.*)\)/i, '').trim();
  const ESPACO = /Cluster|Belt|Strait|Temple|Proxima|Fenton|Nsu Grid|Luckless|Falling Glory|Orvin|Beacon|Calyx|Flexa|Nu-gua|Mot|Profit|Vesper|Gian Point|Kasio|Lu-yan|Peregrine|Ruse War|Sabmir|Free Flight/i;
  function layout(en, nos, tipos) {
    if (en === 'Earth') return { pos: POS_TERRA, lig: LIG_TERRA, jun: JUN_TERRA };
    const pos = {}, dentro = nos.filter(n => !ESPACO.test(n) && !/Escaramu|Caches/i.test(tipos[n] || '')), fora = nos.filter(n => !dentro.includes(n));
    dentro.forEach((n, i) => { const r = .84 * Math.sqrt((i + .5) / Math.max(1, dentro.length)), t = i * 2.39996 + .6; pos[n] = [45 + 30 * r * Math.cos(t), 48 + 34.9 * r * Math.sin(t)]; });
    fora.forEach((n, i) => { const t = -Math.PI / 2 + (i + .5) * 2 * Math.PI / Math.max(1, fora.length); pos[n] = [Math.max(6, Math.min(92, 45 + 40 * Math.cos(t))), Math.max(5, Math.min(95, 48 + 44 * Math.sin(t)))]; });
    const lig = []; dentro.forEach((n, i) => { if (!i) return; let m = null, d = 1e9; dentro.slice(0, i).forEach(o => { const dd = (pos[n][0] - pos[o][0]) ** 2 + (pos[n][1] - pos[o][1]) ** 2; if (dd < d) { d = dd; m = o; } }); lig.push([m, n]); });
    return { pos, lig, jun: {} };
  }
  let pv = { en: null, item: null, fontes: null, aba: 0 };
  window.abrirPlanetaItem = (en, item, fontes) => { $q('#pop').style.display = 'none'; abrirVista(en, item, fontes); };
  function nosDoItem(P, item) {
    const s = {}; P.missoes.forEach(m => m.r.forEach(r => { if (r.n === item || r.n === item + ' Relic') (s[baseNo(m.no)] = s[baseNo(m.no)] || []).push({ ...r, tipo: m.tipo, no: m.no }); }));
    if (!Object.keys(s).length && pv.fontes) pv.fontes.forEach(d => { const no = d.no || ((d.l || '').split('/')[1] || '').split(' (')[0].split(',')[0].trim(); if (no && (d.pe === P.en || PL_EN[d.p] === P.en)) (s[baseNo(no)] = s[baseNo(no)] || []).push({ n: item, c: d.ch, rot: d.rot || ((d.l || '').match(/Rotation (\w)/) || [])[1], tipo: d.r || '', no }); });
    return s;
  }
  function abrirVista(en, item, fontes) {
    const P = (window.PLANETAS || []).find(p => p.en === en); if (!P) return false;
    pv = { en, item: item ? item.replace(/ \(relíquia\)$/, '') : null, fontes: fontes || null, aba: item && / \(relíquia\)$/.test(item) ? 1 : 0 };
    if (pv.item && /Relic$/.test(pv.item)) pv.aba = 1;
    fecharDet(); desenhaVista(); $q('#pvista').classList.add('on'); $q('#pvista').scrollTop = 0; return true;
  }
  window.abrirVista = abrirVista;
  window.pvAlvo = n => { pv.item = pv.item === n ? null : n; pv.fontes = null; desenhaVista(); };
  window.pvAba = i => { pv.aba = i; desenhaVista(); };
  window.pvFecha = () => $q('#pvista').classList.remove('on');
  /* MAPA REAL do jogo (capturas do Lucas, limpas): imagem do Star Chart + os pontos do item piscando no lugar certo */
  const normNo = t => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  function mapaReal(P, marc) {
    const R = (window.MAPAS_REAIS || {})[P.pt]; if (!R) return '';
    const alvos = new Set(Object.keys(marc || {}).map(normNo));
    const pontos = R.nos.map(n => { const on = alvos.has(normNo(n.en)) || alvos.has(normNo(n.pt));
      return `<button class="pr ${on ? 'alvo' : ''}" style="left:${n.x}%;top:${n.y}%" title="${n.pt}" onclick="pvMissao('${aspas(n.en)}')"><i></i></button>`; }).join('');
    return `<div class="mapa-real12" style="background-image:url(${R.img})">${pontos}</div>`;
  }
  function desenhaVista() {
    const P = PLANETAS.find(p => p.en === pv.en), g = COR[pv.en] || '#5fd4ff', tx = TEX[pv.en] || ['moon', 'grayscale(.6)'];
    const nos = [...new Set(P.missoes.map(m => baseNo(m.no)))], tipos = {}; P.missoes.forEach(m => { tipos[baseNo(m.no)] = tipos[baseNo(m.no)] || m.tipo; });
    const L = layout(pv.en, nos, tipos), marc = pv.item ? nosDoItem(P, pv.item) : {};
    const pt = k => L.jun[k] || L.pos[k];
    const svg = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${L.lig.map(([a, b]) => { const p = pt(a), q = pt(b); if (!p || !q) return ''; const mx = (p[0] + q[0]) / 2 + (q[1] - p[1]) * .12, my = (p[1] + q[1]) / 2 - (q[0] - p[0]) * .12; return `<path d="M${p[0]} ${p[1]} Q${mx} ${my} ${q[0]} ${q[1]}" stroke="rgba(255,255,255,.55)" fill="none" vector-effect="non-scaling-stroke" style="stroke-width:1.5px"/>`; }).join('')}</svg>`;
    const mods = [...new Set(P.missoes.flatMap(m => m.r.filter(r => r.k === 'mod').map(r => r.n)))].sort(), rel = [...new Set(P.missoes.flatMap(m => m.r.filter(r => r.k === 'reliquia').map(r => r.n)))].sort(), forja = [...new Set(P.missoes.flatMap(m => m.r.filter(r => r.k === 'outro').map(r => r.n)))].sort();
    const ab = pv.aba, sel = n => pv.item === n || pv.item + ' Relic' === n ? 'sel' : '';
    const lista = ab === 0 ? `<div class="modsimg">${mods.map(n => `<div class="mi ${sel(n)}" title="${n}" onclick="pvAlvo('${aspas(n)}')">${temCarta(n) ? `<img loading="lazy" src="img/mods/${ch(n)}.png" alt="${n}">` : moldura(n, D.mods[n])}</div>`).join('')}</div>`
      : ab === 1 ? rel.map(n => `<div class="itp ${sel(n)}" onclick="pvAlvo('${aspas(n)}')"><span>${n.replace(' Relic', '')}</span><small>relíquia</small></div>`).join('')
        : ab === 2 ? forja.map(n => `<div class="itp ${sel(n)}" onclick="pvAlvo('${aspas(n)}')"><span>${n}</span><small>peça / projeto</small></div>`).join('')
          : ab === 3 ? (P.recursos.map(r => `<div class="itp"><span>${r.pt} <small>(${r.en})</small></span><small>cai em todas as missões</small></div>`).join('') || '<p style="color:var(--dim)">Sem lista de recursos.</p>')
            : P.missoes.map(m => `<div class="itp" onclick="pvMissao('${aspas(baseNo(m.no))}')"><span>${m.no}</span><small>${m.tipo}</small></div>`).join('');
    const onde = pv.item ? `<div class="onde12"><b>${pv.item}</b> cai em ${Object.keys(marc).length} missão(ões) de ${P.pt}:${Object.values(marc).flat().map(r => `<div>📍 <b>${r.no}</b> · ${r.tipo || ''}${r.rot ? ' · rotação ' + r.rot : ''}${r.c ? ' · ' + r.c + '%' : ''}</div>`).join('')}</div>`
      : '<div class="onde12" style="color:var(--dim)">Clique num mod, relíquia ou peça: as missões onde ele cai piscam no planeta.</div>';
    $q('#pvista').innerHTML = `<div class="pv" style="--g:${g}"><div><button class="b2" onclick="pvFecha()">← Voltar</button>
      ${mapaReal(P, marc) || `<div class="mapa-pl"><div class="globo" style="--tex:url(img/planetas3d/${tx[0]}.jpg);${tx[1] ? 'filter:' + tx[1] : ''}"></div>${svg}<div class="pl-nome">${P.pt.toUpperCase()}</div>
      ${Object.values(L.jun).map(j => `<div class="no junc" style="left:${j[0]}%;top:${j[1]}%"><i></i><span>${j[2]}</span></div>`).join('')}
      ${nos.filter(n => L.pos[n]).map(n => `<div class="no ${ESPACO.test(n) ? 'rj' : ''} ${marc[n] ? 'alvo' : ''}" style="left:${L.pos[n][0]}%;top:${L.pos[n][1]}%" onclick="pvMissao('${aspas(n)}')"><i></i><span>${n}</span><em>${tipos[n] || ''}</em></div>`).join('')}</div>`}</div>
      <div class="cartao hud lado-pl"><h4>${P.pt} · ${P.missoes.length} missões</h4><div class="abas2">${['Mods (' + mods.length + ')', 'Relíquias (' + rel.length + ')', 'Forja (' + forja.length + ')', 'Recursos', 'Missões'].map((t, i) => `<button class="${i === ab ? 'on' : ''}" onclick="pvAba(${i})">${t}</button>`).join('')}</div>
      <div style="max-height:52vh;overflow:auto">${lista}</div>${onde}<div class="credito12">Texturas: Solar System Scope (CC BY 4.0) e NASA.</div></div></div>`;
  }
  window.pvMissao = no => {
    const P = PLANETAS.find(p => p.en === pv.en), ms = P.missoes.filter(m => baseNo(m.no) === no); if (!ms.length) return;
    pv.aba = 4; desenhaVista();
    const el = [...document.querySelectorAll('#pvista .itp')].find(x => x.textContent.startsWith(no)); if (el) el.insertAdjacentHTML('afterend', `<div class="onde12">${ms.map(m => `<div><b>${m.no}</b> · ${m.tipo}</div>${m.r.slice(0, 30).map(r => `<div style="padding-left:12px">${r.n}${r.rot ? ' · rot. ' + r.rot : ''}${r.c ? ' · ' + r.c + '%' : ''}</div>`).join('')}`).join('')}</div>`);
  };
  /* planeta clicado na grade, no mapa "Onde encontrar" e nas relíquias abre a vista girando */
  const _info = abrirPlanetaInfo;
  abrirPlanetaInfo = function (en) { if (!abrirVista(en)) _info.apply(this, arguments); };
  const _pl = abrirPlaneta;
  abrirPlaneta = function (ptNome) {
    const en = PL_EN[ptNome] || (POS[ptNome] || [])[2];
    if (en && abrirVista(en, itemMapa, fontesMapa)) return; return _pl.apply(this, arguments);
  };

  /* ================= MENU DO TOPO: "Baixar no Android" no fim + rolagem com a rodinha do mouse ================= */
  document.querySelectorAll('.topo nav').forEach(nv => {
    if (!nv.querySelector('.android')) { const b = document.createElement('button'); b.className = 'android'; b.textContent = '📱 Baixar no Android'; nv.appendChild(b); }
    nv.querySelector('.android').onclick = e => { e.stopPropagation(); (window.abrirBaixar || function () { })(); };
    nv.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { nv.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  });

  /* ================= CELULAR: em pé e deitado, tudo do tamanho da tela =================
     celular.css entra por último para valer por cima dos estilos das outras partes (no PC nada muda) */
  const lc = document.createElement('link'); lc.rel = 'stylesheet'; lc.href = 'celular.css' + (VERSAO12 ? '?v=' + VERSAO12 : ''); document.head.appendChild(lc);

  /* ================= DOWNLOAD FÁCIL: barra "INSTALAR" no celular (um toque) ================= */
  const instalado = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone;
  const celular = matchMedia('(max-width: 900px), (pointer: coarse)').matches;
  function mostraBarra() {
    if (instalado || !celular || localStorage.bwBarraFechada || $q('.barra-instalar')) return;
    document.body.insertAdjacentHTML('beforeend', `<div class="barra-instalar"><img src="img/icone-192.png" alt=""><div><b>Builds Warframes</b><small>Instale no celular: 1 toque, grátis</small></div><button class="inst">INSTALAR</button><button class="x" title="Fechar">✕</button></div>`);
    const bar = $q('.barra-instalar');
    bar.querySelector('.inst').onclick = async () => {
      const p = window.pedidoInstalar;
      if (p) { p.prompt(); try { const r = await p.userChoice; if (r && r.outcome === 'accepted') bar.remove(); } catch (e) { } }
      else (window.abrirBaixar || function () { })();
    };
    bar.querySelector('.x').onclick = () => { localStorage.bwBarraFechada = 1; bar.remove(); };
  }
  addEventListener('beforeinstallprompt', () => setTimeout(mostraBarra, 300));
  setTimeout(mostraBarra, 4000);
  addEventListener('appinstalled', () => { const b = $q('.barra-instalar'); if (b) b.remove(); });

  /* ================= VÍDEO no fundo da tela inicial e no carregamento ================= */
  const ehVideo = u => /\.(mp4|webm)(\?|$)/i.test(u || '');
  /* sem autoplay: o extras17.js só toca o vídeo que está na tela (antes tocavam 17 vídeos ao mesmo tempo) */
  const videoTag = u => `<video src="${u}" data-auto="1" muted loop playsinline preload="none" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>`;
  ['slides', 'slides2'].forEach(id => document.querySelectorAll('#' + id + ' > div').forEach(d => {
    const u = (d.style.backgroundImage.match(/url\(["']?([^"')]+)/) || [])[1];
    if (ehVideo(u)) { d.style.backgroundImage = 'none'; d.insertAdjacentHTML('beforeend', videoTag(u)); }
  }));
  if (ehVideo(D.carregamento)) { const f = $q('#carregamento .fundo'); if (f) { f.style.backgroundImage = 'none'; f.innerHTML = videoTag(D.carregamento); } }

  /* ================= JANELA DE ESCOLHER ARMA (imagem + nome, igual à tela Armas) ================= */
  const CATN = { pri: 'Primária', sec: 'Secundária', mel: 'Corpo a corpo', agun: 'Arch-gun', amel: 'Arch-melee' };
  const css2 = document.createElement('style');
  css2.textContent = `
  #escArma{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.75);display:none;align-items:center;justify-content:center}
  #escArma.on{display:flex}
  #escArma .jan{width:min(1040px,95vw);height:min(86vh,820px);display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(10,26,44,.98),rgba(4,10,20,.99));border:2px solid #e2bd6e;border-radius:10px;padding:16px 18px}
  #escArma h3{margin:0;font:400 18px 'LogoB',sans-serif;letter-spacing:.1em;color:#e2bd6e;flex:1}
  #escArma input{width:100%;padding:10px;margin:10px 0 6px;background:rgba(0,0,0,.4);border:1px solid var(--line);color:#fff;font:15px 'WF',sans-serif}
  #escArma .cats{display:flex;gap:6px;flex-wrap:wrap}
  #escArma .lista{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:10px;padding:4px}
  .ea{border:1px solid rgba(95,212,255,.25);background:linear-gradient(180deg,#1b2c40,#0a121e);cursor:pointer;text-align:center;padding:8px;transition:transform .15s,border-color .15s}
  .ea img{width:100%;height:72px;object-fit:contain;filter:drop-shadow(0 0 8px rgba(95,212,255,.35))}
  .ea b{display:block;font-size:13px;color:var(--gold);margin-top:4px}.ea small{color:var(--dim);font-size:11px}
  .ea:hover{transform:translateY(-3px);border-color:var(--cy)}
  .vaz12{border:2px dashed rgba(95,212,255,.45);border-radius:6px;height:96px;display:flex;align-items:center;justify-content:center;color:#7fb3d6;cursor:pointer;font-size:16px;transition:background .15s,color .15s}
  .vaz12:hover{background:rgba(95,212,255,.1);color:#fff;border-color:var(--cy)}
  .btOuro{background:linear-gradient(180deg,#a7843a,#5a4417);border:1px solid #e2bd6e;color:#fff;font:700 13px 'WF',sans-serif;letter-spacing:.08em;padding:9px 14px;cursor:pointer;border-radius:6px;box-shadow:0 0 14px rgba(226,189,110,.35)}
  .btOuro:hover{box-shadow:0 0 24px rgba(226,189,110,.8)}
  .btCriarGrande{position:absolute;left:8%;right:8%;bottom:5%;z-index:6;font-size:17px!important;padding:15px!important}
  .btVoto{background:linear-gradient(180deg,#1f8c4c,#0f5430);border:1px solid #7dffb0;color:#fff;font:700 12px 'WF',sans-serif;padding:7px 12px;border-radius:6px;cursor:pointer;white-space:nowrap}
  .btVoto.feito{background:#14301f;color:#7dffb0}
  #votacao{overflow-y:auto}
  #votacao .corpo{max-width:1100px;margin:0 auto;padding:76px 18px 40px}
  .vlin{display:grid;grid-template-columns:50px 80px 1fr 220px 130px;gap:12px;align-items:center;padding:10px 12px;border:1px solid rgba(95,212,255,.2);background:rgba(4,10,18,.55);margin-bottom:8px}
  .vlin .pos{font:900 24px 'WFLogo',serif;color:var(--gold);text-align:center}.vlin img{width:80px;height:60px;object-fit:contain}
  .vlin b{color:#fff;font-size:16px}.vlin small{display:block;color:var(--dim);font-size:12px}
  .vlin .bar{height:10px;background:rgba(255,255,255,.1);border-radius:5px;overflow:hidden}.vlin .bar i{display:block;height:100%;background:linear-gradient(90deg,#5fe6ff,#e2bd6e)}
  @media (orientation:portrait) and (max-width:820px){.vlin{grid-template-columns:36px 56px 1fr 96px}.vlin .barra2{display:none}#escArma .lista{grid-template-columns:repeat(3,1fr)}}`;
  document.head.appendChild(css2);
  document.body.insertAdjacentHTML('beforeend', `<div id="escArma"><div class="jan"><div style="display:flex;align-items:center;gap:10px"><h3>🔫 Escolher arma</h3><button class="b2" onclick="fechaEscArma()">✕ Fechar</button></div>
    <input id="escBusca" placeholder="Buscar arma (português ou inglês)…" autocomplete="off"><div class="cats" id="escCats"></div><div class="lista" id="escLista"></div></div></div>`);
  let escCb = null, escCat = 'pri', escSo = null;
  const imgArma = a => a.img;
  function desenhaEsc() {
    const q = ($q('#escBusca').value || '').toLowerCase().trim();
    $q('#escCats').innerHTML = (escSo || Object.keys(CATN)).map(c => `<button class="b2 ${c === escCat ? 'on' : ''}" onclick="escCatSet('${c}')">${CATN[c]}</button>`).join('');
    $q('#escLista').innerHTML = D.armas.filter(a => a.c === escCat && (!q || (a.en + ' ' + a.pt).toLowerCase().includes(q))).sort((x, y) => x.pt.localeCompare(y.pt))
      .map(a => `<div class="ea" onclick="escPega(${D.armas.indexOf(a)})"><img loading="lazy" src="${imgArma(a)}" alt=""><b>${a.pt}</b><small>${CATN[a.c]}</small></div>`).join('') || '<p style="color:var(--dim)">Nenhuma arma encontrada.</p>';
  }
  window.escCatSet = c => { escCat = c; desenhaEsc(); };
  window.escPega = i => { const a = D.armas[i]; fechaEscArma(); if (escCb) escCb(a); };
  window.fechaEscArma = () => $q('#escArma').classList.remove('on');
  window.escolherArmaJanela = (cats, cb) => { $q('#escArma h3').textContent = '🔫 Escolher arma'; $q('#escBusca').oninput = desenhaEsc; escSo = cats || null; escCat = (cats || ['pri'])[0]; escCb = cb; $q('#escBusca').value = ''; desenhaEsc(); $q('#escArma').classList.add('on'); setTimeout(() => $q('#escBusca').focus(), 50); };
  $q('#escBusca').oninput = desenhaEsc;
  $q('#escArma').onclick = e => { if (e.target.id === 'escArma') fechaEscArma(); };

  /* ================= WARFRAME: sem armas automáticas — a pessoa escolhe ================= */
  const ARM_KEY = 'bwArmasWF';
  const armasDe = wf => (JSON.parse(localStorage[ARM_KEY] || '{}')[wf] || {});
  const salvaArma = (wf, c, en) => { const t = JSON.parse(localStorage[ARM_KEY] || '{}'); (t[wf] = t[wf] || {})[c] = en; localStorage[ARM_KEY] = JSON.stringify(t); };
  let wfAtual = null;
  function caixaArma(c, top) {
    const en = armasDe(wfAtual)[c], a = en && D.armas.find(x => x.en === en);
    const corpo = a ? `<div class="cab"><img src="${a.img}" alt=""><div><b>${a.pt}</b><small>ESCOLHIDA POR VOCÊ · ${(a.perfil || '').toUpperCase()}</small><div class="bar"><i></i></div></div></div>
      <div class="st"><span>DANO <b>${a.st.dano}</b></span><span>CRIT <b>${Math.round(a.st.cc * 100)}%</b></span><span>STATUS <b>${Math.round(a.st.sc * 100)}%</b></span></div>
      <div style="display:flex;gap:6px;margin-top:8px"><button class="btOuro" onclick="event.stopPropagation();criarBuildCom(${D.armas.indexOf(a)})">⚒ Criar build</button><button class="b2" onclick="event.stopPropagation();trocaArmaWF('${c}')">Trocar</button></div>`
      : `<div class="vaz12" onclick="event.stopPropagation();trocaArmaWF('${c}')">＋ Escolher arma</div>`;
    return `<div class="cx armabox" style="top:${top}" data-c="${c}" onclick="${a ? `abrirModal(${{ pri: 1, sec: 2, mel: 3 }[c]})` : `trocaArmaWF('${c}')`}"><div class="tit">${CATN[c]}</div>${corpo}</div>`;
  }
  function secaoArma(c) {
    const en = armasDe(wfAtual)[c], a = en && D.armas.find(x => x.en === en);
    return a ? NOTA + blocoBuildArma(a) + `<div style="margin-top:10px"><button class="btOuro" onclick="criarBuildCom(${D.armas.indexOf(a)})">⚒ Criar a minha build com ${a.pt}</button></div>`
      : `<div class="cartao hud"><h4>${CATN[c]}</h4><p>Nenhuma arma escolhida. Escolha a sua arma para ver as builds e criar a sua.</p><button class="btOuro" onclick="trocaArmaWF('${c}')">＋ Escolher arma</button></div>`;
  }
  function refazArmasWF() {
    const tops = { pri: '72px', sec: 'calc(72px + 30vh - 20px)', mel: 'calc(72px + 60vh - 40px)' };
    document.querySelectorAll('#arsenal .armabox').forEach(b => b.remove());
    $q('#arsenal').insertAdjacentHTML('beforeend', Object.keys(tops).map(c => caixaArma(c, tops[c])).join(''));
    const secs = document.querySelectorAll('#conteudo .secao');
    ['pri', 'sec', 'mel'].forEach((c, i) => { if (secs[i + 1]) secs[i + 1].innerHTML = secaoArma(c); });
    const esc = ['pri', 'sec', 'mel'].map(c => armasDe(wfAtual)[c]).filter(Boolean);
    if (secs[5]) secs[5].innerHTML = `<div class="cartao hud"><h4>Armas de ${wfAtual}</h4><p>${esc.length ? 'Suas armas para este Warframe: <b style="color:#fff">' + esc.join(', ') + '</b>.' : 'Você ainda não escolheu armas para este Warframe. Use as caixas Primária, Secundária e Corpo a corpo.'}</p></div>`;
  }
  window.trocaArmaWF = c => escolherArmaJanela([c], a => { salvaArma(wfAtual, c, a.en); refazArmasWF(); });
  const _wf12 = abrirWF;
  abrirWF = function (nome) { const r = _wf12.apply(this, arguments); wfAtual = (D.warframes.find(w => w.en === nome) || {}).en || nome; if ($q('#arsenal')) refazArmasWF(); return r; };
  window.abrirWF = abrirWF;

  /* ================= CRIAR BUILD: botão grande na arma + "Escolher arma" no Crie sua build ================= */
  window.criarBuildCom = i => { fecharDet(); abrirCriar(true); cbModo('arma', true); escolherArma(D.armas[i]); };
  const _arma12 = abrirArma;
  abrirArma = function (i) {
    const r = _arma12.apply(this, arguments); const a = typeof i === 'number' ? D.armas[i] : i;
    const h = $q('#detalhe .det-heroi');
    if (h && a && !h.querySelector('.btCriarGrande')) h.insertAdjacentHTML('beforeend', `<button class="btOuro btCriarGrande" onclick="criarBuildCom(${D.armas.indexOf(a)})">⚒ CRIAR BUILD COM ${a.pt.toUpperCase()}</button>`);
    document.querySelectorAll('#conteudo .build h3').forEach(t => { const nome = (t.childNodes[0] || {}).textContent || ''; if (!t.querySelector('.btVoto') && nome) t.insertAdjacentHTML('beforeend', botaoVoto('builds', `${a.en} · ${nome.trim()}`, '👍 Votar')); });
    return r;
  };
  window.abrirArma = abrirArma;
  const topoCb = $q('#criar .cb-topo');
  if (topoCb && !$q('#cbEscArma')) $q('#cbArma').insertAdjacentHTML('beforebegin', `<button class="btOuro" id="cbEscArma" onclick="escolherArmaJanela(null,a=>escolherArma(a))">🔫 Escolher arma</button>`);

  /* ================= VOTAÇÃO DA COMUNIDADE ================= */
  const F12 = D.form || null, VOTOS = D.votos || { warframes: {}, armas: {}, builds: {} };
  const aparelho = localStorage.bwAparelho || (localStorage.bwAparelho = Math.random().toString(36).slice(2, 12));
  const meusVotos = () => JSON.parse(localStorage.bwVotos || '{}');
  function botaoVoto(cat, item, txt) { const m = meusVotos()[cat] === item; return `<button class="btVoto ${m ? 'feito' : ''}" data-vc="${cat}" data-vi="${String(item).replace(/"/g, '&quot;')}" onclick="event.stopPropagation();votar(this.dataset.vc,this.dataset.vi)">${m ? '✔ Seu voto' : (txt || '👍 Votar')}</button>`; }
  window.votar = async (cat, item) => {
    const v = meusVotos(); v[cat] = item; localStorage.bwVotos = JSON.stringify(v);
    document.querySelectorAll(`.btVoto[data-vc="${cat}"]`).forEach(b => { const m = b.dataset.vi === item; b.classList.toggle('feito', m); b.textContent = m ? '✔ Seu voto' : '👍 Votar'; });
    if (F12) { try { const c = new URLSearchParams(); c.append(F12.campo, ['BW1V', cat, item, aparelho].join('|')); await fetch(F12.acao, { method: 'POST', mode: 'no-cors', body: c }); } catch (e) { } }
    if ($q('#votacao.ativa')) desenhaVotacao();
  };
  const listaCat = cat => cat === 'warframes' ? D.warframes.map(w => ({ n: w.en, img: w.img, s: w.pt !== w.en ? w.pt : 'Warframe' }))
    : cat === 'armas' ? D.armas.map(a => ({ n: a.en, img: a.img, s: CATN[a.c] || '' }))
      : D.armas.flatMap(a => a.builds.map(b => ({ n: `${a.en} · ${b.nome}`, img: a.img, s: b.manual ? 'aprovada pelo admin' : 'build do app' })));
  let vtCat = 'warframes', vtBusca = '';
  if (!$q('#votacao')) {
    const sv = document.createElement('section'); sv.className = 'tela'; sv.id = 'votacao';
    sv.innerHTML = `<div class="estrelas" style="opacity:.3"></div><div class="topo">${($q('#armas .topo') || {}).innerHTML || TOPO}</div><div class="corpo">
      <div class="bemvindo" style="position:static;max-width:none"><h2>🏆 VOTAÇÃO DA COMUNIDADE</h2><p>Vote no melhor Warframe, na melhor arma e na melhor build. 1 voto por aparelho em cada categoria (dá para trocar).</p></div>
      <div class="cartao hud" id="vtAviso" style="margin:10px 0"></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0" id="vtAbas"></div>
      <input id="vtBusca" placeholder="Procurar para votar (nome do Warframe, arma ou build)…" style="width:100%;padding:11px;margin-bottom:10px;background:rgba(0,0,0,.4);border:1px solid var(--line);color:#fff;font:15px 'WF',sans-serif">
      <div id="vtLista"></div><div style="text-align:center;margin-top:14px"><button class="btOuro" onclick="abrirCriar()">⚒ Criar minha build e participar da votação</button></div></div>`;
    document.body.appendChild(sv);
    sv.querySelectorAll('.topo nav button[data-t]').forEach(b => b.onclick = () => ir(b.dataset.t));
    const vt = sv.querySelector('.topo .voltar'); if (vt) vt.onclick = e => { e.preventDefault(); typeof voltar === 'function' ? voltar() : ir('capa'); };
    const an = sv.querySelector('.topo nav .android'); if (an) an.onclick = () => (window.abrirBaixar || function () { })();
    $q('#vtBusca').oninput = e => { vtBusca = e.target.value.toLowerCase().trim(); desenhaVotacao(); };
  }
  window.vtCatSet = c => { vtCat = c; desenhaVotacao(); };
  function desenhaVotacao() {
    $q('#vtAviso').innerHTML = F12 ? '<p>Os votos de todo mundo entram no ranking quando o app é atualizado (algumas vezes por dia).</p>' : '<p>🔧 A votação geral será ligada em breve. Por enquanto seu voto fica guardado neste aparelho.</p>';
    $q('#vtAbas').innerHTML = [['warframes', '🧍 Warframes'], ['armas', '🔫 Armas'], ['builds', '⚒ Builds']].map(([c, t]) => `<button class="b2 ${c === vtCat ? 'on' : ''}" onclick="vtCatSet('${c}')">${t}</button>`).join('');
    const meu = meusVotos()[vtCat], V = VOTOS[vtCat] || {};
    let l = listaCat(vtCat).map(x => ({ ...x, v: (V[x.n] || 0) + (meu === x.n ? 1 : 0) }));
    l = vtBusca ? l.filter(x => (x.n + ' ' + x.s).toLowerCase().includes(vtBusca)).slice(0, 40) : l.filter(x => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 30);
    const max = Math.max(1, ...l.map(x => x.v));
    $q('#vtLista').innerHTML = l.map((x, i) => `<div class="vlin"><span class="pos">${vtBusca ? '' : (i + 1) + 'º'}</span><img loading="lazy" src="${x.img}" alt=""><div><b>${x.n}</b><small>${x.s}</small></div>
      <div class="barra2"><div class="bar"><i style="width:${x.v / max * 100}%"></i></div><small style="margin-top:4px">${x.v} voto(s)</small></div>${botaoVoto(vtCat, x.n)}</div>`).join('')
      || `<div class="cartao hud"><p>${vtBusca ? 'Nada encontrado.' : 'Ainda não há votos nesta categoria. Procure acima e dê o primeiro voto!'}</p></div>`;
  }
  const _ir12 = ir; ir = function (id) { const r = _ir12.apply(this, arguments); if (id === 'votacao') desenhaVotacao(); return r; };
  document.querySelectorAll('.topo nav').forEach(nv => { if (!nv.querySelector('[data-t="votacao"]')) { const b = document.createElement('button'); b.dataset.t = 'votacao'; b.textContent = 'Votação'; b.onclick = () => ir('votacao'); const ref = nv.querySelector('.android'); ref ? nv.insertBefore(b, ref) : nv.appendChild(b); } });
  if (opc && !opc.querySelector('[data-vt]')) opc.insertAdjacentHTML('beforeend', `<button class="op" data-vt="1" onclick="ir('votacao')" style="--c:#ffd27a"><div class="arte" style="background-image:url(img/fundos/f14.jpg)"></div><img class="fg" src="img/wf/PaxDuviricus.png" alt=""><div class="rot"><b>Votação</b><small>Vote no melhor Warframe, arma e build</small></div></button>`);
  /* no Crie sua build: colocar a build na votação = enviar a build (ela entra como build da comunidade) */
  const _cc12 = calcCriar;
  calcCriar = function () { const r = _cc12.apply(this, arguments); const env = $q('#cbEnviar'); if (env && !$q('#cbVotacao')) env.insertAdjacentHTML('afterend', `<button class="btVoto" id="cbVotacao" style="font-size:15px;padding:12px 16px" onclick="document.getElementById('cbEnviar').click()">🏆 Colocar minha build na votação</button>`); return r; };


  /* ================= CRIE SUA BUILD: começa escolhendo o TIPO (Arma, Warframe, Companheiro, Railjack) ================= */
  const css3 = document.createElement('style');
  css3.textContent = `
  #cbTipo{display:none;padding:10px 0 20px}#cbTipo.on{display:block}
  #cbTipo h2{font:400 15px 'WF',sans-serif;color:#a9bccd;letter-spacing:.06em;margin:0 0 12px}
  #cbTipo .tipos{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
  .tp12{position:relative;height:300px;border:2px solid rgba(95,212,255,.35);cursor:pointer;overflow:hidden;background:radial-gradient(circle at 50% 40%,#173550,#04080f);transition:transform .25s,border-color .25s,box-shadow .25s}
  .tp12 img{position:absolute;left:50%;top:16px;height:200px;max-width:92%;object-fit:contain;transform:translateX(-50%);filter:drop-shadow(0 0 18px rgba(95,212,255,.5));transition:transform .4s}
  .tp12 img.cobre{inset:0;left:0;top:0;height:100%;width:100%;max-width:none;transform:none;object-fit:cover;opacity:.75}
  .tp12 b{position:absolute;left:0;right:0;bottom:44px;text-align:center;font:400 22px 'LogoB',sans-serif;letter-spacing:.2em;color:#fff;text-shadow:0 0 14px #5fe6ff}
  .tp12 small{position:absolute;left:0;right:0;bottom:18px;text-align:center;color:#a9bccd;font-size:13px}
  .tp12:hover{transform:translateY(-6px);border-color:#e2bd6e;box-shadow:0 0 30px rgba(226,189,110,.5)}.tp12:hover img:not(.cobre){transform:translateX(-50%) scale(1.08)}
  #criar.tipo .cb2-modo,#criar.tipo #cb2,#criar.tipo #cbRes,#criar.tipo #cb2Ini,#criar.tipo #cbArma,#criar.tipo #cbMod,#criar.tipo #cbEscArma{display:none!important}
  @media (orientation:portrait) and (max-width:820px){#cbTipo .tipos{grid-template-columns:1fr 1fr}.tp12{height:200px}.tp12 img{height:120px}.tp12 b{font-size:16px;bottom:34px}}`;
  document.head.appendChild(css3);
  if ($q('#criar .cb-topo') && !$q('#cbTipo')) $q('#criar .cb-topo').insertAdjacentHTML('afterend', `<div id="cbTipo"><h2>O que você quer montar?</h2><div class="tipos">
    <div class="tp12" onclick="cbTipoEsc('arma')"><img src="img/armas/SapientPrimaryWeapon.png" alt=""><b>ARMA</b><small>Primária, secundária e corpo a corpo</small></div>
    <div class="tp12" onclick="cbTipoEsc('wf')"><img src="img/wf/PaxDuviricus.png" alt=""><b>WARFRAME</b><small>Mods, aura e arcanos</small></div>
    <div class="tp12" onclick="cbTipoEsc('comp')"><img src="img/comp/KavatBreedSmeeta.png" alt=""><b>COMPANHEIRO</b><small>Sentinelas, Kubrows, Kavats…</small></div>
    <div class="tp12" onclick="cbTipoEsc('rj')"><img class="cobre" src="img/menu/railjack_b.jpg" alt=""><b>RAILJACK</b><small>Mods Plexus da nave</small></div></div></div>`);
  window.cbMostraTipos = () => { $q('#criar').classList.add('tipo'); $q('#cbTipo').classList.add('on'); };
  const fechaTipos = () => { $q('#criar').classList.remove('tipo'); $q('#cbTipo').classList.remove('on'); };
  /* janela de escolher genérica (Warframe, Companheiro) usando a mesma janela das armas */
  function escolherItem(titulo, itens, cb) {
    escSo = []; escCb = null; $q('#escArma h3').textContent = titulo; $q('#escBusca').value = '';
    const desenha = () => { const q = ($q('#escBusca').value || '').toLowerCase();
      $q('#escCats').innerHTML = '';
      $q('#escLista').innerHTML = itens.filter(x => !q || (x.n + ' ' + (x.pt || '')).toLowerCase().includes(q)).map((x, i) => `<div class="ea" data-i="${itens.indexOf(x)}"><img loading="lazy" src="${x.img}" alt=""><b>${x.pt || x.n}</b><small>${x.s || ''}</small></div>`).join('');
      $q('#escLista').querySelectorAll('.ea').forEach(d => d.onclick = () => { fechaEscArma(); $q('#escArma h3').textContent = '🔫 Escolher arma'; $q('#escBusca').oninput = desenhaEsc; cb(itens[+d.dataset.i]); }); };
    $q('#escBusca').oninput = desenha; desenha(); $q('#escArma').classList.add('on');
  }
  window.cbTipoEsc = t => {
    if (t === 'arma') escolherArmaJanela(null, a => { fechaTipos(); cbModo('arma', true); escolherArma(a); });
    else if (t === 'wf') escolherItem('🧍 Escolher Warframe', D.warframes.map(w => ({ n: w.en, pt: w.pt, img: w.img, s: 'Warframe', o: w })), x => { fechaTipos(); cb2.wf = x.o; cb2.wfMods = []; cbModo('wf', true); });
    else if (t === 'comp') escolherItem('🐾 Escolher companheiro', N.comp.map(c => ({ n: c.n, img: c.img, s: c.t, o: c })), x => { fechaTipos(); cb2.comp = x.o; cb2.simMods = []; cbModo('comp', true); });
    else { fechaTipos(); cb2.simMods = []; cbModo('rj', true); }
  };
  /* troca de modo do Crie sua build */
  window.cbModo = (m, manter) => {
    cb2.modo = m; cb2.aba = 'mods'; document.querySelectorAll('.cb2-modo button[data-m]').forEach(x => x.classList.toggle('on', x.dataset.m === m));
    const arma = m === 'arma';
    ['#cbArma', '#cbMod', '#cbEscArma'].forEach(sel => { const e = $q(sel); if (e) e.style.display = arma ? '' : 'none'; });
    $q('#cbWF').style.display = m === 'wf' ? '' : 'none'; $q('#cbRes').style.display = arma ? '' : 'none'; $q('#cb2Ini').style.display = (arma || m === 'wf') ? '' : 'none';
    if (m === 'wf' && !cb2.wf) cb2.wf = D.warframes.find(w => w.en === (D.ranking.warframes || [])[0]) || D.warframes[0];
    if (m === 'comp' && !cb2.comp) cb2.comp = N.comp[0];
    if (!manter) { cb2.arc = []; cb2.simMods = []; }
    if (m !== 'arma') cb2.arc = cb2.arc || [];
    calcCriar();
  };
  /* companheiro e Railjack: espaços + todos os mods com carta */
  const TIPO_COMP = /^(Companion|Claws|ROBOTIC|Sentinel|Beast|Kavat|Kubrow)$/i;
  const modsComp = () => Object.keys(D.mods).filter(n => D.mods[n].img && TIPO_COMP.test(D.mods[n].tipo || '')).sort();
  const plexus = () => (window.RAILJACK || {}).plexus || [];
  window.cbSimPoe = n => { cb2.simMods = cb2.simMods || []; const max = cb2.modo === 'comp' ? 10 : 8; if (cb2.simMods.includes(n) || cb2.simMods.length >= max) return; cb2.simMods.push(n); desenhaSimples(); };
  window.cbSimTira = i => { cb2.simMods.splice(i, 1); desenhaSimples(); };
  function cartaSim(n, oc) {
    if (cb2.modo === 'rj') { const p = plexus().find(x => x.n === n) || {}; return `<div class="m2" onclick="${oc}" title="${n}: ${(p.txt || '').replace(/"/g, '')}" style="height:auto;text-align:center"><img loading="lazy" src="${p.img}" style="height:92px;object-fit:contain" alt=""><small style="display:block;font-size:10px;color:#cfe">${n}</small></div>`; }
    return cartaHTML(n, oc);
  }
  function desenhaSimples() {
    const rj = cb2.modo === 'rj', it = rj ? { n: 'Railjack', img: 'img/menu/railjack_b.jpg' } : cb2.comp, max = rj ? 8 : 10, l = cb2.simMods = cb2.simMods || [];
    const sl = []; for (let i = 0; i < max; i++) sl.push(l[i] ? cartaSim(l[i], `cbSimTira(${i})`).replace('class="m2"', 'class="sl2"') : '<div class="sl2 vazio">espaço<br>livre</div>');
    const lista = (rj ? plexus().map(p => p.n) : modsComp()).filter(n => !l.includes(n) && (!cb2.busca || n.toLowerCase().includes(cb2.busca)));
    $q('#cb2').innerHTML = `<div class="up2"><div class="cartao hud st2" style="text-align:center"><h4>${rj ? 'Railjack' : it.t}</h4><img src="${it.img}" style="width:100%;max-height:170px;object-fit:${rj ? 'cover' : 'contain'}"><h3 style="color:#fff;margin:8px 0">${it.n}</h3>
        <div class="cap">MODS <span>${l.length}/${max}</span></div>${rj ? '' : `<div class="l">Vida<b>${it.hp ?? '—'}</b></div><div class="l">Escudo<b>${it.sh ?? '—'}</b></div><div class="l">Armadura<b>${it.ar ?? '—'}</b></div>`}
        <button class="b2" style="margin-top:8px" onclick="cbTipoEsc('${rj ? 'rj' : 'comp'}')">Trocar</button></div>
      <div class="cartao hud" style="padding:14px"><h4>${rj ? 'Plexus do Railjack' : 'Mods do companheiro'}</h4><div style="display:grid;grid-template-columns:repeat(${rj ? 8 : 5},minmax(0,104px));gap:10px">${sl.join('')}</div></div></div>
      <div style="display:flex;gap:10px;align-items:center;margin:4px 0 8px"><input placeholder="Buscar mod…" oninput="cb2.busca=this.value.toLowerCase();desenhaSimples()" value="${cb2.busca}" style="padding:9px;font-size:15px;background:rgba(0,0,0,.4);border:1px solid var(--line);color:#fff;width:260px"><small style="color:var(--dim)">${lista.length} mods · clique para colocar · passe o mouse para ver grande</small></div>
      <div class="bib2">${lista.map(n => cartaSim(n, `cbSimPoe('${aspas(n)}')`)).join('') || '<span style="color:var(--dim)">Nenhum mod.</span>'}</div>`;
  }
  /* abrir pelo menu → mostra os tipos; abrir por uma arma/Warframe → vai direto */
  const _abrirCriar12 = abrirCriar;
  abrirCriar = function (direto) { const r = _abrirCriar12.apply(this, arguments); if (direto === true) fechaTipos(); else cbMostraTipos(); return r; };
  window.abrirCriar = abrirCriar;
  window.criarWF = en => { fecharDet(); abrirCriar(true); cb2.wf = D.warframes.find(w => w.en === en) || cb2.wf; cb2.wfMods = []; cbModo('wf', true); };

  /* ================= WARFRAME: botão grande "OPÇÕES DE BUILD" ================= */
  const css4 = document.createElement('style');
  css4.textContent = `.btOpcoes{width:100%;font-size:17px!important;padding:15px!important;letter-spacing:.14em!important;margin-bottom:8px}
  .bts2 .btOpcoes{background:linear-gradient(180deg,#c9a14a,#5a4417)!important;border:1px solid #e2bd6e!important;color:#fff!important;text-align:center!important;box-shadow:0 0 16px rgba(226,189,110,.5)!important}
  #opcBuild{display:none;position:fixed!important;left:24px!important;bottom:150px;width:min(30vw,380px)!important;z-index:40;box-shadow:0 0 30px rgba(0,0,0,.8),0 0 20px rgba(226,189,110,.35)}#opcBuild.on{display:block}
  @media (orientation:portrait) and (max-width:820px){#opcBuild{left:10px!important;right:10px;width:auto!important;bottom:90px}}
  #opcBuild .lin{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 4px;border-bottom:1px solid rgba(95,212,255,.15);font-size:14px}`;
  document.head.appendChild(css4);
  const _wfOpc = abrirWF;
  abrirWF = function (nome) {
    const r = _wfOpc.apply(this, arguments); const w = D.warframes.find(x => x.en === nome), bts = $q('#arsenal .bts2');
    if (w && bts && !bts.querySelector('.btOpcoes')) {
      bts.insertAdjacentHTML('afterbegin', `<button class="btOuro btOpcoes" onclick="document.getElementById('opcBuild').classList.toggle('on')">⚒ OPÇÕES DE BUILD</button>
        <div class="cx" id="opcBuild"><div class="tit" style="display:flex;justify-content:space-between">Builds prontas<button class="b2" style="padding:2px 8px" onclick="document.getElementById('opcBuild').classList.remove('on')">✕</button></div>
        ${w.builds.map((b, i) => `<div class="lin"><span>#${i + 1} ${b.nome} · ${b.mods.length} mods</span><button class="b2" onclick="abrirModal(0)">Ver</button></div>`).join('')}
        <button class="btOuro" style="width:100%;margin-top:10px" onclick="criarWF('${aspas(w.en)}')">⚒ Criar a minha build</button></div>`);
    }
    return r;
  };
  window.abrirWF = abrirWF;

  /* ================= CARTÕES DO MENU: imagem ou VÍDEO escolhido no admin ================= */
  const chaveOp = op => { const oc = op.getAttribute('onclick') || ''; return op.dataset.cmp ? 'companheiros' : op.dataset.vt ? 'votacao' : oc.includes('abrirCriar') ? 'criar' : (oc.match(/ir\('(\w+)'\)/) || [])[1]; };
  window.CARTOES_PADRAO = {};
  document.querySelectorAll('#capa .opcoes .op').forEach(op => {
    const k = chaveOp(op), arte = op.querySelector('.arte'); if (!k) return;
    const atual = arte ? (arte.style.backgroundImage.match(/url\(["']?([^"')]+)/) || [])[1] : '';
    if (atual) window.CARTOES_PADRAO[k] = atual;
    const novo = (window.CARTOES || {})[k]; if (!novo || !arte) return;
    if (ehVideo(novo)) { arte.style.backgroundImage = 'none'; arte.innerHTML = `<video src="${novo}" data-auto="1" muted loop playsinline preload="none" style="width:100%;height:100%;object-fit:cover"></video>`; }
    else arte.style.backgroundImage = `url("${novo}")`;
  });

  /* ================= assinatura: quem criou ================= */
  console.log('%cBuilds Warframes · criado por Lucas · © 2026', 'color:#e2bd6e;font-weight:bold');
})();
