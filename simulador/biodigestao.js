(function(raiz){
  'use strict';
  // Faixas publicadas no anexo II, da maior massa mensal para a menor.
  const faixas = [
    {minSV:90,classe:'A',precos:[[100,71.68],[15,103.41]]},
    {minSV:80,classe:'B',precos:[[400,71.68],[50,103.41],[15,125.85]]},
    {minSV:65,classe:'C',precos:[[500,533.48],[200,683.94],[15,986.52]]}
  ];
  function calcular(massa,sv){
    if (!Number.isFinite(massa)||massa<0||!Number.isFinite(sv)||sv<0||sv>100) return {aviso:'Informe uma massa mensal a partir de zero e uma relação SV/ST de zero a 100%.'};
    const faixa=faixas.find(f=>sv>=f.minSV);
    if(!faixa) return {aviso:'O edital não informa preço para SV/ST inferior a 65%. Consulte um receptor para essa composição.'};
    const faturada=Math.max(15,massa);
    const tarifa=faixa.precos.find(([min])=>faturada>=min)[1];
    // O texto numerado de massa evita que o cálculo de meio centavo oscile conforme o navegador.
    const [mantissa,e='0']=String(faturada).split('e');
    const [inteiro,decimais='']=mantissa.split('.');
    const expoente=Number(e)-decimais.length;
    const num=BigInt(inteiro+decimais)*10n**BigInt(Math.max(expoente,0))*BigInt(Math.round(tarifa*100));
    const den=10n**BigInt(Math.max(-expoente,0));
    const centavos=Number((2n*num+den)/(2n*den));
    return Number.isSafeInteger(centavos)?{classe:faixa.classe,faturada,tarifa,total:centavos/100}:{aviso:'Revise a massa informada. O valor excede a precisão do cálculo.'};
  }
  raiz.TabelaBiodigestao = Object.freeze({calcular,faixas});
  if(typeof document==='undefined') return;
  const massa=document.getElementById('massa-mensal'),sv=document.getElementById('teor-sv');
  if(!massa||!sv) return;
  const moeda=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
  function renderizar(){
    const r=calcular(massa.valueAsNumber,sv.valueAsNumber);
    document.getElementById('valor-mes').textContent=r.aviso||moeda.format(r.total)+' de destinação no mês';
    document.getElementById('conta-mes').textContent=r.aviso?'':'Faixa '+r.classe+' · '+r.faturada.toLocaleString('pt-BR')+' t faturadas × '+moeda.format(r.tarifa)+'/t.'+(massa.valueAsNumber<15?' Aplicado o mínimo mensal de 15 t previsto para contrato.':'');
  }
  massa.form.addEventListener('input',renderizar);massa.form.addEventListener('submit',e=>e.preventDefault());
})(typeof window!=='undefined'?window:globalThis);
