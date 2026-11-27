const celulas = document.querySelectorAll('.celula');

let tabuleiro = [
    "", "", "",
    "", "", "",
    "", "", ""
];

let jogoAtivo = true;
let vezDoJogador = true;

let combinacoesVitoria = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

document.getElementById("botaoReiniciar").addEventListener('click', iniciarJogo);
celulas.forEach(celula => celula.addEventListener('click', tratarClique));

function iniciarJogo(){

    limparArrayTabuleiro();
    jogoAtivo = true;
    vezDoJogador = true;

    celulas.forEach(celula =>{
        celula.textContent = "";
    });
}

function tratarClique(evento) {

    if (!jogoAtivo || !vezDoJogador) {
        return;
    }

    const indice = Array.from(celulas).indexOf(evento.currentTarget);

    if (indice === -1 || tabuleiro[indice] !== "") {
        return;
    }

    tabuleiro[indice] = "X";
    evento.target.textContent = "X";

    console.log("Jogador: ", tabuleiro);

    if (verificarVitoria()) {
        finalizarPartida(`Jogador ${tabuleiro[indice]} venceu!`);
        return;
    }

    if (verificarEmpate()) {
        finalizarPartida("Empate!");
        return;
    }

    vezDoJogador = false;
    jogarIA();
}

function jogarIA() {

    if (!jogoAtivo) {
        return;
    }

    const melhorJogada = melhorMovimento();

    if (melhorJogada !== -1) {

        tabuleiro[melhorJogada] = "O";

        celulas[melhorJogada].textContent = "O";

        console.log("IA: ", tabuleiro);

    }

    if (verificarVitoria()) {
        finalizarPartida(`Jogador ${tabuleiro[melhorJogada]} venceu!`);
        return;
    }

    if (verificarEmpate()) {
        finalizarPartida("Empate!");
        return;
    }

    vezDoJogador = true;
}

function minimax(tabuleiro, profundidade, isMax) {

    const resultado = avaliar(tabuleiro, profundidade);

    if (resultado !== null) {
        return resultado;
    }

    if (isMax) {

        let melhorPontuacao = -Infinity;

        for (let i = 0; i < tabuleiro.length; i++) {

            if (tabuleiro[i] === "") {

                tabuleiro[i] = "O";

                    let pontuacao = minimax(
                    tabuleiro,
                    profundidade + 1,
                    false
                );

                tabuleiro[i] = "";

                melhorPontuacao = Math.max(
                    melhorPontuacao,
                    pontuacao
                );
            }
        }

        return melhorPontuacao;
    }

    else {

        let melhorPontuacao = Infinity;

        for (let i = 0; i < tabuleiro.length; i++) {

            if (tabuleiro[i] === "") {

                tabuleiro[i] = "X";

                let pontuacao = minimax(
                    tabuleiro,
                    profundidade + 1,
                    true
                );

                tabuleiro[i] = "";

                melhorPontuacao = Math.min(
                    melhorPontuacao,
                    pontuacao
                );
            }
        }

        return melhorPontuacao;
    }
}

function melhorMovimento() {

    let melhorPontuacao = -Infinity;

    let movimento = -1;

    for (let i = 0; i < tabuleiro.length; i++) {

        if (tabuleiro[i] === "") {

            // A IA experimenta jogar nessa posição
            tabuleiro[i] = "O";

            let pontuacao = minimax(
                tabuleiro,
                1,
                false
            );

            // Desfaz a jogada
            tabuleiro[i] = "";

            if (pontuacao > melhorPontuacao) {

                melhorPontuacao = pontuacao;

                movimento = i;
            }
        }
    }

    return movimento;
}

function avaliar(tabuleiro, profundidade) {

    // Verifica todas as possibilidades de vitória
    for (let combinacao of combinacoesVitoria) {

        const a = combinacao[0];
        const b = combinacao[1];
        const c = combinacao[2];

        if (
            tabuleiro[a] !== "" &&
            tabuleiro[a] === tabuleiro[b] &&
            tabuleiro[b] === tabuleiro[c]
        ) {

            // IA venceu
            if (tabuleiro[a] === "O") {
                return 10 - profundidade;
            }

            // Jogador venceu
            if (tabuleiro[a] === "X") {
                return profundidade - 10;
            }
        }
    }

    if (!tabuleiro.includes("")) {
        return 0;
    }

    return null;
}

function verificarVitoria() {

    for (let i = 0; i < combinacoesVitoria.length; i++) {

        const combinacao = combinacoesVitoria[i];

        const a = combinacao[0];
        const b = combinacao[1];
        const c = combinacao[2];

        if (
            tabuleiro[a] !== "" &&
            tabuleiro[a] === tabuleiro[b] &&
            tabuleiro[b] === tabuleiro[c]
        ) {
            return true;
        }
    }

    return false;
}

function verificarEmpate() {
    for (let i = 0; i < tabuleiro.length; i++) {
        if(tabuleiro[i] === ""){
            return false;
        }
    }

    return true;
}

function limparArrayTabuleiro(){
    tabuleiro = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];
}

function finalizarPartida(mensagem) {
    jogoAtivo = false;
    setTimeout(() => {
        alert(mensagem);
        iniciarJogo();
    }, 0);
}

iniciarJogo();