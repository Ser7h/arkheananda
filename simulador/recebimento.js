(() => {
  'use strict';
  const fichas = window.PrecosDeRecebimento;
  const porId = new Map(fichas.map(ficha => [ficha.id, ficha]));
  const campo = (tag, texto) => {
    const elemento = document.createElement(tag);
    elemento.textContent = texto;
    return elemento;
  };

  function preencher(container, ficha) {
    const dados = document.createElement('dl');
    dados.className = 'dados-recebimento';
    for (const [rotulo, valor] of [
      ['Preço e condições', ficha.preco],
      ['Frete e retirada', ficha.frete],
      ['Operador ou referência', ficha.operador],
      ['Local de referência', ficha.local],
      ['O que cotar', ficha.cotar]
    ]) {
      const linha = document.createElement('div');
      linha.append(campo('dt', rotulo), campo('dd', valor));
      dados.append(linha);
    }
    const fontes = document.createElement('ul');
    fontes.className = 'fontes-recebimento';
    for (const fonte of ficha.fontes) {
      const linha = document.createElement('li');
      const link = campo('a', fonte.titulo);
      link.href = fonte.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      linha.append(link);
      fontes.append(linha);
    }
    container.replaceChildren(dados, campo('strong', 'Fontes consultadas'), fontes);
    if (ficha.avaliarBiodigestao) {
      const alternativa = campo('p', 'Outra rota a consultar no Paraná: ');
      const link = campo('a', 'biodigestão na Sanepar, com mínimo faturado de 15 t/mês e entrega pelo contratante');
      link.href = 'biodigestao.html';
      alternativa.append(link, '. A unidade confirma a compatibilidade do material após avaliação.');
      container.append(alternativa);
    }
  }

  function mostrar(id) {
    const ficha = porId.get(id);
    document.getElementById('situacao-recebimento').textContent = ficha.situacao;
    preencher(document.getElementById('recebimento-material'), ficha);
  }
  window.ConsultaRecebimento = {mostrar};

  const guia = document.getElementById('lista-precos');
  if (!guia) return;
  const fichasDoGuia = fichas.map(ficha => {
    const artigo = document.createElement('details');
    artigo.className = 'linha-guia';
    artigo.id = ficha.id;
    const topo = document.createElement('summary');
    topo.append(campo('span', ficha.nome), campo('small', ficha.situacao));
    const corpo = document.createElement('div');
    preencher(corpo, ficha);
    artigo.append(topo, corpo);
    guia.append(artigo);
    return artigo;
  });

  const filtro = document.getElementById('filtro-situacao');
  for (const situacao of new Set(fichas.map(ficha => ficha.situacao))) {
    filtro.add(new Option(situacao, situacao));
  }
  function filtrar() {
    let total = 0;
    fichasDoGuia.forEach((artigo, i) => {
      artigo.hidden = Boolean(filtro.value && fichas[i].situacao !== filtro.value);
      if (!artigo.hidden) total++;
    });
    document.getElementById('contagem-precos').textContent = total === 1 ? '1 resíduo' : total + ' resíduos';
  }
  filtro.addEventListener('change', filtrar);
  filtrar();
  function abrirAncora() {
    const alvo = document.getElementById(location.hash.slice(1));
    if (alvo && alvo.classList.contains('linha-guia')) {
      filtro.value = '';
      filtrar();
      alvo.open = true;
      alvo.scrollIntoView();
    }
  }
  abrirAncora();
  window.addEventListener('hashchange', abrirAncora);
})();
