(() => {
  'use strict';

  const el = id => document.getElementById(id);
  if (document.documentElement.dataset.falhaDeScript ||
      !Array.isArray(window.CATALOGO_RESIDUOS) || !window.CalculoResiduos || !window.PrecosResiduos) {
    return;
  }
  const materiais = new Map(window.CATALOGO_RESIDUOS.map(item => [item.id, item]));
  const moeda = new Intl.NumberFormat('pt-BR', {style:'currency', currency:'BRL'});
  const moedaTarifa = new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL',maximumFractionDigits:10});
  const numeros = new Intl.NumberFormat('pt-BR', {maximumFractionDigits:6});
  const unidades = { t:'Toneladas (t)', kg:'Quilogramas (kg)', m3:'Metros cúbicos (m³)', L:'Litros (L)' };
  const sigla = u => u === 'm3' ? 'm³' : u;
  const periodoNome = {lote:'lote único',semanal:'semana',mensal:'mês',anual:'ano'};
  const camposLote = ['quantidade','unidade','densidade','dado-tecnico','observacao','municipio','uf','origens','condicao','frequencia','repeticoes','status-destino','destino-lote','bags-acai'];
  const camposPreco = ['base-tarifa','cenario-destino','modo-frete','forma-direto','frete','frete-viagem','modo-distancia','retorno-igual','km','km-ida','km-volta','tarifa-km','modo-viagens','limite-capacidade','capacidade-t','capacidade-m3','viagens','separar-rejeito','percentual-rejeito','tarifa-rejeito','cobertura-carga','valor-carga','incluir-adicionais','adicionais','escopo-adicionais','pesquisa-perfil','pesquisa-eixos','pesquisa-km','pesquisa-retorno','pesquisa-km-volta','pesquisa-origens','incluir-assessoria','horas-assessoria'].filter(id=>el(id));
  const pesquisa = window.InterfacePesquisa;
  const estados = new Map();
  const chaveSessao='arkheananda.simulador.r03';
  const canalWhatsApp = el('abrir-whatsapp');
  const enderecoWhatsApp = canalWhatsApp.href;
  let item, estado, fonte = 'pesquisa', sugestao, resumoParaCopiar = '';
  const valor = id => el(id).value.trim();
  const escolhido = id => el(id).selectedOptions[0]?.text || 'A confirmar';
  const numero = id => el(id).validity.badInput ? NaN : (el(id).value === '' ? null : el(id).valueAsNumber);
  const dinheiro = v => Number.isFinite(v) ? moeda.format(v) : 'A confirmar';
  const cotacao = v => Number.isFinite(v) && v >= 0 ? moedaTarifa.format(v) : 'A confirmar';
  const n = v => Number.isFinite(v) ? numeros.format(v) : 'a confirmar';
  const medida = (v,u) => Number.isFinite(v) ? n(v)+' '+u : 'a confirmar';
  const texto = (id,t) => { el(id).textContent = t; };
  const mostrar = (id,sim) => { el(id).hidden = !sim; };
  const tag = (nome,t) => { const x=document.createElement(nome); x.textContent=t; return x; };
  const unico = a => [...new Set(a.filter(Boolean))];
  const chaveCenario = c => [c.fonte,c.rotulo,c.unidade,c.valor].join('|');
  const lista = (id,a) => el(id).replaceChildren(...a.map(t=>tag('li',t)));
  function definicoes(id,linhas) {
    el(id).replaceChildren(...linhas.map(([k,v])=>{
      const bloco=document.createElement('div');
      bloco.append(tag('dt',k),tag('dd',v)); return bloco;
    }));
  }
  function listarCustos(linhas) {
    el('partes').replaceChildren(...linhas.map(([k,v])=>{
      const p=document.createElement('p'); p.append(tag('span',k),tag('strong',v)); return p;
    }));
  }
  function capturar(ids) {
    return Object.fromEntries(ids.map(id=>[id,el(id).type==='checkbox' ? el(id).checked : el(id).value]));
  }
  function preencher(ids,dados) {
    for (const id of ids) {
      if (el(id).type==='checkbox') el(id).checked = Boolean(dados[id]);
      else el(id).value = dados[id] ?? '';
    }
  }
  const padraoLote = capturar(camposLote);
  const padraoPreco = capturar(camposPreco);
  function salvar() {
    if (!estado) return;
    estado.lote=capturar(camposLote);
    estado.respostas=Object.fromEntries(item.perguntas.map(p=>[p.id,valor('q-'+p.id)]));
    estado.fontes[fonte]=capturar(camposPreco);
    estado.fonte=fonte;
  }
  function guardarSessao(){
    salvar();
    try{sessionStorage.setItem(chaveSessao,JSON.stringify({atual:item.id,lotes:Object.fromEntries(estados)}));}catch{}
  }
  function retomarSessao(){
    try{
      const salvos=JSON.parse(sessionStorage.getItem(chaveSessao) || '{}');
      for(const [id,s] of Object.entries(salvos.lotes || {})) {
        if(materiais.has(id) && s?.lote && s.respostas && s.fontes && s.tarifas &&
          ['pesquisa','proprio','exemplo','comercial'].includes(s.fonte)) estados.set(id,s);
      }
      if(materiais.has(salvos.atual)) return salvos.atual;
    }catch{}
    return materiais.has('podas-galhadas')?'podas-galhadas':materiais.keys().next().value;
  }
  function montarPerguntas() {
    window.ConsultaRecebimento.mostrar(item.id);
    el('unidade').replaceChildren(...item.unidades.map(u=>new Option(unidades[u],u)));
    el('perguntas').replaceChildren(...item.perguntas.map(p=>{
      const box=document.createElement('div'), label=tag('label',p.label), campo=document.createElement('select');
      campo.id='q-'+p.id; label.htmlFor=campo.id;
      campo.append(new Option('Selecione uma resposta',''),...p.opcoes.map(o=>new Option(o,o)));
      campo.value=estado.respostas[p.id] || '';
      const ajuda=tag('small',p.impacto || ''); ajuda.id='impacto-'+p.id;
      campo.setAttribute('aria-describedby',ajuda.id); box.append(label,campo,ajuda); return box;
    }));
    texto('origem-material',item.origem);
    const tecnico=item.dadoTecnico || {};
    texto('rotulo-dado-tecnico',tecnico.label || 'Medição disponível para este lote');
    el('dado-tecnico').placeholder=tecnico.exemplo || ''; texto('ajuda-tecnica',tecnico.impacto || '');
    texto('rota-avaliar',item.destinacao?.avaliar || item.observacao);
    texto('rota-confirmar',item.destinacao?.confirmar || '');
    texto('custo-da-rota',item.destinacao?.custo || '');
  }
  function atualizarTarifa() {
    const propria=fonte==='proprio';
    const c=pesquisa.destino(item.id);
    const ref=fonte==='exemplo'?window.PrecosResiduos.consultarExemplo(item.id):window.PrecosResiduos.consultar(item.id);
    if (!propria) el('base-tarifa').value=fonte==='pesquisa'?(c.unidade || (['L','m3'].includes(valor('unidade'))?'m3':'t')):'t';
    el('frete-discriminado').checked=estado.fretesConfirmados?.[chaveCenario(c)]===true;
    el('condicao-rota').checked=estado.condicoesRotas?.[chaveCenario(c)]===true;
    el('base-tarifa').disabled=!propria;
    el('tarifa').readOnly=!propria;
    el('tarifa').value=propria ? (estado.tarifas[valor('base-tarifa')] || '') : fonte==='pesquisa'?(c.tarifaDerivada?c.valor.toFixed(2):c.valor ?? ''):(ref?.tarifaPorTonelada ?? '');
    const modo=el('modo-frete');
    const pacote=fonte==='pesquisa' && c.freteIncluso===true;
    modo.querySelector('[value="incluso"]').disabled=!propria && !pacote;
    if (pacote) {
      if (modo.value!=='incluso') estado.freteAvulsoPesquisa=modo.value;
      modo.value='incluso';
    } else if (!propria && modo.value==='incluso') {
      modo.value=fonte==='pesquisa'?(estado.freteAvulsoPesquisa || 'pesquisa'):'pendente';
    }
    modo.disabled=pacote;
    mostrar('estimar-frete',!pacote);
    mostrar('abrir-frete',!pacote);
  }
  function aplicarFonte() {
    const padrao={...padraoPreco,'cenario-destino':'','pesquisa-perfil':sugestao.perfil,'pesquisa-eixos':sugestao.eixos,
      'modo-frete':fonte==='pesquisa'?'pesquisa':'pendente','modo-viagens':fonte==='pesquisa'?'manual':'capacidade','viagens':''};
    preencher(camposPreco,{...padrao,...estado.fontes[fonte]});
    atualizarTarifa();
  }
  function chaveDestino(){
    return fonte==='pesquisa'?'pesquisa:'+chaveCenario(pesquisa.destino(item.id)):fonte;
  }
  function registrarDestino(){
    estado.destinosPorRota ??= {};
    estado.destinosPorRota[chaveDestino()]={status:valor('status-destino'),local:valor('destino-lote')};
  }
  function restaurarDestino(){
    const destino=estado.destinosPorRota?.[chaveDestino()];
    el('status-destino').value=destino?.status || 'consultar';
    el('destino-lote').value=destino?.local || '';
  }
  function montarMaterial(id) {
    salvar();
    item=materiais.get(id);
    if (!estados.has(id)) {
      const ref=window.PrecosResiduos.consultar(id);
      estados.set(id,{lote:{...padraoLote,unidade:item.unidades[0]},respostas:{},fontes:{},tarifas:{},
        fonte:ref?.origem==='comercial' && !item.cotacaoEspecifica ? 'comercial' : 'pesquisa'});
    }
    estado=estados.get(id); fonte=estado.fonte;
    const vigente=window.PrecosResiduos.consultar(id)?.origem==='comercial';
    if(fonte==='comercial' && !vigente){fonte='pesquisa';estado.fonte=fonte;}
    mostrar('opcao-comercial',vigente);
    sugestao=pesquisa.opcoes(id,estado.respostas['torta-etapa']);
    montarPerguntas(); preencher(camposLote,estado.lote);
    document.querySelector('input[name="base"][value="'+fonte+'"]').checked=true;
    aplicarFonte();
    restaurarDestino();
  }
  function mudarFonte(nova) {
    if (nova===fonte) return;
    registrarDestino();
    estado.fontes[fonte]=capturar(camposPreco);
    if(!estado.fontes[nova]) {
      estado.fontes[nova]={...estado.fontes[fonte],'base-tarifa':'t','separar-rejeito':false};
      if (fonte==='pesquisa' && pesquisa.destino(item.id).freteIncluso) estado.fontes[nova]['modo-frete']='pendente';
    }
    fonte=nova; estado.fonte=fonte; aplicarFonte();
    restaurarDestino();
  }
  function localWhatsApp() {
    const cidade=valor('municipio');
    const municipio=/^[\p{L}\p{M}'’ -]{2,65}$/u.test(cidade) && !/^(rua|avenida|rodovia|estrada|fazenda|sítio|sitio)\s/i.test(cidade);
    return [municipio?cidade:'',valor('uf')].filter(Boolean).join(' / ') || 'a confirmar';
  }
  function lerEntrada(bloqueios) {
    const base=valor('base-tarifa'), preco=fonte==='pesquisa'?(pesquisa.destino(item.id).valor ?? null):numero('tarifa');
    const dividir=fonte==='proprio' && base!=='m3' && valor('modo-frete')!=='incluso' && el('separar-rejeito').checked;
    const exigeCarga=['Será necessário levar equipamento','Carregamento manual previsto'].includes(valor('condicao'));
    if(exigeCarga && !valor('cobertura-carga')) bloqueios.push('Definir quem paga pelo carregamento ou mobilização indicado no lote.');
    return {
      quantidade:numero('quantidade'), unidade:valor('unidade'), densidadeKgM3:numero('densidade'),
      baseTarifa:base,tarifaPorTonelada:base==='t'?preco:null,tarifaPorKg:base==='kg'?preco:null,tarifaPorM3:base==='m3'?preco:null,
      origemTarifa:({proprio:'informada',comercial:'comercial',pesquisa:'pesquisa',exemplo:'ilustrativa'})[fonte],
      modoFrete:valor('modo-frete'), formaFreteDireto:valor('forma-direto'),
      logisticaIncluida:fonte==='pesquisa' && pesquisa.destino(item.id).freteIncluso===true ? true : undefined,
      modoDistancia:valor('modo-distancia'),kmIda:numero('km-ida'),kmVolta:numero('km-volta'),retornoIgual:el('retorno-igual').checked,
      kmPorViagem:numero('km'),tarifaKm:numero('tarifa-km'),modoViagens:valor('modo-viagens'),limiteCapacidade:valor('limite-capacidade'),
      capacidadeT:numero('capacidade-t'),capacidadeM3:numero('capacidade-m3'),viagens:numero('viagens'),
      freteFechado:numero('frete'),fretePorViagem:numero('frete-viagem'),
      separarRejeito:dividir, percentualRejeito:numero('percentual-rejeito'),tarifaRejeitoPorT:numero('tarifa-rejeito'),
      exigeCarga,incluirCarga:exigeCarga && valor('cobertura-carga')==='adicional',cargaPorLote:numero('valor-carga'),
      incluirAdicionais:el('incluir-adicionais').checked, adicionaisPorLote:numero('adicionais'),
      ...(window.AssessoriaReferencia?.entrada() || {}),
      lotesPorPeriodo:valor('frequencia')==='lote'?1:numero('repeticoes'),bloqueiosCotacao:bloqueios};
  }

  function mostrarCampos(e,r,forma,recorrente) {
    const porVolume=['m3','L'].includes(e.unidade);
    const cobrarViagens=['km','porViagem','pesquisa'].includes(forma);
    const dimensionar=cobrarViagens && e.modoViagens==='capacidade';
    const usaPeso=dimensionar && e.limiteCapacidade!=='volume';
    const usaVolume=dimensionar && e.limiteCapacidade!=='peso';
    const converter = porVolume ? e.baseTarifa!=='m3'||usaPeso : e.baseTarifa==='m3'||usaVolume;
    const podeSeparar=fonte==='proprio' && e.baseTarifa!=='m3' && e.modoFrete!=='incluso';
    const variasOrigens=forma==='pesquisa' && numero('origens')>1;
    el('modo-viagens').querySelector('[value="capacidade"]').disabled=variasOrigens;
    texto('nota-viagens',variasOrigens?'Para retiradas em origens diferentes, informe as viagens separadas pelo total manual. Se houver múltiplas paradas ou distâncias diferentes, utilize um frete cotado para o roteiro.':'Para trajetos diferentes, use o frete total cotado para o lote.');
    texto('ajuda-valor-carga',forma==='pesquisa'?'A parcela fixa da ANTT já inclui carga e descarga padrão. Lance apenas mobilização extraordinária, discriminada e fora dessa parcela.':'Informe a cobrança separada do prestador para este lote.');
    for(const [id,ativo] of [
      ['bloco-pesquisa-destino',fonte==='pesquisa'],['bloco-frete-pesquisa',forma==='pesquisa'],
      ['bloco-km-pesquisa-volta',forma==='pesquisa' && valor('pesquisa-retorno')==='obrigatorio'],['bloco-origens-pesquisa',forma==='pesquisa' && numero('origens')>1],
      ['bloco-cobertura-carga',e.exigeCarga],['bloco-valor-carga',e.incluirCarga],
      ['bloco-densidade',converter || porVolume],['bloco-repeticoes',recorrente],['nota-origens',numero('origens')>1],
      ['bloco-direto',r.freteDireto],['bloco-fechado',forma==='fechado'],['bloco-frete-viagem',forma==='porViagem'],
      ['bloco-km',forma==='km'],['bloco-ida',e.modoDistancia==='idaVolta'],['bloco-retorno-igual',e.modoDistancia==='idaVolta'],
      ['bloco-volta',e.modoDistancia==='idaVolta' && !e.retornoIgual],['bloco-percurso',e.modoDistancia==='faturavel'],
      ['bloco-numero-viagens',cobrarViagens],['bloco-viagens-manuais',!dimensionar],['bloco-limite',dimensionar],
      ['bloco-carga',usaPeso],['bloco-volume',usaVolume],['bloco-adicionais',e.incluirAdicionais],
      ['opcao-rejeito',podeSeparar],['bloco-rejeito',e.separarRejeito]
    ]) mostrar(id,ativo);
    const tarifaGlobal=fonte==='proprio' && !podeSeparar;
    mostrar('nota-tarifa-global',tarifaGlobal);
    if(tarifaGlobal) texto('nota-tarifa-global',e.modoFrete==='incluso'
      ? 'Use o preço cotado para todo o lote, incluindo o transporte e o destino das frações que serão recebidas.'
      : 'A tarifa por m³ incide sobre todo o volume recebido. Se o destino cotar o rejeito à parte por massa, peça os preços em kg ou t para simular as frações.');
    texto('ajuda-densidade',converter ? 'Esta conta precisa converter peso e volume. Informe a densidade medida ou documentada para o lote.' : 'Opcional. A cobrança por volume dispensa conversão para toneladas.');
  }

  function memoria(e,r,forma,escopo,quantidade,preco,embargo,restricao) {
    const linhas=[];
    let fisico=quantidade;
    if (e.unidade==='kg' && r.massaT!==null) fisico+=' ÷ 1.000 = '+medida(r.massaT,'t');
    if (e.unidade==='L' && r.volumeM3!==null) fisico+=' ÷ 1.000 = '+medida(r.volumeM3,'m³');
    const volumetrico=['L','m3'].includes(e.unidade);
    if (e.densidadeKgM3>0 && Number.isFinite(e.densidadeKgM3) && Number.isFinite(r.massaT) && Number.isFinite(r.volumeM3)) {
      fisico+=(volumetrico?' · '+medida(r.volumeM3,'m³')+' × '+medida(e.densidadeKgM3,'kg/m³')+' ÷ 1.000 = '+medida(r.massaT,'t')
        :' · '+medida(r.massaT,'t')+' × 1.000 ÷ '+medida(e.densidadeKgM3,'kg/m³')+' = '+medida(r.volumeM3,'m³'));
    }
    linhas.push(['Quantidade do lote',fisico]);
    if(e.exigeCarga) linhas.push(['Carregamento do lote',e.incluirCarga ? dinheiro(r.carga)+' por lote.' : escolhido('cobertura-carga')+'.']);
    const base=sigla(e.baseTarifa);
    const quantPreco=e.baseTarifa==='m3'?r.volumeM3:(Number.isFinite(r.massaT)?r.massaT*(e.baseTarifa==='kg'?1000:1):null);
    if (restricao) linhas.push(['Destino fora da estimativa',restricao]);
    else if (embargo) linhas.push(['Destinação','Aguardando cotação específica para este lote.']);
    else if (e.separarRejeito) {
      linhas.push(['Separação por massa',medida(r.massaT,'t')+' recebidas · '+medida(e.percentualRejeito,'%')+' de rejeito.']);
      const qtAceita=Number.isFinite(r.massaAceitaT)?r.massaAceitaT*(e.baseTarifa==='kg'?1000:1):null;
      linhas.push(['Fração aceita',qtAceita===0 && r.destinoPrincipal===0 ? '0 '+base+' de material aceito. Sem cobrança nesta parcela.' : medida(qtAceita,base)+' × '+cotacao(preco)+'/'+base+' = '+dinheiro(r.destinoPrincipal)],
        ['Destinação do rejeito',r.massaRejeitoT===0 && r.destinoRejeito===0 ? '0 t de rejeito. Sem cobrança nesta parcela.' : medida(r.massaRejeitoT,'t')+' × '+cotacao(e.tarifaRejeitoPorT)+'/t = '+dinheiro(r.destinoRejeito)]);
    } else {
      const derivada=fonte==='pesquisa' && pesquisa.destino(item.id).tarifaDerivada;
      const parcela=derivada && Number.isFinite(quantPreco) ? medida(quantPreco,base)+' à razão de '+derivada+' = '+dinheiro(r.servico)
        : Number.isFinite(quantPreco)||Number.isFinite(preco)
        ? medida(quantPreco,base)+' × '+cotacao(preco)+'/'+base+' = '+dinheiro(r.servico)
        : 'Informe a quantidade do lote e a tarifa do destino em R$/'+base+'.';
      linhas.push([e.modoFrete==='incluso'?'Destinação e frete juntos':'Destinação',parcela]);
    }
    if (forma==='pesquisa'){
      const f=e.referenciaFrete;
      linhas.push(['Perfil e veículo do cenário',[escolhido('pesquisa-perfil'),escolhido('pesquisa-eixos'),escolhido('pesquisa-retorno')].join(' · ')]);
      if(e.modoViagens==='capacidade') linhas.push(['Dimensionamento das viagens',[
        e.limiteCapacidade!=='volume'?medida(r.massaT,'t')+' ÷ '+medida(e.capacidadeT,'t/viagem'):'',
        e.limiteCapacidade!=='peso'?medida(r.volumeM3,'m³')+' ÷ '+medida(e.capacidadeM3,'m³/viagem'):''
      ].filter(Boolean).join(' e ')+' → '+medida(f.viagens,'viagem(ns)')+'. Cada viagem iniciada conta por inteiro.']);
      linhas.push(['Piso rodoviário pesquisado',f.formula || f.pendencias.join(' ')],
        ['Transporte do lote',dinheiro(f.valor)+(Number.isFinite(f.valor)?' para '+medida(f.viagens,'viagem(ns)')+'.':'')]);
    } else if (['km','porViagem'].includes(forma)) {
      if(e.modoViagens==='capacidade'){
        const limites=[];
        if(e.limiteCapacidade!=='volume') limites.push(medida(r.massaT,'t')+' ÷ '+medida(e.capacidadeT,'t/viagem'));
        if(e.limiteCapacidade!=='peso') limites.push(medida(r.volumeM3,'m³')+' ÷ '+medida(e.capacidadeM3,'m³/viagem'));
        linhas.push(['Viagens do lote',limites.join(' e ')+' → '+medida(r.viagensCalculadas,'viagem(ns)')+'. '+(limites.length>1?'Vale o limite que exige mais viagens. ':'')+'A última carga conta como uma viagem inteira.']);
      } else linhas.push(['Viagens do lote',medida(r.viagensCalculadas,'viagem(ns)')+' na simulação.']);
      if(forma==='km') {
        if(e.modoDistancia==='idaVolta') linhas.push(['Percurso por viagem',medida(e.kmIda,'km')+' de ida + '+medida(e.retornoIgual?e.kmIda:e.kmVolta,'km')+' de retorno = '+medida(r.kmFaturaveisPorViagem,'km faturáveis')]);
        linhas.push(['Frete do lote',medida(r.kmFaturaveisPorViagem,'km/viagem')+' × '+medida(r.viagensCalculadas,'viagem(ns)')+' × '+cotacao(e.tarifaKm)+'/km = '+dinheiro(r.frete)]);
      } else linhas.push(['Frete do lote',medida(r.viagensCalculadas,'viagem(ns)')+' × '+cotacao(e.fretePorViagem)+'/viagem = '+dinheiro(r.frete)]);
    } else {
      const descricao={fechado:'Valor fechado do lote: '+dinheiro(r.frete),incluso:'Já cobrado na tarifa do destino.',entregaCliente:'Entrega pelo gerador. O transporte próprio fica fora do valor do serviço.',somenteDestino:'Cálculo restrito à destinação e aos adicionais selecionados.',pendente:'Cotação do transporte pendente.'};
      linhas.push(['Frete do lote',descricao[forma] || escopo]);
    }
    if(e.incluirAdicionais) linhas.push([valor('escopo-adicionais') || 'Serviços adicionais',dinheiro(r.adicionais)+' por lote.']);
    if(e.incluirAssessoria) linhas.push(['Assessoria técnica',window.AssessoriaReferencia.descricao(e,r)]);
    return linhas;
  }

  function renderizar() {
    window.AssessoriaReferencia?.atualizar();
    window.CasoSementes?.atualizar(item.id);
    if(fonte==='comercial' && window.PrecosResiduos.consultar(item.id)?.origem!=='comercial'){
      mostrar('opcao-comercial',false);document.querySelector('input[name="base"][value="pesquisa"]').checked=true;
      mudarFonte('pesquisa');
    }
    const ref=fonte==='exemplo'?window.PrecosResiduos.consultarExemplo(item.id):window.PrecosResiduos.consultar(item.id);
    const propria=fonte==='proprio',doc=fonte==='pesquisa',didatico=fonte==='exemplo',cenario=pesquisa.destino(item.id);
    const situacao=valor('status-destino'), confirmado=situacao==='aceito';
    const tarifaPreliminar=propria && situacao!=='cotado';
    let origemPreco;
    if (propria) {
      origemPreco=tarifaPreliminar?'Estimativa preliminar':'Cotação informada';
    } else {
      origemPreco=doc?(cenario.documento?'Referência de pesquisa':'Destino sob consulta'):didatico?'Exemplo ilustrativo':'Referência comercial';
    }
    const respostas=Object.fromEntries(item.perguntas.map(p=>[p.id,valor('q-'+p.id)]));
    for(const p of item.perguntas) texto('impacto-'+p.id,p.efeitos?.[respostas[p.id]] || p.impacto || '');
    const condicionantes=item.perguntas.filter(p=>p.requerConsulta?.includes(respostas[p.id]));
    const especifica=item.cotacaoEspecifica || condicionantes.length>0;
    const embargo=especifica && fonte==='comercial';
    const motivo='Esta tabela comercial exige cotação específica para o lote. Para simular, selecione “Minha estimativa ou cotação” e informe uma tarifa.';
    const e=lerEntrada(embargo?[motivo]:[]);
    const escala=doc && cenario.maximoLoteUnicoT ? {frequencia:valor('frequencia'),massaT:window.CalculoResiduos.calcular(e).massaT} : undefined;
    const restricaoTecnica=doc && cenario.documento ? (window.CompatibilidadePesquisa ? window.CompatibilidadePesquisa.verificar(item.id,cenario,respostas,escala) || '' : 'Verificação da compatibilidade da rota indisponível. Consulte o destino ou use sua cotação específica.') : '';
    const condicaoPendente=doc && cenario.condicao && !el('condicao-rota').checked;
    const aceiteExigido=doc && cenario.exigeAceiteIdentificado && (!confirmado || !valor('destino-lote'));
    const restricao=restricaoTecnica || (aceiteExigido?'Para considerar o recebimento gratuito, identifique o destino e registre o aceite dele.':condicaoPendente?'Para usar esse preço, confira e selecione a condição da rota na etapa de destinação.':'');
    if (restricao) e.bloqueiosCotacao.push(restricao);
    const preco=e.baseTarifa==='t'?e.tarifaPorTonelada:e.baseTarifa==='kg'?e.tarifaPorKg:e.tarifaPorM3;
    if(embargo||restricao){e.tarifaPorTonelada=null; e.tarifaPorKg=null; e.tarifaPorM3=null; e.tarifaRejeitoPorT=null;}
    const comFretePesquisa=e.modoFrete==='pesquisa';
    const freteDiscriminado=doc && cenario.freteIndeterminado===true;
    const sobreposicao=freteDiscriminado && !restricao && ['pesquisa','fechado','direto','km','porViagem'].includes(e.modoFrete) && !el('frete-discriminado').checked;
    mostrar('bloco-frete-discriminado',freteDiscriminado);
    if(comFretePesquisa){
      const f=pesquisa.frete(item.id,e);e.referenciaFrete=f;
      e.modoFrete='fechado';e.freteFechado=f.valor;e.bloqueiosCotacao.push(...f.pendencias);
    }
    let r=window.CalculoResiduos.calcular(e);
    if(sobreposicao){
      const comparar='A fonte não separa o transporte. Para comparar os dois componentes juntos, assinale a hipótese de que esse valor cobre apenas a destinação.';
      const seguro=window.CalculoResiduos.calcular({...e,modoFrete:'somenteDestino',bloqueiosCotacao:[...e.bloqueiosCotacao,comparar]});
      r={...r,completo:false,total:null,totalPeriodo:null,porTonelada:null,porM3:null,faturaServico:null,
        subtotal:seguro.subtotal,subtotalPeriodo:seguro.subtotalPeriodo,pendencias:unico([...r.pendencias,comparar])};
    }
    const forma=comFretePesquisa?'pesquisa':e.modoFrete==='direto'?e.formaFreteDireto:e.modoFrete;
    const periodo=periodoNome[valor('frequencia')], recorrente=valor('frequencia')!=='lote';
    mostrarCampos(e,r,forma,recorrente);
    const un=sigla(e.baseTarifa);
    texto('rotulo-repeticoes','Quantos lotes iguais por '+periodo+'?');
    texto('rotulo-tarifa',(e.modoFrete==='incluso'?'Tarifa com transporte':e.separarRejeito?'Tarifa da fração aceita':'Tarifa de destinação')+' (R$/'+un+')'+(doc && cenario.tarifaDerivada?' · equivalente aproximado':''));
    const fraseBase=propria ? 'Informe a tarifa que deseja simular e a unidade de cobrança. Você pode usar um preço preliminar enquanto aguarda a cotação. Use zero somente se a isenção estiver confirmada.' : doc?'Escolha o registro que melhor representa o destino desejado. Os preços mantêm a data, a localidade e a unidade dos documentos.':(ref?.descricao || 'Tarifa a consultar.')+(ref?.validade?' Vigência até '+ref.validade.split('-').reverse().join('/')+'.':'');
    texto('base-info',fraseBase+(embargo?' '+motivo:''));
    if(doc){
      mostrar('referencia-atual',Number.isInteger(window.REFERENCIAS_DESTINO.materiais[item.id]?.cenarioPreferido) && valor('cenario-destino')!==sugestao.cenario);
      texto('referencia-destino-nota',unico([restricao,cenario.classe,cenario.nota,cenario.limite]).join(' · '));
      pesquisa.citacao(el('referencia-destino-fonte'),cenario.documento);
      mostrar('bloco-condicao-rota',Boolean(cenario.condicao));
      texto('texto-condicao-rota',cenario.condicao || '');
      mostrar('bloco-fonte-tecnica',Boolean(cenario.documentoTecnico));
      texto('nota-tecnica-rota',cenario.notaTecnica || '');
      mostrar('nota-tecnica-rota',Boolean(cenario.notaTecnica));
      pesquisa.citacao(el('referencia-tecnica-fonte'),cenario.documentoTecnico);
    }
    if(comFretePesquisa){
      texto('referencia-frete-nota',e.referenciaFrete.nota || 'Verifique a cobertura do transporte com o operador.');
      pesquisa.citacao(el('referencia-frete-fonte'),e.referenciaFrete.fonte);
    }
    const quantidade=e.quantidade>0 && Number.isFinite(e.quantidade)?medida(e.quantidade,sigla(e.unidade)):'Quantidade a informar';
    const local=[valor('municipio'),valor('uf')].filter(Boolean).join(' / ');
    const repeticao=recorrente ? (n(r.lotesPorPeriodo)+' lote(s) por '+periodo) : 'Lote único';
    const escopo=escolhido('modo-frete'), lote=item.nome+' · '+quantidade;
    texto('legenda-material',lote); texto('legenda-coleta',(local || 'Origem a informar')+' · '+repeticao);
    texto('legenda-tarifas',escolhido('status-destino')+' · '+origemPreco); texto('legenda-frete',escopo);
    texto('resumo-lote',lote);texto('etiqueta-base',origemPreco);
    const fora=['somenteDestino','entregaCliente'].includes(e.modoFrete);
    const valorLote=r.completo?r.total:r.subtotal;
    const referenciaExterna=doc||comFretePesquisa||e.incluirAssessoria;
    let tituloValor=valorLote===null?'Custo do lote':'Subtotal dos itens com valor';
    if (r.completo) {
      if (referenciaExterna) tituloValor='Componentes estimados por lote'+(fora?', sem frete adicional':'');
      else if (fora) tituloValor='Serviço estimado por lote, sem transporte';
      else tituloValor='Total estimado do lote';
    }
    texto('estado-total',tituloValor);texto('total',valorLote===null?'A calcular':dinheiro(valorLote));
    texto('resumo-movel-fonte',origemPreco+(fora?' · sem frete':''));
    texto('resumo-movel-preco',valorLote===null?'Valor a calcular':dinheiro(valorLote)+(r.completo?' / lote':' · subtotal'));
    const avisoBase=doc?(cenario.documento?'O preço do destino vem do documento selecionado. A compatibilidade da rota com este lote precisa ser confirmada.':cenario.nota):
      didatico?'A tarifa de destinação é fictícia e serve para testar a conta.':tarifaPreliminar?'A tarifa de destinação informada é preliminar. Confirme o preço com a unidade receptora.':propria?'Projeção com os valores informados.':fraseBase;
    let aviso=restricao || (embargo?motivo:(valorLote===null && propria?'Informe quantidade e tarifa para calcular a destinação.':avisoBase));
    if (doc && !restricao && !embargo && cenario.evidencia==='analogia' && window.FichasDestinadores[item.id]) aviso='A destinação foi estimada por comparação com outra operação. A tarifa que a unidade cobrará por este resíduo depende de cotação.';
    if (doc && !restricao && cenario.evidencia==='operacional') aviso='A parcela de destino estima o custo das operações descritas na rota. Confirme com o prestador os demais serviços e a margem.';
    if (doc && !restricao && cenario.freteIncluso) aviso='O preço local reúne retirada e descarte. O documento não discrimina as duas parcelas nem identifica o destino final.';
    const hipoteseFrete=freteDiscriminado && el('frete-discriminado').checked;
    if(hipoteseFrete) aviso+=' A conta supõe que o transporte está fora do preço documental. Confirme a cobertura na proposta.';
    if(referenciaExterna) aviso+=' A proposta da ArkheAnanda depende do escopo contratado.';
    if(!confirmado) aviso+=' O aceite do destino está pendente.';
    texto('qualifica',aviso);
    mostrar('rota-rapida',doc && Boolean(cenario.documento));
    const precoPesquisa=doc && (cenario.tarifaDerivada || cotacao(cenario.valor)+'/'+sigla(cenario.unidade));
    if(doc && cenario.documento) texto('rota-rapida',[restricao?'Referência fora do cálculo':'',cenario.rotulo,precoPesquisa,cenario.classe,cenario.documento.local,cenario.documento.data].filter(Boolean).join(' · '));
    const principalPorVolume=e.baseTarifa==='m3';
    const quantidadeBase=principalPorVolume?r.volumeM3:r.massaT;
    const porUnidade=r.completo?(principalPorVolume?r.porM3:r.porTonelada):Number.isFinite(r.subtotal)&&quantidadeBase>0?r.subtotal/quantidadeBase:null;
    const metricas=[[(!r.completo&&porUnidade!=null?'Subtotal por ':'Por ')+(principalPorVolume?'metro cúbico':'tonelada'),porUnidade==null?'A confirmar':dinheiro(porUnidade)+(principalPorVolume?'/m³':'/t')]];
    metricas.push(recorrente ? [(r.completo?'Por ':'Subtotal por ')+periodo,dinheiro(r.completo?r.totalPeriodo:r.subtotalPeriodo)] :
      (principalPorVolume ? ['Volume do lote',medida(r.volumeM3,'m³')] : ['Massa do lote',medida(r.massaT,'t')]));
    definicoes('indicadores',metricas);
    const freteTexto=fora?'Fora do serviço':(e.modoFrete==='incluso'?'Incluso na tarifa':dinheiro(r.frete));
    const componentes=e.separarRejeito ? [['Destino da fração aceita',dinheiro(r.destinoPrincipal)],['Destino do rejeito',dinheiro(r.destinoRejeito)]] :
      [[e.modoFrete==='incluso'?'Destinação com transporte':'Destinação',dinheiro(r.servico)]];
    const rotuloFrete=comFretePesquisa?'Transporte · piso ANTT':r.freteDireto?'Pago ao transportador':'Frete';
    componentes.push([rotuloFrete+(sobreposicao?' (fora do subtotal)':''),freteTexto]);
    if(e.exigeCarga) componentes.push(['Carregamento',e.incluirCarga?dinheiro(r.carga):({incluido:'Incluso em outra parcela',gerador:'Por conta do gerador'}[valor('cobertura-carga')] || 'A confirmar')]);
    if(e.incluirAdicionais) componentes.push(['Serviços adicionais',dinheiro(r.adicionais)]);
    if(e.incluirAssessoria) componentes.push(['Assessoria técnica',dinheiro(r.assessoria)]);
    if(r.freteDireto) componentes.push(['Parcela do prestador',dinheiro(r.faturaServico)]);
    listarCustos(componentes);
    const viagens=comFretePesquisa?e.referenciaFrete.viagens:r.viagensCalculadas;
    mostrar('viagens-resultado',Number.isFinite(viagens));
    if(Number.isFinite(viagens)) {
      const viagensTexto=viagens+(viagens===1?' viagem':' viagens');
      const km=comFretePesquisa?numero('pesquisa-km'):r.kmFaturaveisPorViagem;
      texto('viagens-resultado',viagensTexto+(Number.isFinite(km)?' × '+medida(km,comFretePesquisa?'km de ida':'km por viagem'):' por lote')+'.');
    }
    const faltas=unico([...r.erros,...r.errosPeriodo,...r.pendencias.filter(p=>!r.erros.some(x=>x.startsWith(p)) && !(comFretePesquisa&&p.startsWith('Frete fechado')) && !(restricao&&p.startsWith('Tarifa de destinação'))),...r.pendenciasPeriodo.filter(p=>!r.errosPeriodo.some(x=>x.startsWith(p)))]);
    if(recorrente && e.lotesPorPeriodo===null) faltas.push('Quantidade de lotes por '+periodo);
    mostrar('mensagens-calculo',faltas.length>0);
    texto('rotulo-pendencias','Para completar os valores');lista('pendencias-calculo',faltas);
    texto('abrir-tarifas',propria?'Editar minha tarifa':'Informar minha tarifa');
    const contas=memoria(e,r,forma,escopo,quantidade,preco,embargo,restricao);
    if(sobreposicao) contas.push(['Frete em comparação','O frete aparece separadamente e fica fora do subtotal, pois a fonte não discrimina sua cobertura.']);
    if(hipoteseFrete) contas.push(['Hipótese sobre o frete','A simulação considera o valor documental apenas na entrada da unidade. A cobertura precisa ser confirmada com o destino.']);
    const tituloPapel=tituloValor+' · '+(valorLote===null?'A calcular':dinheiro(valorLote));
    contas.push([tituloValor,valorLote===null?'Aguardando valores.':dinheiro(valorLote)+(r.completo?' por lote.':' em parcelas conhecidas.')]);
    if(recorrente) contas.push(['Projeção por '+periodo,dinheiro(valorLote)+' por lote × '+medida(r.lotesPorPeriodo,'lote(s)')+' = '+dinheiro(r.completo?r.totalPeriodo:r.subtotalPeriodo)+(r.completo?'':' (parcial)')]);
    definicoes('conta-lote',contas);

    const ficha=[['Resíduo e quantidade',lote],['Município / UF de origem',local || 'A confirmar'],['Pontos de retirada',Number.isInteger(numero('origens')) && numero('origens')>0 ? valor('origens') : 'A confirmar'],['Carregamento',valor('condicao') || 'A confirmar']];
    for(const p of item.perguntas) {
      const resposta=respostas[p.id];
      ficha.push([p.label,resposta || 'A confirmar']);
      if(resposta && p.efeitos?.[resposta]) ficha.push(['Efeito na cotação',p.efeitos[resposta]]);
    }
    if(valor('dado-tecnico')) ficha.push([item.dadoTecnico?.label || 'Dado técnico declarado',valor('dado-tecnico')]);
    if(valor('observacao')) ficha.push(['Observações do gerador',valor('observacao')]);
    if(Number.isFinite(e.densidadeKgM3) && e.densidadeKgM3>0) ficha.push(['Densidade informada',medida(e.densidadeKgM3,'kg/m³')]);
    ficha.push(['Frequência',repeticao],['Destino a avaliar',item.destinacao?.avaliar || item.observacao],['Condição de recebimento',item.destinacao?.confirmar || 'Confirmar com o receptor.'],
      ['Situação do destino',escolhido('status-destino')],['Unidade ou município de destino',valor('destino-lote') || 'A identificar'],['O que pode alterar o preço',item.destinacao?.custo || item.observacao],
      ['Origem da tarifa',origemPreco],['Tarifa de destinação',doc?precoPesquisa:cotacao(preco)+'/'+un],['Cobrança do frete',escopo]);
    if(r.freteDireto) ficha.push(['Forma do frete direto',escolhido('forma-direto')]);
    if(fonte==='comercial') ficha.push(['Validade da referência',ref.validade.split('-').reverse().join('/')]);
    if(doc && cenario.documento) ficha.push(['Cenário de destinação',cenario.rotulo+' · '+cenario.classe]);
    if(doc && cenario.condicao) ficha.push(['Condição da rota simulada',(condicaoPendente?'Hipótese pendente. ':'Hipótese selecionada para simulação. ')+cenario.condicao]);
    if(freteDiscriminado) ficha.push(['Cobertura do frete na fonte',hipoteseFrete?'Hipótese de simulação: o preço documental cobre somente a destinação. Confirmar com o destino.':'O documento não discrimina o frete.']);
    if(restricao) ficha.push(['Aplicabilidade do preço ao lote',restricao]);
    if(e.incluirAssessoria) ficha.push(['Assessoria técnica',window.AssessoriaReferencia.descricao(e,r)]);
    const fontes=[];
    const estudo=window.Destinadores?.atualizar(item.id, r.massaT, respostas, doc, valor('frequencia'), r.lotesPorPeriodo);
    if (estudo) fontes.push({titulo:'Pesquisa de preços de destinadores para este resíduo',texto:estudo.conclusao},...estudo.fontes.map(f=>({titulo:f.titulo,fonte:{titulo:'Consultar o documento',url:f.url,escopo:f.texto}})));
    if(doc) fontes.push({titulo:cenario.rotulo || 'Destino sem referência de preço',texto:unico([cenario.classe,Number.isFinite(cenario.valor)?precoPesquisa:'',cenario.nota,cenario.limite]).join(' · '),fonte:cenario.documento});
    if(doc && cenario.documentoTecnico) fontes.push({titulo:'Fonte complementar da rota',texto:cenario.notaTecnica || 'Evidência técnica sobre a aplicação desta rota ao material.',fonte:cenario.documentoTecnico});
    if(doc && cenario.fonteIndice) fontes.push({titulo:'Atualização monetária do cenário',fonte:cenario.fonteIndice});
    if(comFretePesquisa) fontes.push({titulo:'Transporte rodoviário · piso por viagem',texto:e.referenciaFrete.nota,fonte:e.referenciaFrete.fonte});
    if(e.incluirAssessoria && window.AssessoriaReferencia.fonte) fontes.push({titulo:'Referência de assessoria técnica',fonte:window.AssessoriaReferencia.fonte});
    if(referenciaExterna) fontes.push({titulo:'Cobertura do orçamento',texto:'Os valores correspondem aos componentes selecionados. A coordenação da ArkheAnanda, taxas e serviços complementares dependem de cotação. Inclua apenas cobranças adicionais ainda não consideradas.'});
    const fontesCopia=pesquisa.referencias(fontes);
    const confirmar=[...faltas];
    if(doc) confirmar.push('Confirmar se a rota, o preço e os serviços incluídos na referência se aplicam ao lote e à localidade.');
    if(hipoteseFrete) confirmar.push('Verificar se a referência documental já inclui o transporte. A simulação adotou a hipótese de que o preço é apenas pela destinação.');
    if(comFretePesquisa) confirmar.push('Verificar veículo, percurso, número de viagens, enquadramento e pedágio. O piso já inclui carga e descarga padrão. Acrescente somente mobilização ou serviços extraordinários cobrados à parte.');
    if(!valor('municipio') || !valor('uf')) confirmar.push('Indicar o município e a UF de origem.');
    if(!valor('condicao')) confirmar.push('Confirmar como será feito o carregamento.');
    if(!(Number.isInteger(numero('origens')) && numero('origens')>0)) confirmar.push('Informar quantos pontos de retirada compõem o lote.');
    if(numero('origens')>1) confirmar.push('Verificar o roteiro entre origens e se os lotes podem compartilhar o veículo.');
    if(fora) confirmar.push('O valor exibido cobre o serviço sem o deslocamento do gerador. Apure esse custo para comparar o gasto total.');
    for(const p of item.perguntas) if(!respostas[p.id] || /não sei|desconhec|a confirmar/i.test(respostas[p.id])) confirmar.push(p.label);
    if(!confirmado) confirmar.push(item.destinacao?.confirmar || 'Obter o aceite do destino para o lote.');
    for(const p of condicionantes) confirmar.push(p.efeitos?.[respostas[p.id]] || p.impacto);
    const orientacoes=window.OrientacoesDoLote?.consultar(item.id,respostas) || [];
    const pendentes=unico([...confirmar,...orientacoes,item.observacao]);
    const etapas=['Envie os dados do lote e, se disponíveis, os documentos indicados.',
      'A equipe pode avaliar '+item.servicos.map(v=>v.charAt(0).toLocaleLowerCase('pt-BR')+v.slice(1)).join(' e ')+'.',
      'Confirme o destino e o valor do serviço para combinar a operação e a comprovação da destinação.'];
    texto('resumo-nome',lote+' · '+origemPreco); definicoes('ficha-dados',ficha); lista('itens-confirmar',pendentes); lista('itens-documentar',item.documentos);
    lista('etapas-finais',etapas);
    const descritivo=[...metricas,...componentes].map(([k,v])=>k+': '+v).join(' · ');
    el('papel-projecao').replaceChildren(tag('strong',tituloPapel),tag('div',origemPreco+'. '+aviso),tag('div',descritivo));
    resumoParaCopiar=['Simulação de destinação de resíduos | ArkheAnanda / Carbono Circular',origemPreco,tituloPapel,aviso,'','Composição do custo',...contas.map(([k,v])=>k+': '+v),descritivo,
      ...(fontesCopia.length?['','Fontes e cobertura da estimativa',...fontesCopia]:[]),'','Dados do lote',...ficha.map(([k,v])=>k+': '+v),'','Para confirmar',...pendentes,'','Documentos que ajudam',...item.documentos,'','Próximas etapas',...etapas].join('\n');
    const rascunho=['Olá! Gostaria de uma cotação do Carbono Circular para este lote.',
      'Material: '+item.nome+'. Quantidade por lote: '+quantidade+'.',
      'Origem: '+localWhatsApp()+'. Frequência: '+repeticao+'.',
      origemPreco+'.',
      ...(doc && cenario.documento ? [(restricao?'Referência fora do cálculo: ':'Referência consultada: ')+cenario.rotulo] : []),
      'Transporte: '+escopo+'.',
      ...componentes.map(([rotulo,valor])=>rotulo+': '+valor),
      tituloPapel,
      ...(recorrente ? [(r.completo?'Projeção':'Subtotal')+' por '+periodo+': '+dinheiro(r.completo?r.totalPeriodo:r.subtotalPeriodo)] : []),
      ...(hipoteseFrete ? ['O frete foi considerado à parte. Confirmar a cobertura com o destino.'] : [])
    ].join('\n');
    const urlWhatsApp = new URL(enderecoWhatsApp);
    urlWhatsApp.searchParams.set('text',rascunho);
    canalWhatsApp.href=urlWhatsApp.href;
    if(!el('copia-manual').hidden) el('texto-copia').value=resumoParaCopiar;
  }

  const grupos=new Map();
  for(const material of materiais.values()) {
    if(!grupos.has(material.grupo)) {
      const grupo=document.createElement('optgroup'); grupo.label=material.grupo; el('residuo').append(grupo); grupos.set(material.grupo,grupo);
    }
    grupos.get(material.grupo).append(new Option(material.nome,material.id));
  }
  for(const uf of 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ')) el('uf').add(new Option(uf,uf));
  el('residuo').value=retomarSessao();
  montarMaterial(valor('residuo'));renderizar();

  function reagir(evento) {
    const campo=evento.target;
    if(campo.id==='residuo') montarMaterial(campo.value);
    if(campo.id==='q-torta-etapa') {
      sugestao.cenario=String(pesquisa.sugerir(item.id,campo.value));
      if(fonte==='pesquisa' && pesquisa.destino(item.id).etapaTorta) {
        el('cenario-destino').value=sugestao.cenario;
        atualizarTarifa();restaurarDestino();
      }
    }
    if(campo.name==='base') mudarFonte(campo.value);
    if(fonte==='pesquisa' && (campo.id==='cenario-destino'||campo.id==='unidade')) atualizarTarifa();
    if(campo.id==='cenario-destino' && fonte==='pesquisa') restaurarDestino();
    if(campo.id==='status-destino'||campo.id==='destino-lote') registrarDestino();
    if(campo.id==='frete-discriminado'){
      estado.fretesConfirmados ??= {};estado.fretesConfirmados[chaveCenario(pesquisa.destino(item.id))]=campo.checked;
    }
    if(campo.id==='condicao-rota'){
      estado.condicoesRotas ??= {};estado.condicoesRotas[chaveCenario(pesquisa.destino(item.id))]=campo.checked;
    }
    if(campo.id==='tarifa' && fonte==='proprio') estado.tarifas[valor('base-tarifa')]=campo.value;
    if(campo.id==='base-tarifa' && fonte==='proprio') el('tarifa').value=estado.tarifas[campo.value] || '';
    texto('retorno','');renderizar();guardarSessao();
  }
  el('configuracao').addEventListener('input',e=>{if(!e.target.matches('select,[type=radio],[type=checkbox]')) reagir(e);});
  el('configuracao').addEventListener('change',e=>{if(e.target.matches('select,[type=radio],[type=checkbox]')) reagir(e);});
  el('configuracao').addEventListener('submit',e=>e.preventDefault());
  el('abrir-tarifas').addEventListener('click',()=>{
    el('etapa-valores').open=true;
    const btn=document.querySelector('input[name="base"][value="proprio"]'); btn.checked=true; mudarFonte('proprio'); renderizar(); guardarSessao(); el('tarifa').focus();
  });
  el('ver-cenarios').addEventListener('click',()=>{
    el('etapa-valores').open=true;document.querySelector('input[name="base"][value="pesquisa"]').checked=true;
    mudarFonte('pesquisa');renderizar();guardarSessao();
    (el('bloco-condicao-rota').hidden ? el('cenario-destino') : el('condicao-rota')).focus();
    el('bloco-pesquisa-destino').scrollIntoView({block:'center'});
  });
  el('referencia-atual').addEventListener('click',()=>{
    el('cenario-destino').value=sugestao.cenario;
    atualizarTarifa();restaurarDestino();renderizar();guardarSessao();el('cenario-destino').focus();
  });
  el('estimar-frete').addEventListener('click',()=>{
    el('etapa-frete').open=true;el('modo-frete').value='pesquisa';renderizar();guardarSessao();el('pesquisa-km').focus();
  });
  el('imprimir').addEventListener('click',()=>window.print());
  el('abrir-frete').addEventListener('click',()=>{el('etapa-frete').open=true;el('modo-frete').focus();});
  el('copiar').addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(resumoParaCopiar); texto('retorno','Resumo copiado.'); mostrar('copia-manual',false);
    } catch {
      mostrar('copia-manual',true); el('texto-copia').value=resumoParaCopiar;
      el('texto-copia').focus();el('texto-copia').select();texto('retorno','Use a opção Copiar do navegador com o texto selecionado.');
    }
  });
  mostrar('simulador',true);mostrar('resumo',true);
})();
