(() => {
  'use strict';

  const fontes = {
    sabugoPR: {
      titulo: 'Unioeste, Nutrient loss in composting of agroindustrial residues, materiais do ensaio',
      url: 'https://www.scielo.br/j/eagri/a/RfhRDZtdZMfnQYdh7r8BSCM/?format=html&lang=en',
      data: '2013', local: 'Cascavel, PR',
      escopo: 'Pesquisa experimental com sabugo e frações de limpeza de trigo em mistura agroindustrial. Documenta aplicabilidade técnica em condições específicas, sem preço de tratamento.'
    },
    cascaSerragem: {
      titulo: 'Caldeira e colaboradores, Maturidade de composto orgânico de resíduos do abatedouro de frangos',
      url: 'https://www.gvaa.com.br/revista/index.php/RVADS/article/view/1268',
      data: '2012-08-21', local: 'Brasil',
      escopo: 'Experimento com casca de arroz in natura e serragem de pinus como estruturantes. Demonstra uso em mistura, sem estabelecer uma tarifa de recebimento.'
    },
    bagacoCaroco: {
      titulo: 'Jacarandá e colaboradores, Compostagem de resíduos orgânicos disponíveis no Amapá',
      url: 'https://www.alice.cnptia.embrapa.br/handle/doc/1040050',
      data: '2015', local: 'Amapá',
      escopo: 'Ensaio com bagaço de cana e com caroço de açaí inteiro ou triturado em misturas. Permite comparar a rota em condições específicas, sem fixar preço.'
    },
    substratoDF: {
      titulo: 'UnB, levantamento de produtores de microverdes, destinação pós-uso, figura 10',
      url: 'https://bdm.unb.br/bitstream/10483/37253/1/2022_MarcosViniciusRosettiDeSousa_tcc.pdf',
      data: '2022', local: 'Pesquisa de produtores no Brasil',
      escopo: 'Registra compostagem de parte dos substratos usados por produtores consultados. A pertinência da rota depende da composição e das condições sanitárias do substrato do viveiro.'
    },
    persPR: {
      titulo: 'Paraná, Plano Estadual de Resíduos Sólidos, produto 4, seção 8.7',
      url: 'https://www.sedest.pr.gov.br/sites/default/arquivos_restritos/files/documento/2022-05/r4_rev00_situacao_residuos_solidos_final.pdf',
      data: 'Dezembro de 2017',
      local: 'Paraná',
      escopo: 'Consulta direta a empresas sobre destinação na agroindústria, pp. 336–337. Faixas nominais por rota. O relatório não individualiza materiais, tributos, frete, mínimos ou contratos.'
    },
    florianopolis: {
      titulo: 'Florianópolis, contrato 315/SMMA/2022, itens 3.2.1, 5.4, 5.9 a 5.11',
      url: 'https://rceprs.ufsc.br/wp-content/uploads/2025/02/2022031500_1661359301859-1.pdf',
      data: '2022-05-12',
      local: 'Florianópolis, SC',
      escopo: 'Lote 03, preço unitário contratual de tratamento de orgânicos alimentares. Há mínimo mensal e remuneração separada do responsável técnico. Folhas, palha e podas usadas como estruturantes ficam fora da pesagem remunerada.'
    },
    adasa: {
      titulo: 'ADASA, Resolução 60/2025, anexo único, serviço 6',
      url: 'https://www.sinj.df.gov.br/sinj/Norma/8793accf940740a4bfb4ac52997cfb58/Resolu_o_60_26_11_2025.html',
      data: '2025-11-26',
      local: 'Distrito Federal',
      escopo: 'O item 6 fixa o preço público por tonelada de podas e galhadas entregue para disposição final no Distrito Federal. O transporte até a unidade é separado.'
    },
    adasa2027: {
      titulo: 'ADASA, Resolução 73/2026, art. 2º e anexo único, serviço 6 (DODF de 27/11/2026, p. 45)',
      url: 'https://www.sinj.df.gov.br/sinj/BaixarArquivoDiario.aspx?id_file=9255d152-6d82-3fbb-9cf4-8cb444213719#page=45',
      data: '2026-11-19', local: 'Distrito Federal',
      escopo: 'Tabela em vigor a partir de 01/01/2027. O anexo prevê a discriminação de CBS e IBS na nota fiscal e sua soma ao preço tabelado.'
    },
    sementes: {
      titulo: 'Campos e Soares, 5º ConReSol, estudo de caso em indústria de sementes, tabela 4',
      url: 'https://www.ibeas.org.br/conresol/conresol2022/V-002.pdf',
      data: 'Outubro de 2021, publicado em 2022',
      local: 'Brasil, município da indústria não identificado no estudo',
      escopo: 'A tabela registra 1.000 kg de sementes tratadas enviados à incineração. O texto discute milho. A mesma contratada coletava e incinerava e o estudo não abre o frete.'
    },
    vinhedo: {
      titulo: 'ARES-PCJ, Resolução 284/2019 de Vinhedo, anexo II',
      url: 'https://www.arespcj.com.br/public/media/arquivos/1629897816-resolucao_n_284_2019_-_vinhedo.pdf',
      data: '2019-03-26',
      local: 'Vinhedo, SP',
      escopo: 'Preço público histórico para lançamento de esgotos industriais entregues pelo usuário em caminhão na ETE. Em 2026, o item de caminhão da Resolução 710 identifica apenas efluente doméstico. É necessária cotação atual para cada efluente industrial.'
    },
    abes: {
      titulo: 'Melo, Santos e Volschan Jr., 33º Congresso da ABES, trabalho 908, tabelas 26 e 41',
      url: 'https://abes-dn.org.br/anaiseletronicos/33cbesa/908_tema_ii.pdf',
      data: 'Base de 2023, publicada em 2025',
      local: 'Macaé e Cachoeiras de Macacu, RJ',
      escopo: 'Lodo sanitário depois do desaguamento. Aterro no arranjo em uso e compostagem em cenário com cotação. Transporte e desaguamento foram orçados à parte.'
    },
    vinhaça: {
      titulo: 'Valmir Barbosa, Grupo Virgolino de Oliveira, Uso da vinhaça em fertirrigação, quadro Valor de uso',
      url: 'https://www.stab.org.br/palestras_irrigacao_2018/valmir_barbosa.pdf',
      data: '2018-06-14',
      local: 'Caso apresentado à STAB em Ribeirão Preto, SP',
      escopo: 'Componentes do custo operacional no campo para vinhaça natural e concentrada. O quadro separa frete e aplicação. Não constitui preço de recebimento por terceiros.'
    }
  };

  function intervaloCompostagem(condicao, fonteTecnica) {
    return [60, 120].map((valor, i) => ({
      rotulo: (fonteTecnica ? 'Serviço de compostagem por analogia' : 'Compostagem agroindustrial') + ' · ' + (i === 0 ? 'extremo inferior' : 'extremo superior') + ' observado no PR',
      valor, unidade: 't', fonte: 'persPR', evidencia: 'analogia', freteIndeterminado: true,
      ...(fonteTecnica ? { fonteTecnica, condicao } : {}),
      nota: condicao + ' A unidade histórica é a tonelada destinada. Confirmar base de pesagem, serviços incluídos e transporte.'
    }));
  }

  function lavagemIndustrial(nota) {
    return [{
      rotulo: 'ETE industrial · entrega pelo usuário, referência histórica de Vinhedo',
      valor: 28.10, unidade: 'm3', fonte: 'vinhedo', evidencia: 'analogia', nota
    }];
  }

  const materiais = {
    'sementes-soja-tratadas': {
      cenarios: [{
        rotulo: 'Incineração de sementes tratadas de outra cultura · outubro de 2021',
        valor: 2.95, unidade: 'kg', fonte: 'sementes', evidencia: 'analogia', freteIndeterminado: true,
        nota: 'A tabela 4 dá R$ 2.950,00 para 1.000 kg. Confirmar se o preço cotado separa coleta e incineração, e se a instalação aceita a soja e os produtos declarados.'
      }],
      limite: 'Solicitar cotação específica do lote de soja, com os produtos aplicados, embalagem, massa e aceite da instalação. O caso de milho não estabelece preço para soja.'
    },
    'graos-descarte': {
      cenarios: intervaloCompostagem('Somente para grãos de origem conhecida, segregados e aceitos para compostagem remunerada.'),
      limite: 'Identificar o motivo da rejeição. Semente tratada misturada, substância química ou suspeita de micotoxinas exige consulta própria. Venda eventual do grão é outra operação.'
    },
    'impurezas-pre-limpeza': {
      cenarios: intervaloCompostagem('Cenário restrito à fração vegetal segregada que o operador aceite por massa.'),
      limite: 'Solicitar preço após informar terra, areia, metais e resíduos tratados. Confirmar segregação, triagem e custo do rejeito em separado.'
    },
    'sabugos-milho': {
      cenarios: intervaloCompostagem('A simulação pressupõe que o pátio aceita o sabugo segregado na granulometria informada e cobra pelo serviço de compostagem da massa entregue.', 'sabugoPR'),
      limite: 'A referência de rota não mede preço próprio de sabugo. Confirmar trituração e frete. Retirada gratuita, aquisição como biomassa ou entrada como estruturante exigem condições próprias.'
    },
    'casca-arroz': {
      cenarios: intervaloCompostagem('A simulação pressupõe casca crua e segregada e um pátio que aceita e cobra por sua incorporação em mistura. Casca carbonizada, cinza e uso energético ficam fora dessa hipótese.', 'cascaSerragem'),
      limite: 'Não há preço próprio de casca de arroz nesta base. Informar umidade e teor de finos. Se o destinatário obtém a casca como insumo, negociar preço e transporte dessa transação.'
    },
    'cascas-bagaco-citricos': {
      cenarios: intervaloCompostagem('Somente para fração vegetal segregada de processamento, se o pátio aceitar a carga úmida, seu teor de líquidos e a acidez.'),
      limite: 'Confirmar teor de líquidos, necessidade de material estruturante e base de cobrança. Receita eventual de polpa cítrica exige especificação e comprador.'
    },
    'bagaco-uva': {
      cenarios: intervaloCompostagem('Hipótese de compostagem paga do bagaço segregado; verificar safra, umidade e presença de produtos de limpeza.'),
      limite: 'A retirada por interessado pode ser negociada em outras condições. Separar frete, receita pelo material e tarifa de prestação do serviço.'
    },
    'carocos-frutas': {
      cenarios: intervaloCompostagem('A analogia tem apoio experimental para caroço de açaí. Para outras espécies, é preciso confirmar aptidão, granulometria e aceite para compostagem paga antes de aplicar o cenário.', 'bagacoCaroco'),
      limite: 'Identificar espécie, necessidade de trituração e cobrança efetiva pela massa de caroços. Recolhimento por saca de açaí e preço de biomassa não medem o custo de tratamento no destino.'
    },
    'hortifruti-descarte': {
      cenarios: [{
        rotulo: 'Compostagem de resíduos alimentares segregados · contrato municipal',
        valor: 156.81, unidade: 't', fonte: 'florianopolis', evidencia: 'analogia', freteIndeterminado: true,
        nota: 'Parcela variável de tratamento de restos de alimentos. O contrato não individualiza hortifrúti de seleção e não isola eventual coleta na parcela. A remuneração técnica fixa é separada.'
      }, ...intervaloCompostagem('Referência alternativa apenas para descarte vegetal segregado, aceito sem embalagens pela compostagem.')],
      limite: 'Medir a fração de embalagem e indicar drenagem, deterioração e calendário de entrega. As parcelas de contratos de épocas e localidades diferentes não se somam.'
    },
    'casca-palha-cafe': {
      cenarios: intervaloCompostagem('A hipótese requer contratação para tratar a fração orgânica do benefício e aceite expresso da forma seca ou úmida informada.'),
      limite: 'Conferir umidade, impurezas e uso atual. Quando a palha entra como estruturante ou como combustível, obter condições específicas desse negócio.'
    },
    'agua-processamento-cafe': {
      cenarios: lavagemIndustrial('Comparar exclusivamente se uma ETE aceitar o efluente de lavagem caracterizado e o recebimento por caminhão. Despolpamento, alto teor de sólidos ou adição de produtos químicos podem alterar inteiramente a cotação.'),
      limite: 'O histórico não menciona café. A estação precisa conhecer DQO, sólidos, vazão e composição para orçar o serviço. A tarifa doméstica e o custo de ensaio de bancada não representam essa cotação.'
    },
    'bagaco-cana': {
      cenarios: intervaloCompostagem('A simulação pressupõe bagaço segregado contratado para compostagem em mistura e pátio que recebe e cobra pela tonelada de entrada.', 'bagacoCaroco'),
      limite: 'Distinguir a hipótese de tratamento pago do bagaço comercializado ou consumido pela própria usina. Confirmar umidade e separar eventual preparação e transporte.'
    },
    'torta-filtro-cana': {
      cenarios: intervaloCompostagem('Hipótese para torta segregada aceita por pátio contratado; confirmar umidade, adições e massa efetivamente cobrada.'),
      limite: 'Indicar eventual mistura com cinzas e agentes de clarificação. Aplicação no campo, valor do material e tratamento por terceiros têm escopos diferentes.'
    },
    'vinhaca': {
      cenarios: [{
        rotulo: 'Aplicação em campo de vinhaça natural · custo operacional histórico',
        valor: 90 / 65, unidade: 'm3', fonte: 'vinhaça', evidencia: 'analogia',
        nota: 'Derivado de R$ 90,00/ha de aplicação divididos por 65 m³/ha no caso histórico. Frete à parte. Base aritmética do estudo, sem recomendação de dose, margem ou preço de recebimento.'
      }, {
        rotulo: 'Aplicação em campo de vinhaça concentrada · custo operacional histórico',
        valor: 6.25, unidade: 'm3', fonte: 'vinhaça', evidencia: 'analogia',
        nota: 'A linha de aplicação de vinhaça concentrada exclui o frete tratado na própria tabela. Representa a operação de campo no caso apresentado; concentração, transporte e margem comercial exigem apuração própria.'
      }],
      limite: 'Usar somente como comparação se a forma do líquido e a base volumétrica coincidirem e houver área apta e manejo definido. Recebimento por terceiro, biodigestão e mudança de concentração exigem cotação própria.'
    },
    'serragem-maravalha': {
      cenarios: intervaloCompostagem('Somente para madeira limpa, sem tratamentos, no tamanho de partícula aceito e sob hipótese de contratação paga de compostagem. A evidência experimental trata de serragem de pinus.', 'cascaSerragem'),
      limite: 'Excluir madeira pintada, preservada, reconstituída ou contaminada. Comprimento da maravalha, poeira, umidade e uso como insumo podem mudar a oferta. Madeira maciça e cavaco têm outros preços.'
    },
    'podas-galhadas': {
      cenarios: [{
        rotulo: 'Disposição de podas e galhadas · preço público do DF em 2026',
        valor: 34.69, unidade: 't', fonte: 'adasa', fonteTecnica: 'adasa2027', evidencia: 'direta',
        nota: 'Em 30/11/2026, o SLU do Distrito Federal cobra R$ 34,69/t pela disposição final de podas e galhadas na Unidade de Recebimento de Entulho. O frete até a unidade é à parte.',
        notaTecnica: 'Para entregas a partir de 01/01/2027, a Resolução 73/2026 fixa R$ 36,16/t pela disposição, com CBS e IBS acrescidos conforme a nota fiscal. O cálculo desta referência usa a tabela de 2026.'
      }],
      limite: 'Confirmar acesso ao serviço conforme o gerador, o município e a composição da carga. Declarar tocos, solo, madeira de outra origem e necessidade de trituração.'
    },
    'substrato-viveiro': {
      cenarios: intervaloCompostagem('A simulação pressupõe fração vegetal segregada após o ciclo, sem intercorrência fitossanitária e sem embalagens ou fração mineral incompatível, em pátio que confirme o serviço pago.', 'substratoDF'),
      limite: 'Descrever a formulação original, sais, tratamentos e motivo de descarte. A prática registrada em microverdes não valida outros substratos. Solo, perlita, lã mineral e incidentes fitossanitários exigem consulta própria.'
    },
    'cinzas-fornos-caldeiras': {
      cenarios: [150, 200].map((valor, i) => ({
        rotulo: 'Aterro industrial · ' + (i === 0 ? 'extremo inferior' : 'extremo superior') + ' histórico no PR',
        valor, unidade: 't', fonte: 'persPR', evidencia: 'analogia', freteIndeterminado: true,
        nota: 'O diagnóstico informa a rota então denominada aterro industrial Classe II. Usar apenas após o receptor confirmar enquadramento e aceite da cinza caracterizada. Não é preço de cinza como insumo.'
      })),
      limite: 'Identificar combustível, ponto de captura, composição e condição física. A faixa histórica não classifica cinzas nem atende automaticamente a cinzas perigosas ou a rotas de aproveitamento.'
    },
    'lodo-efluentes-agroindustriais': {
      cenarios: [{
        rotulo: 'Compostagem de lodo desaguado · cotação do estudo fluminense',
        valor: 104.50, unidade: 't', fonte: 'abes', evidencia: 'analogia',
        nota: 'Preço de destino informado para o cenário alternativo com lodo de esgoto sanitário. O estudo separa transporte. Lodo agroindustrial depende de aceitação e composição.'
      }, {
        rotulo: 'Aterro para lodo desaguado · arranjo em uso no estudo fluminense',
        valor: 260.00, unidade: 't', fonte: 'abes', evidencia: 'analogia',
        nota: 'Valor por tonelada do lodo de esgoto depois do desaguamento, com frete apartado. O estudo não trata toda tonelada de lodo líquido como uma tonelada de lodo desaguado.'
      }],
      limite: 'Informar origem, químicos e teor de sólidos no momento de entrega. Confirmar se o receptor precifica tonelada úmida recebida ou massa seca. Obter preços próprios de desaguamento e de caracterização.'
    },
    'liquido-origem-bovina': {
      cenarios: lavagemIndustrial('Comparação limitada a água de lavagem industrial segregada, caracterizada e aceita. Excluir sangue, frações de inspeção, dejetos de fazenda, conteúdo ruminal, efluente veterinário e misturas de origem incerta.'),
      limite: 'Identificar a etapa de origem antes de comparar valores. Para águas de lavagem, consultar carga orgânica, sólidos, gorduras, desinfetantes e bombeabilidade. Para outras origens, cotar pelo regime específico.'
    }
  };

  window.REFERENCIAS_DESTINO = { fontes, materiais };
})();
