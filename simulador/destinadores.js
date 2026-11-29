(() => {
  'use strict';
  window.FichasDestinadores = Object.create(null);
  const el = id => document.getElementById(id);
  const dinheiro = valor => valor.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
  let ultimoId = '';
  function atualizar(id, massaT, respostas, emPesquisa) {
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
      const kg = massaT * 1000;
      santos.textContent = Number.isFinite(kg) && kg > 0 && kg <= 50
        ? 'Para uma entrega avulsa residencial em Santos (SP), se o total mensal for de até 50 kg, '+kg.toLocaleString('pt-BR')+' kg × R$ 4,00/kg = '+dinheiro(kg*4)+' na entrega. Empresas consultam o operador. A coleta é cobrada à parte.'
        : 'Santos (SP) divulga a contribuição por kg para entregas residenciais avulsas. Para empresas ou volumes mensais acima de 50 kg, o operador calcula o preço individualmente.';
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
