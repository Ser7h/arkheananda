/* Referências para o simulador. Valores de exemplo servem para demonstrar as contas.
   Uma tarifa comercial só substitui o exemplo dentro da vigência cadastrada. */
(() => {
  'use strict';

  const exemplos = {
    'sementes-soja-tratadas': 1500,
    'graos-descarte': 250,
    'impurezas-pre-limpeza': 250,
    'sabugos-milho': 200,
    'casca-arroz': 200,
    'cascas-bagaco-citricos': 300,
    'bagaco-uva': 300,
    'carocos-frutas': 200,
    'hortifruti-descarte': 300,
    'casca-palha-cafe': 200,
    'agua-processamento-cafe': 350,
    'bagaco-cana': 200,
    'torta-filtro-cana': 300,
    'vinhaca': 350,
    'serragem-maravalha': 200,
    'podas-galhadas': 200,
    'substrato-viveiro': 250,
    'cinzas-fornos-caldeiras': 450,
    'lodo-efluentes-agroindustriais': 500,
    'liquido-origem-bovina': 500
  };

  function dataValida(texto) {
    if (typeof texto !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(texto)) return false;
    const data = new Date(texto + 'T12:00:00Z');
    return Number.isFinite(data.getTime()) && data.toISOString().slice(0, 10) === texto;
  }

  function validarTarifa(registro) {
    return Boolean(registro && typeof registro === 'object' &&
      Number.isFinite(registro.tarifaPorTonelada) && registro.tarifaPorTonelada >= 0 &&
      registro.tarifaPorTonelada <= 10000000 &&
      typeof registro.descricao === 'string' && registro.descricao.trim().length >= 5 &&
      registro.descricao.trim().length <= 180 && dataValida(registro.inicio) &&
      dataValida(registro.validade) && registro.inicio <= registro.validade);
  }

  function hoje() {
    const formatador = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Bahia', year: 'numeric', month: '2-digit', day: '2-digit'
    });
    const partes = Object.fromEntries(formatador.formatToParts(new Date()).map(p => [p.type, p.value]));
    return partes.year + '-' + partes.month + '-' + partes.day;
  }

  function consultar(id, dia = hoje()) {
    if (!Object.hasOwn(exemplos, id)) return null;
    const tabela = window.TARIFAS_COMERCIAIS || {};
    const tarifa = Object.hasOwn(tabela, id) ? tabela[id] : null;
    if (validarTarifa(tarifa) && dataValida(dia) && tarifa.inicio <= dia && dia <= tarifa.validade) {
      return {
        origem: 'comercial', tarifaPorTonelada: tarifa.tarifaPorTonelada,
        descricao: tarifa.descricao.trim(), validade: tarifa.validade, logisticaIncluida: false
      };
    }
    return consultarExemplo(id);
  }

  function consultarExemplo(id) {
    if (!Object.hasOwn(exemplos, id)) return null;
    return {
      origem: 'ilustrativa', tarifaPorTonelada: exemplos[id], validade: null, logisticaIncluida: false,
      descricao: 'Valor de exemplo para calcular a destinação. O preço do serviço depende da avaliação do lote.'
    };
  }

  window.PrecosResiduos = Object.freeze({ consultar, consultarExemplo, validarTarifa });
})();
