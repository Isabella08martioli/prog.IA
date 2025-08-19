const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Quanto mais nos conhecemos, melhor é a nossa relação com o mundo. vamos melhor nos conhecer? Claro ou Certeza",
        alternativas: [
            {
                texto: "claro!",
                afirmacao: "afirmação"
            },
            {
                texto: "com certeza!",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Quando falamos em hobby e diverção, você já sabe o que escolheria?",
        alternativas: [
            {
                texto: "Prefiro atividades ao ar livre e esportes coletivos.",
                afirmacao: "afirmação"
            },
            {
                texto: "Prefiro ver um filme/série e esportes individuais.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "qual clima vocẽ prefere?",
        alternativas: [
            {
                texto: "quente.",
                afirmacao: "afirmação"
            },
            {
                texto: "frio.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Quando passa por uma nova situação, como reage?",
        alternativas: [
            {
                texto: "Gosto de novas esperiências, acho que me saio bem.",
                afirmacao: "afirmação"
            },
            {
                texto: "Não gosto de sair da minha zona de conforto.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Você acredita que auto-conhecimento é importante para uma melhor qualidade de vida?",
        alternativas: [
            {
                texto: "Sim, muito!.",
                afirmacao: "afirmação"
            },
            {
                texto: "Não, indiferente.",
                afirmacao: "afirmação"
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
  if (atual >= perguntas.length) {
    mostraResultado();
    return;
  }
  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  caixaAlternativas.textContent = "";
  mostraAlternativas();
}


function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada){
    const afirmacoes = opcaoSelecionada.afirmacoes;
    historiaFinal = afirmacoes;
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = " Busque sempre se conhecer, pois vocẽ é sua eterna companhia e merece sua melhor versão!";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();