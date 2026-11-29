window.CATALOGO_RESIDUOS = [
  {
    id: "sementes-soja-tratadas",
    nome: "Sementes de soja tratadas",
    grupo: "Sementes e grãos",
    origem: "Sobras de lotes já tratados em sementeiras, cooperativas ou fazendas.",
    unidades: ["t", "kg"],
    perguntas: [
      {
        id: "soja-tratamento",
        label: "Quais produtos foram aplicados às sementes?",
        opcoes: ["Fungicida e inseticida", "Somente fungicida", "Somente inseticida", "Outro tratamento ou mistura", "Ainda não sei"],
        impacto: "Os produtos aplicados orientam quais unidades consultar e quais análises incluir na cotação.",
        efeitos: {
          "Fungicida e inseticida": "Apresente ambos os produtos ao receptor; o aceite deve contemplar a combinação usada.",
          "Somente fungicida": "A consulta deve identificar o fungicida e os aditivos do lote apontados no registro.",
          "Somente inseticida": "O receptor avaliará o inseticida identificado e as condições de manejo desse lote.",
          "Outro tratamento ou mistura": "A composição da mistura pode exigir análise complementar antes de definir o serviço.",
          "Ainda não sei": "A recuperação do histórico na sementeira antecede a escolha do receptor."
        },
        requerConsulta: []
      },
      {
        id: "soja-lotes",
        label: "Como os lotes estão identificados?",
        opcoes: ["Um lote com identificação", "Vários lotes separados e identificados", "Lotes misturados ou sem identificação", "Ainda não sei"],
        impacto: "O número de tratamentos distintos afeta a amostragem, as cargas e os aceites por lote.",
        efeitos: {
          "Um lote com identificação": "Uma identificação permite confrontar o lote com o registro de tratamento.",
          "Vários lotes separados e identificados": "Lotes separados permitem consultar aceites e custos diferentes por tratamento.",
          "Lotes misturados ou sem identificação": "A mistura pode exigir caracterização conjunta e reduzir as unidades que conseguem recebê-la.",
          "Ainda não sei": "A cotação precisa prever a conferência de etiquetas e a separação que ainda for possível."
        },
        requerConsulta: ["Lotes misturados ou sem identificação"]
      },
      {
        id: "soja-embalagem",
        label: "Como estão as embalagens das sementes que sairão do estoque?",
        opcoes: ["Sacarias ou big bags íntegros", "Há volumes rompidos ou semente derramada", "Sementes a granel em recipiente próprio", "Ainda não sei"],
        impacto: "Embalagens íntegras e material solto exigem formas distintas de contenção, retirada e conferência de massa.",
        efeitos: {
          "Sacarias ou big bags íntegros": "O receptor pode avaliar a retirada nos volumes identificados e combinar a destinação das embalagens.",
          "Há volumes rompidos ou semente derramada": "Prever avaliação do acondicionamento e da parcela solta antes de definir a coleta.",
          "Sementes a granel em recipiente próprio": "Conferir como conter e identificar a carga na transferência entre recipientes.",
          "Ainda não sei": "Uma conferência visual dos volumes disponíveis ajuda a definir o escopo da coleta."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Fotos dos rótulos e dos números de lote", "Registro dos produtos aplicados e das doses, se disponível"],
    servicos: ["Consulta de recebimento", "Comparação de rotas e frete"],
    observacao: "Se os tratamentos variam entre lotes, informe a quantidade de cada um para consultar a unidade receptora.",
    destinacao: {
      avaliar: "Consultar uma unidade habilitada para destinar os lotes tratados. Uma rota térmica exige aceite específico para essa composição.",
      confirmar: "Confrontar rótulo, registro de tratamento, restrições da unidade e comprovação da operação que será feita.",
      custo: "A identificação dos aditivos, a separação de lotes e a caracterização solicitada pelo receptor podem mudar o custo de destinação."
    },
    dadoTecnico: {
      label: "Quais produtos constam no rótulo ou registro do lote?",
      exemplo: "Nome comercial ou ingrediente ativo de cada produto e número do lote, se disponíveis.",
      impacto: "Ajuda o receptor a verificar se pode aceitar o tratamento declarado e se precisa de análise complementar."
    },
    cotacaoEspecifica: true
  },
  {
    id: "graos-descarte",
    nome: "Grãos descartados na classificação",
    grupo: "Sementes e grãos",
    origem: "Lotes de grãos retirados da comercialização após classificação ou armazenagem.",
    unidades: ["t", "kg"],
    perguntas: [
      {
        id: "graos-motivo",
        label: "Qual foi o principal motivo do descarte?",
        opcoes: ["Umidade ou aquecimento", "Mofo ou odor alterado", "Avarias ou grãos quebrados", "Outro motivo", "Ainda não sei"],
        impacto: "A causa do descarte determina se cabe cotar triagem, análise de contaminantes ou tratamento.",
        efeitos: {
          "Umidade ou aquecimento": "A água no lote pode exigir retirada mais rápida ou avaliação de secagem.",
          "Mofo ou odor alterado": "O histórico de mofo pode exigir análise de micotoxinas e destino específico.",
          "Avarias ou grãos quebrados": "Separar as avarias pode revelar uma fração aproveitável e reduzir o volume a tratar.",
          "Outro motivo": "O motivo precisa ser identificado para escolher os receptores da consulta.",
          "Ainda não sei": "A ficha de classificação ou recusa ajuda a delimitar os serviços a cotar."
        },
        requerConsulta: ["Mofo ou odor alterado"]
      },
      {
        id: "graos-mistura",
        label: "Há sementes tratadas misturadas aos grãos?",
        opcoes: ["Há mistura conhecida", "O lote permaneceu separado de sementes tratadas", "Ainda não sei"],
        impacto: "Contato com semente tratada muda os receptores elegíveis e pode exigir uma cotação separada.",
        efeitos: {
          "Há mistura conhecida": "Consultar o lote misto com o histórico químico; retirar da avaliação o uso em alimento ou ração.",
          "O lote permaneceu separado de sementes tratadas": "O receptor pode avaliar os grãos a partir do motivo de descarte e da classificação da carga.",
          "Ainda não sei": "Até esclarecer a segregação, permanece pendente a consulta a destinos que exigem grão sem tratamento."
        },
        requerConsulta: ["Há mistura conhecida", "Ainda não sei"]
      },
      {
        id: "graos-armazenagem",
        label: "Há registro de fumigação ou de outro tratamento após a colheita?",
        opcoes: ["Há registro com produto e data", "Houve aplicação, mas falta o registro completo", "O armazém informa que não houve aplicação", "Ainda não sei"],
        impacto: "O histórico de aplicação muda os documentos e os controles que o recebedor pode exigir.",
        efeitos: {
          "Há registro com produto e data": "O receptor pode conferir o tratamento e suas condições de recebimento para a carga.",
          "Houve aplicação, mas falta o registro completo": "A identificação do produto e da data deve ser esclarecida para obter aceite específico.",
          "O armazém informa que não houve aplicação": "Registrar essa informação junto ao motivo de descarte permite consultar a carga como declarada.",
          "Ainda não sei": "O histórico do silo ou do armazém pode esclarecer se a avaliação química será necessária."
        },
        requerConsulta: ["Houve aplicação, mas falta o registro completo"]
      }
    ],
    documentos: ["Ficha de classificação ou anotação do motivo do descarte", "Fotos do lote e do local de armazenagem"],
    servicos: ["Consulta de recebimento", "Comparação de rotas e frete"],
    observacao: "Informe a cultura e qualquer suspeita de contaminação. Para uma sobra de sementes de soja já tratadas, escolha a opção específica.",
    destinacao: {
      avaliar: "Separar grãos quebrados de lotes deteriorados ou com histórico químico. Consultar uma unidade de aproveitamento ou tratamento compatível com a causa do descarte.",
      confirmar: "Identificar a cultura, a causa da recusa e eventual contato com defensivos. Uso alimentar ou em ração exige avaliação própria.",
      custo: "A fração aproveitável, os laudos pedidos e a destinação das partes recusadas alteram o custo por tonelada recebida."
    },
    dadoTecnico: {
      label: "Qual é o resultado da classificação ou da análise disponível?",
      exemplo: "Ex.: milho com 12% de grãos avariados em massa, ou nome, resultado e unidade do contaminante analisado.",
      impacto: "Permite comparar a especificação do comprador ou receptor com a condição efetiva do lote."
    },
    cotacaoEspecifica: false
  },
  {
    id: "impurezas-pre-limpeza",
    nome: "Resíduos da pré-limpeza de grãos",
    grupo: "Sementes e grãos",
    origem: "Material separado nas peneiras e na aspiração de armazéns e unidades de beneficiamento.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "limpeza-fracao",
        label: "O que predomina no material separado?",
        opcoes: ["Palha e cascas", "Quirera e grãos quebrados", "Pó e terra", "Mistura dessas frações", "Ainda não sei"],
        impacto: "A proporção de material mineral modifica o peso aproveitável e o custo da triagem.",
        efeitos: {
          "Palha e cascas": "Conferir a presença de pó mineral antes de cotar o uso da fração vegetal.",
          "Quirera e grãos quebrados": "A fração de grão pode ter especificação própria; a causa do descarte precisa ser conhecida.",
          "Pó e terra": "O orçamento pode envolver separar e destinar a fração mineral e conter o pó.",
          "Mistura dessas frações": "Levar em conta o custo de separar as frações e pesar o rejeito.",
          "Ainda não sei": "Uma amostra da saída da peneira ajuda a delimitar a parcela recuperável."
        },
        requerConsulta: []
      },
      {
        id: "limpeza-linha",
        label: "De qual linha de limpeza ele vem?",
        opcoes: ["Linha exclusiva de grãos", "Linha que também recebe sementes tratadas", "Várias linhas reunidas", "Ainda não sei"],
        impacto: "A rastreabilidade da linha indica se o receptor pode aceitar uma fração vegetal ou se deve verificar resíduos químicos.",
        efeitos: {
          "Linha exclusiva de grãos": "O histórico da linha ajuda o receptor a avaliar a fração como resíduo de beneficiamento de grãos.",
          "Linha que também recebe sementes tratadas": "O possível contato com semente tratada pede cotação específica com histórico da linha.",
          "Várias linhas reunidas": "Identificar contribuições de linhas distintas antes de estimar o custo de uma carga única.",
          "Ainda não sei": "Esclarecer quais produtos passaram pela linha antes de considerar usos sensíveis."
        },
        requerConsulta: ["Linha que também recebe sementes tratadas", "Várias linhas reunidas"]
      }
    ],
    documentos: ["Fotos das frações retiradas", "Descrição da linha e das culturas processadas"],
    servicos: ["Inventário de resíduos", "Consulta de recebimento"],
    observacao: "Uma foto de cada fração ajuda a distinguir a biomassa do pó mineral, principalmente quando a quantidade é estimada por volume.",
    destinacao: {
      avaliar: "Avaliar separação das frações vegetais e minerais. A fração vegetal limpa pode ser consultada para compostagem ou aproveitamento de biomassa.",
      confirmar: "Confirmar quais culturas passam na linha, a presença de sementes tratadas e a composição do material efetivamente recolhido.",
      custo: "Terra e pedras ocupam capacidade de transporte e acrescentam triagem e destinação da fração mineral."
    },
    dadoTecnico: {
      label: "Que parcela é terra, pedra ou pó mineral?",
      exemplo: "Ex.: cerca de 20 kg em uma amostra de 100 kg na saída da peneira.",
      impacto: "Ajuda a calcular quanto da massa coletada exigiria separação ou outro destino."
    },
    cotacaoEspecifica: false
  },
  {
    id: "sabugos-milho",
    nome: "Sabugos de milho",
    grupo: "Sementes e grãos",
    origem: "Sabugos separados na debulha de espigas em propriedades rurais ou unidades de beneficiamento.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "sabugo-forma",
        label: "Em que forma estão os sabugos?",
        opcoes: ["Inteiros", "Triturados", "Parte inteira e parte triturada", "Ainda não sei"],
        impacto: "O tamanho dos sabugos muda o espaço por tonelada e a necessidade de trituração.",
        efeitos: {
          Inteiros: "Conferir o volume útil da carroceria e comparar eventual trituração na origem.",
          Triturados: "Conferir a faixa de tamanho aceita pelo comprador antes de prever novo preparo.",
          "Parte inteira e parte triturada": "Dimensionar cada pilha separadamente evita calcular o frete pela densidade errada.",
          "Ainda não sei": "Uma foto da pilha e a pesagem de uma carga ajudam a comparar os veículos."
        },
        requerConsulta: []
      },
      {
        id: "sabugo-mistura",
        label: "O que acompanha os sabugos?",
        opcoes: ["Somente sabugos", "Palha ou grãos de milho", "Terra ou materiais de varrição", "Outra mistura", "Ainda não sei"],
        impacto: "As frações que acompanham os sabugos influenciam a limpeza necessária e a aceitação da biomassa.",
        efeitos: {
          "Somente sabugos": "Consultar o receptor pela especificação de sabugo segregado.",
          "Palha ou grãos de milho": "O receptor pode exigir separação de palha ou de grãos para padronizar a carga.",
          "Terra ou materiais de varrição": "A presença de terra reduz a fração útil e pode exigir triagem ou outro recebedor.",
          "Outra mistura": "Identificar o que acompanha os sabugos antes de atribuir aproveitamento à mistura.",
          "Ainda não sei": "Conferir a pilha no ponto de retirada permite estimar se será necessária triagem."
        },
        requerConsulta: ["Outra mistura"]
      }
    ],
    documentos: ["Fotos dos sabugos e do acondicionamento", "Pesagem de uma carga anterior, se disponível"],
    servicos: ["Avaliação de alternativas de aproveitamento", "Comparação de rotas e frete"],
    observacao: "Sabugos inteiros e triturados ocupam espaços diferentes. Uma pesagem conhecida ajuda a estimar as viagens.",
    destinacao: {
      avaliar: "Comparar aproveitamento como biomassa para calor, uso material ou avaliação de carbonização com um receptor compatível.",
      confirmar: "Confirmar a massa efetivamente concentrada após a debulha, a presença de terra e o uso já dado aos sabugos.",
      custo: "Sabugos inteiros podem completar o volume da carroceria antes do peso máximo. Trituração e triagem entram na comparação."
    },
    dadoTecnico: {
      label: "Qual foi a carga real de uma viagem anterior?",
      exemplo: "Ex.: 3,2 t de sabugos inteiros em carroceria de 18 m³.",
      impacto: "O peso efetivo por carroceria melhora a previsão do número de viagens para cada apresentação."
    },
    cotacaoEspecifica: false
  },
  {
    id: "casca-arroz",
    nome: "Casca de arroz",
    grupo: "Sementes e grãos",
    origem: "Casca separada dos grãos de arroz durante o descascamento.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "arroz-forma",
        label: "Como a casca se apresenta?",
        opcoes: ["Solta e inteira", "Moída", "Prensada ou compactada", "Ainda não sei"],
        impacto: "A forma física muda a carga útil por carroceria, a movimentação e a compatibilidade com a alimentação do equipamento.",
        efeitos: {
          "Solta e inteira": "O caminhão pode completar seu volume antes de atingir a capacidade em peso.",
          "Moída": "Avaliar contenção do pó e aceitação da finura pelo receptor.",
          "Prensada ou compactada": "O peso dos blocos permite calcular a carga e o tempo para movimentá-los.",
          "Ainda não sei": "Uma foto e um peso por recipiente ajudam a escolher o veículo."
        },
        requerConsulta: []
      },
      {
        id: "arroz-armazenagem",
        label: "Onde a casca fica depois do descascamento?",
        opcoes: ["Em silo ou galpão coberto", "Em pilha descoberta", "Em sacos ou big bags", "Outra condição", "Ainda não sei"],
        impacto: "O armazenamento informa a exposição à chuva e o modo de retirada, que alteram peso e manuseio.",
        efeitos: {
          "Em silo ou galpão coberto": "Verificar o histórico de umidade e a retirada no silo ou galpão.",
          "Em pilha descoberta": "Chuva recente pode aumentar o peso transportado e reduzir o valor energético por tonelada.",
          "Em sacos ou big bags": "Considerar o esvaziamento ou a devolução dos recipientes e o peso líquido da carga.",
          "Outra condição": "Descrever o local permite incluir no orçamento os meios de retirada adequados.",
          "Ainda não sei": "Uma foto do armazenamento ajuda a dimensionar retirada e proteção da carga."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Fotos da casca e do armazenamento", "Registro de peso ou capacidade dos recipientes"],
    servicos: ["Avaliação de alternativas de aproveitamento", "Comparação de rotas e frete"],
    observacao: "Se o material já passou por queima em forno ou caldeira, descreva a cinza na categoria correspondente.",
    destinacao: {
      avaliar: "Avaliar o excedente para calor industrial ou carbonização em unidade compatível. A cinza gerada requer avaliação própria.",
      confirmar: "Verificar se a beneficiadora já usa a casca como combustível e se o equipamento receptor aceita seu teor de cinzas.",
      custo: "A compactação, a umidade e o destino da cinza influenciam o custo entregue e o aproveitamento energético."
    },
    dadoTecnico: {
      label: "Qual é o teor de cinzas informado para a casca?",
      exemplo: "Ex.: percentual de cinzas em base seca, conforme laudo; informe a base se conhecida.",
      impacto: "O operador pode comparar o lote com a tolerância de seu equipamento e dimensionar o manejo da cinza."
    },
    cotacaoEspecifica: false
  },
  {
    id: "cascas-bagaco-citricos",
    nome: "Cascas e bagaço de frutas cítricas",
    grupo: "Frutas e hortaliças",
    origem: "Cascas, polpa residual e bagaço após extração de suco de laranja, limão ou outros cítricos.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "citrico-prensagem",
        label: "Como sai o material da extração de suco?",
        opcoes: ["Úmido, sem prensagem adicional", "Prensado ou drenado", "Seco ou desidratado", "Ainda não sei"],
        impacto: "O grau de prensagem determina quanta água viaja com as cascas e como acondicionar o lote.",
        efeitos: {
          "Úmido, sem prensagem adicional": "Líquido livre e deterioração podem exigir recipiente estanque e coleta em janela curta.",
          "Prensado ou drenado": "Usar o peso depois da drenagem e verificar o destino do líquido que ficou na fábrica.",
          "Seco ou desidratado": "Comparar o material seco com as especificações e usos já contratados pela fábrica.",
          "Ainda não sei": "Pesar uma porção como ela sai da linha permite orçar o transporte na condição real."
        },
        requerConsulta: []
      },
      {
        id: "citrico-contato",
        label: "Como é feita a retirada das cascas e do bagaço?",
        opcoes: ["Em fluxo próprio de resíduos de fruta", "Junto com água de lavagem", "Junto com outros resíduos da fábrica", "Ainda não sei"],
        impacto: "Misturas podem alterar a carga orgânica, introduzir químicos de limpeza e restringir as unidades que recebem o bagaço.",
        efeitos: {
          "Em fluxo próprio de resíduos de fruta": "A segregação permite comparar receptores do material de fruta e seus requisitos de conservação.",
          "Junto com água de lavagem": "A água adicionada muda o volume e pode exigir análise dos produtos de lavagem.",
          "Junto com outros resíduos da fábrica": "O recebedor precisa avaliar a mistura específica antes de confirmar destino e custo.",
          "Ainda não sei": "Conferir o caminho entre a extração e o recipiente antes de cotar aproveitamento."
        },
        requerConsulta: ["Junto com outros resíduos da fábrica"]
      }
    ],
    documentos: ["Foto do bagaço na saída da linha", "Teor de umidade ou pesagens recentes, se disponíveis"],
    servicos: ["Avaliação de alternativas de aproveitamento", "Estudo de viabilidade de compostagem"],
    observacao: "Informe a fruta predominante e o tempo habitual entre a extração do suco e a retirada do material.",
    destinacao: {
      avaliar: "Comparar recuperação de ingredientes, compostagem ou digestão conforme a separação e o aceite. Verificar primeiro se a polpa já tem comprador.",
      confirmar: "Confirmar a fruta, a separação da água de lavagem e a presença de óleos da casca ou de produtos de limpeza.",
      custo: "Prensagem, frequência de retirada e quantidade de água transportada alteram o custo da tonelada de sólidos aproveitáveis."
    },
    dadoTecnico: {
      label: "Qual o teor de matéria seca do bagaço na retirada?",
      exemplo: "Ex.: 22% de matéria seca em amostra do bagaço após prensagem.",
      impacto: "Permite comparar lotes prensados e úmidos na mesma base e estimar a massa de água no frete."
    },
    cotacaoEspecifica: false
  },
  {
    id: "bagaco-uva",
    nome: "Bagaço de uva",
    grupo: "Frutas e hortaliças",
    origem: "Cascas, sementes e polpa residual de vinícolas ou fábricas de suco de uva.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "uva-processo",
        label: "De qual processo sai o bagaço?",
        opcoes: ["Extração de suco", "Vinificação antes da fermentação", "Vinificação após a fermentação", "Mais de um processo", "Ainda não sei"],
        impacto: "O processo e a data da prensagem afetam conservação e elegibilidade para recuperação de frações.",
        efeitos: {
          "Extração de suco": "Considerar o prazo entre a extração de suco e a chegada ao receptor.",
          "Vinificação antes da fermentação": "Confirmar a especificação do comprador para essa fração antes da fermentação.",
          "Vinificação após a fermentação": "O histórico de fermentação e o tempo até a coleta podem mudar o interesse na recuperação.",
          "Mais de um processo": "Se as correntes forem reunidas, o receptor deve avaliar a mistura real.",
          "Ainda não sei": "Identificar a linha ajuda a separar um lote de suco de um lote de vinificação."
        },
        requerConsulta: []
      },
      {
        id: "uva-engacos",
        label: "Os engaços, que sustentam os cachos, acompanham o bagaço?",
        opcoes: ["Sim, seguem misturados", "São retirados à parte", "A condição varia por lote", "Ainda não sei"],
        impacto: "Os engaços ocupam volume e mudam o rendimento de cascas e sementes por tonelada.",
        efeitos: {
          "Sim, seguem misturados": "Considerar o custo de separar as hastes se o comprador aceitar somente cascas e sementes.",
          "São retirados à parte": "Usar na cotação o peso do bagaço já separado dos engaços.",
          "A condição varia por lote": "Prever rendimento e volume por lote evita atribuir o mesmo valor a toda a vindima.",
          "Ainda não sei": "Uma amostra do bagaço permite verificar a presença de hastes antes da cotação."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Foto do material após a prensagem", "Registro de produção ou de retirada na safra"],
    servicos: ["Avaliação de alternativas de aproveitamento", "Inventário de resíduos"],
    observacao: "Informe em quais meses ocorre a prensagem e quanto bagaço se acumula no pico da safra.",
    destinacao: {
      avaliar: "Avaliar separação de sementes ou outras frações e compostagem do bagaço aceito. Usar a frente de recuperação somente se houver receptor para a fração.",
      confirmar: "Confirmar o processo, o tempo desde a prensagem, a presença de engaços e a concentração da oferta na vindima.",
      custo: "Separação, conservação e mobilização para o pico de safra podem pesar mais que a distância média."
    },
    dadoTecnico: {
      label: "Que frações compõem o bagaço na saída da prensa?",
      exemplo: "Ex.: proporção em massa de sementes, cascas e engaços, por medição ou estimativa identificada.",
      impacto: "Ajuda a avaliar se separar uma fração compensa o trabalho e o volume residual a destinar."
    },
    cotacaoEspecifica: false
  },
  {
    id: "carocos-frutas",
    nome: "Caroços de frutas",
    grupo: "Frutas e hortaliças",
    origem: "Caroços separados na fabricação de polpas, doces e outros produtos de fruta.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "caroco-fruta",
        label: "Qual fruta origina a maior parte dos caroços?",
        opcoes: ["Manga", "Açaí", "Pêssego", "Outra fruta", "Várias frutas misturadas", "Ainda não sei"],
        impacto: "A espécie define dimensões, dureza e especificação de beneficiamento ou aproveitamento do caroço.",
        efeitos: {
          Manga: "Verificar dimensões e fibra aderida ao caroço de manga antes de orçar a separação.",
          "Açaí": "Conferir a limpeza dos caroços de açaí e o uso que já absorve a produção local.",
          "Pêssego": "Confirmar a aceitação do caroço de pêssego inteiro ou quebrado pela unidade consultada.",
          "Outra fruta": "A identificação da espécie orienta a consulta sobre preparo, separação e uso material.",
          "Várias frutas misturadas": "A mistura pode exigir triagem por espécie ou cotação para uma especificação conjunta.",
          "Ainda não sei": "A identificação da fruta evita atribuir à carga a especificação de outra espécie."
        },
        requerConsulta: []
      },
      {
        id: "caroco-polpa",
        label: "Quanto de polpa acompanha os caroços?",
        opcoes: ["Estão praticamente sem polpa", "Há polpa aderida aos caroços", "Caroços e polpa são recolhidos juntos", "Ainda não sei"],
        impacto: "A polpa modifica a água a transportar, a conservação e a massa líquida de caroço aproveitável.",
        efeitos: {
          "Estão praticamente sem polpa": "O receptor pode cotar o caroço segregado após conferir a umidade.",
          "Há polpa aderida aos caroços": "Conferir se o recebedor precisa de lavagem, separação ou retirada mais rápida.",
          "Caroços e polpa são recolhidos juntos": "Comparar tratamento da mistura com o custo de separar e destinar a polpa.",
          "Ainda não sei": "Conferir uma amostra descarregada permite estimar se a limpeza será necessária."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Fotos dos caroços após a separação", "Estimativa do peso por dia de produção"],
    servicos: ["Avaliação de alternativas de aproveitamento", "Comparação de rotas e frete"],
    observacao: "Descreva cada fruta separadamente se a unidade mantiver os caroços em lotes distintos.",
    destinacao: {
      avaliar: "Comparar usos materiais e energéticos dos caroços separados por espécie. Lotes com polpa podem exigir separação ou destinação conjunta.",
      confirmar: "Confirmar espécie, teor de polpa aderida, estado de conservação e especificação de tamanho do receptor.",
      custo: "Limpeza, secagem, separação por espécie e transporte da polpa acompanham o custo por tonelada de caroço limpo."
    },
    dadoTecnico: {
      label: "Qual é o peso de caroços limpos numa amostra conhecida?",
      exemplo: "Ex.: 8 kg após retirada da polpa de uma amostra inicial de 10 kg.",
      impacto: "Ajuda a estimar o rendimento da separação antes de comparar compradores ou serviços."
    },
    cotacaoEspecifica: false
  },
  {
    id: "hortifruti-descarte",
    nome: "Frutas e hortaliças descartadas na seleção",
    grupo: "Frutas e hortaliças",
    origem: "Produtos retirados na seleção em cooperativas, centrais de embalagem e unidades de beneficiamento.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "hortifruti-embalagem",
        label: "O que acompanha as frutas e hortaliças?",
        opcoes: ["Apenas material vegetal", "Bandejas, filmes ou etiquetas", "Resíduos de varrição ou outros materiais", "Ainda não sei"],
        impacto: "Embalagens e material de varrição exigem separar e destinar uma fração adicional.",
        efeitos: {
          "Apenas material vegetal": "Conferir o estado do vegetal para comparar redistribuição e tratamento da fração imprópria.",
          "Bandejas, filmes ou etiquetas": "Incluir mão de obra de desembalagem e destino de filmes ou bandejas.",
          "Resíduos de varrição ou outros materiais": "A varrição exige avaliar a composição e a aceitação do lote pela unidade.",
          "Ainda não sei": "Inspecionar algumas caixas ajuda a prever trabalho de triagem e massa de rejeitos."
        },
        requerConsulta: ["Resíduos de varrição ou outros materiais"]
      },
      {
        id: "hortifruti-estado",
        label: "Em que estado sai a maior parte do descarte?",
        opcoes: ["Inteiro, fora do padrão comercial", "Cortado ou amassado", "Em deterioração", "Mais de uma condição", "Ainda não sei"],
        impacto: "A condição do vegetal altera a parcela que precisa de tratamento e a janela de retirada.",
        efeitos: {
          "Inteiro, fora do padrão comercial": "Avaliar primeiro a aptidão para redistribuição com o responsável pela triagem alimentar.",
          "Cortado ou amassado": "Pesar a fração imprópria após a triagem e conferir se há líquido no recipiente.",
          "Em deterioração": "O tempo até a coleta e o acondicionamento passam a pesar no orçamento.",
          "Mais de uma condição": "Separar as condições na triagem ajuda a estimar a massa real que seguirá ao tratamento.",
          "Ainda não sei": "Uma conferência na seleção permite dimensionar a fração que requer destinação."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Fotos antes da retirada", "Lista das principais frutas ou hortaliças descartadas"],
    servicos: ["Inventário de resíduos", "Estudo de viabilidade de compostagem"],
    observacao: "Indique o intervalo entre a seleção e a coleta, especialmente quando o material fica exposto ao calor.",
    destinacao: {
      avaliar: "Verificar prevenção ou redistribuição dos alimentos ainda aptos. Para os impróprios já segregados, avaliar compostagem ou digestão com receptor.",
      confirmar: "Confirmar aptidão para consumo com o responsável pela triagem e separar embalagens, varrição e materiais deteriorados.",
      custo: "A massa desviada para redistribuição, a retirada de embalagens e a urgência da coleta mudam o volume e o custo do tratamento."
    },
    dadoTecnico: {
      label: "Quanto do descarte está embalado ou misturado a impróprios?",
      exemplo: "Ex.: 12 caixas com bandejas em 50 caixas do turno, ou percentual em massa.",
      impacto: "Permite prever o trabalho de desembalagem e o destino das embalagens separadas."
    },
    cotacaoEspecifica: false
  },
  {
    id: "casca-palha-cafe",
    nome: "Casca e palha de café",
    grupo: "Café",
    origem: "Frações sólidas separadas no descascamento e no beneficiamento de café.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "cafe-casca-etapa",
        label: "Em que etapa surge a casca ou palha?",
        opcoes: ["Descascamento do fruto fresco", "Beneficiamento do café seco", "As duas frações são reunidas", "Ainda não sei"],
        impacto: "A etapa diferencia a casca fresca úmida da palha seca e muda o custo de conservação e frete.",
        efeitos: {
          "Descascamento do fruto fresco": "Comparar retirada rápida com a necessidade de estocar casca úmida na safra.",
          "Beneficiamento do café seco": "Consultar usos de palha seca e verificar o excedente após o consumo local.",
          "As duas frações são reunidas": "A mistura pode demandar preparo extra e mudar a pesagem por tonelada seca.",
          "Ainda não sei": "Identificar o equipamento gerador ajuda a distinguir as duas correntes."
        },
        requerConsulta: []
      },
      {
        id: "cafe-casca-condicao",
        label: "Como o lote chega ao ponto de retirada?",
        opcoes: ["Seco e solto", "Úmido ou com polpa aderida", "Ensacado ou compactado após secagem", "Ainda não sei"],
        impacto: "Água e forma de acondicionamento alteram a carga por viagem e a necessidade de preparo.",
        efeitos: {
          "Seco e solto": "Confirmar quanto cabe na carroceria antes de dimensionar as viagens.",
          "Úmido ou com polpa aderida": "O peso líquido de palha pode ser bem menor que o peso da carga úmida.",
          "Ensacado ou compactado após secagem": "Pesar um saco ou fardo facilita comparar o manuseio e a carga útil.",
          "Ainda não sei": "Uma foto e uma pesagem na retirada ajudam a descrever as condições de frete."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Foto da casca ou palha", "Estimativa por safra e pesagem de carga, se disponível"],
    servicos: ["Avaliação de alternativas de aproveitamento", "Inventário de resíduos"],
    observacao: "Cascas retiradas do fruto fresco e palha do café seco devem ter sua quantidade informada por fração sempre que possível.",
    destinacao: {
      avaliar: "Comparar uso local, compostagem ou aproveitamento energético do excedente, conforme a fração úmida ou seca.",
      confirmar: "Confirmar a etapa de beneficiamento, a umidade na retirada, os usos da fazenda e o destino da fração que sobra.",
      custo: "Secagem, estocagem durante a safra e massa de água no caminhão mudam o valor entregue."
    },
    dadoTecnico: {
      label: "Qual a umidade da casca ou palha na retirada?",
      exemplo: "Ex.: 16% de umidade em base úmida na palha do benefício seco.",
      impacto: "Ajuda a relacionar o peso faturado à quantidade de fibra que chega ao receptor."
    },
    cotacaoEspecifica: false
  },
  {
    id: "agua-processamento-cafe",
    nome: "Água de lavagem e despolpamento de café",
    grupo: "Café",
    origem: "Líquido gerado na lavagem, na separação ou no processamento úmido do café.",
    unidades: ["t", "kg", "m3", "L"],
    perguntas: [
      {
        id: "cafe-agua-etapa",
        label: "Qual etapa contribui para este líquido?",
        opcoes: ["Somente lavagem dos frutos", "Descascamento ou despolpamento", "Várias águas de processo reunidas", "Ainda não sei"],
        impacto: "A etapa geradora muda a quantidade de matéria orgânica por metro cúbico e o tratamento que a estação terá de prestar.",
        efeitos: {
          "Somente lavagem dos frutos": "Conferir a carga do líquido de lavagem antes de comparar estações e frete.",
          "Descascamento ou despolpamento": "Polpa e mucilagem podem elevar a carga orgânica e mudar a condição de recebimento.",
          "Várias águas de processo reunidas": "A mistura exige identificar as correntes, especialmente as águas com produtos de limpeza.",
          "Ainda não sei": "Localizar a origem do tanque antes de aplicar preço por volume de efluente."
        },
        requerConsulta: ["Várias águas de processo reunidas"]
      },
      {
        id: "cafe-agua-solidos",
        label: "Como os sólidos são separados antes do armazenamento?",
        opcoes: ["Peneira ou filtro", "Decantação", "O líquido segue com os sólidos", "Outra condição", "Ainda não sei"],
        impacto: "A separação prévia influencia bombeamento, capacidade do tanque e destinação dos sólidos.",
        efeitos: {
          "Peneira ou filtro": "Identificar quem fica com o material retido e se entra no mesmo orçamento.",
          "Decantação": "Orçar a retirada do sobrenadante e a do fundo conforme a parcela solicitada.",
          "O líquido segue com os sólidos": "Sólidos em suspensão podem exigir equipamento diferente ou pré-tratamento.",
          "Outra condição": "Descrever a separação para verificar o que o veículo e a estação receberão.",
          "Ainda não sei": "Verificar o ponto de retirada antes de cotar bombeamento ou tanque."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Descrição da etapa que gera o líquido", "Análise do efluente ou medição de volume, se disponível"],
    servicos: ["Consulta de recebimento", "Inventário de resíduos"],
    observacao: "Indique se entram águas de limpeza de equipamentos no mesmo tanque. Volume da remessa e capacidade do tanque são informações diferentes.",
    destinacao: {
      avaliar: "Comparar tratamento na origem e recebimento em estação apta ao efluente. Uma alternativa energética exigiria avaliação da carga orgânica e da vazão.",
      confirmar: "Identificar entradas no tanque, sólidos, produtos de limpeza e capacidade da estação para o pico da colheita.",
      custo: "O líquido pode ser cobrado por volume ou carga poluidora. Sólidos, transferência e transporte em tanque alteram a cotação."
    },
    dadoTecnico: {
      label: "Qual a demanda química de oxigênio (DQO) medida no líquido?",
      exemplo: "Ex.: resultado em mg/L ou kg/m³, com a data da análise e o ponto de coleta.",
      impacto: "Permite ao receptor relacionar carga orgânica e volume e verificar sua capacidade de tratamento."
    },
    cotacaoEspecifica: false
  },
  {
    id: "bagaco-cana",
    nome: "Bagaço de cana-de-açúcar",
    grupo: "Cana-de-açúcar",
    origem: "Fração fibrosa que sobra da extração do caldo em usinas e engenhos.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "cana-bagaco-forma",
        label: "Como o bagaço está acondicionado?",
        opcoes: ["Solto em pilha", "Enfardado ou prensado", "Ensacado", "Outra condição", "Ainda não sei"],
        impacto: "O acondicionamento muda o volume por viagem, o tempo de carga e eventual custo de compactação.",
        efeitos: {
          "Solto em pilha": "A pilha solta pede conferir a carga real que cabe por veículo.",
          "Enfardado ou prensado": "Considerar movimentação dos fardos e confirmar se o receptor recebe bagaço compactado.",
          Ensacado: "Incluir tempo de manuseio e combinar o destino dos sacos.",
          "Outra condição": "Descrever a forma de saída para comparar o veículo adequado.",
          "Ainda não sei": "Uma foto da pilha ou dos recipientes indica quais meios de movimentação orçar."
        },
        requerConsulta: []
      },
      {
        id: "cana-bagaco-umidade",
        label: "Existe medição de umidade do bagaço?",
        opcoes: ["Sim, deste lote", "Somente média da safra", "Ainda não medimos", "Ainda não sei"],
        impacto: "A umidade permite comparar o peso úmido faturado com a matéria seca ou a energia que o receptor recebe.",
        efeitos: {
          "Sim, deste lote": "O dado do lote permite comparar propostas na mesma base de umidade.",
          "Somente média da safra": "A média da safra deixa incerto o valor do lote, sobretudo após chuva ou armazenamento.",
          "Ainda não medimos": "Pode ser necessária uma leitura representativa antes de comparar uma oferta por tonelada seca.",
          "Ainda não sei": "Conferir com a usina se a última análise ou pesagem corresponde a este lote."
        },
        requerConsulta: []
      },
      {
        id: "cana-bagaco-uso",
        label: "Que uso a usina dá hoje à parcela de bagaço oferecida?",
        opcoes: ["Sobra após atender à caldeira e aos contratos", "É consumida na caldeira", "Já é vendida ou comprometida com terceiros", "Fica acumulada sem uso definido", "Ainda não sei"],
        impacto: "O uso atual determina se há excedente e se a comparação inclui custo de substituir combustível ou receita de venda.",
        efeitos: {
          "Sobra após atender à caldeira e aos contratos": "Usar a quantidade efetivamente disponível por período para dimensionar a retirada.",
          "É consumida na caldeira": "Incluir no estudo o combustível ou a energia que a usina teria de repor.",
          "Já é vendida ou comprometida com terceiros": "Confrontar a alternativa com o preço e o compromisso existentes antes de contar essa tonelagem.",
          "Fica acumulada sem uso definido": "Comparar a saída proposta com o custo e as condições atuais de estoque.",
          "Ainda não sei": "O balanço da moagem e do consumo interno indica qual parte pode ser oferecida."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Foto do bagaço na área de retirada", "Pesagem e teor de umidade, quando disponíveis"],
    servicos: ["Avaliação de alternativas de aproveitamento", "Comparação de rotas e frete"],
    observacao: "Se parte do bagaço já é consumida na unidade, informe apenas a quantidade que sobra para retirada.",
    destinacao: {
      avaliar: "Comparar o uso energético já existente na usina com venda de fibra ou outro aproveitamento do excedente.",
      confirmar: "Verificar a demanda da caldeira ao longo da safra, compromissos de fornecimento e umidade do lote disponível.",
      custo: "Retirar bagaço usado na cogeração tem custo de reposição. Umidade e compactação mudam o número de viagens e a energia entregue."
    },
    dadoTecnico: {
      label: "Quanto bagaço sobra após o consumo da caldeira e os contratos?",
      exemplo: "Ex.: t por semana disponíveis no pico da safra, com período de referência.",
      impacto: "Evita cotar retirada de tonelagem já necessária à operação da usina."
    },
    cotacaoEspecifica: false
  },
  {
    id: "torta-filtro-cana",
    nome: "Torta de filtro de cana",
    grupo: "Cana-de-açúcar",
    origem: "Material retido na filtração do lodo de clarificação do caldo em usinas.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "torta-etapa",
        label: "Qual material foi pesado para este lote?",
        opcoes: ["Torta bruta na saída da usina", "Composto de torta pronto para aplicação", "Ainda não sei"],
        impacto: "A compostagem usa a massa que o pátio recebe. A distribuição no canavial usa a massa do composto pronto.",
        requerConsulta: []
      },
      {
        id: "torta-mistura",
        label: "A torta sai separada de outros resíduos da usina?",
        opcoes: ["Sim, separada", "É misturada com cinzas", "Recebe outra mistura", "Ainda não sei"],
        impacto: "Adições de cinza ou de outras correntes modificam nutrientes, contaminantes e especificação do recebedor.",
        efeitos: {
          "Sim, separada": "Consultar o destino atual e os resultados analíticos da torta pura.",
          "É misturada com cinzas": "Avaliar a mistura com a origem da cinza e prever eventual caracterização complementar.",
          "Recebe outra mistura": "O receptor precisa conhecer o componente acrescentado para aceitar e cotar o lote.",
          "Ainda não sei": "Conferir a saída do filtro e o que é incorporado na pilha antes de escolher a rota."
        },
        requerConsulta: ["É misturada com cinzas", "Recebe outra mistura"]
      },
      {
        id: "torta-estado",
        label: "Como se apresenta no ponto de carregamento?",
        opcoes: ["Úmida, com líquido livre", "Úmida, sem líquido livre aparente", "Seca ou desidratada", "Ainda não sei"],
        impacto: "Líquido livre e desaguamento modificam contenção, peso da carga e manejo do líquido drenado.",
        efeitos: {
          "Úmida, com líquido livre": "Prever contenção no transporte e verificar se a fração drenada integra o serviço.",
          "Úmida, sem líquido livre aparente": "Conferir a consistência no embarque e a capacidade de descarga do veículo.",
          "Seca ou desidratada": "Usar a massa após a secagem e verificar eventual custo do preparo.",
          "Ainda não sei": "Uma foto e uma medição de sólidos ajudam a escolher o transporte."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Foto do material no carregamento", "Registro de mistura ou análise da torta, se disponível"],
    servicos: ["Avaliação de alternativas de aproveitamento", "Consulta de recebimento"],
    observacao: "Informe a massa da torta antes da mistura e a das demais frações quando a usina tiver essas medições.",
    destinacao: {
      avaliar: "Avaliar manejo agronômico nas condições locais ou digestão em instalação compatível com a torta.",
      confirmar: "Conferir origem do lodo de clarificação, adições de cinza ou outros materiais e uso atual pela usina.",
      custo: "A umidade, a presença de líquido livre, as análises e a distância à área ou instalação alteram o custo entregue."
    },
    dadoTecnico: {
      label: "Qual é a matéria seca da torta na condição de embarque?",
      exemplo: "Ex.: 28% de matéria seca na torta após filtração, antes de qualquer mistura.",
      impacto: "Permite estimar o transporte por tonelada seca e comparar destinos para material de igual composição."
    },
    cotacaoEspecifica: false
  },
  {
    id: "vinhaca",
    nome: "Vinhaça de cana",
    grupo: "Cana-de-açúcar",
    origem: "Líquido residual da destilação do etanol de cana-de-açúcar.",
    unidades: ["t", "kg", "m3", "L"],
    perguntas: [
      {
        id: "vinhaca-concentracao",
        label: "Que tipo de vinhaça a unidade quer avaliar?",
        opcoes: ["In natura", "Concentrada", "Misturada com outros líquidos", "Ainda não sei"],
        impacto: "A concentração modifica a carga por metro cúbico, a viscosidade e a capacidade do destino agrícola ou industrial.",
        efeitos: {
          "In natura": "Comparar o frete da água com a alternativa de manejo no ponto de geração.",
          Concentrada: "Conferir a capacidade de bombeamento e a carga de nutrientes por viagem.",
          "Misturada com outros líquidos": "A mistura muda a composição declarada e exige consulta ao receptor para essa corrente.",
          "Ainda não sei": "Confirmar a etapa anterior ao tanque e a análise que corresponde ao líquido."
        },
        requerConsulta: ["Misturada com outros líquidos"]
      },
      {
        id: "vinhaca-retirada",
        label: "De onde sairia o volume informado?",
        opcoes: ["Tanque com sistema de bombeamento", "Tanque sem sistema de bombeamento próprio", "Reservatório ou lagoa", "Outro ponto de retirada", "Ainda não sei"],
        impacto: "A sucção, o acesso e a transferência do tanque podem exigir equipamento ou tempo adicional.",
        efeitos: {
          "Tanque com sistema de bombeamento": "Conferir se vazão e conexão são compatíveis com o veículo ou a linha.",
          "Tanque sem sistema de bombeamento próprio": "Prever bomba, mangueiras e tempo de mobilização na cotação do transporte.",
          "Reservatório ou lagoa": "Distância até o veículo, desnível e sólidos de fundo podem alterar a retirada.",
          "Outro ponto de retirada": "Identificar o ponto de sucção e descarga para dimensionar o serviço.",
          "Ainda não sei": "Um croqui ou foto do acesso ajuda a definir se será necessário levar bomba."
        },
        requerConsulta: []
      },
      {
        id: "vinhaca-uso",
        label: "Qual é o destino atual desta corrente de vinhaça?",
        opcoes: ["Manejo agrícola na área da unidade ou de parceiro", "Tratamento ou biodigestor existente", "Armazenamento à espera de destinação", "Outro destino", "Ainda não sei"],
        impacto: "O uso existente determina se a comparação deve incluir substituição de nutrientes, tratamento ou transporte até uma área diferente.",
        efeitos: {
          "Manejo agrícola na área da unidade ou de parceiro": "Conferir a área já atendida e o volume que realmente precisaria de outra solução.",
          "Tratamento ou biodigestor existente": "Verificar a capacidade já utilizada e quem responde pelo digestato ou efluente de saída.",
          "Armazenamento à espera de destinação": "Considerar espaço disponível e prazo de retirada ao dimensionar a proposta.",
          "Outro destino": "Descrever o recebedor e a operação para comparar serviços equivalentes.",
          "Ainda não sei": "O registro operacional da destilaria pode indicar o destino e o custo atuais."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Registro de volume da remessa", "Análise disponível da vinhaça e descrição de eventuais misturas"],
    servicos: ["Consulta de recebimento", "Comparação de rotas e frete"],
    observacao: "Informe o volume que estaria disponível para a consulta e a forma atual de gestão dessa fração.",
    destinacao: {
      avaliar: "Avaliar tratamento na usina, digestão com destino para o digestato ou manejo agronômico previsto para a área.",
      confirmar: "Confirmar origem, análises, capacidade de armazenamento, condições locais e área ou instalação que receberia o líquido.",
      custo: "Distância por caminhão ou linha, necessidade de bombeamento e capacidade de destino do potássio pesam na comparação."
    },
    dadoTecnico: {
      label: "Qual o teor de potássio informado na análise da vinhaça?",
      exemplo: "Ex.: concentração em kg/m³ ou mg/L; indique se foi expressa como K ou K₂O.",
      impacto: "Ajuda a comparar a carga transportada com a capacidade do destino agrícola em avaliação."
    },
    cotacaoEspecifica: false
  },
  {
    id: "serragem-maravalha",
    nome: "Serragem e maravalha",
    grupo: "Madeira e viveiros",
    origem: "Partículas de madeira geradas no corte, no desdobro ou no aplainamento.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "madeira-origem",
        label: "Que madeira chega às máquinas?",
        opcoes: ["Madeira maciça sem tratamento declarado", "Madeira tratada, pintada ou envernizada", "Painéis com resinas ou colas", "Mais de uma dessas origens", "Ainda não sei"],
        impacto: "Pintura, preservantes e painéis colados mudam quais receptores podem aceitar a madeira.",
        efeitos: {
          "Madeira maciça sem tratamento declarado": "Confirmar que a linha permaneceu separada de painéis e peças revestidas.",
          "Madeira tratada, pintada ou envernizada": "Consultar unidade que aceite a madeira com o acabamento identificado e prever caracterização quando pedida.",
          "Painéis com resinas ou colas": "A resina e o revestimento exigem consulta como painel processado antes de estimar o destino.",
          "Mais de uma dessas origens": "Uma mistura exige avaliação do conjunto e do custo de separar a madeira natural.",
          "Ainda não sei": "Antes de comparar propostas para madeira natural, confirmar a procedência e os acabamentos."
        },
        requerConsulta: ["Madeira tratada, pintada ou envernizada", "Painéis com resinas ou colas", "Mais de uma dessas origens", "Ainda não sei"]
      },
      {
        id: "madeira-fracao",
        label: "Que fração está disponível?",
        opcoes: ["Serragem fina", "Maravalha ou aparas finas", "Mistura recolhida na aspiração ou varrição", "Ainda não sei"],
        impacto: "A granulometria define como conter e carregar o material e quais equipamentos podem aproveitá-lo.",
        efeitos: {
          "Serragem fina": "O pó fino pode exigir acondicionamento e descarga com contenção.",
          "Maravalha ou aparas finas": "Maravalha pode ocupar a carroceria antes de atingir o limite em peso.",
          "Mistura recolhida na aspiração ou varrição": "Confirmar se entram tinta, metal ou terra da varrição e prever triagem se necessário.",
          "Ainda não sei": "Uma foto junto ao coletor ajuda a distinguir serragem, maravalha e varrição."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Descrição das madeiras processadas", "Fotos do material e do armazenamento"],
    servicos: ["Consulta de recebimento", "Avaliação de alternativas de aproveitamento"],
    observacao: "Se a unidade separa madeira natural, painéis ou peças pintadas, descreva cada fluxo em uma consulta própria.",
    destinacao: {
      avaliar: "Para madeira maciça segregada, comparar uso como fibra ou combustível aceito pelo comprador. Com tinta, resina ou preservante, consultar destino específico.",
      confirmar: "Verificar espécies, chapas e revestimentos que chegaram às máquinas e quais linhas alimentam o coletor.",
      custo: "Origem mista pode exigir análise e outra unidade receptora. Granulometria e compactação alteram acondicionamento e frete."
    },
    dadoTecnico: {
      label: "Quais madeiras, painéis ou acabamentos formam o lote?",
      exemplo: "Ex.: pinus maciço sem tratamento, MDF revestido ou madeira com verniz identificado.",
      impacto: "Permite ao receptor verificar a origem antes de comparar valores de fibra ou madeira limpa."
    },
    cotacaoEspecifica: false
  },
  {
    id: "podas-galhadas",
    nome: "Podas e galhadas",
    grupo: "Madeira e viveiros",
    origem: "Ramos, galhos e folhagem retirados na manutenção de pomares, jardins ou sistemas agroflorestais.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "poda-forma",
        label: "Em que forma está a poda?",
        opcoes: ["Galhos inteiros", "Material triturado", "Galhos inteiros e material triturado", "Ainda não sei"],
        impacto: "Tamanho e trituração prévia mudam o veículo, o equipamento no local e o número de viagens.",
        efeitos: {
          "Galhos inteiros": "Comparar transportar os galhos inteiros com mobilizar triturador na origem.",
          "Material triturado": "Confirmar o tamanho dos cavacos aceito pelo usuário do material triturado.",
          "Galhos inteiros e material triturado": "Avaliar separadamente a pilha que pode sair agora e a que requer trituração.",
          "Ainda não sei": "Uma foto das maiores peças ajuda a decidir se é preciso levar triturador."
        },
        requerConsulta: []
      },
      {
        id: "poda-origem",
        label: "Que atividade gerou o lote?",
        opcoes: ["Poda de produção em pomar ou lavoura", "Manutenção de jardins ou arborização", "Retirada de plantas com suspeita de doença", "Mais de uma atividade", "Ainda não sei"],
        impacto: "O motivo da poda influencia a segregação e a possibilidade de deslocar o material para cobertura ou compostagem.",
        efeitos: {
          "Poda de produção em pomar ou lavoura": "Conferir histórico de tratamentos e presença de arames ou fitilhos no pomar.",
          "Manutenção de jardins ou arborização": "Avaliar a mistura com varrição urbana e o custo para retirar materiais estranhos.",
          "Retirada de plantas com suspeita de doença": "Definir as condições de movimentação com o responsável fitossanitário antes de cotar o destino.",
          "Mais de uma atividade": "Identificar os lotes e conferir se existe material de origem sanitária entre eles.",
          "Ainda não sei": "O registro do serviço ou a ordem de poda ajuda a identificar o motivo e as restrições."
        },
        requerConsulta: ["Retirada de plantas com suspeita de doença"]
      }
    ],
    documentos: ["Fotos dos galhos e da área de retirada", "Informação sobre espécies e motivo da poda"],
    servicos: ["Comparação de rotas e frete", "Avaliação de alternativas de aproveitamento"],
    observacao: "Quando houver plantas retiradas por suspeita de praga ou doença, identifique esse lote à parte para avaliação.",
    destinacao: {
      avaliar: "Para poda limpa, avaliar trituração para cobertura vegetal ou como componente de compostagem. Plantas retiradas por motivo sanitário exigem avaliação separada.",
      confirmar: "Confirmar procedência, razão da poda, presença de arames, terra e varrição e condições fitossanitárias da movimentação.",
      custo: "Diâmetro dos galhos, trituração na origem e rejeitos influenciam o custo do equipamento e das viagens."
    },
    dadoTecnico: {
      label: "Qual o diâmetro dos galhos mais grossos?",
      exemplo: "Ex.: até 12 cm de diâmetro, medidos na base dos maiores galhos.",
      impacto: "Ajuda a selecionar o triturador e verificar se parte do lote exigiria manejo separado."
    },
    cotacaoEspecifica: false
  },
  {
    id: "substrato-viveiro",
    nome: "Substrato de viveiro usado",
    grupo: "Madeira e viveiros",
    origem: "Substrato retirado de tubetes, bandejas e vasos após a produção ou descarte de mudas.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "substrato-motivo",
        label: "Por que o substrato foi retirado?",
        opcoes: ["Fim do ciclo de produção", "Descarte de mudas por problema sanitário", "Mudança de formulação ou de recipiente", "Outro motivo", "Ainda não sei"],
        impacto: "O fim de ciclo, a mudança de formulação e o problema sanitário podem levar a destinatários e gastos de análise diferentes.",
        efeitos: {
          "Fim do ciclo de produção": "Consultar a recuperação após conferir composição, sais acumulados e tratamentos utilizados.",
          "Descarte de mudas por problema sanitário": "A avaliação sanitária precede a escolha do destino e pode exigir manejo diferenciado.",
          "Mudança de formulação ou de recipiente": "Conferir a composição da formulação retirada para comparar usos materiais.",
          "Outro motivo": "Identificar o motivo da retirada antes de calcular o custo da recuperação.",
          "Ainda não sei": "Consultar o registro de descarte das mudas ou da troca de substrato."
        },
        requerConsulta: ["Descarte de mudas por problema sanitário"]
      },
      {
        id: "substrato-fracao",
        label: "Como o substrato está separado?",
        opcoes: ["Solto, sem recipientes", "Junto com raízes ou restos de mudas", "Ainda dentro de bandejas ou tubetes", "Outra condição", "Ainda não sei"],
        impacto: "Recipientes, raízes e etiquetas exigem serviços de separação e deixam uma massa útil diferente da coleta bruta.",
        efeitos: {
          "Solto, sem recipientes": "Conferir a presença de raízes, pedras ou adubos de liberação lenta na fração solta.",
          "Junto com raízes ou restos de mudas": "A triagem pode acrescentar trabalho e reduzir o rendimento de substrato recuperado.",
          "Ainda dentro de bandejas ou tubetes": "Cotação deve distinguir esvaziamento, retorno das bandejas e transporte do substrato.",
          "Outra condição": "Descrever o que segue com o substrato para orçar a separação e o destino do restante.",
          "Ainda não sei": "Uma foto do material antes da retirada permite verificar se haverá desembalagem."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Composição informada do substrato original", "Registro de tratamentos aplicados às mudas, se disponível"],
    servicos: ["Qualificação de matérias-primas", "Consulta de recebimento"],
    observacao: "Indique as espécies produzidas e a presença de fertilizantes de liberação lenta, defensivos ou embalagens misturadas.",
    destinacao: {
      avaliar: "Avaliar recuperação de frações ou tratamento específico do substrato esgotado, conforme a composição e o histórico sanitário.",
      confirmar: "Conferir origem da mistura, fertilizantes e tratamentos, condição das mudas e presença de recipientes.",
      custo: "Esvaziar tubetes, remover raízes e plásticos e investigar salinidade ou ocorrência sanitária muda o serviço necessário."
    },
    dadoTecnico: {
      label: "Que composição ou resultado de salinidade está disponível?",
      exemplo: "Ex.: fibra de coco e casca de pinus ou condutividade do extrato em mS/cm, com o método se conhecido.",
      impacto: "Ajuda a verificar se o receptor pode considerar recuperação ou se fará caracterização complementar."
    },
    cotacaoEspecifica: false
  },
  {
    id: "cinzas-fornos-caldeiras",
    nome: "Cinzas de fornos e caldeiras",
    grupo: "Resíduos de processo industrial",
    origem: "Cinzas recolhidas em caldeiras agroindustriais ou fornos, inclusive de cerâmica.",
    unidades: ["t", "kg", "m3"],
    perguntas: [
      {
        id: "cinza-combustivel",
        label: "Qual combustível gerou a cinza?",
        opcoes: ["Lenha ou cavaco", "Bagaço, casca ou outra biomassa agrícola", "Combustíveis mistos ou de outra origem", "Ainda não sei"],
        impacto: "A composição do combustível orienta quais elementos analisar e quais unidades podem aceitar a cinza.",
        efeitos: {
          "Lenha ou cavaco": "Confirmar se a lenha ou o cavaco eram de madeira com origem e tratamentos conhecidos.",
          "Bagaço, casca ou outra biomassa agrícola": "Identificar cada biomassa da queima antes de consultar a composição mineral da cinza.",
          "Combustíveis mistos ou de outra origem": "O receptor pode exigir análise adicional para aceitar cinza de combustíveis mistos.",
          "Ainda não sei": "Recuperar o histórico da caldeira antes de considerar uso industrial ou agrícola."
        },
        requerConsulta: ["Combustíveis mistos ou de outra origem"]
      },
      {
        id: "cinza-retencao",
        label: "Em que ponto a cinza é recolhida?",
        opcoes: ["Fundo do forno ou da caldeira", "Filtro ou sistema de exaustão", "Os dois materiais são misturados", "Outro ponto", "Ainda não sei"],
        impacto: "Cinza do fundo e pó do filtro podem exigir análises, contenção e condições de recebimento distintas.",
        efeitos: {
          "Fundo do forno ou da caldeira": "Conferir se a amostra representa a cinza grossa que sairá do forno.",
          "Filtro ou sistema de exaustão": "Incluir contenção do pó e caracterização da fração fina na consulta.",
          "Os dois materiais são misturados": "O laudo precisa representar a mistura; pode haver custo de nova caracterização.",
          "Outro ponto": "Identificar o ponto do equipamento para definir amostragem e acondicionamento.",
          "Ainda não sei": "Conferir com a operação onde a cinza se acumulou antes de solicitar o aceite."
        },
        requerConsulta: ["Os dois materiais são misturados"]
      }
    ],
    documentos: ["Relação dos combustíveis usados", "Análise da cinza e fotos dos pontos de retirada, se disponíveis"],
    servicos: ["Qualificação de matérias-primas", "Consulta de recebimento"],
    observacao: "Cinza de fundo e material retido em filtros podem ter composições diferentes. Identifique as frações quando forem coletadas separadamente.",
    destinacao: {
      avaliar: "Consultar uma unidade que receba a fração mineral caracterizada. Uso em processo industrial ou avaliação agronômica dependem da composição e do enquadramento próprios.",
      confirmar: "Identificar os combustíveis, a origem da cinza de fundo ou de filtro e a amostra correspondente ao lote.",
      custo: "Análise de composição e contaminantes, contenção do pó e rota de recebimento condicionam o orçamento."
    },
    dadoTecnico: {
      label: "Que resultados existem para esta fração de cinza?",
      exemplo: "Ex.: teor de um elemento em mg/kg de matéria seca ou laudo identificado como cinza de fundo ou de filtro.",
      impacto: "Permite conferir se o laudo corresponde ao material ofertado e quais ensaios adicionais seriam necessários."
    },
    cotacaoEspecifica: true
  },
  {
    id: "lodo-efluentes-agroindustriais",
    nome: "Lodo de tratamento de efluentes agroindustriais",
    grupo: "Resíduos de processo industrial",
    origem: "Lodo separado no tratamento das águas residuais de uma unidade agroindustrial.",
    unidades: ["t", "kg", "m3", "L"],
    perguntas: [
      {
        id: "lodo-correntes",
        label: "Quais efluentes chegam ao tratamento?",
        opcoes: ["Somente águas do processo industrial", "Águas industriais e esgoto sanitário", "Mais de uma origem industrial", "Ainda não sei"],
        impacto: "Os processos que alimentam a estação mudam o perfil dos contaminantes e o conjunto de análises da cotação.",
        efeitos: {
          "Somente águas do processo industrial": "Consultar os produtos usados na linha e no tratamento daquela água industrial.",
          "Águas industriais e esgoto sanitário": "A contribuição sanitária requer avaliação conjunta da composição e das condições do receptor.",
          "Mais de uma origem industrial": "Vários processos podem exigir amostra representativa da mistura e da campanha industrial.",
          "Ainda não sei": "Recuperar o fluxograma da estação ou os registros de entrada antes de escolher o destino."
        },
        requerConsulta: ["Águas industriais e esgoto sanitário", "Mais de uma origem industrial"]
      },
      {
        id: "lodo-forma",
        label: "Em que forma o lodo sai da unidade?",
        opcoes: ["Líquido bombeável", "Pastoso ou espessado", "Torta após desaguamento", "Ainda não sei"],
        impacto: "A consistência define se a retirada exige tanque, equipamento para material pastoso ou transporte de torta.",
        efeitos: {
          "Líquido bombeável": "Comparar o custo de retirar a água junto com o lodo com o de desaguar na origem.",
          "Pastoso ou espessado": "Confirmar se o material escoa ou exige caçamba e equipamento mecânico.",
          "Torta após desaguamento": "Usar o teor de sólidos da torta para comparar preços por tonelada seca.",
          "Ainda não sei": "Verificar a consistência na saída da estação antes de escolher o veículo."
        },
        requerConsulta: []
      }
    ],
    documentos: ["Descrição da estação e dos processos atendidos", "Análise do lodo, inclusive teor de sólidos, se disponível"],
    servicos: ["Consulta de recebimento", "Inventário de resíduos"],
    observacao: "Se as análises são do efluente tratado, informe isso na consulta. A caracterização do lodo se refere à fração que será retirada.",
    destinacao: {
      avaliar: "Comparar desaguamento e recebimento em unidade compatível com o lodo e os reagentes do processo. Uso em solo exige avaliação ambiental específica.",
      confirmar: "Vincular a caracterização ao lodo que será retirado, identificar entradas industriais ou sanitárias e confirmar o teor de sólidos.",
      custo: "A fração de água, o desaguamento e a destinação do líquido separado podem alterar o custo mais que a distância até a unidade."
    },
    dadoTecnico: {
      label: "Qual o teor de sólidos totais do lodo na retirada?",
      exemplo: "Ex.: 18% de sólidos totais em massa na torta de filtro da estação.",
      impacto: "Permite calcular a massa seca e comparar coleta líquida com desaguamento e frete de torta."
    },
    cotacaoEspecifica: true
  },
  {
    id: "liquido-origem-bovina",
    nome: "Resíduo líquido de origem bovina",
    grupo: "Resíduos de processo industrial",
    origem: "Corrente líquida de atividade bovina, como dejetos da propriedade, águas de lavagem ou frações segregadas de abate. A etapa geradora define a consulta.",
    unidades: ["t", "kg", "m3", "L"],
    perguntas: [
      {
        id: "bovino-origem",
        label: "Qual atividade gerou o líquido?",
        opcoes: ["Pecuária ou ordenha na fazenda", "Abate ou indústria de carne", "Atendimento veterinário ou laboratório", "Outra atividade ou mais de uma origem", "Ainda não sei"],
        impacto: "A origem muda a natureza do serviço. Dejeto de fazenda, efluente de lavagem e material de inspeção sanitária seguem avaliações distintas.",
        efeitos: {
          "Pecuária ou ordenha na fazenda": "Avaliar manejo de dejetos ou efluente da atividade e capacidade de tratamento na propriedade ou em receptor.",
          "Abate ou indústria de carne": "Conferir inspeção da origem, decisão sanitária e especificação do recebedor para essa corrente.",
          "Atendimento veterinário ou laboratório": "Encaminhar para avaliação específica de resíduo de serviço de saúde, conforme a atividade de origem.",
          "Outra atividade ou mais de uma origem": "Identificar cada gerador e a relação entre as correntes antes de escolher o prestador.",
          "Ainda não sei": "Identificar o estabelecimento gerador é o primeiro passo para localizar um recebedor compatível."
        },
        requerConsulta: ["Atendimento veterinário ou laboratório", "Outra atividade ou mais de uma origem"]
      },
      {
        id: "bovino-fracao",
        label: "Qual fração está disponível?",
        opcoes: ["Sangue integral", "Fração de hemácias", "Plasma", "Outra fração ou mistura", "Dejetos líquidos da propriedade", "Água de lavagem de instalações ou equipamentos", "Ainda não sei"],
        impacto: "A identidade da corrente determina o tipo de recebedor, a necessidade de conservação e as análises da consulta.",
        efeitos: {
          "Sangue integral": "Confirmar a procedência sanitária e o prazo de conservação antes de cotar essa fração.",
          "Fração de hemácias": "Verificar a separação e os aditivos junto ao receptor que aceite a fração de hemácias.",
          Plasma: "Confirmar a cadeia de conservação e a especificação da unidade que receberia o plasma.",
          "Outra fração ou mistura": "Descrever cada contribuição para avaliar a mistura e evitar cotar como fração segregada.",
          "Ainda não sei": "Esclarecer se é dejeto, efluente ou fração de abate antes de consultar o receptor.",
          "Dejetos líquidos da propriedade": "Avaliar o teor de sólidos e a estrutura de manejo de dejetos antes de comparar tratamento e transporte.",
          "Água de lavagem de instalações ou equipamentos": "Identificar a etapa lavada e os produtos utilizados para consultar a estação que receberia o efluente."
        },
        requerConsulta: []
      },
      {
        id: "bovino-mistura",
        label: "O material fica separado das águas de lavagem?",
        opcoes: ["Sim, recolhido em recipiente próprio", "Há mistura com águas de lavagem", "A separação varia por remessa", "O próprio líquido é água de lavagem", "Ainda não sei"],
        impacto: "A entrada de água ou de produtos de limpeza altera o volume a transportar e o tratamento ou aproveitamento admissível.",
        efeitos: {
          "Sim, recolhido em recipiente próprio": "Verificar como a identidade e a conservação são mantidas até a entrega.",
          "Há mistura com águas de lavagem": "Avaliar o líquido como corrente misturada e considerar detergentes e volume adicional.",
          "A separação varia por remessa": "Consultar a condição da remessa real para confirmar aceite e custo.",
          "Ainda não sei": "Conferir o ponto de recolhimento e as conexões que chegam ao tanque.",
          "O próprio líquido é água de lavagem": "A análise deve representar o efluente de lavagem e identificar o que é arrastado para o tanque."
        },
        requerConsulta: ["Há mistura com águas de lavagem", "A separação varia por remessa"]
      }
    ],
    documentos: ["Descrição da etapa de origem e das misturas", "Ficha do material e registro de conservação, se disponíveis"],
    servicos: ["Consulta de recebimento", "Comparação de rotas e frete"],
    observacao: "Sangue de abate e materiais de atendimento veterinário dependem de avaliações sanitárias próprias. Para dejetos ou águas de lavagem, descreva a etapa que alimenta o tanque.",
    destinacao: {
      avaliar: "Separar a avaliação de dejetos da fazenda, efluentes de lavagem e frações de abate. Consultar recebedor compatível com a origem sanitária declarada.",
      confirmar: "Identificar o estabelecimento e a etapa geradora, a separação entre correntes, os produtos acrescentados e a conservação.",
      custo: "Sangue segregado, líquido com dejetos e efluente industrial têm serviços de retirada, conservação, análise e tratamento diferentes."
    },
    dadoTecnico: {
      label: "De qual etapa e recipiente foi retirada a amostra ou remessa?",
      exemplo: "Ex.: lavagem da ordenha no tanque de efluente ou sangue de abate recolhido separadamente.",
      impacto: "Distingue correntes que têm aparência semelhante e dependem de receptores e cotações diferentes."
    },
    cotacaoEspecifica: true
  }
];

(() => {
  const orientacoes = {
    "sementes-soja-tratadas": {
      "soja-tratamento": {
        "Fungicida e inseticida": "Separe os nomes comerciais dos dois tipos de produto e as doses registradas para cada lote.",
        "Outro tratamento ou mistura": "Inclua o registro do tratamento completo, inclusive dos aditivos usados.",
        "Ainda não sei": "Busque a etiqueta da semente ou o registro do tratamento com a sementeira."
      },
      "soja-lotes": {
        "Vários lotes separados e identificados": "Relacione o peso e o número de identificação de cada lote.",
        "Lotes misturados ou sem identificação": "Informe quais lotes podem compor a mistura, a quantidade total e quais registros ainda existem."
      }
    },
    "graos-descarte": {
      "graos-motivo": {
        "Mofo ou odor alterado": "Informe a data em que a alteração foi observada e se existe laudo do lote.",
        "Umidade ou aquecimento": "Informe a umidade ou a temperatura medida e a data da leitura, quando disponíveis."
      },
      "graos-mistura": {
        "Há mistura conhecida": "Recupere os rótulos das sementes tratadas e o registro das quantidades incorporadas aos grãos.",
        "Ainda não sei": "Confira com o armazém o histórico das cargas que passaram pela mesma linha."
      }
    },
    "impurezas-pre-limpeza": {
      "limpeza-fracao": {
        "Pó e terra": "Registre o peso da fração fina e como ela é contida durante a retirada.",
        "Mistura dessas frações": "Informe quais frações já são pesadas separadamente na unidade."
      },
      "limpeza-linha": {
        "Linha que também recebe sementes tratadas": "Consulte o histórico dos lotes processados e da limpeza da linha antes da geração desse material.",
        "Várias linhas reunidas": "Identifique a contribuição de cada linha e o ponto onde as frações se juntam."
      }
    },
    "sabugos-milho": {
      "sabugo-forma": {
        "Inteiros": "Uma pesagem por caçamba ou carreta ajuda a dimensionar o transporte dos sabugos soltos.",
        "Parte inteira e parte triturada": "Informe os volumes de cada apresentação e se serão carregados juntos."
      },
      "sabugo-mistura": {
        "Terra ou materiais de varrição": "Descreva o piso e o ponto de recolhimento, com foto do material já reunido."
      }
    },
    "casca-arroz": {
      "arroz-forma": {
        "Prensada ou compactada": "Informe o peso e as dimensões médias de cada fardo ou bloco.",
        "Moída": "Informe se a casca moída sai ensacada ou precisa de equipamento para carregar a granel."
      },
      "arroz-armazenagem": {
        "Em pilha descoberta": "Registre a exposição recente à chuva e a data da última pesagem.",
        "Em sacos ou big bags": "Conte os recipientes e confira o peso líquido de uma unidade representativa."
      }
    },
    "cascas-bagaco-citricos": {
      "citrico-prensagem": {
        "Úmido, sem prensagem adicional": "Informe quanto tempo o bagaço aguarda a retirada e se há líquido livre no recipiente.",
        "Seco ou desidratado": "Apresente a pesagem após a secagem e o teor de umidade disponível."
      },
      "citrico-contato": {
        "Junto com água de lavagem": "Identifique a etapa de lavagem e os produtos de limpeza que chegam a esse fluxo.",
        "Junto com outros resíduos da fábrica": "Relacione os outros materiais e estime a participação de cada um, se conhecida."
      }
    },
    "bagaco-uva": {
      "uva-processo": {
        "Vinificação após a fermentação": "Informe a data da prensagem e como o material vem sendo armazenado desde então.",
        "Mais de um processo": "Indique se a unidade mantém separados os lotes do suco e da vinificação."
      },
      "uva-engacos": {
        "Sim, seguem misturados": "Inclua uma foto da mistura na saída da prensa para mostrar a proporção de hastes e cascas.",
        "São retirados à parte": "Use o peso do bagaço após a retirada dos engaços na estimativa."
      }
    },
    "carocos-frutas": {
      "caroco-fruta": {
        "Várias frutas misturadas": "Relacione as frutas presentes e os meses em que essa composição muda."
      },
      "caroco-polpa": {
        "Há polpa aderida aos caroços": "Indique o tempo entre o despolpamento e a retirada para avaliação das condições do lote.",
        "Caroços e polpa são recolhidos juntos": "Informe o peso conjunto e se a unidade já mede a quantidade de polpa separadamente."
      }
    },
    "hortifruti-descarte": {
      "hortifruti-embalagem": {
        "Bandejas, filmes ou etiquetas": "Informe se a equipe consegue retirar as embalagens na origem e qual quantidade sobra após a separação.",
        "Resíduos de varrição ou outros materiais": "Identifique os materiais recolhidos junto com os vegetais e o ponto da mistura."
      },
      "hortifruti-estado": {
        "Em deterioração": "Informe há quanto tempo ocorreu o descarte e qual é a janela disponível para retirada."
      }
    },
    "casca-palha-cafe": {
      "cafe-casca-etapa": {
        "As duas frações são reunidas": "Anote os volumes gerados no descascamento úmido e no beneficiamento seco, se a unidade os registra."
      },
      "cafe-casca-condicao": {
        "Úmido ou com polpa aderida": "Indique o tempo de armazenagem e se a pesagem corresponde ao material úmido.",
        "Ensacado ou compactado após secagem": "Informe a quantidade de volumes e o peso líquido médio após a secagem."
      }
    },
    "agua-processamento-cafe": {
      "cafe-agua-etapa": {
        "Várias águas de processo reunidas": "Identifique as etapas ligadas ao tanque, inclusive a limpeza de equipamentos quando houver."
      },
      "cafe-agua-solidos": {
        "O líquido segue com os sólidos": "Informe a presença de cascas ou polpa em suspensão e o equipamento disponível para transferir o lote.",
        "Decantação": "Identifique se a retirada abrangerá o líquido superior, o material de fundo ou ambos."
      }
    },
    "bagaco-cana": {
      "cana-bagaco-forma": {
        "Enfardado ou prensado": "Informe a massa por fardo e o equipamento disponível para carregá-lo.",
        "Solto em pilha": "Indique como a pilha é carregada e se há pesagem do veículo na saída."
      },
      "cana-bagaco-umidade": {
        "Somente média da safra": "Informe o período da média e se o lote ficou exposto à chuva desde a moagem.",
        "Ainda não medimos": "Indique se o peso informado corresponde ao bagaço recém-moído ou após armazenamento."
      }
    },
    "torta-filtro-cana": {
      "torta-mistura": {
        "É misturada com cinzas": "Identifique a origem da cinza e a proporção registrada na mistura.",
        "Recebe outra mistura": "Descreva os materiais acrescentados e como suas quantidades são registradas."
      },
      "torta-estado": {
        "Úmida, com líquido livre": "Informe como o líquido drenado é recolhido e se acompanha a carga.",
        "Seca ou desidratada": "Use a massa da torta após o desaguamento ou a secagem."
      }
    },
    "vinhaca": {
      "vinhaca-concentracao": {
        "Concentrada": "Se houver medição, informe o teor de sólidos e a densidade da vinhaça concentrada.",
        "Misturada com outros líquidos": "Identifique os líquidos acrescentados e a etapa em que entram no tanque."
      },
      "vinhaca-retirada": {
        "Tanque sem sistema de bombeamento próprio": "Confirme o acesso do veículo e a necessidade de bomba e mangueiras para a retirada.",
        "Reservatório ou lagoa": "Indique a distância entre o ponto de sucção e o local acessível ao veículo."
      }
    },
    "serragem-maravalha": {
      "madeira-origem": {
        "Madeira tratada, pintada ou envernizada": "Identifique o tratamento, a tinta ou o verniz usado, com a ficha do produto quando disponível.",
        "Painéis com resinas ou colas": "Relacione os tipos de painel e os revestimentos presentes no lote.",
        "Mais de uma dessas origens": "Informe quais origens são reunidas e se alguma fração permanece separada."
      },
      "madeira-fracao": {
        "Mistura recolhida na aspiração ou varrição": "Verifique quais máquinas ou pisos contribuem para o mesmo recipiente."
      }
    },
    "podas-galhadas": {
      "poda-forma": {
        "Galhos inteiros": "Informe o comprimento aproximado dos maiores galhos e o acesso ao ponto de carga.",
        "Galhos inteiros e material triturado": "Indique o volume de cada pilha e se ambas entram na mesma retirada."
      },
      "poda-origem": {
        "Retirada de plantas com suspeita de doença": "Registre a espécie e o motivo da retirada. Reúna a orientação fitossanitária recebida, se houver."
      }
    },
    "substrato-viveiro": {
      "substrato-motivo": {
        "Descarte de mudas por problema sanitário": "Identifique as espécies, o problema observado e os tratamentos registrados no viveiro."
      },
      "substrato-fracao": {
        "Ainda dentro de bandejas ou tubetes": "Informe quantos recipientes estão cheios e se serão esvaziados antes da retirada.",
        "Junto com raízes ou restos de mudas": "Descreva a proporção aproximada de restos vegetais e se há tutores ou etiquetas misturados."
      }
    },
    "cinzas-fornos-caldeiras": {
      "cinza-combustivel": {
        "Combustíveis mistos ou de outra origem": "Reúna os registros dos combustíveis usados durante a geração do lote."
      },
      "cinza-retencao": {
        "Filtro ou sistema de exaustão": "Identifique o filtro de origem e verifique se a análise disponível é dessa fração fina.",
        "Os dois materiais são misturados": "Informe como a cinza de fundo e a de filtro são reunidas e se o lote misto tem análise própria."
      }
    },
    "lodo-efluentes-agroindustriais": {
      "lodo-correntes": {
        "Águas industriais e esgoto sanitário": "Identifique as duas contribuições à estação e reúna as análises do lodo gerado nesse período.",
        "Mais de uma origem industrial": "Liste os processos atendidos pela estação e as variações de produção que alteram o lodo."
      },
      "lodo-forma": {
        "Torta após desaguamento": "Informe o teor de sólidos, se medido, e o peso da torta já desaguada.",
        "Líquido bombeável": "Indique o ponto de transferência, o volume disponível e se há bomba na unidade."
      }
    },
    "liquido-origem-bovina": {
      "bovino-fracao": {
        "Fração de hemácias": "Informe como a fração foi separada e se houve adição de conservante ou anticoagulante.",
        "Plasma": "Reúna o registro de separação e as condições de conservação desde a coleta.",
        "Outra fração ou mistura": "Relacione as frações que compõem o líquido e a etapa em que foram reunidas."
      },
      "bovino-mistura": {
        "Há mistura com águas de lavagem": "Identifique a origem das águas e a presença conhecida de detergentes ou outros produtos de limpeza.",
        "A separação varia por remessa": "Registre a condição desta remessa e mantenha o volume de cada lote identificado."
      }
    }
  };

  function consultar(idResiduo, respostas) {
    if (!Object.hasOwn(orientacoes, idResiduo) || !respostas || typeof respostas !== "object") return [];

    const resultado = [];
    for (const [idPergunta, porOpcao] of Object.entries(orientacoes[idResiduo])) {
      if (!Object.hasOwn(respostas, idPergunta)) continue;
      const opcao = respostas[idPergunta];
      if (typeof opcao === "string" && Object.hasOwn(porOpcao, opcao)) resultado.push(porOpcao[opcao]);
    }
    return resultado;
  }

  window.OrientacoesDoLote = { consultar };
})();
