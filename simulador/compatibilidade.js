/* Condições que alteram a comparabilidade do preço de destino escolhido.
   O bloqueio abrange só a destinação: o frete e os demais serviços podem ser estimados. */
(function (raiz) {
  'use strict';
  function verificar(material, cenario, respostas = {}, lote = {}) {
    if (!cenario || !Number.isFinite(cenario.valor)) return '';
    const rota = cenario.rotulo.toLocaleLowerCase('pt-BR');
    const dado = id => respostas[id] || '';
    if (cenario.maximoLoteUnicoT) {
      if (lote.frequencia !== 'lote')
        return 'A proposta não especifica em que período se somam as entregas. Use esta comparação somente para um lote único que represente o total a destinar.';
      if (!Number.isFinite(lote.massaT) || lote.massaT <= 0)
        return 'Informe a massa total do lote em toneladas ou quilogramas, ou o volume com a densidade, para conferir a faixa de cobrança.';
      if (lote.massaT > cenario.maximoLoteUnicoT)
        return 'A massa informada supera a faixa de até '+cenario.maximoLoteUnicoT+' t desta comparação. Solicite cotação para o volume total.';
    }
    if (cenario.etapaTorta==='pronta' && dado('torta-etapa')==='Torta bruta na saída da usina')
      return 'O custo desta operação usa a massa de composto pronto. Para a massa de torta bruta, selecione a referência de compostagem na entrada do pátio.';
    if (cenario.etapaTorta==='bruta' && dado('torta-etapa')==='Composto de torta pronto para aplicação')
      return 'O cenário de recebimento e compostagem corresponde à torta bruta. Para composto pronto, selecione a operação de aplicação no canavial.';
    if (cenario.freteIncluso && material==='carocos-frutas' && dado('caroco-fruta')!=='Açaí')
      return 'O valor da retirada em Belém foi relatado para caroços de açaí. Identifique essa fruta na ficha ou escolha a referência para outros caroços.';
    if (cenario.revisaoAgro) {
      if (material==='graos-descarte' && (dado('graos-mistura')==='Há mistura conhecida' || dado('graos-motivo')==='Mofo ou odor alterado' || ['Há registro com produto e data','Houve aplicação, mas falta o registro completo'].includes(dado('graos-armazenagem'))))
        return 'A condição declarada pede avaliação de contaminação. A referência de recebimento de restos de alimentos não cobre esse lote.';
      if (material==='cascas-bagaco-citricos' && ['Junto com água de lavagem','Junto com outros resíduos da fábrica'].includes(dado('citrico-contato')))
        return 'O material declarado está misturado. Separe a fração de fruta ou consulte o preço para a corrente completa antes de usar esta referência.';
      if (material==='sabugos-milho' && ['Terra ou materiais de varrição','Outra mistura'].includes(dado('sabugo-mistura')))
        return 'A referência de vegetais limpos exige separar a terra, o material de varrição ou outra mistura antes de estimar a parcela de destinação.';
      if (material==='casca-palha-cafe' && /manual|distribui|aplicação/.test(rota) && !/compost/.test(rota) && (['Descascamento do fruto fresco','As duas frações são reunidas'].includes(dado('cafe-casca-etapa')) || dado('cafe-casca-condicao')==='Úmido ou com polpa aderida'))
        return 'A aplicação de palha de café seco tem produtividade própria. Escolha outra rota para casca fresca, polpa úmida ou mistura das duas frações.';
      if (material==='serragem-maravalha' && /prens|briquet/.test(rota) && dado('madeira-fracao')==='Mistura recolhida na aspiração ou varrição')
        return 'A prensa do cenário recebe madeira limpa e classificada. Para a mistura de aspiração ou varrição, identifique a composição e o custo de preparo antes de aplicar a referência.';
      if (material==='torta-filtro-cana' && ['É misturada com cinzas','Recebe outra mistura'].includes(dado('torta-mistura')))
        return 'A referência foi selecionada para torta de filtro separada. A composição e o custo de operação da mistura precisam ser avaliados pelo receptor.';
      if (material==='bagaco-cana' && ['É consumida na caldeira','Já é vendida ou comprometida com terceiros'].includes(dado('cana-bagaco-uso')))
        return 'A quantidade informada já tem destinação. Simule apenas o excedente disponível depois de atender à caldeira e aos contratos.';
    }
    switch (material) {
      case 'vinhaca': {
        const forma = dado('vinhaca-concentracao');
        if (!forma || forma === 'Ainda não sei') return 'Para usar esta referência de aplicação, indique na ficha se a vinhaça é in natura ou concentrada.';
        if (forma === 'Misturada com outros líquidos') return 'A aplicação de vinhaça pura não representa a mistura declarada. Considere um preço específico para a mistura.';
        if (rota.includes('concentrada') && forma !== 'Concentrada') return 'O preço escolhido é da aplicação de vinhaça concentrada. Selecione o cenário para vinhaça in natura ou use sua cotação.';
        if (/(in natura|natural|bruta)/.test(rota) && forma !== 'In natura') return 'O preço escolhido é da aplicação de vinhaça in natura. Selecione o cenário para concentrada ou use sua cotação.';
        break;
      }
      case 'liquido-origem-bovina':
        if (/(esgoto|efluente|estação|lavagem|ete\b)/.test(rota)) {
          if (dado('bovino-fracao') !== 'Água de lavagem de instalações ou equipamentos') return 'A referência de estação de tratamento abrange somente a hipótese de água de lavagem compatível. Identifique a fração. Sangue, plasma, hemácias e dejetos exigem outro preço.';
          if (['Atendimento veterinário ou laboratório','Outra atividade ou mais de uma origem'].includes(dado('bovino-origem'))) return 'O preço de efluente industrial não representa líquido veterinário ou de múltiplas origens. Consulte o receptor para esta corrente.';
        }
        break;
      case 'lodo-efluentes-agroindustriais':
        if (cenario.fonte==='farolLodo2017' && dado('lodo-correntes')!=='Somente águas do processo industrial')
          return 'O estudo da Farol descreve o tratamento de lodo de flotação agroindustrial. Identifique a origem industrial. Para contribuição sanitária ou mistura de outras origens, solicite cotação específica.';
        if (/(desagu|desidrat|compost|aterro)/.test(rota) && dado('lodo-forma')!=='Torta após desaguamento')
          return 'Esta referência considera lodo desaguado. Informe a forma de retirada. Para lodo líquido ou pastoso, apure o custo de desaguamento e o peso da torta antes de precificar a destinação.';
        break;
      case 'cinzas-fornos-caldeiras':
        if (cenario.fonte==='heraCinzas2021' && (!dado('cinza-combustivel') || dado('cinza-combustivel')==='Ainda não sei' || !dado('cinza-retencao') || dado('cinza-retencao')==='Ainda não sei'))
          return 'Informe o combustível e o ponto de recolhimento para identificar as cinzas caracterizadas no laudo.';
        if (/classe ii|não perigos|biomassa/i.test(rota+' '+(cenario.nota||'')) && !['Lenha ou cavaco','Bagaço, casca ou outra biomassa agrícola'].includes(dado('cinza-combustivel')))
          return 'Identifique o combustível antes de testar essa referência para cinzas de biomassa. Cinzas de combustível misto ou de outra origem exigem caracterização e preço do destinador.';
        break;
      case 'graos-descarte':
        if (dado('graos-mistura')==='Há mistura conhecida' && /compost/.test(rota))
          return 'A presença de sementes tratadas impede aplicar esta referência de compostagem de orgânicos comuns. Solicite a avaliação da mistura.';
        break;
      case 'impurezas-pre-limpeza':
        if (/compost/.test(rota) && (['Linha que também recebe sementes tratadas','Várias linhas reunidas'].includes(dado('limpeza-linha')) || dado('limpeza-fracao')==='Pó e terra'))
          return 'A origem ou a fração declarada exige avaliar o receptor e a massa vegetal separada antes de usar o preço de compostagem.';
        break;
      case 'agua-processamento-cafe':
        if ((dado('cafe-agua-etapa')==='Várias águas de processo reunidas' || dado('cafe-agua-solidos')==='O líquido segue com os sólidos') && /ete|efluente|esgoto|lavagem/.test(rota)) return 'O preço pesquisado se refere à entrega de efluente em estação. As correntes reunidas ou os sólidos declarados exigem avaliação da composição e eventual pré-tratamento.';
        break;
      case 'serragem-maravalha':
        if (/(compost|madeira limpa|biomassa)/.test(rota) && ['Madeira tratada, pintada ou envernizada','Painéis com resinas ou colas','Mais de uma dessas origens'].includes(dado('madeira-origem')))
          return 'O preço escolhido pressupõe madeira limpa. A origem declarada exige avaliação da composição e cotação para a madeira recebida.';
        break;
      case 'substrato-viveiro':
        if (/compost/.test(rota) && (dado('substrato-motivo')==='Descarte de mudas por problema sanitário' || dado('substrato-fracao')==='Ainda dentro de bandejas ou tubetes'))
          return 'O lote declarado requer segregação ou avaliação sanitária. Apure a fração compatível e o custo específico antes de aplicar o preço de orgânicos.';
        break;
      case 'podas-galhadas':
        if (dado('poda-origem')==='Retirada de plantas com suspeita de doença') return 'A tarifa de poda convencional depende de confirmar o destino fitossanitário desta retirada.';
        break;
      case 'hortifruti-descarte':
        if (/compost/.test(rota) && ['Bandejas, filmes ou etiquetas','Resíduos de varrição ou outros materiais'].includes(dado('hortifruti-embalagem')))
          return 'Esta referência pressupõe material orgânico segregado. Considere a massa efetivamente separada e o custo de embalagens ou outros rejeitos.';
        break;
      case 'torta-filtro-cana':
        if (/compost/.test(rota) && ['É misturada com cinzas','Recebe outra mistura'].includes(dado('torta-mistura')))
          return 'O preço do orgânico segregado exige nova avaliação para a mistura de torta, cinza ou outros resíduos.';
        break;
    }
    return '';
  }
  raiz.CompatibilidadePesquisa = Object.freeze({verificar});
})(typeof window !== 'undefined' ? window : globalThis);
