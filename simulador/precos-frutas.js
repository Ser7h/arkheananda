(() => {
  'use strict';

  const { fontes } = window.REFERENCIAS_DESTINO;
  const adicionar = window.adicionarReferenciaAgro;

  Object.assign(fontes, {
    campinasUsina2026: {
      titulo: 'Campinas, Concorrência 021/2026, Usina Verde, Apêndice 2 e Termo de Referência, pp. 27 e 33–34',
      url: 'https://pncp.gov.br/app/editais/51885242000140/2026/838',
      data: 'Maio de 2026, edital publicado em 13/10/2026', local: 'Campinas, SP',
      escopo: 'Orçamento para 12 meses de operação da usina que recebe frutas, legumes, verduras e resíduos verdes. O Apêndice 2 separa a coleta externa de FLV no item 8.1. Os itens 1, 2 e 4 medem as mesmas 48.153,60 t na trituração, mistura e aeração.'
    },
    citrosUfscar: {
      titulo: 'Fischer, UFSCar, Economia circular aplicada à indústria citrícola',
      url: 'https://repositorio.ufscar.br/items/2a9d4af7-d3bb-4891-9a6f-68fe0ded8b88',
      data: '2025', local: 'São Paulo',
      escopo: 'Estudo exploratório da compostagem de resíduos cítricos. Os valores de seu modelo econômico se referem ao composto pronto utilizado como insumo agrícola.'
    },
    uvaValeVinhedos: {
      titulo: 'Carlini, Bulhões e Sant’Anna, Cadernos de Ciência & Tecnologia, v. 40, p. 6',
      url: 'https://apct.sede.embrapa.br/cct/pt_BR/article/download/27269/15273',
      data: '27/12/2023', local: 'Vale dos Vinhedos, RS',
      escopo: 'Nove entrevistas em empresas entre 2019 e 2020 documentam compostagem e doação de bagaço a terceiros. O levantamento descreve o destino e não informa tarifa de tratamento.'
    },
    acaiBelem2026: {
      titulo: 'O Liberal, entrevista com batedores de açaí sobre a coleta dos caroços',
      url: 'https://www.oliberal.com/belem/batedores-de-acai-de-belem-pedem-por-coleta-publica-dos-carocos-do-fruto-apos-nova-regulamentacao-1.1076768',
      data: '28/01/2026', local: 'Bairro do Guamá, Belém, PA',
      escopo: 'Um estabelecimento que gera cerca de 140 kg/dia relatou pagar R$ 2,50 a cada 14 kg pela retirada dos caroços em caminhão para descarte. A reportagem não identifica a unidade receptora nem discrimina o valor cobrado em cada etapa.'
    },
    cafeCocatrel: {
      titulo: 'Cocatrel, custo operacional de plantio de café, linha de distribuição, transporte e aplicação de adubo',
      url: 'https://cocatrel.com.br/pdf/custo-de-produ%C3%A7%C3%A3o-Abril-de-2025.pdf',
      data: '12/04/2025', local: 'Três Pontas, MG',
      escopo: 'A planilha da cooperativa estima R$ 110,00 por dia de trabalho manual na distribuição e aplicação de adubo no plantio de café.'
    },
    palhaCooxupe: {
      titulo: 'Cooxupé, Folha Rural 510, orientação sobre aplicação de palha de café',
      url: 'https://www.cooxupe.com.br/wp-content/uploads/2021/09/Folha-Rural_ed510-AGOSTO-2021_compressed.pdf',
      data: 'Agosto de 2021', local: 'Cooxupé, MG',
      escopo: 'Produtividade prática de aproximadamente 3 t de palha por trabalhador por dia na distribuição manual. O tipo de palha e a necessidade de compostagem prévia interferem na aptidão para aplicação.'
    }
  });

  const operacaoCampinas = {
    rotulo: 'Compostagem em usina de frutas e resíduos verdes · orçamento de Campinas',
    valor: 293.57, unidade: 't', fonte: 'campinasUsina2026', evidencia: 'analogia',
    nota: 'Custo médio de operação por tonelada prevista, obtido por (R$ 14.247.505,01 de orçamento anual − R$ 111.099,00 de coleta externa) ÷ 48.153,60 t = R$ 293,57/t. Inclui movimentação interna, tratamento, monitoramento e administração. O frete até a unidade é calculado à parte. O preço de recebimento precisa ser confirmado com o operador.'
  };

  adicionar('cascas-bagaco-citricos', {
    ...operacaoCampinas, fonteTecnica: 'citrosUfscar',
    condicao: 'Comparação para bagaço e cascas segregados que um pátio aceite incorporar à mistura. Informar acidez, umidade, escorrimento e presença de óleo cítrico.',
    notaTecnica: 'O estudo específico sobre citros avalia a rota. O valor do serviço vem do orçamento da usina de Campinas, com diferentes materiais vegetais.'
  }, 'A estimativa supõe recebimento para compostagem em mistura. Confirmar drenagem, material estruturante e eventuais adicionais. Venda da polpa ou do composto é operação distinta.');

  adicionar('bagaco-uva', {
    ...operacaoCampinas, fonteTecnica: 'uvaValeVinhedos',
    condicao: 'Comparação para bagaço de prensagem segregado aceito pelo pátio. Confirmar teor de umidade, proporção de engaços, período da vindima e eventual mistura com produtos de limpeza.',
    notaTecnica: 'A pesquisa do Vale dos Vinhedos documenta o uso do bagaço na compostagem. O orçamento de Campinas fornece o comparável monetário para a operação.'
  }, 'A tarifa para a vinícola depende do receptor e da safra. A doação descrita no Vale dos Vinhedos depende de acordo com o interessado e pode implicar despesas de retirada.');

  adicionar('carocos-frutas', {
    ...operacaoCampinas, fonteTecnica: 'bagacoCaroco',
    condicao: 'Aproximação para caroços segregados que o pátio aceite triturar e compostar. Confirmar a espécie, a dureza, a polpa aderida e a granulometria exigida.',
    notaTecnica: 'O ensaio da Embrapa no Amapá documenta compostagem com caroço de açaí em mistura. A ficha também permite comparar o preço integrado da coleta de açaí relatado em Belém.'
  }, 'Campinas orçou o tratamento de frutas e resíduos verdes em mistura. A moagem de caroços duros pode exigir serviço adicional. Para açaí há uma referência local de retirada e descarte em Belém.');

  adicionar('carocos-frutas', {
    rotulo: 'Açaí · retirada e descarte por caminhão em Belém',
    valor: 2500 / 14, unidade: 't', fonte: 'acaiBelem2026', evidencia: 'direta', freteIncluso: true,
    tarifaDerivada: 'R$ 2,50 por 14 kg',
    condicao: 'Referência exclusiva para caroço de açaí e operação local comparável à retirada de um pequeno batedor no Guamá.',
    nota: 'R$ 2,50 ÷ 14 kg × 1.000 kg/t = aproximadamente R$ 178,57/t. O relato reúne retirada e descarte em um único pagamento. A reportagem não identifica o destino, a tecnologia de tratamento ou o custo de cada etapa. A projeção para um lote maior pressupõe o mesmo preço por kg.'
  }, null, false);

  adicionar('casca-palha-cafe', {
    rotulo: 'Distribuição manual de palha apta no cafezal · custo de mão de obra',
    valor: 110 / 3, unidade: 't', fonte: 'cafeCocatrel', fonteTecnica: 'palhaCooxupe', evidencia: 'operacional',
    tarifaDerivada: 'R$ 110,00 por 3 t',
    condicao: 'Cenário de distribuição manual em cafezal, para material já apto à aplicação e área receptora definida.',
    nota: 'R$ 110,00 por dia de trabalho (Cocatrel, abril de 2025) ÷ 3 t por trabalhador por dia (Cooxupé, 2021) = aproximadamente R$ 36,67/t de mão de obra. Frete externo soma-se quando necessário. Compostagem prévia, análises, máquinas, supervisão e margem do prestador requerem orçamento próprio.',
    notaTecnica: 'A conta rateia a diária pelas toneladas distribuídas, sem arredondar para dias inteiros. Se o prestador cobrar diárias completas, confirme o mínimo faturável. A produtividade vem do boletim da Cooxupé e o valor da diária vem da Cocatrel.'
  }, 'O total deste cenário cobre o frete selecionado e a mão de obra da distribuição. Para palha que ainda requer tratamento, selecione um cenário de compostagem e consulte o pátio.');

  adicionar('casca-palha-cafe', {
    ...operacaoCampinas,
    rotulo: 'Compostagem de casca úmida com polpa · comparação com Campinas',
    fonteTecnica: 'palhaCooxupe',
    condicao: 'Comparação para casca com polpa do café descascado por via úmida que um pátio aceite incorporar à mistura de resíduos vegetais. Conferir umidade e aceitação de líquidos livres.',
    notaTecnica: 'A Cooxupé identifica a casca de cereja descascada e discute a necessidade de compostagem. A estimativa por tonelada vem do orçamento da Usina Verde para outras entradas vegetais.'
  }, null, false);
})();
