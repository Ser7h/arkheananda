(() => {
  'use strict';
  window.FichasDestinadores = Object.create(null);
  const el = id => document.getElementById(id);
  const dinheiro = valor => valor.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
  let ultimoId = '';
  function entregaEmSantos(kg, frequencia, lotesPorPeriodo) {
    const cotacao = 'Para empresas ou entregas acima de 50 kg no mês, consulte o operador de Santos (SP).';
    if (!Number.isFinite(kg) || kg <= 0) return 'Informe a massa do lote para comparar com uma entrega residencial avulsa. '+cotacao;
    if (kg > 50) return 'O lote ultrapassa 50 kg em uma única entrega. '+cotacao;
    if (frequencia === 'mensal' && Number.isSafeInteger(lotesPorPeriodo) && lotesPorPeriodo > 0) {
      if (kg > 50 / lotesPorPeriodo) return 'Os lotes informados ultrapassam 50 kg por mês. '+cotacao;
    } else if (frequencia !== 'lote') {
      return 'Confirme o total de quilos entregues em cada mês para comparar com a contribuição residencial avulsa. '+cotacao;
    }
    return 'Para entrega residencial avulsa em Santos (SP), se todas as entregas do mês somarem até 50 kg, '+kg.toLocaleString('pt-BR', {maximumFractionDigits:6})+' kg × R$ 4,00/kg = '+dinheiro(kg*4)+' por entrega. Empresas consultam o operador. A coleta é cobrada à parte.';
  }
  function atualizar(id, massaT, respostas, emPesquisa, frequencia, lotesPorPeriodo) {
    const ficha = emPesquisa && window.FichasDestinadores[id];
    el('pesquisa-operadores').hidden = !ficha;
    if (!ficha) { ultimoId = ''; return null; }
    if (id !== ultimoId) {
      const fontes = ficha.fontes.map(fonte => {
        const bloco = document.createElement('div');
        bloco.className = 'citacao';
        window.InterfacePesquisa.citacao(bloco, {titulo:fonte.titulo, url:fonte.url, escopo:fonte.texto});
        return bloco;
      });
      el('estudo-destinadores').open = false;
      el('conclusao-destinadores').textContent = ficha.conclusao;
      el('fontes-destinadores').replaceChildren(...fontes);
      ultimoId = id;
    }
    const santos = el('comparar-entrega-santos');
    santos.hidden = !ficha.entregaResidencialSantos;
    if (ficha.entregaResidencialSantos) {
      santos.textContent = entregaEmSantos(massaT * 1000, frequencia, lotesPorPeriodo);
    }
    const acai = id === 'carocos-frutas' && respostas['caroco-fruta'] === 'Açaí';
    el('comparar-coleta-acai').hidden = !acai;
    if (acai) {
      const equivalentes = massaT * 1000 / 60;
      el('coleta-macapa').textContent = Number.isFinite(massaT) && massaT > 0
        ? 'Macapá, levantamento de 2020. Para '+massaT.toLocaleString('pt-BR')+' t, a retirada equivale a '+dinheiro(equivalentes)+' a '+dinheiro(3*equivalentes)+', rateando R$ 1 a R$ 3 por 60 kg. O preço observado variava com a localização da batedeira.'
        : 'Macapá, levantamento de 2020. R$ 1 a R$ 3 por saca de 60 kg recolhida. Informe a massa do lote para calcular a faixa de retirada.';
      const bags = el('bags-acai').valueAsNumber;
      el('coleta-belem-bags').textContent = Number.isSafeInteger(bags) && bags > 0 && Number.isSafeInteger(bags*2500)
        ? 'Belém, estudo de 2021. '+bags.toLocaleString('pt-BR')+' × R$ 25,00/bag = '+dinheiro(bags*25)+' pela retirada. A fonte não informa a massa por bag.'
        : 'Belém, estudo de 2021. R$ 25,00 por bag recolhido. Use a contagem efetiva de bags para estimar essa retirada.';
    }
    return ficha;
  }
  window.Destinadores = Object.freeze({atualizar});
})();
