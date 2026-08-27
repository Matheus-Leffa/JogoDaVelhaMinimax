const celulas = document.querySelectorAll('.celula');

let tabuleiro = 
[
"","","",
"","","",
"","",""
];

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

function iniciarJogo(){

    limparArrayTabuleiro();

    celulas.forEach(celula =>{
        celula.textContent = "";
        celula.replaceWith(celula.cloneNode(true));
    });

    const novasCelulas = document.querySelectorAll('.celula');
    novasCelulas.forEach(celula => {
        celula.addEventListener('click', tratarClique, { once: true });
    });
}

function tratarClique(evento) {

    const celulasAtuais = document.querySelectorAll('.celula');

    const indice = Array.from(celulasAtuais).indexOf(evento.target);

    if (tabuleiro[indice] !== "") {
        return;
    }

    tabuleiro[indice] = "X";
    evento.target.textContent = "X";

    console.log("Jogador: ", tabuleiro);

    if(verificarVitoria()){
        return;
    }

    if(verificarEmpate()){
        alert("Empate!");
        iniciarJogo();
        return;
    }

    jogarIA()
}

function jogarIA() {

    const melhorJogada = melhorMovimento();

    if(melhorJogada !== -1){

        tabuleiro[melhorJogada] = "O";

        const celulasAtuais = document.querySelectorAll('.celula');

        celulasAtuais[melhorJogada].textContent = "O";

        console.log("IA: ", tabuleiro);

    }

    if(verificarVitoria()){
        return;
    }

    if(verificarEmpate()){
        alert("Empate!");
        iniciarJogo();
    }
}

function minimax(tabuleiro, profundidade, isMax) {

    const resultado = avaliar(tabuleiro);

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
                0,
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

function avaliar(tabuleiro) {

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
                return 10;
            }

            // Jogador venceu
            if (tabuleiro[a] === "X") {
                return -10;
            }
        }
    }

    // Se não há vencedor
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

            alert(`Jogador ${tabuleiro[a]} venceu!`);

            iniciarJogo();

            return true;
        }
    }

    return false;
}

function verificarEmpate() {

    for (let i = 0; i < tabuleiro.length; i++) {

        if (tabuleiro[i] === "") {
            return false;
        }
    }

    return true;
}

function limparArrayTabuleiro(){
    tabuleiro = [
    "","","",
    "","","",
    "","",""
    ]

}

function verificarVitoria(){

    for(let i = 0; i < combinacoesVitoria.length; i++){
        const combinacao = combinacoesVitoria[i];
        const a = combinacao[0];
        const b = combinacao[1];
        const c = combinacao[2];

        if(tabuleiro[a] != "" && tabuleiro[a] === tabuleiro[b] && tabuleiro[b] === tabuleiro[c]){
            alert(`Jogador ${tabuleiro[a]} venceu!`);
            iniciarJogo();
            break;
        }
        if (verificarEmpate()) {
        alert("Empate!");
        iniciarJogo();
        }
    }
}

function verificarEmpate(){

    for(let i = 0; i < tabuleiro.length; i++){
        if(tabuleiro[i] === ""){
            return false;
        }
    }

    return true;
}

iniciarJogo();