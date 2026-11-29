(() => {
  'use strict';
  const local = document.querySelector('#etapa-valores .rota-lote');
  if (!local) return;
  const caso = document.createElement('details');
  caso.className = 'rota-lote'; caso.hidden = true;
  const titulo = document.createElement('summary');
  titulo.textContent = 'Comparar com uma proposta anterior da ArkheAnanda para sementes tratadas';
  const valor = document.createElement('p');
  valor.textContent = 'Em novembro de 2026, a ArkheAnanda preparou uma proposta de R$ 43.740,00 para coletar e destinar 15 t de sementes de soja tratadas em duas fazendas. O preço global proposto equivalia a R$ 2.916,00/t e incluía frete e destinação.';
  const condicoes = document.createElement('p');
  condicoes.textContent = 'Cada fazenda assumia o carregamento. O percurso e o aceite do receptor ainda precisavam de confirmação. O valor vale como comparação para aquele escopo. A conta do seu lote utiliza os dados escolhidos no simulador.';
  caso.append(titulo, valor, condicoes); local.after(caso);
  const comparacaoBiogas=document.getElementById('outra-rota-biogas');
  const organicos=new Set(['hortifruti-descarte','bagaco-uva','cascas-bagaco-citricos','torta-filtro-cana','graos-descarte']);
  window.CasoSementes = Object.freeze({atualizar:id=>{
    caso.hidden=id!=='sementes-soja-tratadas';
    if(comparacaoBiogas) comparacaoBiogas.hidden=!organicos.has(id);
  }});
})();
