const escolha = document.getElementById("assunto-comercial");
const orientacao = document.getElementById("orientacao-assunto");
const whatsapp = document.getElementById("whatsapp-assunto");
const email = document.getElementById("email-assunto");
const urlWhatsapp = new URL(whatsapp.href);
const emailComercial = email.href.split("?")[0];

function atualizarAtendimento() {
  const assunto = escolha.selectedOptions[0];
  const mensagem = assunto.dataset.mensagem;
  orientacao.textContent = assunto.dataset.orientacao;
  urlWhatsapp.searchParams.set("text", mensagem);
  whatsapp.href = urlWhatsapp.href;
  const titulo = assunto.value ? assunto.textContent : "Contato comercial";
  email.href = emailComercial + "?subject=" + encodeURIComponent(titulo + " | ArkheAnanda")
    + "&body=" + encodeURIComponent(mensagem);
}

const assuntoInicial = new URLSearchParams(location.search).get("assunto");
if (Array.from(escolha.options).some(opcao => opcao.value === assuntoInicial)) {
  escolha.value = assuntoInicial;
}
escolha.addEventListener("change", atualizarAtendimento);
window.addEventListener("pageshow", atualizarAtendimento);
atualizarAtendimento();
document.getElementById("escolha-assunto").hidden = false;
