(() => {
  'use strict';

  const editalFrisia = 'https://emfoco.frisia.coop.br/wp-content/uploads/2020/02/EDITAL-RES%C3%8DDUOS-AGR%C3%8DCOLAS-IMBAU.pdf';

  Object.assign(window.FichasDestinadores, {
    'impurezas-pre-limpeza': {
      conclusao: 'Para a fração vegetal segregada da pré-limpeza, a pesquisa encontrou venda a compradores e retirada para aproveitamento. O preço de recebimento por um pátio precisa ser confirmado. A estimativa de compostagem usa a comparação regional indicada no simulador.',
      fontes: [
        {
          titulo: 'Frísia, edital de retirada da unidade de Imbaú (PR), março de 2020, itens 2 a 6',
          url: editalFrisia,
          texto: 'O cooperado oferecia um valor de compra por kg e assumia coleta e destinação. O edital identifica 1.292,68 t de resíduos agrícolas geradas em 2019 e não divulga o lance vencedor.'
        },
        {
          titulo: 'Oliveira e colaboradores, terminal portuário de Santarém (PA), publicação de 2025, pp. 130 e 132–133',
          url: 'https://periodicos.ufes.br/bjpe/pt_BR/article/download/48715/34438',
          texto: 'O terminal registrou 30 viagens de pó e varrição de grãos em 2022. O intervalo informado para os resíduos do terminal foi de R$ 4.500 a R$ 5.400 por viagem, com transporte até Itaituba e compostagem juntos. O percurso era de cerca de 370 km. O estudo não discrimina o preço na entrada do pátio nem a capacidade por viagem.'
        }
      ]
    },
    'sabugos-milho': {
      conclusao: 'Há cooperativas que vendem sabugos junto com outras frações da limpeza e unidades que os utilizam como combustível. Para sabugo segregado entregue a um destinador, a tarifa por tonelada segue sob consulta. O cálculo do lote usa a comparação regional de compostagem.',
      fontes: [
        {
          titulo: 'Frísia em Foco, oferta da unidade de Imbaú (PR), março de 2020',
          url: 'https://emfoco.frisia.coop.br/wp-content/uploads/2020/03/FrisiaemFoco102020-Mobile.pdf',
          texto: 'A cooperativa identificou sabugos, palhas e casquinhas entre os resíduos da máquina de limpeza oferecidos conjuntamente para retirada. Não há preço separado para sabugo puro.'
        },
        {
          titulo: 'Frísia, condições de compra e retirada do lote, itens 2 a 6',
          url: editalFrisia,
          texto: 'O comprador precisava comprovar licença para o aproveitamento escolhido e assumir o custo de coletar e destinar todo o lote. Essa condição depende de acordo com o interessado.'
        },
        {
          titulo: 'Araújo e colaboradores, beneficiamento de sementes de milho, 2021, p. 947',
          url: 'https://periodicos.unicesumar.edu.br/index.php/rama/article/download/8143/6784/56882',
          texto: 'A unidade estudada usava 40% dos sabugos na fornalha e descartava o restante, sem publicar a cobrança do receptor. Os R$ 100/t registrados na pesquisa correspondiam à venda de espigas inteiras fora do padrão de sementes.'
        }
      ]
    },
    'casca-arroz': {
      conclusao: 'Engenhos documentaram recebimento sem cobrança, custo de retirada e venda de casca crua. Não foi identificada tarifa pública de compostagem específica para essa casca. Confirme com o receptor o preço de entrada e quem custeia o transporte.',
      fontes: [
        {
          titulo: 'FURG, oito engenhos de Santo Antônio da Patrulha (RS), 2016, tabela 6, p. 31',
          url: 'https://sistemas.furg.br/sistemas/sab/arquivos/conteudo_digital/000008415.pdf#page=32',
          texto: 'Seis engenhos informaram ausência de custo em arranjos que incluíam cama de aviário e uso próprio. Um declarou transporte interno e outro pagava R$ 10/t pela retirada. O último valor corresponde ao transporte.'
        },
        {
          titulo: 'Zangrandi, Silva e Marins, beneficiadora do Vale do Paraíba (SP), agosto de 2020',
          url: 'https://static.even3.com/anais/271241.pdf',
          texto: 'O gestor relatou venda da casca crua a R$ 100/t, com transporte contratado pelo comprador. O valor era receita da beneficiadora. A aplicação de recebimento gratuito ao lote exige confirmação do destinatário.'
        }
      ]
    }
  });
})();
