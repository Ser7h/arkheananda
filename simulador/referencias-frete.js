/* Referência pública de frete. A página pode abrir sem conexão.
   Tabela A da Portaria SUROC/ANTT 22, de 28/09/2026, eficaz a partir de 30/09/2026.
   Distância de ida carregada em km. Uma composição completa e um par origem/destino por viagem.
   O valor de saída é o referencial do lote inteiro, para uma única rubrica de frete. */
(function (raiz) {
  'use strict';

  const colunasEixos = [2, 3, 4, 5, 6, 7, 9];
  const eixos = Object.freeze([2, 3, 4, 5, 6, 7, 8, 9]);
  const fonte = Object.freeze({
    titulo: 'ANTT · Portaria SUROC nº 22/2026, Tabela A',
    url: 'https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=7804&cod_modulo=161&link=S&numeroAto=00000022&orgao=SUROC%2FANTT%2FMT&seqAto=000&tipo=POR&valorAno=2026',
    data: '2026-09-30',
    local: 'Brasil',
    escopo: 'Piso de referência da edição com vigência iniciada em 30/09/2026. Caminhão simples ou composição completa a diesel, em lotação convencional. Confira a tabela da data da contratação na calculadora da ANTT.'
  });
  const calculadoraOficial = 'https://calculadorafrete.antt.gov.br/';
  // Colunas, nesta ordem: 2, 3, 4, 5, 6, 7 e 9 eixos. CCD em R$/km. CC em R$/viagem.
  const tabelas = {
    solido: {
      label: 'Sólido solto a granel',
      ccd: [4.1056, 5.2555, 5.9476, 6.8548, 7.5641, 8.2316, 9.4318],
      cc: [460.59, 552.24, 597.00, 664.83, 680.01, 820.34, 908.91]
    },
    liquido: {
      label: 'Líquido a granel em tanque',
      ccd: [4.1796, 5.3511, 6.1019, 7.0226, 7.7372, 8.3700, 9.5909],
      cc: [471.98, 569.57, 621.52, 693.08, 709.72, 840.50, 934.76]
    },
    geral: {
      label: 'Carga geral em volumes identificados e contados',
      ccd: [4.0738, 5.2177, 5.9180, 6.8284, 7.5347, 8.2727, 9.4114],
      cc: [451.84, 541.86, 588.86, 657.56, 671.93, 831.66, 903.32]
    },
    temperatura: {
      label: 'Frigorificada ou aquecida para conservação',
      ccd: [4.8234, 6.1659, 7.0345, 8.0623, 8.8911, 9.8134, 11.1479],
      cc: [520.07, 623.27, 686.63, 757.98, 772.35, 982.76, 1067.06]
    },
    perigosaSolida: {
      label: 'Sólido a granel classificado como perigoso para transporte',
      ccd: [4.8756, 6.0354, 6.7644, 7.6715, 8.3808, 9.0666, 10.2747],
      cc: [608.79, 703.16, 753.03, 820.86, 836.04, 981.39, 1072.15]
    },
    perigosaLiquida: {
      label: 'Líquido a granel classificado como perigoso para transporte',
      ccd: [4.9621, 6.1436, 6.8986, 7.8193, 8.5339, 9.1849, 10.4138],
      cc: [632.58, 732.90, 789.96, 861.51, 878.16, 1013.95, 1110.41]
    },
    perigosaGeral: {
      label: 'Volumes identificados e classificados como perigosos para transporte',
      ccd: [4.4482, 5.6021, 6.3392, 7.2495, 7.9558, 8.7121, 9.8588],
      cc: [549.81, 642.55, 694.66, 763.36, 777.73, 942.48, 1016.33]
    },
    neogranel: {
      label: 'Lotes homogêneos de carga geral a neogranel',
      ccd: [3.6743, 5.2162, 5.9453, 6.8284, 7.5347, 8.2727, 9.4114],
      cc: [451.84, 541.44, 596.35, 657.56, 671.93, 831.66, 903.32]
    }
  };

  const seco = ['solido', 'geral'];
  const solidoComClassificacao = ['solido', 'geral', 'perigosaSolida', 'perigosaGeral'];
  const liquidoComClassificacao = ['liquido', 'geral', 'perigosaLiquida', 'perigosaGeral'];
  const perfis = {
    'sementes-soja-tratadas': ['geral', 'solido', 'perigosaGeral', 'perigosaSolida'],
    'graos-descarte': solidoComClassificacao,
    'impurezas-pre-limpeza': solidoComClassificacao,
    'sabugos-milho': seco,
    'casca-arroz': seco,
    'cascas-bagaco-citricos': seco,
    'bagaco-uva': seco,
    'carocos-frutas': seco,
    'hortifruti-descarte': ['geral', 'solido', 'temperatura'],
    'casca-palha-cafe': seco,
    'agua-processamento-cafe': liquidoComClassificacao,
    'bagaco-cana': seco,
    'torta-filtro-cana': seco,
    'vinhaca': liquidoComClassificacao,
    'serragem-maravalha': solidoComClassificacao,
    'podas-galhadas': ['solido', 'geral', 'neogranel'],
    'substrato-viveiro': solidoComClassificacao,
    'cinzas-fornos-caldeiras': solidoComClassificacao,
    'lodo-efluentes-agroindustriais': ['solido', 'liquido', 'geral', 'perigosaSolida', 'perigosaLiquida', 'perigosaGeral'],
    'liquido-origem-bovina': liquidoComClassificacao
  };

  function opcoes(material) {
    if (!Object.hasOwn(perfis, material)) return [];
    return perfis[material].map(id => ({ id, label: tabelas[id].label }));
  }

  function mercado(material) {
    if (['graos-descarte', 'impurezas-pre-limpeza', 'casca-arroz', 'sabugos-milho'].includes(material)) return [{
      titulo: 'Conab · fretes de grãos, outubro de 2026',
      texto: 'Em rotas de soja para Paranaguá, a Conab observou R$ 90/t desde Ponta Grossa (214 km) e R$ 225/t desde Campo Mourão (554 km). São cargas agrícolas comerciais. O frete do resíduo depende da carga útil e da rota própria.',
      url: 'https://www.gov.br/conab/pt-br/atuacao/logistica/boletim-logistico/boletim-logistico-novembro-2026.pdf/view'
    }];
    if (material === 'lodo-efluentes-agroindustriais') return [{
      titulo: 'DAE Bauru/SP · resultado de 30/01/2026',
      texto: 'R$ 236,50/t homologados para transporte local de lodo biológico desidratado, com fornecimento e manuseio de caçambas. Umidade, equipamento e distância condicionam a comparação com lodo industrial.',
      url: 'https://pncp.gov.br/app/editais/46139952000191/2025/233'
    }];
    if (material === 'vinhaca') return [{
      titulo: 'Alagoas · transporte de vinhaça na safra 2023/24',
      texto: 'Em área comercial com aplicação localizada, o estudo registra 111.120 m³ transportados em 2.778 viagens, a R$ 5,24/m³ em média. É o componente de transporte daquela safra. O valor depende do percurso e da lotação e não cobre tratamento.',
      url: 'https://www.stableste.org.br/wp-content/uploads/2024/07/VINHAALOCALIZADAEMREASCOMERCIAISDOESTADODEALAGOASPEDROLU.pdf#page=18'
    }];
    if (material === 'podas-galhadas') return [{
      titulo: 'Butiá/RS · serviço com guindaste e garra, novembro de 2026',
      texto: 'R$ 252/h homologados para recolher, carregar, transportar e descarregar galhos, folhas e aparas até Minas do Leão/RS. As 150 horas homologadas dependem de medição. O recebimento tem contrato próprio.',
      url: 'https://pncp.gov.br/app/editais/88117718000103/2026/321'
    }, {
      titulo: 'Maracanaú/CE · coleta manual e transporte, junho de 2025',
      texto: 'O município liquidou 1.529,15 t a R$ 274,50/t para poda e volumosos em veículo com carroceria. O item agrupa esses materiais e a coleta manual. A distância e o preço de transporte isolado ficam em aberto.',
      url: 'https://gerencial.speedgov.com.br/maracanau/portal_da_transparencia/despesas/prefeitura/liquidacao/218243'
    }];
    if (material === 'hortifruti-descarte') return [{
      titulo: 'CEASA/MS · coleta e transporte de orgânicos, outubro de 2022',
      texto: 'Em Campo Grande/MS, a adjudicação registrou R$ 492,279 por coleta de resíduos orgânicos da central, em item separado da destinação. A massa por coleta e a rota do seu lote precisam ser apuradas para comparar valores.',
      url: 'https://www.ceasa.ms.gov.br/006-2022-gerenciamento-de-residuos-solidos/'
    }];
    if (material === 'serragem-maravalha') return [{
      titulo: 'Cristalina/GO · frete histórico de cavaco de eucalipto',
      texto: 'A Embrapa registrou em setembro de 2018 custo de R$ 60/t de cavaco para 150 km, com carga média descrita de 30 t. O caso é de madeira picada para energia. Serragem e maravalha podem ocupar outro volume por tonelada.',
      url: 'https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1115421/1/LivroDoc3321675final.pdf#page=18'
    }];
    if (material === 'bagaco-cana') return [{
      titulo: 'ESALQ/USP · logística de bagaço para energia, estudo de 2003',
      texto: 'No cenário industrial pesquisado, o frete representou cerca de 70% do custo estimado do bagaço entregue, com distância média de 381 km no quadro 8. É uma composição histórica de custo. Uma tarifa atual requer o percurso e a carga útil locais.',
      url: 'https://esalqlog.esalq.usp.br/upload/kceditor/files/2015/08/Biomassa-Sober2004.pdf#page=12'
    }];
    return [];
  }

  function numero(valor) {
    if (typeof valor === 'number') return Number.isFinite(valor) ? valor : null;
    if (typeof valor !== 'string' || !/^\d+(?:[.,]\d+)?$/.test(valor.trim())) return null;
    const n = Number(valor.trim().replace(',', '.'));
    return Number.isFinite(n) ? n : null;
  }

  function decimal(valor, minimo = 0, maximo = 4) {
    return valor.toLocaleString('pt-BR', { minimumFractionDigits: minimo, maximumFractionDigits: maximo });
  }

  // Distâncias são decimais. A referência expressa em centavos usa arredondamento
  // para cima por viagem. A projeção repete o mesmo percurso e veículo.
  function centavosViagem(ida, volta, ccd, cc) {
    function fracao(v) {
      const [mantissa, expoente = '0'] = String(v).split('e');
      const [inteiro, casas = ''] = mantissa.split('.');
      const p = Number(expoente) - casas.length;
      return [BigInt(inteiro + casas) * (10n ** BigInt(Math.max(0, p))), 10n ** BigInt(Math.max(0, -p))];
    }
    const [i, baseI] = fracao(ida);
    const [v, baseV] = fracao(volta);
    const ccdQuatroCasas = BigInt(Math.round(ccd * 10000));
    const ccCentavos = BigInt(Math.round(cc * 100));
    const denominador = 10000n * baseI * baseV;
    const deslocamento = ccdQuatroCasas * (100n * i * baseV + 92n * v * baseI);
    const centavos = Number(ccCentavos + (deslocamento + denominador - 1n) / denominador);
    return Number.isSafeInteger(centavos) ? centavos : null;
  }

  const nota = 'Referência nacional por veículo, com carga e descarga padrão já consideradas. Pedágios aplicáveis, lucro, tributos e serviços adicionais específicos precisam de cotação. O enquadramento do lote e a tabela vigente devem ser confirmados pelo transportador.';

  function calcular(entrada = {}) {
    const p = entrada && typeof entrada === 'object' ? entrada : {};
    const pendencias = [];
    const resultado = { valor: null, porViagem: null, formula: '', nota, fonte, pendencias };
    const opcoesMaterial = opcoes(p.material);
    const tabela = opcoesMaterial.some(item => item.id === p.perfil) ? tabelas[p.perfil] : null;
    if (!opcoesMaterial.length) pendencias.push('Selecione um material cadastrado.');
    else if (!tabela) pendencias.push('Escolha a forma de transporte compatível com a carga e sua classificação.');
    const eixosDoVeiculo = numero(p.eixos);
    // Art. 5º, § 5º da Res. 5.867/2020, red. 6.076/2026: coluna imediatamente inferior.
    const eixosDaTabela = eixosDoVeiculo === 8 ? 7 : eixosDoVeiculo;
    const indice = colunasEixos.indexOf(eixosDaTabela);
    if (indice < 0) pendencias.push('Informe os eixos da composição efetiva. Para outra configuração, consulte a ANTT.');
    const ida = numero(p.distancia);
    if (!(ida > 0)) pendencias.push('Informe a distância da origem ao destino carregado, em km.');
    if (p.lotacao === false || p.altoDesempenho === true || p.somenteTracao === true || p.transporteProprio === true ||
        numero(p.origens) > 1 || numero(p.destinos) > 1) {
      pendencias.push('A composição ou o percurso informado requer cotação específica fora desta tabela de lotação convencional.');
    }
    const retorno = typeof p.retorno === 'string' ? p.retorno : p.retorno?.tipo;
    let volta = 0;
    if (retorno === 'obrigatorio') {
      volta = numero(p.retorno?.distancia);
      if (!(volta > 0)) pendencias.push('Informe a distância contratada do retorno vazio obrigatório, em km.');
    } else if (retorno !== 'naoAplicavel') {
      pendencias.push('Indique se a operação se enquadra no pagamento obrigatório de retorno vazio.');
    }
    let centavos = null;
    if (!pendencias.length) {
      const ccd = tabela.ccd[indice];
      const cc = tabela.cc[indice];
      centavos = centavosViagem(ida, volta, ccd, cc);
      resultado.formula = decimal(ida) + ' km × R$ ' + decimal(ccd, 4) + '/km + R$ ' + decimal(cc, 2, 2);
      if (eixosDoVeiculo === 8) resultado.nota = 'Para oito eixos, a ANTT indica a coluna imediatamente inferior, de sete eixos. ' + nota;
      if (volta > 0) resultado.formula += ' + 92% × R$ ' + decimal(ccd, 4) + '/km × ' + decimal(volta) + ' km de retorno';
      if (centavos === null) pendencias.push('Revise a distância. O valor por viagem excede a precisão do cálculo.');
      else resultado.porViagem = centavos / 100;
    }
    const viagens = numero(p.viagens);
    if (!Number.isSafeInteger(viagens) || viagens < 1) pendencias.push('Informe a quantidade inteira de viagens equivalentes no lote.');
    if (!pendencias.length) {
      const soma = centavos * viagens;
      if (Number.isSafeInteger(soma)) {
        resultado.valor = soma / 100;
        resultado.formula += ' ≈ R$ ' + decimal(resultado.porViagem, 2, 2) + ' por viagem. ' +
          decimal(viagens) + (viagens === 1 ? ' viagem = R$ ' : ' viagens = R$ ') + decimal(resultado.valor, 2, 2);
      } else pendencias.push('Revise o número de viagens. O valor do lote excede a precisão do cálculo.');
    }
    return resultado;
  }

  raiz.ReferenciaFrete = Object.freeze({ opcoes, calcular, eixos, fonte, calculadoraOficial, mercado });
})(typeof window !== 'undefined' ? window : globalThis);
