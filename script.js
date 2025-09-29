console.log("Ta funcionando");

let sort = Math.floor(Math.random() * 100) + 1;
let saida = document.getElementById("output");
let tentativa = 5;
document.getElementById("numTentativa").innerText = "Tentativas: " + tentativa;

function clique() {
  let valor = document.getElementById("input").value;

  if (valor > 0 && valor <= 100) {
    if (valor == sort) {
      saida.innerText = "Acertou!";
      saida.style.color = '#6a3f8c';  // Roxo forte para o acerto
      document.body.style.backgroundColor = "#d3aad6";  // Fundo com um tom de roxo mais claro para o acerto
      efeitoAcerto();
    } else if (valor < sort) {
      saida.innerText = "O número sorteado é maior!";
      saida.style.color = '#9b7dc1';  // Roxo suave para a dica "maior"
    } else if (valor > sort) {
      saida.innerText = "O número sorteado é menor!";
      saida.style.color = '#af8fb4';  // Roxo médio para a dica "menor"
    }
  } else {
    saida.innerText = "Está fora do intervalo!";
    saida.style.color = '#d2a1d9';  // Roxo mais claro para o erro de intervalo
  }

  tentativa--;
  document.getElementById("numTentativa").innerText = "Tentativas: " + tentativa;

  if (tentativa == 0) {
    document.getElementById("botao").disabled = true;
    if (valor == sort) {
      saida.innerText = "Acertou!";
      saida.style.color = '#6a3f8c';  // Roxo forte para o acerto
    } else {
      saida.innerText = "Acabaram as tentativas, o número era: " + sort;
      saida.style.color = '#8c4e89';  // Roxo mais escuro para o fim do jogo
    }
  }
}

function novo() {
  sort = Math.floor(Math.random() * 100) + 1;
  tentativa = 5;
  document.getElementById("botao").disabled = false;
  document.getElementById("numTentativa").innerText = "Tentativas: " + tentativa;
  saida.innerText = "";
  document.getElementById("input").value = "";
  document.body.style.backgroundColor = "#e8e8f9"; // Volta para o fundo roxo claro
}

// Função de animação para o acerto
function efeitoAcerto() {
  setTimeout(() => {
    document.body.style.backgroundColor = "#e8e8f9"; // Resetando a cor do fundo após alguns segundos
  }, 1000); // Espera 1 segundo para resetar
}
