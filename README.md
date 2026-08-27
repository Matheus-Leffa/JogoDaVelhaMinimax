# 🎮 Jogo da Velha com IA utilizando Minimax

Este projeto consiste em um **Jogo da Velha desenvolvido com HTML, CSS e JavaScript**, no qual o jogador pode enfrentar uma Inteligência Artificial (IA).

A IA utiliza o algoritmo **Minimax** para analisar as possíveis jogadas e escolher a melhor decisão possível.

---

## 📚 Sobre o projeto

O objetivo deste projeto é demonstrar, na prática, a utilização do algoritmo **Minimax** em um jogo de dois jogadores.

No jogo:

- O jogador humano utiliza o símbolo **X**.
- A Inteligência Artificial utiliza o símbolo **O**.
- O jogador realiza sua jogada clicando em uma posição disponível.
- Após a jogada do jogador, a IA analisa o tabuleiro e realiza sua melhor jogada.
- O jogo verifica automaticamente situações de vitória ou empate.

---

# 🧠 O que é o algoritmo Minimax?

O **Minimax** é um algoritmo utilizado principalmente em jogos de dois jogadores, nos quais um jogador tenta maximizar sua vantagem enquanto o outro tenta minimizá-la.

Ele funciona simulando possíveis jogadas futuras e considerando que ambos os jogadores realizarão as melhores escolhas possíveis.

O nome **Minimax** representa dois comportamentos:

- **MAX**: tenta escolher o maior valor possível.
- **MIN**: tenta escolher o menor valor possível.

Em um jogo competitivo, o algoritmo considera que cada jogador possui objetivos opostos.

---

## 🤖 Minimax aplicado ao Jogo da Velha

Neste projeto, os jogadores são definidos da seguinte forma:

```text
Jogador humano = X = MIN
Inteligência Artificial = O = MAX

🔄 Como o algoritmo funciona neste projeto?

Quando chega o turno da IA, o algoritmo analisa todas as posições disponíveis no tabuleiro.

Para cada posição possível, a IA realiza os seguintes passos:

Simula uma jogada.
Analisa as possíveis respostas do jogador.
Simula novamente as próximas jogadas da IA.
Continua analisando as possibilidades até chegar ao fim da partida.
Avalia o resultado da partida.
Desfaz as jogadas simuladas.
Compara as pontuações.
Escolhe a jogada com o melhor resultado possível.

🎯 Por que a IA é difícil de vencer?

O Jogo da Velha possui um número relativamente pequeno de possibilidades.

Por isso, o algoritmo Minimax consegue analisar todas as possíveis continuações da partida até encontrar situações como:

Vitória da IA.
Vitória do jogador.
Empate.

Como resultado, a IA não escolhe apenas uma jogada que parece boa no momento.

Ela considera as consequências futuras daquela decisão.

📂 Estrutura do projeto
JogoDaVelhaMinimax/
│
├── JogoDaVelha/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md

🎮 Como jogar
O jogador utiliza o símbolo X.
Clique em uma posição vazia do tabuleiro.
Após sua jogada, a IA realizará automaticamente uma jogada utilizando o símbolo O.
Continue jogando até ocorrer:
Vitória do jogador.
Vitória da IA.
Empate.
Utilize o botão Reiniciar o jogo para iniciar uma nova partida.

🛠️ Tecnologias utilizadas
HTML5
CSS3
JavaScript
Algoritmo Minimax

📖 Conceitos abordados

Este projeto utiliza conceitos como:

Inteligência Artificial.
Algoritmo Minimax.
Recursividade.
Simulação de estados.
Árvores de decisão.
Algoritmos de busca.
Manipulação do DOM.
Eventos JavaScript.
Arrays.
