/* Builds Warframes — datas da janela "Sobre o site e Normas".
   Última atualização = data real em que os dados foram gerados (DADOS.gerado).
   Próxima revisão = próxima segunda-feira. */
(function () {
  const el = document.getElementById('normasDatas');
  if (!el) return;
  const hoje = new Date();
  const prox = new Date(hoje);
  prox.setDate(hoje.getDate() + (((8 - hoje.getDay()) % 7) || 7));
  const fmt = d => d.toLocaleDateString('pt-BR');
  const gerado = (window.DADOS && DADOS.gerado) ? String(DADOS.gerado).split(' ')[0] : '';
  el.textContent = (gerado ? 'Última atualização dos dados: ' + gerado + ' · ' : '') + 'Próxima revisão: segunda-feira, ' + fmt(prox);
})();
