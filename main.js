const elemento = document.querySelector("#nome-usuario");

if (elemento) {
    const resposta = prompt("Qual o seu nome?");
    const nomeUsuario = resposta && resposta.trim() ? resposta.trim() : "Visitante";

    elemento.textContent = nomeUsuario;
}