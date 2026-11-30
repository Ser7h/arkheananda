(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const real = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:6});
  const unidade = valor => valor === 'm3' ? 'm³' : valor;
  const data = valor => /^\d{4}-\d{2}-\d{2}$/.test(valor) ? valor.split('-').reverse().join('/') : valor;
  function linkValido(endereco) {
    try { const url = new URL(endereco); return ['http:','https:'].includes(url.protocol) ? url.href : null; }
    catch { return null; }
  }
  function citacao(destino,fonte) {
    destino.replaceChildren();
    if (!fonte) return;
    const href = linkValido(fonte.url);
    const titulo = document.createElement(href ? 'a' : 'strong');
    titulo.textContent = fonte.titulo;
    if (href) { titulo.href=href; titulo.target='_blank'; titulo.rel='noopener noreferrer'; }
    const detalhes=document.createElement('span');
    detalhes.textContent=[data(fonte.data),fonte.local,fonte.escopo].filter(Boolean).join(' · ');
    destino.append(titulo,detalhes);
  }
  function material(id) {
    return window.REFERENCIAS_DESTINO?.materiais?.[id] || {cenarios:[],limite:'Consulte o preço de um destino que receba este material.'};
  }
  function cenarios(id) {
    return material(id).cenarios.filter(c=>Number.isFinite(c.valor) && c.valor>=0 &&
      ['t','kg','m3'].includes(c.unidade) && window.REFERENCIAS_DESTINO?.fontes?.[c.fonte]);
  }
  const nivel = c => ({direta:'Referência direta', operacional:'Estimativa de custo operacional', integrada:'Coleta e destinação em preço único'})[c.evidencia] || 'Comparação por analogia';
  function sugerir(id, etapaTorta) {
    const cen=cenarios(id);
    if (id==='torta-filtro-cana' && etapaTorta==='Composto de torta pronto para aplicação') {
      const pronta=cen.findIndex(c=>c.etapaTorta==='pronta');
      if (pronta>=0) return pronta;
    }
    return material(id).cenarioPreferido ?? 0;
  }
  function opcoes(id, etapaTorta) {
    const cen=cenarios(id);
    const destino=el('cenario-destino');
    const preferido=sugerir(id,etapaTorta);
    const ordem=cen.map((_,i)=>i);
    if (Number.isInteger(preferido) && cen[preferido]) {
      ordem.splice(preferido,1);
      ordem.unshift(preferido);
    }
    destino.replaceChildren(new Option('Aguardar cotação do lote',''),
      ...ordem.map(i=>new Option(cen[i].rotulo+' · '+(cen[i].tarifaDerivada || real.format(cen[i].valor)+'/'+unidade(cen[i].unidade)),String(i))));
    destino.disabled=!cen.length;
    const frete=window.ReferenciaFrete;
    const perfis=frete?.opcoes(id) || [];
    const casos=frete?.mercado?.(id) || [];
    el('comparaveis-frete').hidden=!casos.length;
    el('comparaveis-frete').open=false;
    el('mercado-frete').replaceChildren(...casos.map(c=>{
      const div=document.createElement('div');div.className='citacao';citacao(div,{titulo:c.titulo,url:c.url,escopo:c.texto});return div;
    }));
    if(casos.length){
      const alcance=document.createElement('p');alcance.textContent='Os valores desses casos servem para comparação. A conta do lote utiliza o piso da ANTT e o percurso informado.';
      el('mercado-frete').prepend(alcance);
    }
    el('pesquisa-perfil').replaceChildren(new Option('Escolha o perfil de carga',''),...perfis.map(p=>new Option(p.label,p.id)));
    el('pesquisa-eixos').replaceChildren(new Option('Informe os eixos',''),...(frete?.eixos || []).map(v=>new Option(v+' eixos',String(v))));
    return {cenario:cen.length?String(ordem[0]):'',perfil:perfis[0]?.id || '',eixos:(frete?.eixos || []).includes(3)?'3':''};
  }
  function destino(id) {
    const valor=el('cenario-destino').value;
    const c=valor===''?null:cenarios(id)[Number(valor)];
    const limite=material(id).limite;
    if (!c) return {limite,nota:'A destinação fica a cotar. Para simular com outra base, escolha uma referência e confira sua data, local e abrangência.'};
    return {...c,classe:nivel(c),limite,documento:window.REFERENCIAS_DESTINO.fontes[c.fonte],
      documentoTecnico:window.REFERENCIAS_DESTINO.fontes[c.fonteTecnica]};
  }
  function frete(id,e) {
    const api=window.ReferenciaFrete;
    if(!api) return {valor:null,pendencias:['A referência de transporte está indisponível. Informe um frete cotado ou simule apenas a destinação.']};
    const numero=id=>el(id).value===''?null:el(id).valueAsNumber;
    const retorno=el('pesquisa-retorno').value;
    let viagens=e.viagens;
    const capacidade=[];
    const origens=numero('origens');
    if(!Number.isInteger(origens)||origens<1) capacidade.push('Informe o número inteiro de origens deste lote, a partir de uma.');
    if(origens>1){
      if(e.modoViagens!=='manual') capacidade.push('Para múltiplas origens, informe as viagens de cada retirada pelo total manual. A capacidade agregada não dimensiona roteiros separados.');
      else if(!Number.isInteger(viagens)||viagens<origens) capacidade.push('Informe pelo menos uma viagem por origem ou uma cotação específica para o roteiro.');
      if(!el('pesquisa-origens').checked) capacidade.push('Confirme uma origem e um destino por viagem com distâncias equivalentes, ou use uma cotação para o roteiro.');
    }
    if(e.modoViagens==='capacidade' && !(origens>1)){
      const porVolume=['m3','L'].includes(e.unidade);
      const auxilia=window.CalculoResiduos.calcular({...e,origemTarifa:'informada',baseTarifa:porVolume?'m3':'t',
        tarifaPorTonelada:0,tarifaPorM3:0,modoFrete:'porViagem',fretePorViagem:0,
        separarRejeito:false,incluirCarga:false,incluirAdicionais:false,incluirAssessoria:false,bloqueiosCotacao:[]});
      viagens=auxilia.viagensCalculadas;
      if(viagens===null) capacidade.push(...auxilia.pendencias,...auxilia.erros);
    }
    const entrada={material:id,perfil:el('pesquisa-perfil').value,eixos:numeroSelect('pesquisa-eixos'),
      distancia:numero('pesquisa-km'),viagens,retorno:retorno==='obrigatorio'?{tipo:'obrigatorio',distancia:numero('pesquisa-km-volta')}:retorno};
    const resultado=api.calcular(entrada);
    return {...resultado,entrada,viagens:capacidade.length?null:viagens,valor:capacidade.length?null:resultado.valor,
      formula:capacidade.length?'':resultado.formula,pendencias:[...new Set([...capacidade,...resultado.pendencias])]};
  }
  function numeroSelect(id){const v=el(id).value;return v===''?null:Number(v);}
  function referencias(lista){
    const container=el('fontes-utilizadas');container.replaceChildren();
    const copia=[];
    for(const r of lista){
      const artigo=document.createElement('article'), titulo=document.createElement('h4');
      titulo.textContent=r.titulo;artigo.append(titulo);
      if(r.texto){const p=document.createElement('p');p.textContent=r.texto;artigo.append(p);}
      if(r.fonte){
        const bloco=document.createElement('div');bloco.className='citacao';citacao(bloco,r.fonte);artigo.append(bloco);
        const url=linkValido(r.fonte.url);if(url){const imp=document.createElement('span');imp.className='url-papel';imp.textContent=url;artigo.append(imp);}
      }
      container.append(artigo);
      copia.push([r.titulo,r.texto,r.fonte?.titulo,data(r.fonte?.data),r.fonte?.local,r.fonte?.escopo,r.fonte?.url].filter(Boolean).join(' · '));
    }
    el('referencias-documentais').hidden=!lista.length;
    el('atalho-fontes').hidden=!lista.length;
    return copia;
  }
  window.InterfacePesquisa=Object.freeze({opcoes,sugerir,destino,frete,citacao,referencias});
})();
