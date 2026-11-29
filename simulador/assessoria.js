/* Referência de honorários para um serviço opcional de assessoria por lote. */
(() => {
  'use strict';
  const destino = document.getElementById('bloco-adicionais');
  if (!destino) return;
  const tarifa = 200;
  const fonte = Object.freeze({
    titulo: 'AEAM-MT · Tabela orientativa, item 1',
    url: 'https://aeam-mt.org.br/wp-content/uploads/2025/03/2022-Tabela-Orientativa-para-valores-minimos-Servicos-de-Engenharia-Ambiental-e-Engenharia-Ambiental-e-Sanitaria.pdf',
    data: 'Gestão 2022–2024', local: 'Mato Grosso',
    escopo: 'Hora de assessoria ou execução de engenheiro ambiental. Referência de honorários profissionais para simulação.'
  });
  const ativar = document.createElement('label');
  ativar.className = 'linha-check todo';
  ativar.htmlFor = 'incluir-assessoria';
  const caixa = document.createElement('input');
  caixa.type = 'checkbox';
  caixa.id = ativar.htmlFor;
  ativar.append(caixa, 'Estimar também as horas de assessoria técnica do lote');
  const grupo = document.createElement('div');
  grupo.className = 'campos todo';
  grupo.hidden = true;
  const rotulo = document.createElement('label');
  rotulo.htmlFor = 'horas-assessoria';
  rotulo.textContent = 'Horas de assessoria a considerar por lote';
  const horas = document.createElement('input');
  horas.id = rotulo.htmlFor;
  horas.type = 'number';
  horas.min = '0';
  horas.step = 'any';
  horas.inputMode = 'decimal';
  horas.setAttribute('aria-describedby','ajuda-assessoria');
  rotulo.append(horas);
  const texto = document.createElement('p');
  texto.id = 'ajuda-assessoria'; texto.className = 'ajuda todo';
  const link = document.createElement('a');
  link.href = fonte.url; link.textContent = 'Tabela da AEAM-MT, gestão 2022–2024'; link.target = '_blank'; link.rel = 'noopener noreferrer';
  texto.append('A conta usa R$ 200,00 por hora. Informe o tempo que deseja simular para caracterização, consulta a destinos ou acompanhamento. Some somente horas fora das outras parcelas. A quantidade de horas e os honorários da ArkheAnanda dependem do escopo. ', link, '.');
  grupo.append(rotulo, texto);
  destino.after(ativar, grupo);
  function entrada() {
    return {incluirAssessoria:caixa.checked, horasAssessoria:horas.validity.badInput ? NaN : (horas.value === '' ? null : horas.valueAsNumber), tarifaHoraAssessoria:tarifa};
  }
  function descricao(e, r) {
    const h = Number.isFinite(e.horasAssessoria) && e.horasAssessoria > 0 ? e.horasAssessoria.toLocaleString('pt-BR')+' h' : 'Horas a informar';
    const total = Number.isFinite(r.assessoria) ? r.assessoria.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}) : 'a confirmar';
    return h+' × R$ 200,00/h = '+total+'. '+fonte.titulo+' ('+fonte.data+', '+fonte.local+'). '+fonte.url;
  }
  window.AssessoriaReferencia = Object.freeze({fonte,entrada,descricao,atualizar:()=>{grupo.hidden=!caixa.checked;}});
})();
