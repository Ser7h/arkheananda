(() => {
  'use strict';

  const tera = {
    titulo: 'Tera Ambiental · compostagem de bagaços e cascas da indústria de alimentos',
    url: 'https://www.teraambiental.com.br/blog-da-tera-ambiental/os-parametros-de-avaliacao-para-o-recebimento-e-tratamento-de-residuos-na-compostagem',
    texto: 'A operadora de Jundiaí (SP) especifica que pode tratar bagaços e cascas de frutas do processamento de alimentos. Avalia composição, volume e umidade antes do recebimento. A página não publica o valor por tonelada.'
  };
  const santos = {
    titulo: 'Composta & Cultiva · entrega avulsa para compostagem em Santos (SP)',
    url: 'https://compostaecultiva.com.br/',
    texto: 'O operador solicita R$ 4,00/kg na entrega avulsa residencial de orgânicos para compostagem. O material aceito inclui cascas, sementes, caroços e bagaços de frutas. A coleta domiciliar tem cobrança separada. Empresas recebem orçamento próprio e volumes mensais acima de 50 kg têm avaliação individual.'
  };
  const ciclo = {
    titulo: 'Ciclo Limpo · materiais aceitos e plano para empresas',
    url: 'https://ciclolimpo.com/',
    texto: 'Na consulta de novembro de 2026, o plano empresarial com coleta semanal em bombonas de 30 L partia de R$ 129,90/mês. A lista aceita cascas, caroços e sementes de frutas. O preço depende do serviço contratado e a oferta não especifica uma massa mensal equivalente.'
  };

  Object.assign(window.FichasDestinadores, {
    'cascas-bagaco-citricos': {
      conclusao: 'Há operadores que compostam resíduos cítricos no Brasil. As fontes consultadas não discriminam o preço de recebimento de um lote industrial de 10 t de bagaço ou casca. A comparação de Campinas continua disponível para estimar o lote até a cotação do pátio.',
      entregaResidencialSantos: true,
      fontes: [santos, tera, {
        titulo: 'Ecocitrus · resíduos de laranja, bergamota e limão em Montenegro (RS)',
        url: 'https://ecocitrus.com.br/usina/',
        texto: 'A cooperativa informa que encaminha à sua usina os resíduos da própria fábrica de sucos e óleos essenciais. O retorno do composto aos cooperados e o custo para receber material de terceiros são operações distintas. A página não fixa tarifa para entregas externas.'
      }, {
        titulo: 'Univates · cobrança por tonelada entregue à usina Ecocitrus',
        url: 'https://www.univates.br/media/editora/ebooks/relacoes_com_o_mercado/PDF/parte5_ok.pdf#page=40',
        texto: 'Glauco Schultz (2008, p. 126) documentou que as agroindústrias pagavam à usina o custo de operação por tonelada de resíduo entregue. Entre as parceiras estava a Aripê Citrus–Biocitrus, produtora de sucos e óleos essenciais. O estudo não informa o valor unitário nem discrimina a composição das cargas dessa empresa.'
      }, ciclo]
    },
    'bagaco-uva': {
      conclusao: 'Há registros de doação de bagaço a destinatários brasileiros para compostagem. A documentação consultada não discrimina o preço cobrado por um pátio para receber 10 t de uma vinícola sem acordo prévio.',
      entregaResidencialSantos: true,
      fontes: [santos, {
        titulo: 'EPAMIG · recolhimento de bagaço de uva pela Conatus Ambiental',
        url: 'https://epamig.wordpress.com/2022/11/18/epamig-recebe-certificado-por-destinacao-correta-do-bagaco-da-uva/',
        texto: 'Em novembro de 2022, a vinícola da EPAMIG em Caldas (MG) registrou doações de duas safras. A Conatus fornecia os contêineres, retirava o bagaço branco ou tinto, fermentado ou não, e realizava o tratamento. O relato não discrimina cobrança de tratamento ou de transporte.'
      }, {
        titulo: 'Carlini e colaboradores · nove empresas de uvas e vinhos do Rio Grande do Sul',
        url: 'https://apct.sede.embrapa.br/cct/pt_BR/article/download/27269/15273#page=6',
        texto: 'O estudo de 2023 documenta uma empresa que doava bagaço para compostagem por terceiros e outra que o doava para adubo e alimentação animal. Os entrevistados não informaram um preço por tonelada. A eventual doação de outro lote requer acordo com o receptor e definição de quem paga a retirada.'
      }, tera]
    },
    'carocos-frutas': {
      conclusao: 'Para açaí, há cobranças pela retirada em Belém e Macapá e um contrato municipal por equipe/mês em Canaã dos Carajás. Para estimar 10 t de caroços segregados de outra fruta, informe a espécie e as condições de trituração e transporte.',
      entregaResidencialSantos: true,
      fontes: [santos, {
        titulo: 'Canaã dos Carajás (PA) · contrato 20250671, item 255556',
        url: 'https://arquivos.portaldecompraspublicas.com.br/v1/download/e366e388b225143e3f3e40497562d37a70f75725d5649678b4f78c52d7bfe35a#page=1',
        texto: 'A Prefeitura contratou a Transcidade por R$ 39.794,26 por equipe/mês para o serviço de caroços de açaí. Os 12 meses somam R$ 477.531,12, com vigência contratual de julho de 2025 a julho de 2026. O serviço incluía coleta, transporte, transbordo e destinação final. A quantidade contratada está em meses de serviço e não permite calcular o preço de um lote de 10 t.'
      }, {
        titulo: 'UFRA · coleta de caroços de açaí em Belém (PA), 2021',
        url: 'https://bdta.ufra.edu.br/jspui/handle/123456789/1990',
        texto: 'Cordeiro registrou R$ 25 por bag de ráfia cobrados do estabelecimento Açaí Du Pará. Os caroços seguiam para um depósito em Ananindeua e parte era revendida a uma cimenteira. O estudo não informa o peso individual por bag nem discrimina tarifa do destino final. O coletor já realizava a retirada no preço relatado.'
      }, {
        titulo: 'Univates · coleta de caroços de açaí e compra por olarias em Macapá (AP)',
        url: 'https://www.univates.br/revistas/index.php/estudoedebate/article/download/2915/1934/9918#page=7',
        texto: 'Em pesquisa de campo de 2020, publicada em 2022, metade dos dez batedores entrevistados pagava R$ 1 a R$ 3 pela coleta de uma saca de 60 kg (R$ 16,67 a R$ 50/t). As olarias compravam parte dos caroços dos caçambeiros e os queimavam nos fornos. Agricultores e artesãos retiravam pequenas quantidades gratuitamente. Os preços informados se referem à coleta local.'
      }, {
        titulo: 'SENAI · aproveitamento de caroços de pêssego pela Bioquim em Pelotas (RS)',
        url: 'https://noticias.portaldaindustria.com.br/noticias/sustentabilidade/parceria-com-senai-transforma-carocos-de-pessego-em-oleo-carvao-ativado-e-fungicida-natural/',
        texto: 'O SENAI descreve o uso industrial dos caroços. Os preços publicados correspondem ao óleo, ao carvão e ao extrato vendidos após o processamento. O valor cobrado para receber caroços das indústrias de conservas não é divulgado.'
      }, {
        titulo: 'EMPRAD · custo histórico do gerador de resíduos mistos de manga em São Paulo',
        url: 'https://sistema.emprad.org.br/2017/arquivos/72.pdf',
        texto: 'O estudo de 2017 atribuiu R$ 180 mil de descarte por safra a 5.000 t de casca, caroço e bagaço de manga. O rateio resulta em R$ 36/t da mistura. O documento não separa frete e tratamento nem identifica cobrança por tonelada de caroço isolado.'
      }, ciclo]
    }
  });
})();
