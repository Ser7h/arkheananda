(() => {
  'use strict';

  const { fontes, materiais } = window.REFERENCIAS_DESTINO;
  const adicionar = window.adicionarReferenciaAgro;

  Object.assign(fontes, {
    comcapAlimentos2024: {
      titulo: 'Florianópolis, Decreto 26.886/2024, anexo único, item 2.8',
      url: 'https://s3cache.dom.sc.gov.br/atos/2024/08/1723589270_dec._tabela_preos_pblicos_resduos_comcap.pdf',
      data: '2024-08-13', local: 'Florianópolis, SC',
      escopo: 'Preço público nominal de R$ 0,16/kg para recebimento, tratamento e destinação de restos de alimentos entregues ao Centro de Valorização de Resíduos. A tabela publicada em 2024 distingue recebimento de venda de subprodutos.'
    },
    montesClarosVegetal2026: {
      titulo: 'PNCP, Montes Claros, contrato P075/2026-01 com a Nusolo, item 1 e cláusulas 6.2.2 e 9.17',
      url: 'https://pncp.gov.br/app/contratos/22678874000135/2026/1324',
      data: 'Assinado em 13/04/2026, vigência até 12/04/2027', local: 'Montes Claros, MG',
      escopo: 'Item 1, p. 1: R$ 80/t para 10.000 t de resíduos vegetais de podas e capina destinados à compostagem. A prefeitura responde pela coleta e pelo transporte até o receptor (pp. 2 e 5). O preço inclui a destinação do rejeito do processo e a entrega do composto ao município.'
    },
    santaremGraos2025: {
      titulo: 'Oliveira e colaboradores, resíduos da movimentação de grãos no porto de Santarém, pp. 121 e 130',
      url: 'https://periodicos.ufes.br/bjpe/pt_BR/article/download/48715/34438',
      data: 'Publicado em 2025, operação de 2022', local: 'Santarém e Itaituba, PA',
      escopo: 'Pó e varredura de grãos responderam por 30 das 45 viagens. Os R$ 219 mil correspondem ao conjunto de serviços sobre os três resíduos do porto, inclusive transporte, cinza e poda.'
    },
    engenhosCascaRS: {
      titulo: 'Campos, FURG, levantamento em oito engenhos de arroz, tabela 6, p. 31',
      url: 'https://sistemas.furg.br/sistemas/sab/arquivos/conteudo_digital/000008415.pdf',
      data: '2016', local: 'Santo Antônio da Patrulha, RS',
      escopo: 'Seis de oito engenhos informaram custo zero para o destino da casca, com aproveitamento próprio ou por terceiros. Um engenho relatou custo de transporte interno e outro R$ 10/t pela retirada. São condições locais históricas.'
    }
  });

  adicionar('graos-descarte', {
    rotulo: 'Recebimento de orgânico alimentar segregado',
    valor: 160, unidade: 't', fonte: 'comcapAlimentos2024', evidencia: 'analogia',
    nota: 'R$ 0,16/kg × 1.000 kg/t = R$ 160/t. O preço documental de 2024 remunera o recebimento de restos de alimentos. A comparação pressupõe grãos de uso alimentar recusados por classificação e um receptor que os aceite. O frete até a unidade entra à parte.',
    condicao: 'Grãos segregados, com origem e motivo de descarte identificáveis. Confirmar se a unidade aceita o lote e qual o preço atual.'
  }, 'Grãos com suspeita de micotoxinas, produto químico ou mistura com sementes tratadas exigem avaliação e preço próprios. A destinação de um lote agrícola depende do aceite local.');

  adicionar('impurezas-pre-limpeza', {
    rotulo: 'Compostagem da fração vegetal de pré-limpeza',
    valor: 80, unidade: 't', fonte: 'montesClarosVegetal2026', evidencia: 'analogia',
    nota: 'A referência é o recebimento de material vegetal para compostagem. Aplicar à massa de palha, casquinhas e fragmentos vegetais segregados que o pátio aceite. Se houver terra, pedras ou metal, levantar a massa do rejeito e o custo de sua triagem e destinação.',
    condicao: 'A estimativa pressupõe fração vegetal segregada, sem resíduos tratados, entregue ao pátio. O frete é calculado separadamente.',
    fonteTecnica: 'santaremGraos2025',
    notaTecnica: 'O porto documentou pó e varredura na movimentação de grãos. Os R$ 219 mil são o gasto conjunto de transporte e destinação de três resíduos em 2022. O total do porto não é usado na conta deste lote.'
  }, 'A tarifa municipal de compostagem vegetal serve de comparação. O preço de triagem da mistura e a destinação da fração mineral dependem do operador.');

  adicionar('sabugos-milho', {
    rotulo: 'Compostagem de sabugos como fração vegetal',
    valor: 80, unidade: 't', fonte: 'montesClarosVegetal2026', evidencia: 'analogia',
    nota: 'O preço por tonelada foi homologado para resíduos vegetais urbanos. Para o sabugo, a hipótese é um pátio que cobra pela massa entregue e aceita sua granulometria. Verificar se haverá trituração prévia. O frete até o pátio entra à parte.',
    condicao: 'Sabugos segregados e aceitos no tamanho informado. Orçar trituração caso exigida.',
    fonteTecnica: 'sabugoPR',
    notaTecnica: 'A pesquisa da Unioeste documenta a compostagem de sabugo em mistura agroindustrial. A cobrança de R$ 80/t vem da contratação de serviço vegetal em Montes Claros.'
  }, 'O preço de compra do sabugo como biomassa e eventual retirada por terceiros dependem de negociação específica.');

  adicionar('casca-arroz', {
    rotulo: 'Compostagem com casca de arroz como estruturante',
    valor: 80, unidade: 't', fonte: 'montesClarosVegetal2026', evidencia: 'analogia',
    nota: 'Cenário de recebimento remunerado da casca crua em pátio de compostagem. O contrato comparável precificou vegetais de poda e capina. Confirmar que o operador cobra pela massa de casca estruturante e aceita sua umidade e teor de finos.',
    condicao: 'Casca crua segregada, com aceitação de entrada na mistura. A estimativa inclui o frete em linha separada.',
    fonteTecnica: 'cascaSerragem',
    notaTecnica: 'O ensaio brasileiro empregou casca de arroz crua e serragem como estruturantes. A tarifa usada na estimativa vem da contratação pública de compostagem vegetal.'
  }, 'A casca crua, a casca carbonizada e a cinza têm destinos distintos. Um arranjo sem cobrança pelo recebimento depende de confirmação expressa do destinatário.');

  materiais['casca-arroz'].cenarios.push({
    rotulo: 'Reaproveitamento de casca crua com recebimento gratuito confirmado',
    valor: 0, unidade: 't', fonte: 'engenhosCascaRS', evidencia: 'direta', exigeAceiteIdentificado: true,
    nota: 'Use este cenário somente após o destinatário confirmar a aceitação gratuita da casca crua e segregada como cama aviária. Mantenha o custo da retirada conforme a responsabilidade pelo transporte definida com o destinatário.',
    condicao: 'Destinatário identificado e aceite gratuito já confirmado. O levantamento regional de 2016 não assegura essa condição para outras unidades.'
  });
})();
