(() => {
  'use strict';

  const { fontes } = window.REFERENCIAS_DESTINO;

  Object.assign(fontes, {
    bagacoBotucatu: {
      titulo: 'Visentin e colaboradores, compostagem com bagaço de cana em Botucatu',
      data: '08/03/2020', local: 'Botucatu, SP',
      url: 'https://cea-unesp.org.br/holos/article/view/12372',
      escopo: 'O estudo acompanhou compostagem em escala comercial com bagaço de cana como fonte de carbono na mistura. Demonstra a rota e não precifica o recebimento do bagaço.'
    },
    tortaBrutaEmbrapa: {
      titulo: 'Embrapa, Reciclagem de vinhaça via compostagem em larga escala, Comunicado Técnico 218',
      data: 'Dezembro de 2018', local: 'Aracaju, SE',
      url: 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1104282/1/COT218.pdf',
      escopo: 'O ensaio em pátio usou torta de filtro fresca, bagaço de cana e vinhaça na compostagem. As quantidades de entrada e a qualidade dos materiais orientam a mistura. A publicação não informa tarifa de recebimento.'
    },
    tortaStab2025: {
      titulo: 'Dias Neto e Rossetto, STAB, custo das operações com composto de torta de filtro',
      data: 'Outubro a dezembro de 2025', local: 'Brasil, estudo de modelagem para canavial',
      url: 'https://online.fliphtml5.com/iaidr/zawd/#p=42',
      escopo: 'A figura 11 (p. 42) separa a distribuição em campo do frete que integra os cenários das figuras 9 e 10. Na aplicação localizada, combustível e lubrificantes, manutenção, operadores e depreciação somam R$ 195,36/ha. No plantio convencional de composto somam R$ 846,70/ha. O modelo publicado em 2025 adota combustível a R$ 4,74/L, sem mês de cotação especificado.'
    },
    tortaBalanco2025: {
      titulo: 'Dias Neto e Rossetto, massa aplicada e umidade do composto, pp. 36, 38 e 39',
      data: 'Outubro a dezembro de 2025', local: 'Brasil',
      url: 'https://online.fliphtml5.com/iaidr/zawd/#p=38',
      escopo: 'Com 1,50% de P₂O₅ na matéria seca e 40% de umidade, 1 t úmida contém 9 kg de P₂O₅. Para 180 kg/ha, o balanço da publicação equivale a 20 t úmidas/ha. As tabelas 6 e 7 (pp. 38 e 39, parte 2) confirmam 20.000 kg/ha nos dois sistemas. A notação Gg no texto da p. 36 diverge das tabelas.'
    },
    biomaxSerragem: {
      titulo: 'Biomax, custos de produção de briquetes de serragem seca',
      data: 'Consulta em 29/11/2026. Publicação sem data indicada.', local: 'São Leopoldo, RS',
      url: 'https://www.biomaxind.com.br/produtos/briquetadeiras/relatorios-de-viabilidade/',
      escopo: 'Simulação do fabricante. Na linha de 2 t/h a depreciação, a mão de obra, a manutenção e a energia somam R$ 104,62/t de briquete de serragem seca. A linha de 1,1 t/h chega a R$ 161,45/t. A fonte adota R$ 7.000 por funcionário e mês com encargos e R$ 1,10/kWh, sem informar o mês desses insumos. Matéria-prima e embalagem ficam fora das duas contas.'
    },
    rendimentoSerragem: {
      titulo: 'V Congresso Brasileiro em Gestão do Ciclo de Vida, balanço de massa da briquetagem',
      data: 'Setembro de 2016', local: 'Caso industrial da região de São Carlos, SP',
      url: 'https://backend.orbit.dtu.dk/ws/portalfiles/portal/127051190/anais_completo_impressao.pdf#page=25',
      escopo: 'No caso industrial, a etapa de prensagem converteu 0,20 kg de serragem seca e classificada em 0,20 kg de briquete. A serragem bruta úmida exigiu peneiramento e secagem, com outro balanço.'
    }
  });

  window.adicionarReferenciaAgro('bagaco-cana', {
    rotulo: 'Compostagem de bagaço em mistura · comparação com vegetais de MG',
    valor: 80, unidade: 't', fonte: 'montesClarosVegetal2026', evidencia: 'analogia',
    condicao: 'Bagaço excedente segregado, pesado na entrega a um pátio que cobre pela compostagem da massa recebida.',
    nota: 'R$ 80,00 por tonelada é o preço homologado para poda e capina em Montes Claros em 2026. O estudo de Botucatu verificou o uso do bagaço como estruturante. O frete do lote é calculado à parte.',
    fonteTecnica: 'bagacoBotucatu'
  }, 'Confirme se o pátio cobra pelo bagaço, que também pode ter valor como combustível. Umidade, impurezas e enfardamento alteram a logística e os serviços necessários.');

  window.adicionarReferenciaAgro('torta-filtro-cana', {
    rotulo: 'Compostagem em pátio de torta bruta em mistura · comparação com Campinas',
    valor: 293.57, unidade: 't', fonte: 'campinasUsina2026', evidencia: 'analogia', etapaTorta: 'bruta',
    condicao: 'Torta úmida segregada que um pátio aceite incorporar a uma mistura e cobrar pela massa de entrada.',
    nota: 'Campinas orçou R$ 293,57/t de entrada na usina de compostagem de frutas, legumes, verduras e materiais verdes (orçamento anual menos coleta externa, dividido pela massa prevista). A comparação estima o processamento da torta recebida, com frete calculado à parte. O pátio deve informar a massa faturada e eventual custo do estruturante adicional.',
    fonteTecnica: 'tortaBrutaEmbrapa',
    notaTecnica: 'A Embrapa documentou compostagem de torta de filtro em mistura de resíduos da usina. Campinas orçou outros materiais. A estimativa dispensa conversão entre massa de torta bruta e massa de composto pronto.'
  }, 'O cenário de entrada cobre a compostagem por analogia. Para distribuição em campo, use uma das alternativas agrícolas e informe a massa de composto pronto a aplicar. O rendimento precisa ser medido para somar as duas etapas.');

  const condicaoTorta = 'Composto de torta pronto para aplicação em canavial. A massa usada na conta corresponde ao material úmido já preparado para ir ao campo.';
  window.adicionarReferenciaAgro('torta-filtro-cana', {
    rotulo: 'Aplicação localizada de composto de torta de filtro · modelo agrícola de 2025',
    valor: 9.77, unidade: 't', fonte: 'tortaStab2025', evidencia: 'operacional', etapaTorta: 'pronta',
    condicao: condicaoTorta,
    nota: 'Distribuir o composto no sistema localizado foi estimado em R$ 195,36/ha. O balanço de massa equivale a 20 t úmidas/ha, resultando em R$ 9,77/t. A figura 11 isola a operação no campo. O simulador calcula o frete à parte.',
    fonteTecnica: 'tortaBalanco2025'
  }, null, false);

  window.adicionarReferenciaAgro('torta-filtro-cana', {
    rotulo: 'Plantio convencional de composto de torta de filtro · modelo agrícola de 2025',
    valor: 42.34, unidade: 't', fonte: 'tortaStab2025', evidencia: 'operacional', etapaTorta: 'pronta',
    condicao: condicaoTorta,
    nota: 'No sistema convencional modelado, o plantio de composto custa R$ 846,70/ha. Para 20 t úmidas/ha, são R$ 42,34/t. A estimativa considera somente a operação agrícola da figura 11. O frete é calculado separadamente.',
    fonteTecnica: 'tortaBalanco2025'
  }, null, false);

  window.adicionarReferenciaAgro('serragem-maravalha', {
    rotulo: 'Briquetagem de madeira limpa · serragem seca pronta para prensar',
    valor: 104.62, unidade: 't', fonte: 'biomaxSerragem', evidencia: 'operacional',
    condicao: 'Madeira maciça limpa, seca e classificada, com granulometria aceita diretamente pela prensa de 2 t/h.',
    nota: 'A Biomax estima R$ 104,62 por tonelada produzida. Para material já seco e classificado, adota-se 1 t de briquete por 1 t de entrada na prensa, conforme balanço industrial de São Carlos. O cálculo contempla a prensagem e usa frete separado.',
    fonteTecnica: 'rendimentoSerragem'
  }, 'Para maravalha, confirme se o tamanho exige moagem. Secagem, peneiramento, embalagem, margem do prestador e venda do briquete precisam de avaliação própria. Madeira com tinta, cola ou preservantes exige outra rota.');

  window.adicionarReferenciaAgro('serragem-maravalha', {
    rotulo: 'Briquetagem de madeira limpa · linha de 1,1 t/h para serragem seca',
    valor: 161.45, unidade: 't', fonte: 'biomaxSerragem', evidencia: 'operacional',
    condicao: 'Serragem seca e classificada, pronta para prensagem em linha de 1,1 t/h. Para maravalha, a granulometria precisa ser aceita no equipamento.',
    nota: 'Para a linha de menor capacidade, a Biomax estima R$ 161,45/t produzida. A conta adota 1 t de produto por tonelada já classificada na prensa. Frete, preparo anterior, embalagem e margem do prestador são adicionais.',
    fonteTecnica: 'rendimentoSerragem'
  }, null, false);

  window.adicionarReferenciaAgro('substrato-viveiro', {
    rotulo: 'Compostagem da fração orgânica do substrato · comparação com vegetais de MG',
    valor: 80, unidade: 't', fonte: 'montesClarosVegetal2026', evidencia: 'analogia',
    condicao: 'Fração orgânica compostável de substrato de fim de ciclo, separada de bandejas, plásticos e frações minerais, sem intercorrência fitossanitária.',
    nota: 'O serviço de compostagem de poda e capina foi homologado a R$ 80,00/t em Montes Claros em 2026. A simulação aplica esse valor por analogia à massa orgânica entregue. Calcule o frete do lote separadamente.',
    fonteTecnica: 'substratoDF'
  }, 'Confirme com o pátio a composição, a salinidade e os tratamentos utilizados. Separação de tubetes, manejo fitossanitário e destinação das frações minerais têm custos próprios.');

  fontes.farolLodo2017 = {
    titulo: 'UTFPR · Gasperini, estudo na unidade Farol, seções 4.1 e 4.2',
    data: 'Dados de 2016–2017, publicados em 2018', local: 'Concórdia, SC',
    url: 'https://riut.utfpr.edu.br/jspui/bitstream/1/22856/1/utilizacaocompostagemtratamentolodo.pdf#page=34',
    escopo: 'O estudo de campo registra o preço cobrado pela unidade para tratamento do lodo e identifica o material recebido como lodo de flotação centrifugado. O transporte de entrada não é discriminado.'
  };
  window.adicionarReferenciaAgro('lodo-efluentes-agroindustriais', {
    rotulo: 'Compostagem de lodo de flotação centrifugado · preço histórico da Farol (2016–2017)',
    valor: 80, unidade: 't', fonte: 'farolLodo2017', evidencia: 'direta', freteIndeterminado: true,
    condicao: 'O lodo de flotação da agroindústria já foi centrifugado. A massa informada corresponde ao lodo desaguado entregue à unidade.',
    nota: 'A Farol cobrava R$ 80,00/t pelo tratamento no período estudado. A referência histórica precisa de nova cotação de recebimento e transporte.'
  }, null, false);

  fontes.heraCinzas2021 = {
    titulo: 'Hera Ambiental · proposta 2054/2021, resíduo 3 e condições da disposição',
    data: '12/05/2021', local: 'São Francisco do Conde, BA',
    url: 'https://www.acessoinformacao.com.br/transparencia/arquivos/download/019d4f34-bed5-7ba3-9315-9041a2cad6ac-IMWJjU2JmUWqvMyz.pdf#page=42',
    escopo: 'A proposta à Retec estabelecia R$ 120,75/t para disposição de até 100 t de cinzas industriais secas, mediante laudo. A tabela acrescentava 45% aos sábados, domingos e feriados. O transporte seria contratado à parte e o apoio ao descarte tinha preço próprio.'
  };
  window.adicionarReferenciaAgro('cinzas-fornos-caldeiras', {
    rotulo: 'Disposição de cinzas industriais secas · proposta histórica da Hera (2021)',
    valor: 120.75, unidade: 't', fonte: 'heraCinzas2021', evidencia: 'direta', maximoLoteUnicoT: 100,
    condicao: 'O laudo enquadra as cinzas secas no grupo 3 da proposta (Classe II A à época). A entrega ocorre em dia útil, fora de feriado, e o lote representa toda a massa a destinar.',
    nota: 'A proposta histórica à Retec previa R$ 120,75/t para até 100 t. O documento consultado não informa o período de acumulação. A comparação usa um lote único, sem outras entregas. Frete e eventual apoio ao descarte são adicionais.'
  }, null, false);
})();
