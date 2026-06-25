//  CONFIGURAÇÃO E INTEGRAÇÃO COM FIREBASE (APP + AUTH + FIRESTORE)

// Firebase removido — fluxo local (sem autenticação remota)


// (Sem configuração remota) O quiz funciona localmente e salva no localStorage.

// Nome do usuário (declarado aqui para evitar uso antes da inicialização)
let nomeUsuario = "";


// --- BOTÃO DE LOGOUT (SÓ FUNCIONA SE O BOTÃO EXISTIR NA PÁGINA) ---
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        try { localStorage.removeItem('quiz_nome'); } catch (e) { /* ignore */ }
        alert("Você saiu!");
        reiniciarQuiz();
    });
}


// CONTROLE SIMPLES DE ROTAS (login.html / index.html)

// Descobre o arquivo atual (ex: "index.html", "login.html")
const paginaAtual = window.location.pathname.split("/").pop() || "quiz.html";

// Detectores de página mais robustos (suporta file:// e caminhos diferentes)
const hrefLower = window.location.href.toLowerCase();
const isQuizPage = paginaAtual === "quiz.html" || hrefLower.includes("quiz.html");

// Se estivermos na página do quiz, tentamos recuperar o nome salvo anteriormente
if (isQuizPage) {
    const nomeSalvo = localStorage.getItem('quiz_nome');
    if (nomeSalvo && nomeSalvo.trim()) {
        nomeUsuario = nomeSalvo;
        // Preenche o campo de entrada com o nome salvo (se existir)
        const nomeInputEl = document.getElementById('entrada-nome');
        if (nomeInputEl) nomeInputEl.value = nomeSalvo;
    }
}

// Observação: o fluxo agora permite entrar apenas com nome sem exigir
// autenticação. Não redirecionamos mais automaticamente com base
// no estado do Firebase Auth.


//  FUNÇÕES DE AUTENTICAÇÃO (CADASTRO / LOGIN)
//  USADAS NA PÁGINA login.html

// Funções de autenticação removidas — fluxo local simplificado.


//  ARRAY DE PERGUNTAS DO QUIZ (VERSÃO CORRIGIDA)
const perguntas = [
    { pergunta: "Qual o carro mais rápido do mundo?", opcoes: ["Koenigsegg Jesko Absolut", "Bugatti Veyron Super Sport", "Devil Sixteen"], resposta: "Koenigsegg Jesko Absolut" },
    { pergunta: "Qual o carro mais caro do mundo?", opcoes: ["Rolls Royce Phantom","Pagani Utopia", "Bugatti Divo"], resposta: "Rolls Royce Phantom" },
    { pergunta: "Qual o atual tipo de motor com mais cavalaria do mundo?", opcoes: ["Hyper Cars", "Muscle Cars", "Super Cars", "Dragster"], resposta: "Dragster" },
    { pergunta: "Oque significa quando um motor é chamado de Boxer?", opcoes: ["Quando ele tem formato em V", "Quando ele tem os cilindros deitados", "Quando o motor é um rotor",], resposta: "Quando ele tem os cilindros deitados" },
    { pergunta: "Entre esses 3 qual marca de carros tem os carros mais rápidos?", opcoes: ["Pagani", "Koenigsegg", "Bugatti",], resposta: "Koenigsegg" },
    { pergunta: "Qual foi o primeiro carro de produção em série a utilizar um motor rotativo Wankel?", opcoes: ["Mazda Cosmo Sport", "NSU Spider", "Citroën M35",], resposta: "NSU Spider" },
    { pergunta: "O que o termo Scuderia, usado pela Ferrari e AlphaTauri (atual RB), significa literalmente em italiano?", opcoes: ["Escuderia / Equipe de corrida", "Estábulo / Cavalariça", "Escudo / Proteção",], resposta: "Estábulo / Cavalariça" },
    { pergunta: "Qual componente de um motor moderno trabalha especificamente para converter os movimentos lineares dos pistões em movimento rotativo?", opcoes: [" Virabrequim", "Comando de válvulas", "Biela",], resposta: "Virabrequim" },
    { pergunta: "O lendário motor 2JZ-GTE, famoso no Toyota Supra de quarta geração, possui qual configuração de cilindros?", opcoes: ["V6 Turbo", "6 cilindros em linha biturbo", "4 cilindros em linha turbo",], resposta: "6 cilindros em linha biturbo" },
    { pergunta: "Qual fabricante de supercarros utiliza em seu logotipo o Tridente, inspirado na estátua de Netuno em Bolonha?", opcoes: ["Maserati", " Bugatti", "Pagani",], resposta: "Maserat" },
  {
    pergunta: "O que significa a sigla DOHC encontrada no cabeçote de muitos motores atuais?",
    opcoes: [
      "Direct Oil Heated Chamber",
      "Dual Overhead Camshaft",
      "Diesel Optimized High Combustion",
      "Double Output Hydraulic Control"
    ],
    resposta: "Dual Overhead Camshaft"
  },
  {
    pergunta: "Qual dessas marcas de hipercarros utiliza fibra de carbono feita com um padrão exclusivo chamado Kevlar-weave e produz seus próprios motores V8 biturbo na Suécia?",
    opcoes: [
      "Koenigsegg",
      "Bugatti",
      "Pagani",
      "Rimac"
    ],
    resposta: "Koenigsegg"
  },
  {
    pergunta: "Em um sistema de suspensão do tipo MacPherson, qual elemento atua tanto como amortecedor quanto como ponto de fixação estrutural superior da roda?",
    opcoes: [
      "Barra estabilizadora",
      "Manga de eixo",
      "Coluna (strut) MacPherson",
      "Braço oscilante"
    ],
    resposta: "Coluna (strut) MacPherson"
  },
  {
    pergunta: "O Bugatti Veyron utiliza quantos radiadores no total para manter todo o seu sistema mecânico resfriado?",
    opcoes: [
      "6",
      "8",
      "10",
      "12"
    ],
    resposta: "10"
  },
  {
    pergunta: "Qual foi o principal motivo técnico que levou ao fim da era dos motores de Fórmula 1 com aspiração natural (V8) em 2014?",
    opcoes: [
      "Redução de custos com pneus",
      "Aumento da cilindrada",
      "Introdução de motores híbridos mais eficientes e econômicos",
      "Proibição de motores V8 por questões de segurança"
    ],
    resposta: "Introdução de motores híbridos mais eficientes e econômicos"
  },
  {
    pergunta: "O que acontece quando ocorre o fenômeno de Fading no sistema de freios de um veículo?",
    opcoes: [
      "Os freios travam permanentemente",
      "A eficiência da frenagem diminui devido ao superaquecimento",
      "O pedal fica mais duro e a frenagem aumenta",
      "O sistema ABS deixa de funcionar"
    ],
    resposta: "A eficiência da frenagem diminui devido ao superaquecimento"
  },
  {
    pergunta: "Qual dessas tecnologias automotivas foi criada e patenteada pela Volvo em 1959, tendo sua patente aberta para que outras marcas pudessem salvar vidas?",
    opcoes: [
      "Airbag frontal",
      "Controle de estabilidade (ESC)",
      "Cinto de segurança de três pontos",
      "Freios ABS"
    ],
    resposta: "Cinto de segurança de três pontos"
  },
  {
    pergunta: "O que mede exatamente o valor de Torque de um motor, geralmente expresso em Nm ou kgfm?",
    opcoes: [
      "A potência máxima do motor",
      "A força de rotação aplicada ao eixo",
      "O consumo de combustível",
      "A velocidade máxima do veículo"
    ],
    resposta: "A força de rotação aplicada ao eixo"
  },
  {
    pergunta: "Qual piloto de testes e engenheiro britânico foi fundamental no desenvolvimento do Ford GT40 e teve sua história retratada no filme Ford vs Ferrari?",
    opcoes: [
      "Jack Brabham",
      "Jim Clark",
      "Graham Hill",
      "Ken Miles"
    ],
    resposta: "Ken Miles"
  }


];

//  VARIÁVEIS GLOBAIS DO QUIZ + ÁUDIOS + HISTÓRICO
let indiceAtual = 0;
let acertos = 0;
let erros = 0;
let respostasDadas = [];
let historicoRespostas = [];

// Referências de áudio (na página quiz.html podem existir ou não)
const somAcertou = document.getElementById('som-acertou');
const somErrou = document.getElementById('som-errou');
const somSucesso = document.getElementById('som-sucesso');
const somDerrota = document.getElementById('som-derrota');

function tocarSom(elementoAudio, duracao = 2) {
    if (!elementoAudio) return;
    elementoAudio.currentTime = 0;
    elementoAudio.play();
    setTimeout(() => elementoAudio.pause(), duracao * 1000);
}

function atualizarBarraProgresso() {
    const porcentagem = (indiceAtual / perguntas.length) * 100;
    const barra = document.getElementById('barra-progresso');
    if (barra) barra.style.width = `${porcentagem}%`;
}

function iniciarQuiz() {
    const nomeInput = document.getElementById('entrada-nome');
    const errorMessage = document.getElementById('mensagem-erro');
    const nomeDigitado = nomeInput ? nomeInput.value.trim() : '';

    if (!nomeDigitado) {
        if (errorMessage) {
            errorMessage.textContent = 'Por favor, digite um nome para começar!';
            errorMessage.classList.remove('oculto');
        }
        if (nomeInput) nomeInput.classList.add('entrada-erro');
        return;
    }

    nomeUsuario = nomeDigitado;
    try { localStorage.setItem('quiz_nome', nomeUsuario); } catch (e) { /* ignore */ }

    acertos = 0;
    erros = 0;
    indiceAtual = 0;
    respostasDadas = new Array(perguntas.length).fill(false);
    historicoRespostas = [];

    const containerInicio = document.getElementById('container-inicio');
    const resultado = document.getElementById('resultado');
    const quiz = document.getElementById('quiz');
    const quizPrincipal = document.getElementById('quiz-principal');

    if (containerInicio) containerInicio.classList.add('oculto');
    if (resultado) resultado.classList.add('oculto');
    if (quiz) quiz.classList.remove('oculto');
    if (quizPrincipal) quizPrincipal.classList.remove('oculto');

    const barra = document.getElementById('barra-progresso');
    if (barra) barra.style.width = '0%';

    carregarPergunta();
}

// Carrega a pergunta atual na tela
function carregarPergunta() {
    atualizarBarraProgresso();

    const botaoVoltar = document.getElementById('botao-voltar');
    const proximoBtn = document.getElementById('botao-proximo');
    const feedbackMessage = document.getElementById('mensagem-feedback');
    const perguntaEl = document.getElementById("pergunta");
    const opcoesContainer = document.getElementById("opcoes");

    if (!perguntaEl || !opcoesContainer || !proximoBtn) return;

    // Mostra ou esconde o botão voltar
    if (botaoVoltar) {
        botaoVoltar.style.display = indiceAtual === 0 ? 'none' : 'inline-block';
    }

    // Configura botão "Verificar"
    proximoBtn.textContent = 'Verificar';
    proximoBtn.onclick = verificarResposta;

    // Limpa feedback
    if (feedbackMessage) {
        feedbackMessage.innerHTML = "";
        feedbackMessage.className = '';
    }

    const perguntaAtual = perguntas[indiceAtual];
    perguntaEl.textContent = perguntaAtual.pergunta;

    opcoesContainer.innerHTML = "";
    opcoesContainer.classList.remove("opcoes-desabilitadas");

    // Cria botões de opção
    perguntaAtual.opcoes.forEach(opcaoTexto => {
        const botao = document.createElement("button");
        botao.textContent = opcaoTexto;
        botao.classList.add("opcao");

        botao.onclick = () => {
            const todosBotoes = document.querySelectorAll(".opcao");
            todosBotoes.forEach(b => b.classList.remove("selecionada"));
            botao.classList.add("selecionada");
        };

        opcoesContainer.appendChild(botao);
    });
}

// Verifica a resposta selecionada
function verificarResposta() {
    const respostaSelecionadaEl = document.querySelector(".opcao.selecionada");
    const opcoesContainer = document.getElementById("opcoes");
    const feedbackMessage = document.getElementById('mensagem-feedback');

    if (!respostaSelecionadaEl) {
        alert("Por favor, selecione uma resposta.");
        return;
    }

    if (opcoesContainer) {
        opcoesContainer.classList.add("opcoes-desabilitadas");
    }

    const respostaDoUsuario = respostaSelecionadaEl.textContent;
    const perguntaAtual = perguntas[indiceAtual];

    if (!feedbackMessage) return;

    if (!respostasDadas[indiceAtual]) {
        const correta = (respostaDoUsuario === perguntaAtual.resposta);

        if (correta) {
            acertos++;
            feedbackMessage.textContent = "Resposta Correta!";
            feedbackMessage.className = 'feedback-correto';
            respostaSelecionadaEl.style.backgroundColor = "#2ecc71";
            tocarSom(somAcertou);
        } else {
            erros++;
            feedbackMessage.innerHTML = `Incorreto. A resposta certa é: <strong>${perguntaAtual.resposta}</strong>`;
            feedbackMessage.className = 'feedback-incorreto';
            respostaSelecionadaEl.style.backgroundColor = "#e74c3c";
            tocarSom(somErrou);

            const opcoes = document.querySelectorAll(".opcao");
            opcoes.forEach(opcao => {
                if (opcao.textContent === perguntaAtual.resposta) {
                    opcao.style.backgroundColor = "#2ecc71";
                }
            });
        }

        // Salva essa resposta no histórico
        historicoRespostas.push({
            indicePergunta: indiceAtual,
            pergunta: perguntaAtual.pergunta,
            respostaUsuario: respostaDoUsuario,
            respostaCorreta: perguntaAtual.resposta,
            correta: correta
        });

        respostasDadas[indiceAtual] = true;
    } else {
        feedbackMessage.textContent = "Você já respondeu esta pergunta.";
        feedbackMessage.className = '';
    }

    const proximoBtn = document.getElementById('botao-proximo');
    if (proximoBtn) {
        proximoBtn.textContent = (indiceAtual === perguntas.length - 1) ? 'Finalizar' : 'Próxima';
        proximoBtn.onclick = proximaPergunta;
    }
}

// Volta uma pergunta
function perguntaAnterior() {
    if (indiceAtual > 0) {
        indiceAtual--;
        carregarPergunta();
    }
}

// Vai para próxima pergunta ou mostra resultado
function proximaPergunta() {
    indiceAtual++;
    if (indiceAtual < perguntas.length) {
        carregarPergunta();
    } else {
        mostrarResultado();
    }
}

//  SALVAR RESULTADO E HISTÓRICO NO FIRESTORE

async function salvarResultadoNoFirebase() {
    // Salva resultados localmente no localStorage (substitui Firestore)
    try {
        const chave = 'quiz_historico';
        const existente = JSON.parse(localStorage.getItem(chave) || '[]');
        existente.push({
            nomeUsuario: nomeUsuario || 'Sem nome',
            acertos: acertos,
            erros: erros,
            totalPerguntas: perguntas.length,
            respostas: historicoRespostas,
            criadoEm: new Date().toISOString()
        });
        localStorage.setItem(chave, JSON.stringify(existente));
        console.log('Resultado do quiz salvo localmente.');
    } catch (e) {
        console.error('Erro ao salvar resultado localmente:', e);
    }
}

// Mostra a tela de resultado
function mostrarResultado() {
    const quiz = document.getElementById("quiz");
    const resultado = document.getElementById("resultado");
    const barra = document.getElementById("barra-progresso");
    const mensagem = document.getElementById("mensagem");
    const contadorAcertos = document.getElementById("contador-acertos");
    const contadorErros = document.getElementById("contador-erros");

    if (quiz) quiz.classList.add("oculto");
    if (resultado) resultado.classList.remove("oculto");
    if (barra) barra.style.width = "100%";

    if (mensagem) {
        mensagem.innerHTML = `
            <h2>Resultado Final, <strong>${nomeUsuario}</strong>!</h2>
            <p>Você completou o quiz de tecnologia!</p>
        `;
    }

    if (contadorAcertos) contadorAcertos.textContent = acertos;
    if (contadorErros) contadorErros.textContent = erros;

    tocarSom(somSucesso, 60);

    // Salva resultado no Firestore
    salvarResultadoNoFirebase();
}

// Reinicia o quiz e volta para tela inicial
function reiniciarQuiz() {
    if (somAcertou) somAcertou.pause();
    if (somErrou) somErrou.pause();
    if (somSucesso) somSucesso.pause();
    if (somDerrota) somDerrota.pause?.();

    const quizPrincipal = document.getElementById("quiz-principal");
    const containerInicio = document.getElementById("container-inicio");
    const nomeInput = document.getElementById("entrada-nome");
    const errorMessage = document.getElementById("mensagem-erro");
    const barra = document.getElementById("barra-progresso");

    if (quizPrincipal) quizPrincipal.classList.add("oculto");
    if (containerInicio) containerInicio.classList.remove("oculto");
    if (nomeInput) nomeInput.value = "";
    if (errorMessage) errorMessage.classList.add("oculto");
    if (nomeInput) nomeInput.classList.remove("entrada-erro");
    if (barra) barra.style.width = "0%";
}


// EXPONDO ALGUMAS FUNÇÕES NO ESCOPO GLOBAL
// (para funcionar com onclick="" no HTML)

window.iniciarQuiz = iniciarQuiz;
window.perguntaAnterior = perguntaAnterior;
window.reiniciarQuiz = reiniciarQuiz;

// Quando o módulo carregar, liga os botões da página
document.addEventListener('DOMContentLoaded', () => {
    const btnComecar = document.getElementById('btn-comecar');
    const nomeInput = document.getElementById('entrada-nome');

    if (btnComecar) btnComecar.addEventListener('click', iniciarQuiz);
    if (nomeInput) nomeInput.addEventListener('keyup', (e) => { if (e.key === 'Enter') iniciarQuiz(); });
});
