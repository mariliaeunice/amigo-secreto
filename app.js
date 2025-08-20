let amigos = [];

function adicionarAmigo() {
    let campo = document.getElementById("amigo");
    let nome = campo.value.trim();

    if (nome === "") {
        alert('Por Favor, insira um nome.');
    } else {
        amigos.push(nome);
        campo.value = "";
        exibirAmigos();
    }
}

function exibirAmigos() {
    let lista = document.getElementById("listaAmigos")
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        let item = document.createElement("li");
        item.textContent = amigos[i];
        lista.appendChild(item);
    }
}

function sortearAmigo() {
  if (amigos.length === 0) {
    document.getElementById("resultado").innerHTML = "Ops! A lista está vazia. Adicione amigos à lista, para continuar.";
    return;
  }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let sorteado = amigos[indiceAleatorio];

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    let item = document.createElement("li");
    item.textContent = "O amigo sorteado é: " + sorteado;
    resultado.appendChild(item);
}
