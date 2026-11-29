/* Inclui preços posteriores à revisão de novembro sem alterar os índices das
   alternativas históricas salvas nos lotes do navegador. */
(() => {
  'use strict';
  window.adicionarReferenciaAgro = function (id, cenario, limite, preferido = true) {
    const material = window.REFERENCIAS_DESTINO.materiais[id];
    cenario.revisaoAgro = true;
    const indice = material.cenarios.push(cenario) - 1;
    if (preferido) material.cenarioPreferido = indice;
    if (limite) material.limite = limite;
  };
})();
