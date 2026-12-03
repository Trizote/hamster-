"use strict";

const LGPD_KEY = "hamster_rosa_lgpd_v1";
const SONECA_KEY = "hamster_rosa_modo_soneca_v1";
const VOTOS_KEY = "hamster_rosa_votos_v1";
const FOFURA_ESTADO_KEY = "hamster_rosa_fofura_diaria_v1";
const RESTAURANTE_DESBLOQUEADO_KEY = "operacao_bochecha_restaurante_v1";

const MENSAGEM_HACKER_GATOS =
  "ALERTA DE INVASÃO: OS GATOS ANDARAM NO TECLADO, CONFISCARAM AS SEMENTES E DECRETARAM LEI MARCIAL ROSA — MIAU!";

const FRASES_MEME_HAMSTER = Object.freeze([
  "Quando o humano abre o pacote de sementes",
  "Eu dizendo que vou só dar uma mordidinha no morango",
  "Modo soneca ativado: não me acorde até 2027",
  "Bochechas 100% carregadas, zero remorso",
  "Fui correr 3 segundos na rodinha e já cansei",
  "Olhando para o pote vazio com muita indignação",
  "Pequeno no tamanho, gigante na hora do lanche",
  "Trabalhando duro para manter o título de fofura máxima",
  "Não é gordura, é reserva estratégica de petiscos",
  "Acordei, comi, dormi de novo — rotina pesada"
]);

const MENU_RESTAURANTE_HAMSTER = Object.freeze([
  {
    nome: "Bochecha Cheia Imperial",
    descricao: "Porção dupla de sementes de girassol selecionadas com morango fatiado.",
    selo: "⭐ Prato da Casa",
    pedidosServidosBase: 24
  },
  {
    nome: "Ninho Rosa de Queijinho",
    descricao: "Cubinhos suaves de queijo com brócolis crocante no vapor.",
    selo: "🧀 Favorito da Soneca",
    pedidosServidosBase: 19
  },
  {
    nome: "Taça de Morango & Semente",
    descricao: "Combinação doce e crocante servida em moldura rosa especial.",
    selo: "🍓 Sobremesa Fofa",
    pedidosServidosBase: 31
  },
  {
    nome: "Combo Maratona da Rodinha",
    descricao: "Energia equilibrada com brócolis, semente e queijo para noites ativas.",
    selo: "⚡ Energia Extra",
    pedidosServidosBase: 16
  }
]);

const CLIENTES_BISTRO = Object.freeze([
  "Donuts (Hamster Sírio)",
  "Pipoca (Anão Russo)",
  "Mochi (Roborovski)",
  "Amora (Hamster Chinês)",
  "Biscoito (Soneca Profissional)"
]);

const INGREDIENTES_COZINHA = Object.freeze(["🌻", "🍓", "🧀", "🥦"]);

const IMAGEM_AVISO_INFERIOR = Object.freeze({
  url: "https://i.pinimg.com/736x/36/2c/36/362c3629a3d6a6a9842d4076b9e89206.jpg",
  frase: "proibida a entrada de Gatos nesse ambiente"
});

const HAMSTERS = Object.freeze([
  {
    id: "h1",
    titulo: "Hamster Rosado #1",
    categoria: "fofura",
    votosBase: 15,
    url: "https://i.pinimg.com/474x/18/5a/49/185a49b5069a2073aa34025ff69b923c.jpg"
  },
  {
    id: "h2",
    titulo: "Hamster Rosado #2",
    categoria: "fofura",
    votosBase: 14,
    url: "https://i.pinimg.com/474x/b6/2a/6c/b62a6cd76abc74602ef54c1697c740f1.jpg"
  },
  {
    id: "h3",
    titulo: "Hamster Rosado #3",
    categoria: "fofura",
    votosBase: 13,
    url: "https://i.pinimg.com/474x/99/78/de/9978de7a1c3527d613b4c7a0770291ad.jpg"
  },
  {
    id: "h4",
    titulo: "Hamster Rosado #4",
    categoria: "comendo",
    votosBase: 12,
    url: "https://i.pinimg.com/736x/66/d7/53/66d7534510296eea87692b793cb9c587.jpg"
  },
  {
    id: "h5",
    titulo: "Hamster Rosado #5",
    categoria: "fofura",
    votosBase: 11,
    url: "https://i.pinimg.com/736x/8e/b0/74/8eb074bfbb3b39617b0e0775ce50d31c.jpg"
  },
  {
    id: "h6",
    titulo: "Hamster Rosado #6",
    categoria: "dormindo",
    votosBase: 10,
    url: "https://i.pinimg.com/736x/f8/d6/c3/f8d6c31faadfbc8055312ace70fef927.jpg"
  },
  {
    id: "h7",
    titulo: "Hamster Rosado #7",
    categoria: "pose para foto",
    votosBase: 9,
    url: "https://i.pinimg.com/474x/e4/7b/0a/e47b0a324356201f07a92fa041dc677b.jpg"
  },
  {
    id: "h8",
    titulo: "Hamster Rosado #8",
    categoria: "comendo",
    votosBase: 8,
    url: "https://i.pinimg.com/736x/06/73/fe/0673fedf2250f30c595e04e7663605fb.jpg"
  },
  {
    id: "h9",
    titulo: "Hamster Rosado #9",
    categoria: "fofura",
    votosBase: 7,
    url: "https://i.pinimg.com/736x/2c/bf/4b/2cbf4b2ff73265d55ac1209247487502.jpg"
  },
  {
    id: "h10",
    titulo: "Hamster Rosado #10",
    categoria: "fofura",
    votosBase: 6,
    url: "https://i.pinimg.com/1200x/69/ea/03/69ea0302175ed43f28c51390c19ab8f2.jpg"
  }
]);

const GATOS_INVASORES = Object.freeze([
  {
    id: "g1",
    titulo: "Gato Invasor #1",
    categoria: "fofura",
    votosBase: 15,
    url: "https://i.pinimg.com/736x/90/90/1a/90901ae311a2f5742d0ffa253f85654e.jpg"
  },
  {
    id: "g2",
    titulo: "Gato Invasor #2",
    categoria: "fofura",
    votosBase: 14,
    url: "https://i.pinimg.com/1200x/61/fe/19/61fe195f9f0bca09f44b61c071ad8bb5.jpg"
  },
  {
    id: "g3",
    titulo: "Gato Invasor #3",
    categoria: "dormindo",
    votosBase: 13,
    url: "https://i.pinimg.com/736x/e7/15/9a/e7159a049a45accd2a1df0106c8104a1.jpg"
  },
  {
    id: "g4",
    titulo: "Gato Invasor #4",
    categoria: "comendo",
    votosBase: 12,
    url: "https://i.pinimg.com/736x/9f/23/7b/9f237b4b95d24fbfffef602d98e6afd8.jpg"
  },
  {
    id: "g5",
    titulo: "Gato Invasor #5",
    categoria: "pose para foto",
    votosBase: 11,
    url: "https://i.pinimg.com/736x/2d/57/12/2d5712ccf1ea0f8ad36917280350d245.jpg"
  },
  {
    id: "g6",
    titulo: "Gato Invasor #6",
    categoria: "dormindo",
    votosBase: 10,
    url: "https://i.pinimg.com/736x/05/bb/e9/05bbe93c49d600448c1ef496cf25615f.jpg"
  },
  {
    id: "g7",
    titulo: "Gato Invasor #7",
    categoria: "pose para foto",
    votosBase: 9,
    url: "https://i.pinimg.com/736x/ef/e8/0a/efe80aea0344a2c600e6e711bd6fb285.jpg"
  },
  {
    id: "g8",
    titulo: "Gato Invasor #8",
    categoria: "comendo",
    votosBase: 8,
    url: "https://i.pinimg.com/736x/ba/2e/9b/ba2e9bed52bd5fa212f71345b9883c38.jpg"
  },
  {
    id: "g9",
    titulo: "Gato Invasor #9",
    categoria: "fofura",
    votosBase: 7,
    url: "https://i.pinimg.com/736x/69/e6/f3/69e6f3927933bbbcd7428801ab7193ad.jpg"
  },
  {
    id: "g10",
    titulo: "Gato Invasor #10",
    categoria: "fofura",
    votosBase: 6,
    url: "https://i.pinimg.com/736x/0f/62/5c/0f625c60af47bdf754ecef3328ac7dc9.jpg"
  }
]);

const CURIOSIDADES_HAMSTERS = Object.freeze([
  {
    tema: "Bochechas",
    titulo: "Mochilas naturais nas bochechas",
    texto: "Os hamsters possuem bolsas elásticas nas bochechas que se estendem até os ombros, permitindo transportar comida equivalente a cerca de 20% do próprio peso."
  },
  {
    tema: "Dentes",
    titulo: "Dentes que nunca param de crescer",
    texto: "Os dentes incisivos dos hamsters crescem continuamente durante toda a vida, por isso eles precisam roer madeira segura, sementes e brinquedos próprios para desgastá-los."
  },
  {
    tema: "Origem",
    titulo: "O nome vem do alemão 'hamstern'",
    texto: "A palavra hamster deriva do verbo alemão 'hamstern', que significa 'estocar' ou 'acumular', em referência ao hábito de guardar comida na toca."
  },
  {
    tema: "Visão",
    titulo: "Eles são míopes e enxergam poucas cores",
    texto: "Hamsters enxergam bem apenas a poucos centímetros de distância e distinguem tons suaves, compensando isso com um olfato e uma audição extremamente apurados."
  },
  {
    tema: "Sentidos",
    titulo: "Bigodes que funcionam como radar",
    texto: "As vibrissas (bigodes) são hipersensíveis e detectam correntes de ar, obstáculos e o tamanho de túneis mesmo na escuridão total."
  },
  {
    tema: "Hábitos",
    titulo: "Ativos ao entardecer e à noite",
    texto: "São animais crepusculares e noturnos: dormem durante a maior parte do dia e ficam cheios de energia ao anoitecer para explorar e correr."
  },
  {
    tema: "Energia",
    titulo: "Maratonistas na rodinha",
    texto: "Em uma única noite, um hamster pode percorrer entre 5 km e 9 km na rodinha de exercícios ou em busca de alimento na natureza."
  },
  {
    tema: "Comportamento",
    titulo: "Muitas espécies preferem viver sozinhas",
    texto: "O hamster-sírio é estritamente territorial e solitário na fase adulta, devendo morar sozinho para evitar brigas."
  },
  {
    tema: "Espécies",
    titulo: "Existem cerca de 20 espécies no mundo",
    texto: "Entre os mais conhecidos estão o hamster-sírio (ou dourado), o anão-russo Winter White, o anão-russo Campbell, o Roborovski e o hamster-chinês."
  },
  {
    tema: "Velocidade",
    titulo: "O Roborovski é o menor e mais rápido",
    texto: "Com cerca de 4 a 5 centímetros de comprimento, o hamster Roborovski é o menor de todos e corre em disparada com patas traseiras super ágeis."
  },
  {
    tema: "Natureza",
    titulo: "Engenheiros de túneis subterrâneos",
    texto: "Na natureza, cavam tocas profundas com cômodos separados para dormir, armazenar grãos e até um canto específico usado como banheiro."
  },
  {
    tema: "Higiene",
    titulo: "Banhos de areia em vez de água",
    texto: "Hamsters não devem tomar banho com água, pois isso remove a oleosidade natural da pele; eles se limpam lambendo os pelos e rolando em areia fina própria para roedores."
  },
  {
    tema: "Memória",
    titulo: "Reconhecem vozes e cheiros familiares",
    texto: "Apesar de terem um cérebro pequeno, reconhecem o cheiro e o tom de voz do tutor, aprendendo rapidamente horários de comida e caminhos em labirintos."
  },
  {
    tema: "Corpo",
    titulo: "Correm até de marcha à ré",
    texto: "Por causa do corpo flexível e do rabo curtinho, conseguem andar de costas com facilidade para sair de túneis estreitos sem precisar dar meia-volta."
  },
  {
    tema: "Filhotes",
    titulo: "Gestação curtíssima de 16 dias",
    texto: "O hamster-sírio tem uma das gestações mais curtas entre os mamíferos, durando apenas cerca de 16 dias, e os filhotes nascem sem pelos e de olhos fechados."
  },
  {
    tema: "Clima",
    titulo: "Torpor em temperaturas muito baixas",
    texto: "Se o ambiente ficar frio demais (abaixo de 10 °C), alguns hamsters podem entrar em estado de torpor profundo, reduzindo os batimentos cardíacos para poupar energia."
  },
  {
    tema: "Comunicação",
    titulo: "Sons ultrassônicos e estalos de dente",
    texto: "Além de pequenos guinchos audíveis quando assustados, hamsters emitem sons ultrassônicos inaudíveis para humanos e estalam os dentes quando estão alerta ou irritados."
  },
  {
    tema: "Alimentação",
    titulo: "São onívoros na natureza",
    texto: "Embora adorem sementes, grãos e vegetais crocantes, na natureza também comem pequenos insetos para obter proteínas."
  }
]);

const PERGUNTAS_QUIZ = Object.freeze([
  {
    pergunta: "1. O que você faz imediatamente quando vê comida gostosa?",
    opcoes: [
      { texto: "Encho as bochechas e guardo um pouco para depois!", categoria: "comendo" },
      { texto: "Tiro uma foto bonita antes de dar a primeira mordida.", categoria: "pose para foto" },
      { texto: "Como rapidinho e já vou procurar um cantinho para tirar um cochilo.", categoria: "dormindo" },
      { texto: "Faço carinha pidona irresistível para ganhar mais!", categoria: "fofura" }
    ]
  },
  {
    pergunta: "2. Qual é o seu programa perfeito de fim de semana?",
    opcoes: [
      { texto: "Ficar enrolado nas cobertas o dia inteiro.", categoria: "dormindo" },
      { texto: "Maratonar séries com uma bacia gigante de petiscos.", categoria: "comendo" },
      { texto: "Arrumar o visual e gravar vídeos ou tirar selfies.", categoria: "pose para foto" },
      { texto: "Receber carinho e espalhar boas vibrações por onde passo.", categoria: "fofura" }
    ]
  },
  {
    pergunta: "3. Como seus amigos costumam descrever você?",
    opcoes: [
      { texto: "Sempre fotogênico(a) e pronto(a) para os cliques.", categoria: "pose para foto" },
      { texto: "Um poço de ternura que derrete qualquer coração.", categoria: "fofura" },
      { texto: "Mestre(a) oficial da soneca em qualquer lugar.", categoria: "dormindo" },
      { texto: "O(a) primeiro(a) a saber onde estão os lanches.", categoria: "comendo" }
    ]
  },
  {
    pergunta: "4. Se você tivesse uma rodinha de exercícios gigante, o que faria?",
    opcoes: [
      { texto: "Usaria como rede para tirar um cochilo balançando.", categoria: "dormindo" },
      { texto: "Corria 5 minutos só para abrir o apetite.", categoria: "comendo" },
      { texto: "Faria uma pose épica no topo dela!", categoria: "pose para foto" },
      { texto: "Daria voltinhas fofas só para todo mundo achar graça.", categoria: "fofura" }
    ]
  },
  {
    pergunta: "5. Qual superpoder de hamster você escolheria?",
    opcoes: [
      { texto: "Bochechas mágicas com espaço infinito para lanches.", categoria: "comendo" },
      { texto: "Dormir profundamente em 3 segundos em qualquer almofada.", categoria: "dormindo" },
      { texto: "Ângulo perfeito automático em 100% das câmeras.", categoria: "pose para foto" },
      { texto: "Aura de fofura máxima que desarma até gatos.", categoria: "fofura" }
    ]
  }
]);

const PERFIS_QUIZ = Object.freeze({
  dormindo: {
    titulo: "Hamster Soneca Profissional 😴",
    descricao: "Você valoriza o descanso acima de tudo! Assim como os hamsters dorminhocos, sabe transformar qualquer cantinho rosado em um ninho aconchegante.",
    imagem: "https://i.pinimg.com/736x/f8/d6/c3/f8d6c31faadfbc8055312ace70fef927.jpg"
  },
  comendo: {
    titulo: "Hamster Bochecha Cheia 🌻",
    descricao: "Sua felicidade começa pela barriga! Você tem espírito prevenido e nunca dispensa uma boa semente de girassol ou um morango fresquinho.",
    imagem: "https://i.pinimg.com/736x/66/d7/53/66d7534510296eea87692b793cb9c587.jpg"
  },
  "pose para foto": {
    titulo: "Hamster Modelo Estrela 📸",
    descricao: "Carisma pura diante das lentes! Você sempre sabe o melhor ângulo e rouba a cena em qualquer galeria.",
    imagem: "https://i.pinimg.com/474x/e4/7b/0a/e47b0a324356201f07a92fa041dc677b.jpg"
  },
  fofura: {
    titulo: "Hamster Pura Fofura Suprema 💖",
    descricao: "Seu nível de fofura ultrapassa todos os gráficos! Basta um olhar seu para alegrar o dia inteiro de quem está por perto.",
    imagem: "https://i.pinimg.com/474x/18/5a/49/185a49b5069a2073aa34025ff69b923c.jpg"
  }
});

const DOMINIOS_PERMITIDOS = Object.freeze(["i.pinimg.com"]);

let invasaoAtiva = false;
let filtroAtual = "todos";
let intervaloDigitacaoHacker = null;
let intervaloProgressoHacker = null;
let votosExtrasUsuario = {};
let estadoFofura = { nivel: 20, ultimaData: "" };
let itemModalAtual = null;
let certificadoAdicionadoTopo = null;
let urlBlobCertificadoAtual = "";
let ultimaFraseMemeSorteada = "";
let restauranteDesbloqueado = false;

/* ---------------- Armazenamento Seguro ---------------- */

function lerJsonStorage(chave, padrao) {
  try {
    const bruto = localStorage.getItem(chave);
    if (!bruto) return padrao;
    const parsed = JSON.parse(bruto);
    return parsed && typeof parsed === "object" ? parsed : padrao;
  } catch {
    return padrao;
  }
}

function salvarJsonStorage(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // Ignora se bloqueado
  }
}

function obterDataHojeLocal() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

/* ---------------- Sanitização ---------------- */

function normalizarCategoria(valor) {
  if (typeof valor !== "string") return "";
  return valor.replace(/[\u0000-\u001F\u007F]/g, "").trim().toLowerCase();
}

function sanitizarUrlImagem(url) {
  if (typeof url !== "string") return "";
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== "https:") return "";
    const hostOk = DOMINIOS_PERMITIDOS.some(
      (dominio) => parsed.hostname === dominio || parsed.hostname.endsWith(`.${dominio}`)
    );
    return hostOk ? parsed.href : "";
  } catch {
    return "";
  }
}

function sanitizarTexto(valor, limite = 260) {
  if (typeof valor !== "string") return "";
  return valor.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, limite);
}

/* ---------------- 1. Modo Soneca (Dark Mode Rosa) ---------------- */

function aplicarModoSoneca(ativo) {
  const htmlEl = document.documentElement;
  const btn = document.getElementById("btn-modo-soneca");
  const icone = document.getElementById("icone-modo-soneca");
  const texto = document.getElementById("texto-modo-soneca");
  const badge = document.getElementById("badge-soneca");

  htmlEl.classList.toggle("modo-soneca", ativo);

  if (btn) btn.setAttribute("aria-pressed", String(ativo));
  if (icone) icone.textContent = ativo ? "☀️" : "🌙";
  if (texto) texto.textContent = ativo ? "Modo Dia" : "Modo Soneca";
  if (badge) badge.hidden = !ativo;

  try {
    localStorage.setItem(SONECA_KEY, ativo ? "1" : "0");
  } catch {
    // Ignora
  }
}

function configurarModoSoneca() {
  const btn = document.getElementById("btn-modo-soneca");
  let salvo = false;
  try {
    salvo = localStorage.getItem(SONECA_KEY) === "1";
  } catch {
    salvo = false;
  }

  aplicarModoSoneca(salvo);

  if (btn) {
    btn.addEventListener("click", () => {
      const novoEstado = !document.documentElement.classList.contains("modo-soneca");
      aplicarModoSoneca(novoEstado);
    });
  }
}

/* ---------------- 2. Votação em Tempo Real no Top 5 ---------------- */

function obterTotalVotos(item) {
  const extra = Number(votosExtrasUsuario[item.id] || 0);
  return (item.votosBase || 0) + (extra > 0 ? extra : 0);
}

function alternarVotoItem(itemId) {
  const atual = Number(votosExtrasUsuario[itemId] || 0);
  votosExtrasUsuario[itemId] = atual > 0 ? 0 : 1;
  salvarJsonStorage(VOTOS_KEY, votosExtrasUsuario);
  renderizarTop5();
  renderizarGaleria(filtroAtual);
}

function obterListaAtiva() {
  if (!invasaoAtiva) return HAMSTERS;
  const gatosValidos = GATOS_INVASORES.filter((g) => Boolean(sanitizarUrlImagem(g.url)));
  return gatosValidos.length ? gatosValidos : HAMSTERS;
}

function obterTop5Ordenado() {
  return [...obterListaAtiva()]
    .sort((a, b) => obterTotalVotos(b) - obterTotalVotos(a))
    .slice(0, 5);
}

/* ---------------- Mini-game Dificuldade Mediana: Bistrô das Bochechas ---------------- */

const META_PEDIDOS_RESTAURANTE = 8;
const LIMITE_FALHAS_RESTAURANTE = 3;
const TEMPO_TOTAL_RESTAURANTE = 25;

let restRodando = false;
let restPedidosFeitos = 0;
let restFalhas = 0;
let restTempo = TEMPO_TOTAL_RESTAURANTE;
let restPaciencia = 100;
let restReceitaAtual = [];
let restBandejaAtual = [];
let restContagemServidos = {};
let restTimerSegundos = null;
let restTimerPaciencia = null;

function pararTimersRestaurante() {
  if (restTimerSegundos) {
    clearInterval(restTimerSegundos);
    restTimerSegundos = null;
  }
  if (restTimerPaciencia) {
    clearInterval(restTimerPaciencia);
    restTimerPaciencia = null;
  }
}

function renderizarMenuRestaurante() {
  const grid = document.getElementById("grid-menu-restaurante");
  if (!grid) return;
  grid.textContent = "";

  const fragmento = document.createDocumentFragment();

  MENU_RESTAURANTE_HAMSTER.forEach((prato, idx) => {
    const card = document.createElement("article");
    card.className = "card-prato-restaurante";

    const topo = document.createElement("div");
    const selo = document.createElement("span");
    selo.className = "curiosidade-tema";
    selo.textContent = prato.selo;

    const titulo = document.createElement("h3");
    titulo.textContent = prato.nome;
    titulo.style.marginTop = "0.35rem";

    const desc = document.createElement("p");
    desc.textContent = prato.descricao;
    desc.style.marginTop = "0.25rem";

    topo.append(selo, titulo, desc);

    const rodape = document.createElement("div");
    rodape.className = "card-prato-rodape";

    const totalServido = (prato.pedidosServidosBase || 0) + Number(restContagemServidos[idx] || 0);
    const contadorEl = document.createElement("span");
    contadorEl.textContent = `🍽️ ${totalServido} servidos`;

    const btnServir = document.createElement("button");
    btnServir.type = "button";
    btnServir.className = "btn-rosa-solido";
    btnServir.textContent = "Servir";
    btnServir.addEventListener("click", () => {
      restContagemServidos[idx] = Number(restContagemServidos[idx] || 0) + 1;
      renderizarMenuRestaurante();
    });

    rodape.append(contadorEl, btnServir);
    card.append(topo, rodape);
    fragmento.appendChild(card);
  });

  grid.appendChild(fragmento);
}

function atualizarEstadoBotaoRestaurante(abrirSecao = false) {
  const btn = document.getElementById("btn-abrir-desafio-restaurante");
  const secaoRest = document.getElementById("secao-restaurante-hamster");
  const painelDesafio = document.getElementById("painel-desafio-restaurante");

  if (btn) {
    btn.classList.toggle("desbloqueado", restauranteDesbloqueado);
    btn.textContent = restauranteDesbloqueado
      ? "🍽️ Restaurante Hamster"
      : "🍽️ Restaurante Hamster 🔒";
  }

  if (restauranteDesbloqueado) {
    if (secaoRest && abrirSecao) {
      secaoRest.hidden = false;
      if (painelDesafio) painelDesafio.hidden = true;
    }
    renderizarMenuRestaurante();
  }
}

function desbloquearRestauranteHamster() {
  restauranteDesbloqueado = true;
  pararTimersRestaurante();
  restRodando = false;
  try {
    localStorage.setItem(RESTAURANTE_DESBLOQUEADO_KEY, "1");
  } catch {
    // Ignora
  }
  atualizarEstadoBotaoRestaurante(true);
  const secaoRest = document.getElementById("secao-restaurante-hamster");
  if (secaoRest) {
    secaoRest.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function sortearNovoPedidoRestaurante() {
  const clienteNome = CLIENTES_BISTRO[Math.floor(Math.random() * CLIENTES_BISTRO.length)];
  const primeiro = INGREDIENTES_COZINHA[Math.floor(Math.random() * INGREDIENTES_COZINHA.length)];
  const segundo = INGREDIENTES_COZINHA[Math.floor(Math.random() * INGREDIENTES_COZINHA.length)];

  restReceitaAtual = [primeiro, segundo];
  restBandejaAtual = [];
  restPaciencia = 100;

  const clienteEl = document.getElementById("rest-cliente-nome");
  const alvoEl = document.getElementById("rest-receita-alvo");
  const barraEl = document.getElementById("rest-paciencia-barra");

  if (clienteEl) {
    clienteEl.textContent = `${clienteNome} pediu:`;
  }

  if (alvoEl) {
    alvoEl.textContent = "";
    restReceitaAtual.forEach((ing) => {
      const chip = document.createElement("span");
      chip.className = "chip-ingrediente-alvo";
      chip.textContent = ing;
      alvoEl.appendChild(chip);
    });
  }

  if (barraEl) {
    barraEl.style.width = "100%";
  }

  atualizarBandejaRestaurante();
}

function atualizarBandejaRestaurante() {
  const bandejaEl = document.getElementById("rest-bandeja-montada");
  if (!bandejaEl) return;

  bandejaEl.textContent = "";
  const prefixo = document.createTextNode("Bandeja atual: ");
  bandejaEl.appendChild(prefixo);

  if (!restBandejaAtual.length) {
    const vazio = document.createElement("em");
    vazio.textContent = "vazia";
    bandejaEl.appendChild(vazio);
    return;
  }

  const forte = document.createElement("strong");
  forte.textContent = restBandejaAtual.join(" + ");
  bandejaEl.appendChild(forte);
}

function atualizarHudRestaurante() {
  const pedEl = document.getElementById("rest-pedidos");
  const falEl = document.getElementById("rest-falhas");
  const temEl = document.getElementById("rest-tempo");
  if (pedEl) pedEl.textContent = String(restPedidosFeitos);
  if (falEl) falEl.textContent = String(restFalhas);
  if (temEl) temEl.textContent = String(restTempo);
}

function encerrarDesafioRestaurante(venceu, motivo) {
  pararTimersRestaurante();
  restRodando = false;
  const feedbackEl = document.getElementById("rest-mensagem-feedback");
  if (feedbackEl) {
    feedbackEl.textContent = motivo;
  }
  if (venceu) {
    desbloquearRestauranteHamster();
  }
}

function registrarFalhaPedidoRestaurante(motivo) {
  restFalhas += 1;
  atualizarHudRestaurante();
  const feedbackEl = document.getElementById("rest-mensagem-feedback");
  if (feedbackEl) feedbackEl.textContent = motivo;

  if (restFalhas >= LIMITE_FALHAS_RESTAURANTE) {
    encerrarDesafioRestaurante(false, "3 pedidos perderam a paciência! Clique em 'Começar Desafio' para tentar de novo.");
    return;
  }
  sortearNovoPedidoRestaurante();
}

function iniciarDesafioRestaurante() {
  pararTimersRestaurante();
  restRodando = true;
  restPedidosFeitos = 0;
  restFalhas = 0;
  restTempo = TEMPO_TOTAL_RESTAURANTE;
  atualizarHudRestaurante();

  const feedbackEl = document.getElementById("rest-mensagem-feedback");
  if (feedbackEl) {
    feedbackEl.textContent = "Rodada iniciada! Monte os 2 ingredientes e clique em 'Entregar prato'.";
  }

  sortearNovoPedidoRestaurante();

  restTimerSegundos = setInterval(() => {
    if (!restRodando) return;
    restTempo -= 1;
    atualizarHudRestaurante();
    if (restTempo <= 0) {
      encerrarDesafioRestaurante(false, `Tempo esgotado! Você entregou ${restPedidosFeitos}/${META_PEDIDOS_RESTAURANTE} pedidos.`);
    }
  }, 1000);

  restTimerPaciencia = setInterval(() => {
    if (!restRodando) return;
    restPaciencia -= 5.5;
    const barraEl = document.getElementById("rest-paciencia-barra");
    if (barraEl) {
      barraEl.style.width = `${Math.max(0, restPaciencia)}%`;
    }
    if (restPaciencia <= 0) {
      registrarFalhaPedidoRestaurante("O cliente perdeu a paciência e foi embora!");
    }
  }, 250);
}

function configurarDesafioRestaurante() {
  const btnFiltroRest = document.getElementById("btn-abrir-desafio-restaurante");
  const painelDesafio = document.getElementById("painel-desafio-restaurante");
  const secaoRest = document.getElementById("secao-restaurante-hamster");
  const btnFechar = document.getElementById("btn-fechar-desafio-restaurante");
  const btnIniciar = document.getElementById("btn-iniciar-desafio-restaurante");
  const btnLimpar = document.getElementById("btn-limpar-bandeja");
  const btnEntregar = document.getElementById("btn-entregar-prato");
  const btnsIng = document.querySelectorAll(".btn-ingrediente[data-ing]");

  try {
    restauranteDesbloqueado = localStorage.getItem(RESTAURANTE_DESBLOQUEADO_KEY) === "1";
  } catch {
    restauranteDesbloqueado = false;
  }
  atualizarEstadoBotaoRestaurante(false);

  if (btnFiltroRest) {
    btnFiltroRest.addEventListener("click", () => {
      if (restauranteDesbloqueado) {
        if (secaoRest) {
          secaoRest.hidden = false;
          secaoRest.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (painelDesafio) painelDesafio.hidden = true;
        return;
      }

      if (painelDesafio) {
        painelDesafio.hidden = !painelDesafio.hidden;
        if (!painelDesafio.hidden) {
          painelDesafio.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          pararTimersRestaurante();
          restRodando = false;
        }
      }
    });
  }

  if (btnFechar && painelDesafio) {
    btnFechar.addEventListener("click", () => {
      pararTimersRestaurante();
      restRodando = false;
      painelDesafio.hidden = true;
    });
  }

  if (btnIniciar) {
    btnIniciar.addEventListener("click", iniciarDesafioRestaurante);
  }

  btnsIng.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!restRodando) {
        const feedbackEl = document.getElementById("rest-mensagem-feedback");
        if (feedbackEl) feedbackEl.textContent = "Clique em 'Começar Desafio' primeiro!";
        return;
      }
      if (restBandejaAtual.length >= 2) {
        restBandejaAtual.shift();
      }
      restBandejaAtual.push(btn.dataset.ing || "🌻");
      atualizarBandejaRestaurante();
    });
  });

  if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
      restBandejaAtual = [];
      atualizarBandejaRestaurante();
    });
  }

  if (btnEntregar) {
    btnEntregar.addEventListener("click", () => {
      if (!restRodando) return;
      if (restBandejaAtual.length < 2) {
        const feedbackEl = document.getElementById("rest-mensagem-feedback");
        if (feedbackEl) feedbackEl.textContent = "Adicione 2 ingredientes na bandeja antes de entregar!";
        return;
      }

      const acertouExato =
        restBandejaAtual[0] === restReceitaAtual[0] &&
        restBandejaAtual[1] === restReceitaAtual[1];

      const feedbackEl = document.getElementById("rest-mensagem-feedback");

      if (acertouExato) {
        restPedidosFeitos += 1;
        atualizarHudRestaurante();
        if (feedbackEl) {
          feedbackEl.textContent = `Pedido entregue! (${restPedidosFeitos}/${META_PEDIDOS_RESTAURANTE})`;
        }
        if (restPedidosFeitos >= META_PEDIDOS_RESTAURANTE) {
          encerrarDesafioRestaurante(true, "Parabéns! Meta concluída e Restaurante Hamster desbloqueado!");
          return;
        }
        sortearNovoPedidoRestaurante();
      } else {
        registrarFalhaPedidoRestaurante("Ingredientes errados! O cliente reclamou e contou como falha.");
      }
    });
  }
}

/* ---------------- Painel Hacker & Mini-game Defenda os Petiscos ---------------- */

const ETAPAS_INVASAO_GATOS = Object.freeze([
  { pct: 18, etapa: "INVADINDO PORTA 404-MIAU...", log: "[SCAN] Detectando potes de sementes abertos" },
  { pct: 46, etapa: "DESATIVANDO ALARME DE RODINHA...", log: "[BYPASS] Bloqueando defesa anti-patinhas" },
  { pct: 74, etapa: "TROCARDO FOTOS DO TOP 5...", log: "[INJECT] Subindo gatos invasores para o topo" },
  { pct: 100, etapa: "DOMÍNIO FELINO CONCLUÍDO!", log: "[ROOT] Galeria sob comando dos gatos" }
]);

function pararAnimacaoInvasao() {
  if (intervaloDigitacaoHacker) {
    clearInterval(intervaloDigitacaoHacker);
    intervaloDigitacaoHacker = null;
  }
  if (intervaloProgressoHacker) {
    clearInterval(intervaloProgressoHacker);
    intervaloProgressoHacker = null;
  }
}

function atualizarIndicadoresInvasao() {
  const statusEl = document.getElementById("status-hacker-invasao");
  const logEl = document.getElementById("log-estado-invasao");
  const tituloTop5 = document.getElementById("titulo-top5");
  const painel = document.getElementById("painel-hacker-gatos");

  const gatosValidos = GATOS_INVASORES.filter((g) => Boolean(sanitizarUrlImagem(g.url)));

  document.body.classList.toggle("modo-invasao-gatos", invasaoAtiva);
  if (painel) {
    painel.classList.toggle("invasao-em-curso", invasaoAtiva);
  }

  if (statusEl) {
    statusEl.textContent = invasaoAtiva ? "INVASÃO ATIVA" : "MODO HAMSTER";
    statusEl.classList.toggle("invasao-ativa-pulso", invasaoAtiva);
  }

  if (logEl) {
    logEl.textContent = invasaoAtiva
      ? `[100%] ${gatosValidos.length} foto(s) de gato assumiram a galeria!`
      : "[AGUARDANDO] Invasão não executada";
  }

  if (tituloTop5) {
    tituloTop5.textContent = invasaoAtiva ? "Top 5 Gatos Invasores" : "Top 5 Mais Fofos";
  }
}

function animarProgressoInvasao() {
  const barra = document.getElementById("hacker-progresso-barra");
  const pctTexto = document.getElementById("hacker-progresso-pct");
  const etapaTexto = document.getElementById("hacker-etapa-texto");
  const logEl = document.getElementById("log-estado-invasao");

  if (intervaloProgressoHacker) {
    clearInterval(intervaloProgressoHacker);
    intervaloProgressoHacker = null;
  }

  let idx = 0;
  if (barra) barra.style.width = "0%";
  if (pctTexto) pctTexto.textContent = "0%";

  const aplicarEtapa = (item) => {
    if (barra) barra.style.width = `${item.pct}%`;
    if (pctTexto) pctTexto.textContent = `${item.pct}%`;
    if (etapaTexto) etapaTexto.textContent = item.etapa;
    if (logEl && item.pct < 100) logEl.textContent = item.log;
    else if (logEl && item.pct === 100) {
      const gatosValidos = GATOS_INVASORES.filter((g) => Boolean(sanitizarUrlImagem(g.url)));
      logEl.textContent = `[100%] ${gatosValidos.length} foto(s) de gato assumiram a galeria!`;
    }
  };

  aplicarEtapa(ETAPAS_INVASAO_GATOS[0]);

  intervaloProgressoHacker = setInterval(() => {
    idx += 1;
    if (idx >= ETAPAS_INVASAO_GATOS.length) {
      clearInterval(intervaloProgressoHacker);
      intervaloProgressoHacker = null;
      return;
    }
    aplicarEtapa(ETAPAS_INVASAO_GATOS[idx]);
  }, 650);
}

function ativarInvasaoGatos() {
  const painel = document.getElementById("painel-hacker-gatos");
  invasaoAtiva = true;

  if (painel) {
    painel.hidden = false;
    painel.classList.remove("animar-ataque");
    void painel.offsetWidth;
    painel.classList.add("animar-ataque");
  }

  atualizarIndicadoresInvasao();
  renderizarTop5();
  renderizarGaleria(filtroAtual);
  animarMensagemHacker();
  animarProgressoInvasao();
}

function restaurarHamsters() {
  const painel = document.getElementById("painel-hacker-gatos");
  invasaoAtiva = false;
  certificadoAdicionadoTopo = null;
  pararAnimacaoInvasao();
  pararMiniGamePetiscos();
  if (painel) {
    painel.hidden = true;
    painel.classList.remove("animar-ataque", "invasao-em-curso");
  }
  atualizarIndicadoresInvasao();
  renderizarTop5();
  renderizarGaleria(filtroAtual);
}

function animarMensagemHacker() {
  const destino = document.getElementById("mensagem-hacker-gatos");
  if (!destino) return;

  if (intervaloDigitacaoHacker) {
    clearInterval(intervaloDigitacaoHacker);
    intervaloDigitacaoHacker = null;
  }

  destino.textContent = "";
  let indice = 0;

  intervaloDigitacaoHacker = setInterval(() => {
    destino.textContent += MENSAGEM_HACKER_GATOS.charAt(indice);
    indice += 1;
    if (indice >= MENSAGEM_HACKER_GATOS.length) {
      clearInterval(intervaloDigitacaoHacker);
      intervaloDigitacaoHacker = null;
    }
  }, 20);
}

let mgTimerRelogio = null;
let mgTimerSpawn = null;
let mgPontos = 0;
let mgVidas = 5;
let mgTempo = 20;
let mgRodando = false;

function pararMiniGamePetiscos() {
  mgRodando = false;
  if (mgTimerRelogio) clearInterval(mgTimerRelogio);
  if (mgTimerSpawn) clearInterval(mgTimerSpawn);
  mgTimerRelogio = null;
  mgTimerSpawn = null;
}

function atualizarHudMiniGame() {
  const pEl = document.getElementById("mg-pontos");
  const vEl = document.getElementById("mg-vidas");
  const tEl = document.getElementById("mg-tempo");
  if (pEl) pEl.textContent = String(mgPontos);
  if (vEl) vEl.textContent = String(mgVidas);
  if (tEl) tEl.textContent = String(mgTempo);
}

function finalizarMiniGame(motivo) {
  pararMiniGamePetiscos();
  const arena = document.getElementById("minigame-arena");
  if (!arena) return;
  arena.textContent = "";
  const msg = document.createElement("p");
  msg.className = "minigame-aviso-centro";
  msg.textContent = `${motivo} Você espantou ${mgPontos} patinha(s) de gato!`;
  arena.appendChild(msg);
}

function spawnPatinhaGato() {
  if (!mgRodando) return;
  const arena = document.getElementById("minigame-arena");
  if (!arena) return;

  const patinha = document.createElement("button");
  patinha.type = "button";
  patinha.className = "patinha-ladra";
  patinha.textContent = "🐾";
  patinha.setAttribute("aria-label", "Espantar patinha de gato");

  const maxX = Math.max(20, arena.clientWidth - 60);
  const maxY = Math.max(20, arena.clientHeight - 60);
  patinha.style.left = `${Math.floor(Math.random() * maxX)}px`;
  patinha.style.top = `${Math.floor(Math.random() * maxY)}px`;

  let foiClicada = false;

  patinha.addEventListener("click", () => {
    if (!mgRodando || foiClicada) return;
    foiClicada = true;
    mgPontos += 1;
    atualizarHudMiniGame();
    patinha.textContent = "💥";
    setTimeout(() => patinha.remove(), 120);
  });

  arena.appendChild(patinha);

  setTimeout(() => {
    if (!foiClicada && patinha.parentNode && mgRodando) {
      patinha.remove();
      mgVidas = Math.max(0, mgVidas - 1);
      atualizarHudMiniGame();
      if (mgVidas <= 0) {
        finalizarMiniGame("Os gatos pegaram as sementes!");
      }
    }
  }, 1450);
}

function iniciarMiniGamePetiscos() {
  pararMiniGamePetiscos();
  const arena = document.getElementById("minigame-arena");
  if (!arena) return;

  mgPontos = 0;
  mgVidas = 5;
  mgTempo = 20;
  mgRodando = true;
  atualizarHudMiniGame();

  arena.textContent = "";
  const sementeCentro = document.createElement("div");
  sementeCentro.className = "alvo-semente-centro";
  sementeCentro.textContent = "🌻";
  arena.appendChild(sementeCentro);

  spawnPatinhaGato();
  mgTimerSpawn = setInterval(spawnPatinhaGato, 780);

  mgTimerRelogio = setInterval(() => {
    mgTempo -= 1;
    atualizarHudMiniGame();
    if (mgTempo <= 0) {
      finalizarMiniGame("Vitória! Você protegeu os petiscos dos hamsters!");
    }
  }, 1000);
}

function configurarPainelHacker() {
  const painel = document.getElementById("painel-hacker-gatos");
  const btnRepetir = document.getElementById("btn-repetir-hacker");
  const btnRestaurar = document.getElementById("btn-restaurar-hamsters");
  const btnMinimizar = document.getElementById("btn-minimizar-hacker");
  const btnAbrirMg = document.getElementById("btn-abrir-minigame");
  const boxMg = document.getElementById("minigame-petiscos");
  const btnIniciarMg = document.getElementById("btn-iniciar-minigame");

  if (btnRepetir) btnRepetir.addEventListener("click", ativarInvasaoGatos);
  if (btnRestaurar) btnRestaurar.addEventListener("click", restaurarHamsters);
  if (btnMinimizar && painel) {
    btnMinimizar.addEventListener("click", () => {
      pararMiniGamePetiscos();
      painel.hidden = true;
    });
  }

  if (btnAbrirMg && boxMg) {
    btnAbrirMg.addEventListener("click", () => {
      boxMg.hidden = !boxMg.hidden;
      if (!boxMg.hidden) iniciarMiniGamePetiscos();
      else pararMiniGamePetiscos();
    });
  }

  if (btnIniciarMg) {
    btnIniciarMg.addEventListener("click", iniciarMiniGamePetiscos);
  }
}

/* ---------------- Cartões da Galeria e Top 5 ---------------- */

function criarCartaoHamster(item, posicaoTop5 = null) {
  const urlSegura = sanitizarUrlImagem(item.url);
  if (!urlSegura) return null;

  const tituloLimpo = sanitizarTexto(item.titulo, 60) || "Hamster Fofo";
  const categoriaLimpa = sanitizarTexto(item.categoria, 24) || "fofura";
  const totalVotos = obterTotalVotos(item);
  const usuarioVotou = Number(votosExtrasUsuario[item.id] || 0) > 0;

  const artigo = document.createElement("article");
  artigo.className = posicaoTop5 ? "card-top5" : "card-hamster";

  if (posicaoTop5) {
    const medalha = document.createElement("span");
    medalha.className = "medalha-top5";
    medalha.textContent = `#${posicaoTop5}`;
    artigo.appendChild(medalha);
  }

  const botaoImg = document.createElement("button");
  botaoImg.type = "button";
  botaoImg.className = "foto-botao";
  botaoImg.setAttribute("aria-label", `Ampliar imagem: ${tituloLimpo}`);

  const img = document.createElement("img");
  img.src = urlSegura;
  img.alt = tituloLimpo;
  img.loading = "lazy";

  img.addEventListener("error", () => {
    artigo.remove();
  });

  botaoImg.addEventListener("click", () => abrirModal(item, false));
  botaoImg.appendChild(img);

  const corpo = document.createElement("div");
  corpo.className = "card-corpo";

  const tituloEl = document.createElement("h2");
  tituloEl.className = "card-titulo";
  tituloEl.textContent = tituloLimpo;

  const tagEl = document.createElement("span");
  tagEl.className = "tag-rosa";
  tagEl.textContent = categoriaLimpa;

  corpo.append(tituloEl, tagEl);

  const rodapeVoto = document.createElement("div");
  rodapeVoto.className = "card-rodape-voto";

  const btnVoto = document.createElement("button");
  btnVoto.type = "button";
  btnVoto.className = usuarioVotou ? "btn-votar-semente votado" : "btn-votar-semente";
  btnVoto.setAttribute("aria-pressed", String(usuarioVotou));
  btnVoto.textContent = `🌻 ${totalVotos}`;
  btnVoto.title = usuarioVotou ? "Remover sementinha" : "Dar sementinha para subir no Top 5";
  btnVoto.addEventListener("click", () => alternarVotoItem(item.id));

  const btnMeme = document.createElement("button");
  btnMeme.type = "button";
  btnMeme.className = "btn-abrir-meme-mini";
  btnMeme.textContent = "Certificado";
  btnMeme.addEventListener("click", () => abrirModal(item, true));

  rodapeVoto.append(btnVoto, btnMeme);
  artigo.append(botaoImg, corpo, rodapeVoto);
  return artigo;
}

function renderizarCertificadoTopoAcimaDoTop5() {
  const secaoTop5 = document.getElementById("top-5-fofos");
  const gridTop5 = document.getElementById("grid-top-5");
  if (!secaoTop5 || !gridTop5) return;

  const existente = document.getElementById("container-certificado-topo");
  if (existente) existente.remove();

  if (!certificadoAdicionadoTopo) return;

  const urlSegura = sanitizarUrlImagem(certificadoAdicionadoTopo.url);
  if (!urlSegura) return;

  const wrapper = document.createElement("div");
  wrapper.id = "container-certificado-topo";
  wrapper.style.display = "flex";
  wrapper.style.flexDirection = "column";
  wrapper.style.alignItems = "center";
  wrapper.style.gap = "0.75rem";
  wrapper.style.marginBottom = "1.5rem";

  const cardCert = document.createElement("div");
  cardCert.style.width = "100%";
  cardCert.style.maxWidth = "340px";
  cardCert.style.background = "linear-gradient(180deg, #ffd6e7 0%, #ff9ec4 100%)";
  cardCert.style.border = "6px solid #e91e63";
  cardCert.style.outline = "2px solid #ffffff";
  cardCert.style.borderRadius = "14px";
  cardCert.style.padding = "1rem";
  cardCert.style.textAlign = "center";
  cardCert.style.boxShadow = "0 8px 20px rgba(136, 14, 79, 0.16)";

  const tituloCert = document.createElement("div");
  tituloCert.style.color = "#880e4f";
  tituloCert.style.fontWeight = "800";
  tituloCert.style.fontSize = "1rem";
  tituloCert.style.letterSpacing = "0.03em";
  tituloCert.textContent = certificadoAdicionadoTopo.tituloTopo;

  const subHamster = document.createElement("div");
  subHamster.style.color = "#ad1457";
  subHamster.style.fontWeight = "600";
  subHamster.style.fontSize = "0.85rem";
  subHamster.style.marginTop = "0.15rem";
  subHamster.style.marginBottom = "0.65rem";
  subHamster.textContent = certificadoAdicionadoTopo.nomeHamster;

  const molduraFoto = document.createElement("div");
  molduraFoto.style.background = "#ffffff";
  molduraFoto.style.padding = "5px";
  molduraFoto.style.borderRadius = "6px";

  const imgCert = document.createElement("img");
  imgCert.src = urlSegura;
  imgCert.alt = certificadoAdicionadoTopo.nomeHamster;
  imgCert.style.display = "block";
  imgCert.style.width = "100%";
  imgCert.style.aspectRatio = "1 / 1";
  imgCert.style.objectFit = "cover";
  imgCert.style.borderRadius = "4px";

  molduraFoto.appendChild(imgCert);

  const caixaLegenda = document.createElement("div");
  caixaLegenda.style.background = "#ffffff";
  caixaLegenda.style.border = "2px solid #e91e63";
  caixaLegenda.style.borderRadius = "6px";
  caixaLegenda.style.padding = "0.55rem 0.65rem";
  caixaLegenda.style.marginTop = "0.75rem";
  caixaLegenda.style.color = "#3b1226";
  caixaLegenda.style.fontWeight = "700";
  caixaLegenda.style.fontSize = "0.9rem";
  caixaLegenda.textContent = certificadoAdicionadoTopo.legendaFinal;

  cardCert.append(tituloCert, subHamster, molduraFoto, caixaLegenda);

  const btnRemover = document.createElement("button");
  btnRemover.type = "button";
  btnRemover.className = "btn-rosa-solido";
  btnRemover.textContent = "Remover certificado do topo";
  btnRemover.addEventListener("click", () => {
    certificadoAdicionadoTopo = null;
    renderizarTop5();
  });

  wrapper.append(cardCert, btnRemover);
  secaoTop5.insertBefore(wrapper, gridTop5);
}

function renderizarTop5() {
  const gridTop5 = document.getElementById("grid-top-5");
  if (!gridTop5) return;

  renderizarCertificadoTopoAcimaDoTop5();

  gridTop5.textContent = "";
  const fragmento = document.createDocumentFragment();
  const top5 = obterTop5Ordenado();

  top5.forEach((item, indice) => {
    const card = criarCartaoHamster(item, indice + 1);
    if (card) fragmento.appendChild(card);
  });

  gridTop5.appendChild(fragmento);
}

function renderizarGaleria(filtroAtivo = "todos") {
  const container = document.getElementById("galeria-hamsters");
  if (!container) return;

  container.textContent = "";

  const filtroNormalizado = normalizarCategoria(filtroAtivo) || "todos";
  const baseAtual = obterListaAtiva();
  const listaFiltrada =
    filtroNormalizado === "todos"
      ? baseAtual
      : baseAtual.filter((item) => normalizarCategoria(item.categoria) === filtroNormalizado);

  const fragmento = document.createDocumentFragment();
  listaFiltrada.forEach((item) => {
    const card = criarCartaoHamster(item);
    if (card) fragmento.appendChild(card);
  });

  if (!fragmento.childNodes.length) {
    const vazio = document.createElement("p");
    vazio.textContent = invasaoAtiva
      ? "Nenhuma foto de gato nessa categoria no momento."
      : "Nenhuma imagem disponível nessa categoria no momento.";
    fragmento.appendChild(vazio);
  }

  container.appendChild(fragmento);
}

function renderizarCuriosidades() {
  const container = document.getElementById("grid-curiosidades");
  if (!container) return;

  container.textContent = "";
  const fragmento = document.createDocumentFragment();

  CURIOSIDADES_HAMSTERS.forEach((item, indice) => {
    const card = document.createElement("article");
    card.className = "card-curiosidade";

    const topo = document.createElement("div");
    topo.className = "curiosidade-topo";

    const num = document.createElement("span");
    num.className = "curiosidade-numero";
    num.textContent = `#${indice + 1}`;

    const tema = document.createElement("span");
    tema.className = "curiosidade-tema";
    tema.textContent = sanitizarTexto(item.tema, 30);

    topo.append(num, tema);

    const titulo = document.createElement("h3");
    titulo.textContent = sanitizarTexto(item.titulo, 90);

    const descricao = document.createElement("p");
    descricao.textContent = sanitizarTexto(item.texto, 320);

    card.append(topo, titulo, descricao);
    fragmento.appendChild(card);
  });

  container.appendChild(fragmento);
}

/* ---------------- 3. Quiz "Qual hamster você é?" ---------------- */

let indicePerguntaQuiz = 0;
let pontuacaoQuiz = { dormindo: 0, comendo: 0, "pose para foto": 0, fofura: 0 };

function iniciarQuiz() {
  indicePerguntaQuiz = 0;
  pontuacaoQuiz = { dormindo: 0, comendo: 0, "pose para foto": 0, fofura: 0 };
  renderizarEtapaQuiz();
}

function aplicarFiltroExterno(categoria) {
  const botoesFiltro = document.querySelectorAll(".filtro-btn[data-filtro]");
  botoesFiltro.forEach((btn) => {
    const ativo = normalizarCategoria(btn.dataset.filtro) === normalizarCategoria(categoria);
    btn.classList.toggle("ativo", ativo);
  });
  filtroAtual = categoria;
  renderizarGaleria(categoria);
}

function renderizarEtapaQuiz() {
  const container = document.getElementById("quiz-conteudo");
  if (!container) return;
  container.textContent = "";

  if (indicePerguntaQuiz < PERGUNTAS_QUIZ.length) {
    const atual = PERGUNTAS_QUIZ[indicePerguntaQuiz];

    const prog = document.createElement("p");
    prog.className = "quiz-progresso";
    prog.textContent = `Pergunta ${indicePerguntaQuiz + 1} de ${PERGUNTAS_QUIZ.length}`;

    const perguntaEl = document.createElement("p");
    perguntaEl.className = "quiz-pergunta";
    perguntaEl.textContent = atual.pergunta;

    const opcoesBox = document.createElement("div");
    opcoesBox.className = "quiz-opcoes";

    atual.opcoes.forEach((op) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opcao-btn";
      btn.textContent = op.texto;
      btn.addEventListener("click", () => {
        pontuacaoQuiz[op.categoria] = (pontuacaoQuiz[op.categoria] || 0) + 1;
        indicePerguntaQuiz += 1;
        renderizarEtapaQuiz();
      });
      opcoesBox.appendChild(btn);
    });

    container.append(prog, perguntaEl, opcoesBox);
    return;
  }

  const categoriaVencedora = Object.keys(pontuacaoQuiz).reduce((melhor, atual) =>
    pontuacaoQuiz[atual] > pontuacaoQuiz[melhor] ? atual : melhor
  );
  const perfil = PERFIS_QUIZ[categoriaVencedora] || PERFIS_QUIZ.fofura;

  const box = document.createElement("div");
  box.className = "quiz-resultado-box";

  const img = document.createElement("img");
  img.src = sanitizarUrlImagem(perfil.imagem);
  img.alt = perfil.titulo;

  const titulo = document.createElement("h3");
  titulo.textContent = perfil.titulo;

  const desc = document.createElement("p");
  desc.textContent = perfil.descricao;

  const acoes = document.createElement("div");
  acoes.className = "quiz-resultado-acoes";

  const btnFiltrar = document.createElement("button");
  btnFiltrar.type = "button";
  btnFiltrar.className = "btn-rosa-principal";
  btnFiltrar.textContent = "Ver hamsters da minha categoria";
  btnFiltrar.addEventListener("click", () => {
    const modalQuiz = document.getElementById("modal-quiz");
    if (modalQuiz) modalQuiz.hidden = true;
    aplicarFiltroExterno(categoriaVencedora);
    const galeria = document.getElementById("galeria-hamsters");
    if (galeria) galeria.scrollIntoView({ behavior: "smooth" });
  });

  const btnRefazer = document.createElement("button");
  btnRefazer.type = "button";
  btnRefazer.className = "btn-rosa-solido";
  btnRefazer.textContent = "Refazer quiz";
  btnRefazer.addEventListener("click", iniciarQuiz);

  acoes.append(btnFiltrar, btnRefazer);
  box.append(img, titulo, desc, acoes);
  container.appendChild(box);
}

function configurarQuiz() {
  const btnAbrir = document.getElementById("btn-abrir-quiz");
  const modal = document.getElementById("modal-quiz");
  const btnFechar = document.getElementById("fechar-modal-quiz");

  if (btnAbrir && modal) {
    btnAbrir.addEventListener("click", () => {
      iniciarQuiz();
      modal.hidden = false;
    });
  }

  if (btnFechar && modal) {
    btnFechar.addEventListener("click", () => {
      modal.hidden = true;
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  }
}

/* ---------------- 4. Widget Flutuante: 1 Alimentação por Dia até 100% ---------------- */

function jaAlimentouHoje() {
  return estadoFofura.ultimaData === obterDataHojeLocal();
}

function atualizarInterfaceAlimentacaoDiaria() {
  const nivel = Math.max(0, Math.min(100, Number(estadoFofura.nivel) || 20));
  const completo100 = nivel >= 100;
  const comeuHoje = jaAlimentouHoje();

  const barra = document.getElementById("barra-fofura-preenchimento");
  const role = document.getElementById("barra-fofura-role");
  const texto = document.getElementById("texto-nivel-fofura");
  const avatar = document.getElementById("avatar-hamster-pet");
  const fala = document.getElementById("fala-hamster-pet");
  const btnToggle = document.getElementById("btn-toggle-widget-hamster");
  const comidas = document.querySelectorAll(".item-comida");

  if (barra) barra.style.width = `${nivel}%`;
  if (role) role.setAttribute("aria-valuenow", String(nivel));
  if (texto) texto.textContent = `${nivel}%`;

  if (btnToggle) {
    const labelSpan = btnToggle.querySelector("span:last-child");
    if (labelSpan) {
      labelSpan.textContent = completo100
        ? "Hamster 100% Fofo!"
        : `Alimentar (${nivel}%)`;
    }
  }

  const bloquearComida = completo100 || comeuHoje;
  comidas.forEach((btn) => {
    btn.disabled = bloquearComida;
    btn.draggable = !bloquearComida;
    btn.style.opacity = bloquearComida ? "0.55" : "1";
    btn.style.cursor = bloquearComida ? "not-allowed" : "grab";
  });

  if (completo100) {
    if (avatar) avatar.textContent = "🥰🐹💖";
    if (fala) {
      fala.textContent = "100% DE FOFURA ATINGIDO! Obrigado por cuidar de mim todos os dias!";
    }
  } else if (comeuHoje) {
    if (avatar) avatar.textContent = "😴🐹";
    if (fala) {
      fala.textContent = "Já comi minha porção de hoje! Volte amanhã para continuar subindo até 100%.";
    }
  } else {
    if (avatar) avatar.textContent = "🐹";
    if (fala) {
      fala.textContent = "Refeição diária liberada! Arraste ou clique em uma comida.";
    }
  }
}

function alimentarHamsterPet(tipoComida, ganho) {
  if (estadoFofura.nivel >= 100 || jaAlimentouHoje()) {
    atualizarInterfaceAlimentacaoDiaria();
    return;
  }

  const incremento = tipoComida === "morango" ? 25 : Math.max(20, Number(ganho) || 20);
  estadoFofura = {
    nivel: Math.min(100, (Number(estadoFofura.nivel) || 20) + incremento),
    ultimaData: obterDataHojeLocal()
  };

  salvarJsonStorage(FOFURA_ESTADO_KEY, estadoFofura);
  atualizarInterfaceAlimentacaoDiaria();

  const avatar = document.getElementById("avatar-hamster-pet");
  if (avatar) {
    avatar.textContent = estadoFofura.nivel >= 100 ? "🥰🐹💖" : tipoComida === "morango" ? "🐹🍓" : "🐹🌻";
    avatar.classList.remove("mastigando");
    void avatar.offsetWidth;
    avatar.classList.add("mastigando");
  }
}

function configurarWidgetAlimentar() {
  const btnToggle = document.getElementById("btn-toggle-widget-hamster");
  const corpo = document.getElementById("widget-alimentar-corpo");
  const zonaBoca = document.getElementById("zona-boca-hamster");
  const comidas = document.querySelectorAll(".item-comida");

  const salvo = lerJsonStorage(FOFURA_ESTADO_KEY, null);
  if (salvo && typeof salvo.nivel === "number") {
    estadoFofura = {
      nivel: Math.max(0, Math.min(100, salvo.nivel)),
      ultimaData: typeof salvo.ultimaData === "string" ? salvo.ultimaData : ""
    };
  }

  if (corpo && btnToggle) {
    corpo.hidden = true;
    btnToggle.setAttribute("aria-expanded", "false");

    btnToggle.addEventListener("click", () => {
      const escondido = !corpo.hidden;
      corpo.hidden = escondido;
      btnToggle.setAttribute("aria-expanded", String(!escondido));
    });
  }

  atualizarInterfaceAlimentacaoDiaria();

  comidas.forEach((btnComida) => {
    btnComida.addEventListener("dragstart", (e) => {
      if (estadoFofura.nivel >= 100 || jaAlimentouHoje()) {
        e.preventDefault();
        return;
      }
      if (!e.dataTransfer) return;
      e.dataTransfer.setData("text/plain", JSON.stringify({
        comida: btnComida.dataset.comida || "semente",
        ganho: Number(btnComida.dataset.ganho || 20)
      }));
    });

    btnComida.addEventListener("click", () => {
      alimentarHamsterPet(
        btnComida.dataset.comida || "semente",
        Number(btnComida.dataset.ganho || 20)
      );
    });
  });

  if (zonaBoca) {
    zonaBoca.addEventListener("dragover", (e) => {
      if (estadoFofura.nivel >= 100 || jaAlimentouHoje()) return;
      e.preventDefault();
      zonaBoca.classList.add("arrastando-sobre");
    });

    zonaBoca.addEventListener("dragleave", () => {
      zonaBoca.classList.remove("arrastando-sobre");
    });

    zonaBoca.addEventListener("drop", (e) => {
      e.preventDefault();
      zonaBoca.classList.remove("arrastando-sobre");
      if (estadoFofura.nivel >= 100 || jaAlimentouHoje()) return;
      try {
        const dados = JSON.parse(e.dataTransfer.getData("text/plain"));
        alimentarHamsterPet(dados.comida || "semente", Number(dados.ganho || 20));
      } catch {
        alimentarHamsterPet("semente", 20);
      }
    });
  }
}

/* ---------------- 5. Modal + Gerador de Certificado de Fofura / Meme ---------------- */

function liberarBlobCertificadoAnterior() {
  if (urlBlobCertificadoAtual) {
    try {
      URL.revokeObjectURL(urlBlobCertificadoAtual);
    } catch {
      // Ignora
    }
    urlBlobCertificadoAtual = "";
  }
}

function sortearFraseMemeAleatoria() {
  const opcoesDisponiveis = FRASES_MEME_HAMSTER.filter((f) => f !== ultimaFraseMemeSorteada);
  const lista = opcoesDisponiveis.length ? opcoesDisponiveis : FRASES_MEME_HAMSTER;
  const escolhida = lista[Math.floor(Math.random() * lista.length)];
  ultimaFraseMemeSorteada = escolhida;
  return escolhida;
}

function garantirBotaoSortearMeme(inputLegenda) {
  if (!inputLegenda || !inputLegenda.parentNode) return null;
  let btnSortear = document.getElementById("btn-sortear-frase-meme");
  if (btnSortear) return btnSortear;

  btnSortear = document.createElement("button");
  btnSortear.type = "button";
  btnSortear.id = "btn-sortear-frase-meme";
  btnSortear.className = "btn-rosa-solido";
  btnSortear.textContent = "🎲 Sortear frase engraçada";
  btnSortear.style.marginTop = "0.45rem";
  btnSortear.style.width = "100%";

  btnSortear.addEventListener("click", () => {
    inputLegenda.value = sortearFraseMemeAleatoria();
    desenharCertificadoNoCanvas();
  });

  inputLegenda.insertAdjacentElement("afterend", btnSortear);
  return btnSortear;
}

function sincronizarEstadoTipoMoldura(aplicarFraseAleatoria = false) {
  const tipoSelect = document.getElementById("select-tipo-moldura");
  const inputLegenda = document.getElementById("input-legenda-meme");
  const ehMeme = tipoSelect && tipoSelect.value === "meme";

  const btnSortear = garantirBotaoSortearMeme(inputLegenda);
  if (btnSortear) {
    btnSortear.hidden = !ehMeme;
  }

  if (ehMeme && aplicarFraseAleatoria && inputLegenda) {
    inputLegenda.value = sortearFraseMemeAleatoria();
  }
}

function desenharImagemCentralizadaNoCanvas(ctx, img, x, y, largura, altura) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;

  const escala = Math.max(largura / iw, altura / ih);
  const sw = largura / escala;
  const sh = altura / escala;
  const sx = (iw - sw) / 2;
  const sy = (ih - sh) / 2;

  ctx.drawImage(img, sx, sy, sw, sh, x, y, largura, altura);
}

function obterDadosCertificado() {
  const tipoSelect = document.getElementById("select-tipo-moldura");
  const inputLegenda = document.getElementById("input-legenda-meme");
  const tipo = tipoSelect ? tipoSelect.value : "certificado";
  const textoDigitado = sanitizarTexto(inputLegenda ? inputLegenda.value : "", 70);
  const nomeHamster = sanitizarTexto(itemModalAtual ? itemModalAtual.titulo : "", 40) || "Hamster Rosado";
  const legendaFinal =
    textoDigitado ||
    (tipo === "meme"
      ? sortearFraseMemeAleatoria()
      : `Concedido oficialmente a ${nomeHamster}`);

  return {
    tipo,
    nomeHamster,
    legendaFinal,
    tituloTopo: tipo === "meme" ? "MEME OFICIAL • OPERAÇÃO BOCHECHA" : "CERTIFICADO DE FOFURA"
  };
}

function desenharCertificadoNoCanvas() {
  const canvas = document.getElementById("canvas-certificado");
  const modalImg = document.getElementById("modal-img");
  if (!canvas || !modalImg || !itemModalAtual) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { nomeHamster, legendaFinal, tituloTopo } = obterDadosCertificado();

  const grad = ctx.createLinearGradient(0, 0, 600, 720);
  grad.addColorStop(0, "#ffd6e7");
  grad.addColorStop(1, "#ff9ec4");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 720);

  ctx.strokeStyle = "#e91e63";
  ctx.lineWidth = 14;
  ctx.strokeRect(18, 18, 564, 684);

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.strokeRect(32, 32, 536, 656);

  ctx.fillStyle = "#880e4f";
  ctx.font = "bold 28px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(tituloTopo, 300, 82);

  ctx.fillStyle = "#ad1457";
  ctx.font = "600 18px system-ui, sans-serif";
  ctx.fillText(nomeHamster, 300, 114);

  const xFoto = 90;
  const yFoto = 138;
  const tamFoto = 420;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(xFoto - 8, yFoto - 8, tamFoto + 16, tamFoto + 16);

  if (modalImg.complete && modalImg.naturalWidth > 0) {
    desenharImagemCentralizadaNoCanvas(ctx, modalImg, xFoto, yFoto, tamFoto, tamFoto);
  } else {
    ctx.fillStyle = "#ffe3ee";
    ctx.fillRect(xFoto, yFoto, tamFoto, tamFoto);
    ctx.fillStyle = "#880e4f";
    ctx.font = "bold 22px system-ui, sans-serif";
    ctx.fillText("Carregando foto...", 300, 350);
  }

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(52, 582, 496, 86);
  ctx.strokeStyle = "#e91e63";
  ctx.lineWidth = 3;
  ctx.strokeRect(52, 582, 496, 86);

  ctx.fillStyle = "#3b1226";
  ctx.font = "bold 21px system-ui, sans-serif";
  ctx.fillText(legendaFinal.slice(0, 36), 300, 622);
  if (legendaFinal.length > 36) {
    ctx.fillText(legendaFinal.slice(36, 70), 300, 650);
  }
}

async function prepararImagemModal(urlSegura, modalImg, painelCert) {
  liberarBlobCertificadoAnterior();

  try {
    const resp = await fetch(urlSegura, { mode: "cors" });
    if (resp.ok) {
      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);
      urlBlobCertificadoAtual = blobUrl;
      modalImg.onload = () => desenharCertificadoNoCanvas();
      modalImg.src = blobUrl;
      return;
    }
  } catch {
    // Segue para carregamento direto sem crossOrigin
  }

  modalImg.removeAttribute("crossorigin");
  modalImg.onload = () => {
    if (painelCert) desenharCertificadoNoCanvas();
  };
  modalImg.src = urlSegura;
}

function abrirModal(item, abrirDiretoCertificado = false) {
  const modal = document.getElementById("modal-imagem");
  const modalImg = document.getElementById("modal-img");
  const modalLegenda = document.getElementById("modal-legenda");
  const painelCert = document.getElementById("painel-certificado");
  const tipoSelect = document.getElementById("select-tipo-moldura");
  const inputLegenda = document.getElementById("input-legenda-meme");
  if (!modal || !modalImg || !modalLegenda) return;

  itemModalAtual = item;
  const urlSegura = sanitizarUrlImagem(item.url);
  const legenda = sanitizarTexto(item.titulo, 60) || "Hamster Fofo";

  if (inputLegenda) inputLegenda.value = "";
  sincronizarEstadoTipoMoldura(tipoSelect && tipoSelect.value === "meme");

  modalImg.alt = legenda;
  modalLegenda.textContent = legenda;

  if (painelCert) {
    painelCert.hidden = !abrirDiretoCertificado;
    desenharCertificadoNoCanvas();
  }

  modal.hidden = false;
  prepararImagemModal(urlSegura, modalImg, painelCert);
}

function fecharModal() {
  const modal = document.getElementById("modal-imagem");
  const modalImg = document.getElementById("modal-img");
  const painelCert = document.getElementById("painel-certificado");
  if (!modal || !modalImg) return;

  modal.hidden = true;
  modalImg.src = "";
  liberarBlobCertificadoAnterior();
  if (painelCert) painelCert.hidden = true;
  itemModalAtual = null;
}

function configurarModal() {
  const fecharBtn = document.getElementById("fechar-modal");
  const modal = document.getElementById("modal-imagem");
  const btnAlternarCert = document.getElementById("btn-alternar-certificado");
  const painelCert = document.getElementById("painel-certificado");
  const tipoSelect = document.getElementById("select-tipo-moldura");
  const inputLegenda = document.getElementById("input-legenda-meme");
  const btnAdicionarCert = document.getElementById("btn-baixar-certificado");

  if (btnAdicionarCert) {
    btnAdicionarCert.textContent = "Adicionar Certificado";
  }

  sincronizarEstadoTipoMoldura(false);

  if (fecharBtn) fecharBtn.addEventListener("click", fecharModal);
  if (modal) {
    modal.addEventListener("click", (evento) => {
      if (evento.target === modal) fecharModal();
    });
  }

  if (btnAlternarCert && painelCert) {
    btnAlternarCert.addEventListener("click", () => {
      painelCert.hidden = !painelCert.hidden;
      if (!painelCert.hidden) {
        sincronizarEstadoTipoMoldura(tipoSelect && tipoSelect.value === "meme");
        desenharCertificadoNoCanvas();
      }
    });
  }

  if (tipoSelect) {
    tipoSelect.addEventListener("change", () => {
      sincronizarEstadoTipoMoldura(tipoSelect.value === "meme");
      desenharCertificadoNoCanvas();
    });
  }

  if (inputLegenda) {
    inputLegenda.addEventListener("input", desenharCertificadoNoCanvas);
  }

  if (btnAdicionarCert) {
    btnAdicionarCert.addEventListener("click", () => {
      if (!itemModalAtual) return;
      const dados = obterDadosCertificado();
      certificadoAdicionadoTopo = {
        url: itemModalAtual.url,
        tituloTopo: dados.tituloTopo,
        nomeHamster: dados.nomeHamster,
        legendaFinal: dados.legendaFinal
      };
      renderizarTop5();
      fecharModal();
      const secaoTop5 = document.getElementById("top-5-fofos");
      if (secaoTop5) {
        secaoTop5.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }
}

/* ---------------- Filtros, Aviso Inferior e LGPD ---------------- */

function configurarAvisoInferior() {
  const imgEl = document.getElementById("img-proibido-gatos");
  const textoEl = document.querySelector(".aviso-ambiente-texto");
  if (!imgEl || !textoEl) return;

  const urlSegura = sanitizarUrlImagem(IMAGEM_AVISO_INFERIOR.url);
  const fraseLimpa = sanitizarTexto(IMAGEM_AVISO_INFERIOR.frase, 100);

  if (urlSegura) {
    imgEl.src = urlSegura;
    imgEl.alt = fraseLimpa;
  }
  if (fraseLimpa) {
    textoEl.textContent = fraseLimpa;
  }

  imgEl.addEventListener("error", () => {
    const card = imgEl.closest(".aviso-ambiente-card");
    if (card) card.style.display = "none";
  });
}

function configurarFiltros() {
  const botoesFiltro = document.querySelectorAll(".filtro-btn[data-filtro]");
  const btnExecutar = document.getElementById("btn-executar-invasao");

  botoesFiltro.forEach((btn) => {
    btn.addEventListener("click", () => {
      botoesFiltro.forEach((b) => b.classList.remove("ativo"));
      btn.classList.add("ativo");
      filtroAtual = btn.dataset.filtro || "todos";
      renderizarGaleria(filtroAtual);
    });
  });

  if (btnExecutar) {
    btnExecutar.addEventListener("click", ativarInvasaoGatos);
  }
}

function configurarLgpd() {
  const aviso = document.getElementById("lgpd-aviso");
  const aceitarBtn = document.getElementById("aceitar-lgpd");
  if (!aviso || !aceitarBtn) return;

  let jaAceitou = false;
  try {
    jaAceitou = localStorage.getItem(LGPD_KEY) === "1";
  } catch {
    jaAceitou = false;
  }

  aviso.hidden = jaAceitou;

  aceitarBtn.addEventListener("click", () => {
    try {
      localStorage.setItem(LGPD_KEY, "1");
    } catch {
      // Ignora caso o armazenamento local esteja bloqueado
    }
    aviso.hidden = true;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  votosExtrasUsuario = lerJsonStorage(VOTOS_KEY, {});
  configurarModoSoneca();
  configurarDesafioRestaurante();
  configurarPainelHacker();
  configurarFiltros();
  configurarQuiz();
  configurarWidgetAlimentar();
  configurarModal();
  configurarLgpd();
  configurarAvisoInferior();
  atualizarIndicadoresInvasao();
  renderizarTop5();
  renderizarGaleria("todos");
  renderizarCuriosidades();
});