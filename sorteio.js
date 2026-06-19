let ultimoResultado = [];

window.onload = () => {

    document.getElementById("quantidade").value =
        localStorage.getItem("quantidade") || 5;

    document.getElementById("maximo").value =
        localStorage.getItem("maximo") || 100;
};

document.addEventListener("keydown", e => {

    if (e.key === "Enter") {
        sortear();
    }
});

function gerarNumeros(quantidade, maximo) {

    const lista = Array.from(
        { length: maximo },
        (_, i) => i + 1
    );

    lista.sort(() => Math.random() - 0.5);

    return lista
        .slice(0, quantidade)
        .sort((a, b) => a - b);
}

function sortear() {

    const quantidade =
        Number(document.getElementById("quantidade").value);

    const maximo =
        Number(document.getElementById("maximo").value);

    if (
        !Number.isInteger(quantidade) ||
        !Number.isInteger(maximo)
    ) {
        alert("Digite apenas números inteiros.");
        return;
    }

    if (quantidade <= 0 || maximo <= 0) {
        alert("Valores devem ser maiores que zero.");
        return;
    }

    if (quantidade > maximo) {
        alert(
            "A quantidade não pode ser maior que o máximo."
        );
        return;
    }

    localStorage.setItem(
        "quantidade",
        quantidade
    );

    localStorage.setItem(
        "maximo",
        maximo
    );

    const resultado =
        document.getElementById("resultado");

    resultado.innerHTML =
        "<h2>🎲 Sorteando...</h2>";

    setTimeout(() => {

        const numeros =
            gerarNumeros(
                quantidade,
                maximo
            );

        ultimoResultado = numeros;

        resultado.innerHTML = "";

        numeros.forEach(numero => {

            const bola =
                document.createElement("div");

            bola.classList.add(
                "numero-bola",
                "oculta"
            );

            bola.textContent = "?";

            bola.dataset.numero = numero;

            bola.addEventListener(
                "click",
                function () {

                    if (
                        this.classList.contains(
                            "revelada"
                        )
                    ) return;

                    this.textContent =
                        this.dataset.numero;

                    this.classList.remove(
                        "oculta"
                    );

                    this.classList.add(
                        "revelada"
                    );
                }
            );

            resultado.appendChild(bola);
        });

        document.getElementById("info")
            .textContent =
            `${quantidade} números sorteados`;

        adicionarHistorico(numeros);

    }, 1000);
}

function revelarTodos() {

    const bolas =
        document.querySelectorAll(
            ".numero-bola"
        );

    bolas.forEach(bola => {

        bola.textContent =
            bola.dataset.numero;

        bola.classList.remove(
            "oculta"
        );

        bola.classList.add(
            "revelada"
        );
    });
}

function copiarResultado() {

    if (ultimoResultado.length === 0) {
        alert(
            "Nenhum resultado para copiar."
        );
        return;
    }

    navigator.clipboard.writeText(
        ultimoResultado.join(", ")
    );

    alert(
        "Resultado copiado com sucesso!"
    );
}

function adicionarHistorico(numeros) {

    const historico =
        document.getElementById(
            "historico"
        );

    const item =
        document.createElement("div");

    item.classList.add(
        "item-historico"
    );

    const agora =
        new Date().toLocaleTimeString(
            "pt-BR"
        );

    item.textContent =
        `${agora} → ${numeros.join(", ")}`;

    historico.prepend(item);
}

function reiniciar() {

    document.getElementById(
        "quantidade"
    ).value = 5;

    document.getElementById(
        "maximo"
    ).value = 100;

    document.getElementById(
        "resultado"
    ).innerHTML =
        "Clique em Sortear";

    document.getElementById(
        "historico"
    ).innerHTML = "";

    document.getElementById(
        "info"
    ).innerHTML = "";

    ultimoResultado = [];

    localStorage.clear();
}   