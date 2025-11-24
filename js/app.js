let amigos = [];

function adicionar() {
    let amigoInput = document.getElementById('nome-amigo');
    let nome = amigoInput.value.trim();

    if (nome === ""){
        alert("informe o nome do amigo");
        return;
    } 

    if (amigos.includes(nome)) {
        alert("Este nome já foi adicionado!");
        amigoInput.value = "";
        return;
    }
    amigos.push(nome);
    amigoInput.value = "";


    atualizarLista();
}

function atualizarLista() {
    let lista = document.getElementById('lista-amigos');
    lista.innerHTML = ""; 

    amigos.forEach((amigo, index) => {
        let item = document.createElement("span");
        item.textContent = amigo;
        item.style.cursor = "pointer";
        item.style.marginRight = "8px";

        // 👉 remover ao clicar
        item.onclick = () => removerAmigo(index);

        lista.appendChild(item);
    });
}

function removerAmigo(indice) {
    amigos.splice(indice, 1);
    atualizarLista();
}

function sortear() {
    if (amigos.length < 2) {
        alert("Adicione pelo menos 2 amigos!");
        return;
    }

    embaralhar(amigos);

    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        if (i === amigos.length - 1) {
            sorteio.innerHTML += `${amigos[i]} --> ${amigos[0]} <br>`;
        } else {
            sorteio.innerHTML += `${amigos[i]} --> ${amigos[i + 1]} <br>`;
        }
    }
}

function embaralhar(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);
        [lista[indice - 1], lista[indiceAleatorio]] =
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = "";
    document.getElementById('lista-sorteio').innerHTML = "";
}
