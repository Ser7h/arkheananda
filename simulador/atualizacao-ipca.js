/* Cópia dos números-índice nacionais, tabela IBGE 1737, variável 2266 (dez/1993 = 100).
   A opção corrigida preserva a unidade e a limitação logística do preço original. */
(() => {
  'use strict';
  const base = window.REFERENCIAS_DESTINO;
  if (!base) return;
  const final = 7706.59;
  const periodos = {
    persPR: [4916.46,'12/2017','mês do relatório estadual'],
    vinhedo: [5177.47,'03/2019','mês da resolução'],
    sementes: [6018.51,'10/2021','mês do estudo de caso'],
    florianopolis: [6412.88,'05/2022','mês do contrato originário'],
    vinhaça: [5044.46,'06/2018','mês da apresentação do estudo']
  };
  const fonteIndice = Object.freeze({
    titulo:'IBGE · IPCA nacional, tabela 1737, variável 2266',
    url:'https://servicodados.ibge.gov.br/api/v3/agregados/1737/periodos/201712%7C201806%7C201903%7C202110%7C202205%7C202610/variaveis/2266?localidades=N1%5Ball%5D',
    data:'Outubro de 2026',local:'Brasil',
    escopo:'Índice geral de preços ao consumidor, usado somente para comparar o poder de compra. O preço de cada rota pode evoluir de outra forma.'
  });
  const n=v=>v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:6});
  for (const material of Object.values(base.materiais)) {
    const comparaveis = material.cenarios.filter(c=>Object.hasOwn(periodos,c.fonte));
    for (const c of comparaveis) {
      const [indice,mes,origem]=periodos[c.fonte];
      const casas=c.unidade==='t'?2:4;
      const valor=Number((c.valor*final/indice).toFixed(casas));
      material.cenarios.push({...c,valor,fonteIndice,rotuloNominal:c.rotulo,
        rotulo:c.rotulo+' · equivalente pelo IPCA de out/2026',
        nota:c.nota+' Comparação monetária: R$ '+n(c.valor)+' × '+n(final)+' ÷ '+n(indice)+' = R$ '+n(valor)+' por '+({t:'tonelada',kg:'kg',m3:'m³'}[c.unidade])+'. Base '+mes+' ('+origem+'). É uma estimativa indexada, sem medição de novo preço do prestador.'});
    }
  }
})();
