// ==========================================
// 1. FUNÇÕES PURAS DE VALIDAÇÃO E COMPRESSÃO
// ==========================================

const MAX = 999;

const validarEntradaRLE = (entrada) => {
    const naoVazia = entrada.length > 0;
    const semEspacos = !/\s/.test(entrada);
    const dentroDoLimite = entrada.length <= MAX;
    return naoVazia && semEspacos && dentroDoLimite;
};

const comprimirRLE = (entrada) => {
    const tamanho = entrada.length;
    let contador = 1;
    let comparacoes = 0;
    let passos = 0;
    const grupos = [];

    for (let i = 0; i < tamanho; i++) {
        passos++;

        if (i + 1 < tamanho) {
            comparacoes++;

            if (entrada[i] === entrada[i + 1]) {
                contador++;
            } else {
                grupos.push(`${entrada[i]}(${contador})`);
                contador = 1;
            }
        } else {
            grupos.push(`${entrada[i]}(${contador})`);
        }
    }

    return {
        saida: grupos.join(" "),
        tamanho,
        comparacoes,
        passos
    };
};

// ==========================================
// 2. TESTES NO CONSOLE
// ==========================================

console.log("INICIANDO TESTE DO ALGORITMO RLE");

const sequenciaTeste = "AAAABBBCCAAAA";
const resultadoTeste = comprimirRLE(sequenciaTeste);

console.log(`Entrada válida? ${validarEntradaRLE(sequenciaTeste)}`);
console.log(`Sequência comprimida: ${resultadoTeste.saida}`);
console.log(`Tamanho: ${resultadoTeste.tamanho} | Comparações: ${resultadoTeste.comparacoes} | Passos: ${resultadoTeste.passos}`);

// ==========================================
// 3. ELEMENTOS DA TELA E EVENTOS
// ==========================================

const formRLE = document.getElementById("formRLE");
const inputEntrada = document.getElementById("entrada");
const feedbackRLE = document.getElementById("feedbackRLE");
const boxSaida = document.getElementById("saida");
const spanTamanho = document.getElementById("tamanho");
const spanComparacoes = document.getElementById("comparacoes");
const spanPassos = document.getElementById("passos");

function exibirFeedback(mensagem, tipo) {
    feedbackRLE.textContent = mensagem;
    feedbackRLE.className = `feedback-rle ${tipo}`;
}

inputEntrada.addEventListener("input", () => {
    const valor = inputEntrada.value;

    if (valor === "") {
        inputEntrada.classList.remove("invalido");
        exibirFeedback("", "");
        return;
    }

    if (/\s/.test(valor)) {
        inputEntrada.classList.add("invalido");
        exibirFeedback("Não use espaços na sequência (igual ao scanf(\"%999s\") em C).", "erro");
        return;
    }

    inputEntrada.classList.remove("invalido");
    exibirFeedback(`Pronto para comprimir (${valor.length} caracteres).`, "sucesso");
});

formRLE.addEventListener("submit", (event) => {
    event.preventDefault();

    const entrada = inputEntrada.value;

    if (!validarEntradaRLE(entrada)) {
        inputEntrada.classList.add("invalido");
        exibirFeedback("Digite uma sequência válida sem espaços (1 a 999 caracteres).", "erro");
        inputEntrada.focus();
        return;
    }

    const resultado = comprimirRLE(entrada);

    boxSaida.textContent = resultado.saida;
    spanTamanho.textContent = `${resultado.tamanho} caracteres`;
    spanComparacoes.textContent = resultado.comparacoes;
    spanPassos.textContent = resultado.passos;

    inputEntrada.classList.remove("invalido");
    exibirFeedback("Compressão concluída.", "sucesso");
});