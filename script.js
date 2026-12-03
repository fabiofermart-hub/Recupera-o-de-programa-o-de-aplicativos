const questoes = [
    {
        nivel: "Nível 1: Aquecimento",
        pergunta: "Quantos títulos de Copa do Mundo a Seleção Brasileira masculina possui?",
        opcoes: ["4 títulos", "5 títulos", "6 títulos", "3 títulos"],
        correta: 1
    },
    {
        nivel: "Nível 2: Fácil",
        pergunta: "Em qual ano o Brasil conquistou seu primeiro título mundial, na Suécia?",
        opcoes: ["1950", "1954", "1958", "1962"],
        correta: 2
    },
    {
        nivel: "Nível 3: Básico",
        pergunta: "Contra qual seleção o Brasil venceu a final da Copa do Mundo de 2002?",
        opcoes: ["Itália", "França", "Argentina", "Alemanha"],
        correta: 3
    },
    {
        nivel: "Nível 4: Intermediário",
        pergunta: "Quem foi o artilheiro da Copa do Mundo de 2002 com 8 gols marcados?",
        opcoes: ["Rivaldo", "Ronaldinho Gaúcho", "Ronaldo Fenômeno", "Miroslav Klose"],
        correta: 2
    },
    {
        nivel: "Nível 5: Moderado",
        pergunta: "Qual seleção eliminou o Brasil nas quartas de final da Copa do Mundo de 2006?",
        opcoes: ["França", "Holanda", "Espanha", "Portugal"],
        correta: 0
    },
    {
        nivel: "Nível 6: Difícil",
        pergunta: "Quem era o técnico da Seleção Brasileira na conquista do Tetra em 1994?",
        opcoes: ["Felipão", "Zagallo", "Carlos Alberto Parreira", "Telê Santana"],
        correta: 2
    },
    {
        nivel: "Nível 7: Muito Difícil",
        pergunta: "Qual jogador brasileiro marcou o único gol da final da Copa de 1962 contra a Tchecoslováquia?",
        opcoes: ["Garrincha", "Amarildo", "Zito", "Vavá"],
        correta: 3
    },
    {
        nivel: "Nível 8: Especialista",
        pergunta: "Em que minuto da prorrogação o Brasil sofreu o gol de empate contra a Croácia na Copa de 2022?",
        opcoes: ["112 minutos", "117 minutos", "119 minutos", "120 minutos"],
        correta: 1
    }
];

let indiceAtual = 0;
let pontuacao = 0;
let respostaSelecionada = null;

const telaInicio = document.getElementById("tela-inicio");
const btnComecar = document.getElementById("btn-comecar");
const barraProgresso = document.getElementById("barra-progresso");
const telaQuiz = document.getElementById("tela-quiz");
const telaResultado = document.getElementById("tela-resultado");
const elementoContador = document.getElementById("contador");
const elementoNivel = document.getElementById("nivel");
const elementoPergunta = document.getElementById("pergunta");
const containerOpcoes = document.getElementById("opcoes");
const btnProxima = document.getElementById("btn-proxima");
const btnReiniciar = document.getElementById("btn-reiniciar");
const textoPontuacao = document.getElementById("texto-pontuacao");
const mensagemFinal = document.getElementById("mensagem-final");

function carregarPergunta() {
    respostaSelecionada = null;
    barraProgresso.value = indiceAtual + 1;
    barraProgresso.max = questoes.length;
    btnProxima.classList.add("escondido");
    containerOpcoes.innerHTML = "";

    const questaoAtual = questoes[indiceAtual];
    elementoContador.textContent = "Pergunta " + (indiceAtual + 1) + " de " + questoes.length;
    elementoNivel.textContent = questaoAtual.nivel;
    elementoPergunta.textContent = questaoAtual.pergunta;

    questaoAtual.opcoes.forEach(function(textoOpcao, index) {
        const botao = document.createElement("button");
        botao.textContent = textoOpcao;
        botao.classList.add("opcao-btn");
        botao.addEventListener("click", function() {
            selecionarResposta(index, botao);
        });
        containerOpcoes.appendChild(botao);
    });
}

function selecionarResposta(indiceEscolhido, botaoClicado) {
    const todosBotoes = containerOpcoes.querySelectorAll(".opcao-btn");

    todosBotoes.forEach(function(btn) {
        btn.classList.remove("selecionada");
    });

    botaoClicado.classList.add("selecionada");
    respostaSelecionada = indiceEscolhido;
    btnProxima.classList.remove("escondido");
}

function contabilizarRespostaAtual() {
    if (respostaSelecionada === null) {
        return;
    }

    const questaoAtual = questoes[indiceAtual];
    if (respostaSelecionada === questaoAtual.correta) {
        pontuacao++;
    }
}

btnComecar.addEventListener("click", function() {
    indiceAtual = 0;
    pontuacao = 0;
    telaInicio.classList.add("escondido");
    telaResultado.classList.add("escondido");
    telaQuiz.classList.remove("escondido");
    carregarPergunta();
});

btnProxima.addEventListener("click", function() {
    if (respostaSelecionada === null) {
        return;
    }

    contabilizarRespostaAtual();
    indiceAtual++;

    if (indiceAtual < questoes.length) {
        carregarPergunta();
    } else {
        mostrarResultado();
    }
});

function mostrarResultado() {
    telaQuiz.classList.add("escondido");
    telaResultado.classList.remove("escondido");

    textoPontuacao.textContent = "Você acertou " + pontuacao + " de " + questoes.length + " perguntas!";

    if (pontuacao === questoes.length) {
        mensagemFinal.textContent = "Parabéns!!! você acertou todas as questões você é um verdadeiro fã da copa do mundo";
    } else if (pontuacao >= 5) {
        mensagemFinal.textContent = "Mandou muito bem! Conhece bastante a história da Seleção do Brasil.";
    } else {
        mensagemFinal.textContent = "Valeu a tentativa! Que tal jogar mais uma vez para melhorar?";
    }
}

btnReiniciar.addEventListener("click", function() {
    indiceAtual = 0;
    pontuacao = 0;
    telaResultado.classList.add("escondido");
    telaQuiz.classList.remove("escondido");
    carregarPergunta();
});