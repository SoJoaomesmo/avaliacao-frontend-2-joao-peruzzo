// Os eventos e as seleções iniciais já estão conectados.
// Investigue os comportamentos indicados nas pistas e complete a rotina.
const botaoDesenvolvimento = document.querySelector("#modo-desenvolvimento");
const botaoProducao = document.querySelector("#modo-producao");
const mensagem = document.querySelector("#mensagem-modo");
const imagem = document.querySelector("#imagem-modo");

function alterarModo(modo) {
  let texto; // Variável para armazenar o texto da mensagem
  let botaoSelecionado; // Variável para armazenar o botão selecionado

  botaoDesenvolvimento.classList.remove("ativo");
  botaoProducao.classList.remove("ativo");

  if (modo === "desenvolvimento") {
    texto =
      "Desenvolvimento: experimente e teste alterações antes de publicar.";
    botaoSelecionado = botaoDesenvolvimento;
    imagem.setAttribute("src", "img/desenvolvimento.svg");
  } else {
    texto = "Produção: disponibilize a versão aprovada para os usuários.";
    botaoSelecionado = botaoProducao;
    imagem.setAttribute("src", "img/producao.svg");
  }

  mensagem.textContent = " " + texto;
  botaoSelecionado.classList.add("ativo");
}

botaoDesenvolvimento.addEventListener("click", function () {
  alterarModo("desenvolvimento");
});

botaoProducao.addEventListener("click", function () {
  alterarModo("producao");
});
