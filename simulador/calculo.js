/* Valores em reais por lote. A unidade da tarifa é independente da unidade da carga.
   A seleção e a vigência das referências comerciais pertencem ao catálogo de preços. */
(function (raiz) {
  'use strict';

  const modalidades = ['incluso', 'km', 'fechado', 'porViagem', 'direto', 'entregaCliente', 'somenteDestino', 'pendente'];
  const vazio = valor => valor === null || valor === undefined ||
    (typeof valor === 'string' && valor.trim() === '');

  function numero(valor) {
    if (typeof valor === 'number') return Number.isFinite(valor) ? valor : null;
    if (typeof valor !== 'string') return null;
    const texto = valor.trim();
    // Com vírgula, o ponto só pode separar grupos de milhares. Sem vírgula, um ponto é decimal.
    const brasileiro = /^[+-]?(?:\d+|\d{1,3}(?:\.\d{3})+),\d+$/.test(texto);
    const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(texto);
    const milhares = /^[+-]?\d{1,3}(?:\.\d{3}){2,}$/.test(texto);
    if (!brasileiro && !decimal && !milhares) return null;
    const normalizado = brasileiro || milhares ? texto.replace(/\./g, '').replace(',', '.') : texto;
    const resultado = Number(normalizado);
    return Number.isFinite(resultado) ? resultado : null;
  }

  // Preserva o decimal informado até aplicar o teto das viagens ou arredondar a
  // rubrica ao centavo. Assim, 0,1 kg × R$ 1,15/kg fecha em R$ 0,12.
  function fracao(valor) {
    if (Array.isArray(valor)) return valor;
    const [mantissa, exp = '0'] = String(valor).split('e');
    const [inteiro, casas = ''] = mantissa.split('.');
    const expoente = Number(exp) - casas.length;
    return [BigInt(inteiro + casas) * 10n ** BigInt(Math.max(0, expoente)), 10n ** BigInt(Math.max(0, -expoente))];
  }

  function somarFracoes(a, b, sinal = 1n) {
    const [n, d] = fracao(a);
    const [m, e] = fracao(b);
    return [n * e + sinal * m * d, d * e];
  }

  function razao(numeradores, divisores) {
    let numerador = 1n;
    let denominador = 1n;
    for (const valor of numeradores) {
      const [n, d] = fracao(valor);
      numerador *= n;
      denominador *= d;
    }
    for (const valor of divisores) {
      const [n, d] = fracao(valor);
      numerador *= d;
      denominador *= n;
    }
    return [numerador, denominador];
  }

  function reais(centavos) {
    return centavos === null ? null : centavos / 100;
  }

  // Compara decimais como inteiros para que, por exemplo, 0,14 / 0,02 ocupe sete viagens.
  // Um excedente real, mesmo pequeno, exige outra viagem.
  function tetoDeViagens(quantidade, fator, divisor, capacidade) {
    const [acima, abaixo] = razao([quantidade, fator], [divisor, capacidade]);
    const viagens = Number((acima + abaixo - 1n) / abaixo);
    return Number.isSafeInteger(viagens) ? viagens : null;
  }

  function calcular(entrada = {}) {
    const dados = entrada && typeof entrada === 'object' ? entrada : {};
    const pendencias = [];
    const erros = [];
    const pendenciasPeriodo = [];
    const errosPeriodo = [];

    function pendente(rotulo, mensagem) {
      if (!pendencias.includes(rotulo)) pendencias.push(rotulo);
      if (mensagem && !erros.includes(mensagem)) erros.push(mensagem);
    }

    function opcao(chave, opcoes, padrao, rotulo) {
      const valor = dados[chave];
      if (vazio(valor) && padrao !== null) return padrao;
      if (opcoes.includes(valor)) return valor;
      pendente(rotulo, vazio(valor) ? null : rotulo + ': opção desconhecida.');
      return null;
    }

    function ler(chave, rotulo, regra = 'naoNegativo', periodo = false) {
      const faltas = periodo ? pendenciasPeriodo : pendencias;
      const invalidos = periodo ? errosPeriodo : erros;
      const valor = dados[chave];
      if (vazio(valor)) {
        faltas.push(rotulo);
        return null;
      }
      const n = numero(valor);
      const valido = n !== null && (regra === 'inteiroPositivo' ? Number.isSafeInteger(n) && n > 0 :
        regra === 'positivo' ? n > 0 : regra === 'percentual' ? n >= 0 && n <= 100 : n >= 0);
      if (valido) return n;
      const requisito = regra === 'inteiroPositivo' ? 'use um número inteiro maior que zero' :
        regra === 'positivo' ? 'use um número maior que zero' :
        regra === 'percentual' ? 'use um número entre zero e 100' : 'use um número igual ou maior que zero';
      faltas.push(rotulo);
      invalidos.push(rotulo + ': ' + requisito + '.');
      return null;
    }

    function rubrica(fatores, rotulo, divisores = []) {
      const [n, d] = razao([100, ...fatores], divisores);
      const centavos = Number((2n * n + d) / (2n * d));
      if (Number.isSafeInteger(centavos)) return centavos;
      pendente(rotulo, rotulo + ': o valor excede o limite de cálculo.');
      return null;
    }

    const baseTarifa = opcao('baseTarifa', ['t', 'kg', 'm3'], 't', 'Unidade da tarifa de destinação');
    const origemTarifa = opcao('origemTarifa', ['informada', 'comercial', 'ilustrativa', 'pesquisa'], 'informada', 'Origem da tarifa');
    const escopoFrete = opcao('modoFrete', modalidades, 'pendente', 'Modalidade de transporte') || 'pendente';
    const freteDireto = escopoFrete === 'direto';
    const formaFrete = freteDireto
      ? opcao('formaFreteDireto', ['km', 'porViagem', 'fechado', 'pendente'], 'pendente', 'Forma de cobrança direta')
      : escopoFrete;
    const freteSeparado = !['incluso', 'somenteDestino', 'entregaCliente'].includes(escopoFrete);
    const porViagem = formaFrete === 'porViagem' || formaFrete === 'km';
    const modoViagens = porViagem
      ? opcao('modoViagens', ['manual', 'capacidade'], 'manual', 'Forma de calcular viagens') : null;
    const limite = modoViagens === 'capacidade'
      ? opcao('limiteCapacidade', ['peso', 'volume', 'ambos'], null, 'Limites de carga do veículo') : null;
    const usaPeso = limite === 'peso' || limite === 'ambos';
    const usaVolume = limite === 'volume' || limite === 'ambos';
    const precisaMassa = baseTarifa === 't' || baseTarifa === 'kg' || usaPeso;
    const precisaVolume = baseTarifa === 'm3' || usaVolume;
    const unidade = dados.unidade === 'm³' ? 'm3' : dados.unidade;
    const emMassa = unidade === 't' || unidade === 'kg';
    const emVolume = ['m3', 'L', 'l'].includes(unidade);
    const quantidade = ler('quantidade', 'Quantidade por lote', 'positivo');
    if (!emMassa && !emVolume) {
      pendente('Unidade da quantidade', vazio(unidade) ? null : 'Unidade da quantidade: escolha kg, t, L ou m³.');
    }
    const precisaDensidade = (emVolume && precisaMassa) || (emMassa && precisaVolume);
    const densidade = precisaDensidade
      ? ler('densidadeKgM3', 'Densidade medida ou informada (kg/m³)', 'positivo') : numero(dados.densidadeKgM3);
    // Cada par representa: quantidade original × fator / divisor.
    let peso = null;
    let volume = null;
    if (emMassa) {
      peso = [1, unidade === 'kg' ? 1000 : 1];
      if (densidade > 0) volume = [unidade === 'kg' ? 1 : 1000, densidade];
    } else if (emVolume) {
      volume = [1, unidade === 'm3' ? 1 : 1000];
      if (densidade > 0) peso = [densidade, unidade === 'm3' ? 1000 : 1000000];
    }
    function converter(fatores, necessaria, rotulo) {
      if (quantidade === null || !fatores) return null;
      const valor = quantidade * (fatores[0] / fatores[1]);
      if (Number.isFinite(valor) && valor > 0) return valor;
      if (necessaria) pendente(rotulo, 'Quantidade e densidade fora do intervalo de cálculo.');
      return null;
    }
    const massaT = converter(peso, precisaMassa, 'Massa calculada');
    const volumeM3 = converter(volume, precisaVolume, 'Volume calculado');
    const tarifas = {
      t: ['tarifaPorTonelada', 'Tarifa de destinação ou tarifa global (R$/t)'],
      kg: ['tarifaPorKg', 'Tarifa de destinação ou tarifa global (R$/kg)'],
      m3: ['tarifaPorM3', 'Tarifa de destinação ou tarifa global (R$/m³)']
    };
    const separar = dados.separarRejeito === true;
    let massaAceitaT = null;
    let massaRejeitoT = null;
    let principalC = null;
    let rejeitoC = null;
    const conflitoIncluso = escopoFrete === 'incluso' && (dados.logisticaIncluida === false ||
      (['comercial', 'pesquisa'].includes(origemTarifa) && dados.logisticaIncluida !== true));
    const conflitoSeparado = escopoFrete !== 'incluso' && dados.logisticaIncluida === true;
    if (conflitoIncluso || conflitoSeparado) {
      pendente('Compatibilizar a tarifa com a modalidade de transporte');
    }
    if (separar && (!['t', 'kg'].includes(baseTarifa) || escopoFrete === 'incluso' || dados.logisticaIncluida === true)) {
      pendente('Separar rejeito exige tarifas em massa com o frete fora da destinação.');
    } else if (separar) {
      const percentual = ler('percentualRejeito', 'Percentual de rejeito sobre a massa recebida', 'percentual');
      const principalSemMassa = massaT !== null && percentual === 100;
      const rejeitoSemMassa = massaT !== null && percentual === 0;
      const tarifa = principalSemMassa ? null : ler(...tarifas[baseTarifa]);
      const tarifaRejeito = rejeitoSemMassa ? null : ler('tarifaRejeitoPorT', 'Tarifa separada de destinação do rejeito (R$/t)');
      if (massaT !== null && percentual !== null) {
        massaAceitaT = massaT * ((100 - percentual) / 100);
        massaRejeitoT = massaT * (percentual / 100);
        if (principalSemMassa) principalC = 0;
        else if (tarifa !== null) {
          const percentualAceito = somarFracoes(100, percentual, -1n);
          principalC = rubrica([quantidade, peso[0], percentualAceito, baseTarifa === 'kg' ? 1000 : 1, tarifa], 'Destinação principal', [peso[1], 100]);
        }
        if (rejeitoSemMassa) rejeitoC = 0;
        else if (tarifaRejeito !== null) rejeitoC = rubrica([quantidade, peso[0], percentual, tarifaRejeito], 'Destinação do rejeito', [peso[1], 100]);
      }
    } else {
      const tarifa = baseTarifa ? ler(...tarifas[baseTarifa]) : null;
      const medida = baseTarifa === 'm3' ? volumeM3 : massaT;
      if (tarifa !== null && medida !== null) {
        const [fator, divisor] = baseTarifa === 'm3' ? volume : peso;
        principalC = rubrica([quantidade, fator, baseTarifa === 'kg' ? 1000 : 1, tarifa], 'Serviço de destinação', [divisor]);
      }
    }
    const servicoC = principalC !== null && (!separar || rejeitoC !== null) && Number.isSafeInteger(principalC + (rejeitoC || 0))
      ? principalC + (rejeitoC || 0) : null;

    let viagensCalculadas = null;
    if (modoViagens === 'manual') {
      viagensCalculadas = ler('viagens', 'Número de viagens por lote', 'inteiroPositivo');
    } else if (modoViagens === 'capacidade' && limite) {
      const quantidades = [];
      function contarViagens(chave, rotulo, fatores, medida) {
        const capacidade = ler(chave, rotulo, 'positivo');
        if (capacidade === null || medida === null) return null;
        const n = tetoDeViagens(quantidade, fatores[0], fatores[1], capacidade);
        if (n === null) pendente('Número de viagens por lote', 'O número de viagens excede o limite de cálculo.');
        return n;
      }
      if (usaPeso) quantidades.push(contarViagens('capacidadeT', 'Capacidade útil por peso (t/viagem)', peso, massaT));
      if (usaVolume) quantidades.push(contarViagens('capacidadeM3', 'Capacidade útil por volume (m³/viagem)', volume, volumeM3));
      if (quantidades.every(n => n !== null)) viagensCalculadas = Math.max(...quantidades);
    }

    let kmFaturaveisPorViagem = null;
    let percursoExato = null;
    let freteC = null;
    if (formaFrete === 'km') {
      const modoDistancia = opcao('modoDistancia', ['faturavel', 'idaVolta'], 'faturavel', 'Base da distância');
      if (modoDistancia === 'idaVolta') {
        const ida = ler('kmIda', 'Distância de ida por viagem (km)');
        const volta = dados.retornoIgual === true ? ida : ler('kmVolta', 'Distância de retorno por viagem (km)');
        if (ida !== null && volta !== null) {
          kmFaturaveisPorViagem = ida + volta;
          percursoExato = somarFracoes(ida, volta);
        }
      } else if (modoDistancia === 'faturavel') {
        kmFaturaveisPorViagem = ler('kmPorViagem', 'Quilômetros faturáveis por viagem');
      }
      const valorKm = ler('tarifaKm', 'Valor por quilômetro (R$/km)');
      if (kmFaturaveisPorViagem !== null && !Number.isFinite(kmFaturaveisPorViagem)) {
        kmFaturaveisPorViagem = null;
        pendente('Percurso faturável', 'O percurso excede o limite de cálculo.');
      }
      if (kmFaturaveisPorViagem !== null && valorKm !== null && viagensCalculadas !== null) {
        freteC = rubrica([percursoExato ?? kmFaturaveisPorViagem, valorKm, viagensCalculadas], 'Transporte');
      }
    } else if (formaFrete === 'porViagem') {
      const valorViagem = ler('fretePorViagem', 'Frete cotado por viagem (R$/viagem)');
      if (valorViagem !== null && viagensCalculadas !== null) freteC = rubrica([valorViagem, viagensCalculadas], 'Transporte');
    } else if (formaFrete === 'fechado') {
      const fechado = ler('freteFechado', 'Frete fechado do lote (R$)');
      if (fechado !== null) freteC = rubrica([fechado], 'Transporte');
    } else if (freteSeparado) {
      pendencias.push(freteDireto ? 'Cotação do transporte pago diretamente' : 'Definição do transporte');
    }

    const cargaAtiva = dados.incluirCarga === true;
    let cargaC = null;
    if (cargaAtiva) {
      const carga = ler('cargaPorLote', 'Carregamento cobrado à parte por lote (R$)');
      if (carga !== null) cargaC = rubrica([carga], 'Carregamento');
    }
    const assessoriaAtiva = dados.incluirAssessoria === true;
    let assessoriaC = null;
    if (assessoriaAtiva) {
      const horas = ler('horasAssessoria', 'Horas de assessoria técnica por lote', 'positivo');
      const tarifaHora = ler('tarifaHoraAssessoria', 'Honorários de referência (R$/h)');
      if (horas !== null && tarifaHora !== null) assessoriaC = rubrica([horas, tarifaHora], 'Assessoria técnica');
    }
    const adicionalAtivo = dados.incluirAdicionais === true ||
      (dados.incluirAdicionais !== false && !vazio(dados.adicionaisPorLote));
    let adicionaisC = null;
    if (adicionalAtivo) {
      const adicional = ler('adicionaisPorLote', 'Serviços adicionais por lote (R$)');
      if (adicional !== null) adicionaisC = rubrica([adicional], 'Serviços adicionais');
    }

    const bloqueios = Array.isArray(dados.bloqueiosCotacao)
      ? dados.bloqueiosCotacao.filter(v => typeof v === 'string' && v.trim()) : [];
    for (const bloqueio of bloqueios) pendente(bloqueio.trim());
    const conhecidos = [principalC, rejeitoC, conflitoSeparado ? null : freteC, cargaC, assessoriaC, adicionaisC].filter(valor => valor !== null);
    let subtotalC = conhecidos.length ? conhecidos.reduce((soma, item) => soma + item, 0) : null;
    if (subtotalC !== null && !Number.isSafeInteger(subtotalC)) {
      subtotalC = null;
      pendencias.push('Conferência do subtotal');
      erros.push('A soma dos valores excede o limite de cálculo.');
    }
    const completo = pendencias.length === 0 && erros.length === 0 && subtotalC !== null;
    const totalC = completo ? subtotalC : null;
    const porTonelada = totalC !== null && massaT > 0 ? reais(totalC) / massaT : null;

    const lotesPorPeriodo = vazio(dados.lotesPorPeriodo) ? null :
      ler('lotesPorPeriodo', 'Lotes por período', 'inteiroPositivo', true);
    function projetar(centavos) {
      if (centavos === null || lotesPorPeriodo === null) return null;
      const soma = centavos * lotesPorPeriodo;
      if (Number.isSafeInteger(soma)) return reais(soma);
      if (!errosPeriodo.length) {
        pendenciasPeriodo.push('Conferência do valor do período');
        errosPeriodo.push('O valor projetado para o período excede o limite de cálculo.');
      }
      return null;
    }

    // O frete direto compõe o dispêndio do gerador, mas fica fora da fatura do serviço modelado.
    const faturaDefinida = !bloqueios.length && !conflitoIncluso && !conflitoSeparado && servicoC !== null &&
      (!adicionalAtivo || adicionaisC !== null) && (!cargaAtiva || cargaC !== null) && (!assessoriaAtiva || assessoriaC !== null) &&
      (freteDireto || !freteSeparado || freteC !== null);
    const faturaC = faturaDefinida ? servicoC + (cargaC || 0) + (assessoriaC || 0) + (adicionaisC || 0) + (freteDireto ? 0 : freteC || 0) : null;
    return {
      massaT, volumeM3, baseTarifa, origemTarifa, viagensCalculadas, kmFaturaveisPorViagem,
      massaAceitaT, massaRejeitoT, destinoPrincipal: reais(principalC), destinoRejeito: reais(rejeitoC),
      servico: reais(servicoC), frete: reais(freteC), carga: reais(cargaC), assessoria: reais(assessoriaC), adicionais: reais(adicionaisC),
      subtotal: reais(subtotalC), total: reais(totalC),
      porTonelada: Number.isFinite(porTonelada) ? porTonelada : null,
      porM3: totalC !== null && volumeM3 > 0 && Number.isFinite(reais(totalC) / volumeM3) ? reais(totalC) / volumeM3 : null,
      subtotalPeriodo: projetar(subtotalC), totalPeriodo: projetar(totalC), lotesPorPeriodo,
      escopoFrete, freteDireto, faturaServico: Number.isSafeInteger(faturaC) ? reais(faturaC) : null,
      pagamentoDireto: freteDireto ? reais(freteC) : null,
      completo, pendencias, erros, pendenciasPeriodo, errosPeriodo
    };
  }

  raiz.CalculoResiduos = Object.freeze({ calcular, numero });
})(typeof window !== 'undefined' ? window : globalThis);
