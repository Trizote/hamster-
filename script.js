"use strict";

const LGPD_KEY = "hamster_rosa_lgpd_v1";
const SONECA_KEY = "hamster_rosa_modo_soneca_v1";
const VOTOS_KEY = "hamster_rosa_votos_v1";
const FOFURA_ESTADO_KEY = "hamster_rosa_fofura_diaria_v1";

const GANHO_SEMENTE_PCT = 10;
const GANHO_MORANGO_PCT = 15;

const CARDAPIO_PEDIDOS = Object.freeze([
  { emoji: "🌻", nome: "Semente Dourada" },
  { emoji: "🍓", nome: "Morango Rosado" },
  { emoji: "🧁", nome: "Cupcake de Néctar" },
  { emoji: "🥕", nome: "Cenoura Crocante" },
  { emoji: "🥦", nome: "Brócolis Fresco" },
  { emoji: "🌰", nome: "Noz Dourada" }
]);

// Elenco exclusivo de garçons
const ELENCO_HAMSTERS_GARCONS = Object.freeze([
  { id: "g_pipoca", nome: "Pipoca", acessorio: "🎀", claro: "#ffffff", medio: "#ffd1e3", escuro: "#f48fb1" },
  { id: "g_mochi", nome: "Mochi", acessorio: "👑", claro: "#fff8e7", medio: "#ffe0b2", escuro: "#ffab40" },
  { id: "g_bolinha", nome: "Bolinha", acessorio: "🧢", claro: "#f3e5f5", medio: "#e1bee7", escuro: "#ba68c8" },
  { id: "g_pudim", nome: "Pudim", acessorio: "⭐", claro: "#e0f7fa", medio: "#b2ebf2", escuro: "#4dd0e1" },
  { id: "g_biscuit", nome: "Biscuit", acessorio: "🍪", claro: "#fff3e0", medio: "#ffcc80", escuro: "#fb8c00" },
  { id: "g_amendoim", nome: "Amendoim", acessorio: "🥜", claro: "#fbe9e7", medio: "#ffccbc", escuro: "#ff7043" },
  { id: "g_mel", nome: "Mel", acessorio: "🍯", claro: "#fffde7", medio: "#fff59d", escuro: "#fbc02d" },
  { id: "g_canela", nome: "Canela", acessorio: "🍂", claro: "#efebe9", medio: "#d7ccc8", escuro: "#8d6e63" }
]);

// Elenco exclusivo de clientes (garantido sem interseção com garçons)
const NOMES_GARCONS_SET = new Set(ELENCO_HAMSTERS_GARCONS.map((h) => h.nome.toLowerCase()));

const ELENCO_HAMSTERS_CLIENTES = Object.freeze(
  [
    { id: "c_jujuba", nome: "Jujuba", acessorio: "🌸", claro: "#fce4ec", medio: "#f8bbd0", escuro: "#ec407a" },
    { id: "c_pacoca", nome: "Paçoca", acessorio: "🎈", claro: "#fff8e1", medio: "#ffecb3", escuro: "#ffa000" },
    { id: "c_tofu", nome: "Tofu", acessorio: "☁️", claro: "#f5f5f5", medio: "#e0e0e0", escuro: "#9e9e9e" },
    { id: "c_chiclete", nome: "Chiclete", acessorio: "🫧", claro: "#f3e5f5", medio: "#ce93d8", escuro: "#ab47bc" },
    { id: "c_framboesa", nome: "Framboesa", acessorio: "🍓", claro: "#ffebee", medio: "#ef9a9a", escuro: "#e53935" },
    { id: "c_pingado", nome: "Pingado", acessorio: "☕", claro: "#e8eaf6", medio: "#c5cae9", escuro: "#5c6bc0" }
  ].filter((c) => !NOMES_GARCONS_SET.has(c.nome.toLowerCase()))
);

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

const IMAGEM_AVISO_INFERIOR = Object.freeze({
  url: "https://i.pinimg.com/736x/36/2c/36/362c3629a3d6a6a9842d4076b9e89206.jpg",
  frase: "proibida a entrada de Gatos nesse ambiente"
});

const HAMSTERS = Object.freeze([
  { id: "h1", titulo: "Hamster Rosado #1", categoria: "fofura", votosBase: 15, url: "https://i.pinimg.com/474x/18/5a/49/185a49b5069a2073aa34025ff69b923c.jpg" },
  { id: "h2", titulo: "Hamster Rosado #2", categoria: "fofura", votosBase: 14, url: "https://i.pinimg.com/474x/b6/2a/6c/b62a6cd76abc74602ef54c1697c740f1.jpg" },
  { id: "h3", titulo: "Hamster Rosado #3", categoria: "fofura", votosBase: 13, url: "https://i.pinimg.com/474x/99/78/de/9978de7a1c3527d613b4c7a0770291ad.jpg" },
  { id: "h4", titulo: "Hamster Rosado #4", categoria: "comendo", votosBase: 12, url: "https://i.pinimg.com/736x/66/d7/53/66d7534510296eea87692b793cb9c587.jpg" },
  { id: "h5", titulo: "Hamster Rosado #5", categoria: "fofura", votosBase: 11, url: "https://i.pinimg.com/736x/8e/b0/74/8eb074bfbb3b39617b0e0775ce50d31c.jpg" },
  { id: "h6", titulo: "Hamster Rosado #6", categoria: "dormindo", votosBase: 10, url: "https://i.pinimg.com/736x/f8/d6/c3/f8d6c31faadfbc8055312ace70fef927.jpg" },
  { id: "h7", titulo: "Hamster Rosado #7", categoria: "pose para foto", votosBase: 9, url: "https://i.pinimg.com/474x/e4/7b/0a/e47b0a324356201f07a92fa041dc677b.jpg" },
  { id: "h8", titulo: "Hamster Rosado #8", categoria: "comendo", votosBase: 8, url: "https://i.pinimg.com/736x/06/73/fe/0673fedf2250f30c595e04e7663605fb.jpg" },
  { id: "h9", titulo: "Hamster Rosado #9", categoria: "fofura", votosBase: 7, url: "https://i.pinimg.com/736x/2c/bf/4b/2cbf4b2ff73265d55ac1209247487502.jpg" },
  { id: "h10", titulo: "Hamster Rosado #10", categoria: "fofura", votosBase: 6, url: "https://i.pinimg.com/1200x/69/ea/03/69ea0302175ed43f28c51390c19ab8f2.jpg" }
]);

const GATOS_INVASORES = Object.freeze([
  { id: "g1", titulo: "Gato Invasor #1", categoria: "fofura", votosBase: 15, url: "https://i.pinimg.com/736x/90/90/1a/90901ae311a2f5742d0ffa253f85654e.jpg" },
  { id: "g2", titulo: "Gato Invasor #2", categoria: "fofura", votosBase: 14, url: "https://i.pinimg.com/1200x/61/fe/19/61fe195f9f0bca09f44b61c071ad8bb5.jpg" },
  { id: "g3", titulo: "Gato Invasor #3", categoria: "dormindo", votosBase: 13, url: "https://i.pinimg.com/736x/e7/15/9a/e7159a049a45accd2a1df0106c8104a1.jpg" },
  { id: "g4", titulo: "Gato Invasor #4", categoria: "comendo", votosBase: 12, url: "https://i.pinimg.com/736x/9f/23/7b/9f237b4b95d24fbfffef602d98e6afd8.jpg" },
  { id: "g5", titulo: "Gato Invasor #5", categoria: "pose para foto", votosBase: 11, url: "https://i.pinimg.com/736x/2d/57/12/2d5712ccf1ea0f8ad36917280350d245.jpg" },
  { id: "g6", titulo: "Gato Invasor #6", categoria: "dormindo", votosBase: 10, url: "https://i.pinimg.com/736x/05/bb/e9/05bbe93c49d600448c1ef496cf25615f.jpg" },
  { id: "g7", titulo: "Gato Invasor #7", categoria: "pose para foto", votosBase: 9, url: "https://i.pinimg.com/736x/ef/e8/0a/efe80aea0344a2c600e6e711bd6fb285.jpg" },
  { id: "g8", titulo: "Gato Invasor #8", categoria: "comendo", votosBase: 8, url: "https://i.pinimg.com/736x/ba/2e/9b/ba2e9bed52bd5fa212f71345b9883c38.jpg" },
  { id: "g9", titulo: "Gato Invasor #9", categoria: "fofura", votosBase: 7, url: "https://i.pinimg.com/736x/69/e6/f3/69e6f3927933bbbcd7428801ab7193ad.jpg" },
  { id: "g10", titulo: "Gato Invasor #10", categoria: "fofura", votosBase: 6, url: "https://i.pinimg.com/736x/0f/62/5c/0f625c60af47bdf754ecef3328ac7dc9.jpg" }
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
  },
  {
    pergunta: "6. Quando toca o despertador de manhã, qual é a sua reação?",
    opcoes: [
      { texto: "Soneca mais 5 minutos... várias vezes seguidas.", categoria: "dormindo" },
      { texto: "Levanto pensando no café da manhã.", categoria: "comendo" },
      { texto: "Já arrumo o cabelo para a câmera do espelho.", categoria: "pose para foto" },
      { texto: "Mando um bom dia bem fofo para todo mundo.", categoria: "fofura" }
    ]
  },
  {
    pergunta: "7. Qual petisco não pode faltar na sua mesa?",
    opcoes: [
      { texto: "Um chazinho quentinho antes de deitar.", categoria: "dormindo" },
      { texto: "Sementes, morangos e snacks crocantes variados.", categoria: "comendo" },
      { texto: "Um prato bem colorido para sair bonito na foto.", categoria: "pose para foto" },
      { texto: "Um docinho em formato de coração ou bichinho.", categoria: "fofura" }
    ]
  },
  {
    pergunta: "8. Em uma foto em grupo, onde você costuma ficar?",
    opcoes: [
      { texto: "Encostado(a) no canto, quase dormindo de pé.", categoria: "dormindo" },
      { texto: "Segurando um lanche no meio da pose.", categoria: "comendo" },
      { texto: "Bem no centro, testando poses e ângulos.", categoria: "pose para foto" },
      { texto: "Fazendo carinha fofa do lado de alguém.", categoria: "fofura" }
    ]
  },
  {
    pergunta: "9. Como você lida com um dia corrido ou estressante?",
    opcoes: [
      { texto: "Desligo tudo e tiro um cochilo reparador.", categoria: "dormindo" },
      { texto: "Como algo gostoso para recarregar as energias.", categoria: "comendo" },
      { texto: "Tiro fotos bonitas para levantar o astral.", categoria: "pose para foto" },
      { texto: "Peço um abraço ou converso com quem me faz bem.", categoria: "fofura" }
    ]
  },
  {
    pergunta: "10. Se você fosse o garçom do Restaurante Hamster, como seria?",
    opcoes: [
      { texto: "Cochilaria no balcão entre um pedido e outro.", categoria: "dormindo" },
      { texto: "Provaria uma sementinha antes de levar para a bandeja!", categoria: "comendo" },
      { texto: "Serviria as bandejas com pose de estrela.", categoria: "pose para foto" },
      { texto: "Entregaria tudo com um sorriso doce e acolhedor.", categoria: "fofura" }
    ]
  }
]);

const PERFIS_QUIZ = Object.freeze({
  dormindo: {
    titulo: "Hamster Soneca Profissional 😴",
    descricao: "Você valoriza o descanso acima de tudo! Sabe transformar qualquer cantinho rosado em um ninho aconchegante.",
    imagem: "https://i.pinimg.com/736x/f8/d6/c3/f8d6c31faadfbc8055312ace70fef927.jpg"
  },
  comendo: {
    titulo: "Hamster Bochecha Cheia 🌻",
    descricao: "Sua felicidade começa pela barriga! Nunca dispensa uma boa semente de girassol ou um morango fresquinho.",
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
let votosExtrasUsuario = {};
let estadoFofura = { nivel: 20, ultimaData: "" };
let itemModalAtual = null;
let certificadoAdicionadoTopo = null;
let urlBlobCertificadoAtual = "";
let ultimaFraseMemeSorteada = "";

// Estado do Mini-game Restaurante
let pedidoAlvoAtual = null;
let clienteDoPedidoAtual = null;
let pontuacaoRestaurante = 0;
let comboRestaurante = 0;
let acaoEmAndamentoRestaurante = false;
let ultimoGarcomId = null;
let ultimoClienteId = null;

/* ---------------- Armazenamento & Sanitização ---------------- */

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
  } catch {}
}

function obterDataHojeLocal() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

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

/* ---------------- Mini-game Restaurante Hamster ---------------- */

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function animarPassoRestaurante(duracaoMs, onUpdate) {
  return new Promise((resolve) => {
    const inicio = performance.now();
    function frame(agora) {
      const pBruto = Math.min(1, (agora - inicio) / duracaoMs);
      onUpdate(easeInOutQuad(pBruto), pBruto);
      if (pBruto < 1) {
        requestAnimationFrame(frame);
      } else {
        resolve();
      }
    }
    requestAnimationFrame(frame);
  });
}

function esperarPausa(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function escolherProximoGarcom() {
  const candidatos = ELENCO_HAMSTERS_GARCONS.filter((h) => h.id !== ultimoGarcomId);
  const pool = candidatos.length ? candidatos : ELENCO_HAMSTERS_GARCONS;
  const escolhido = pool[Math.floor(Math.random() * pool.length)];
  ultimoGarcomId = escolhido.id;
  return escolhido;
}

function escolherProximoCliente() {
  const candidatos = ELENCO_HAMSTERS_CLIENTES.filter(
    (h) => h.id !== ultimoClienteId && !NOMES_GARCONS_SET.has(h.nome.toLowerCase())
  );
  const pool = candidatos.length ? candidatos : ELENCO_HAMSTERS_CLIENTES;
  const escolhido = pool[Math.floor(Math.random() * pool.length)];
  ultimoClienteId = escolhido.id;
  return escolhido;
}

function aplicarVisualPersonagem(personagemInfo, idsDom, bravo = false) {
  const cracha = document.getElementById(idsDom.cracha);
  const acessorio = document.getElementById(idsDom.acessorio);
  const corpo = idsDom.corpo ? document.getElementById(idsDom.corpo) : null;
  const cabeca = corpo ? corpo.querySelector(".cabeca-3d") : null;
  const boca = idsDom.boca ? document.getElementById(idsDom.boca) : null;

  if (cracha) {
    cracha.textContent = bravo ? `${personagemInfo.nome} 😠` : personagemInfo.nome;
  }
  if (acessorio) {
    acessorio.textContent = bravo ? "💢" : personagemInfo.acessorio;
  }
  if (corpo) {
    corpo.style.setProperty("--cor-pelo-claro", personagemInfo.claro);
    corpo.style.setProperty("--cor-pelo-medio", personagemInfo.medio);
    corpo.style.setProperty("--cor-pelo-escuro", personagemInfo.escuro);
  }
  if (cabeca) {
    cabeca.classList.toggle("bravo", bravo);
  }
  if (boca) {
    boca.classList.toggle("bravo", bravo);
  }
}

function calcularPosicoesPalco(palco, stageWidth) {
  const w = Math.max(260, palco.clientWidth);
  const margem = Math.max(6, Math.min(18, w * 0.025));

  const estacaoEl = document.getElementById("estacao-pedido-3d");
  const mesaEl = document.getElementById("mesa-entrega-3d");

  const estacaoCentro = estacaoEl
    ? estacaoEl.offsetLeft + estacaoEl.offsetWidth / 2
    : margem + 45;
  const balcaoX = Math.max(
    margem,
    Math.min(w - stageWidth - margem, estacaoCentro - stageWidth / 2)
  );

  const mesaCentro = mesaEl
    ? mesaEl.offsetLeft + mesaEl.offsetWidth / 2
    : w - margem - stageWidth / 2;
  const mesaX = Math.max(
    balcaoX + 16,
    Math.min(w - stageWidth - margem, mesaCentro - stageWidth / 2)
  );

  const minX = margem;
  const maxX = Math.max(mesaX, w - stageWidth - margem);

  return { minX, balcaoX, mesaX, maxX };
}

function atualizarHudRestaurante() {
  const pontosEl = document.getElementById("mg-restaurante-pontos");
  const comboEl = document.getElementById("mg-restaurante-combo");
  const alvoTextoEl = document.getElementById("mg-pedido-alvo-texto");
  const balcaoEmojiEl = document.getElementById("pedido-pronto-balcao");
  const rotuloItemEl = document.getElementById("rotulo-item-pedido");
  const botoesPedido = document.querySelectorAll(".btn-pedido-restaurante");

  if (pontosEl) pontosEl.textContent = String(pontuacaoRestaurante);
  if (comboEl) comboEl.textContent = String(comboRestaurante);

  if (pedidoAlvoAtual && clienteDoPedidoAtual) {
    if (alvoTextoEl) {
      alvoTextoEl.textContent = `${pedidoAlvoAtual.emoji} ${pedidoAlvoAtual.nome} (${clienteDoPedidoAtual.nome})`;
    }
    if (balcaoEmojiEl) balcaoEmojiEl.textContent = pedidoAlvoAtual.emoji;
    if (rotuloItemEl) rotuloItemEl.textContent = `${clienteDoPedidoAtual.nome}: ${pedidoAlvoAtual.nome}`;
  } else {
    if (alvoTextoEl) alvoTextoEl.textContent = "Aguardando...";
    if (balcaoEmojiEl) balcaoEmojiEl.textContent = "📋";
    if (rotuloItemEl) rotuloItemEl.textContent = "Sem pedido";
  }

  botoesPedido.forEach((btn) => {
    const ehAlvo = Boolean(pedidoAlvoAtual && btn.dataset.pedido === pedidoAlvoAtual.emoji);
    btn.classList.toggle("pedido-destaque-alvo", ehAlvo && !acaoEmAndamentoRestaurante);
    btn.disabled = acaoEmAndamentoRestaurante;
  });
}

function gerarNovoPedidoMiniGame() {
  if (acaoEmAndamentoRestaurante) return;

  const opcoes = pedidoAlvoAtual
    ? CARDAPIO_PEDIDOS.filter((item) => item.emoji !== pedidoAlvoAtual.emoji)
    : CARDAPIO_PEDIDOS;
  const pool = opcoes.length ? opcoes : CARDAPIO_PEDIDOS;

  pedidoAlvoAtual = pool[Math.floor(Math.random() * pool.length)];
  clienteDoPedidoAtual = escolherProximoCliente();

  const statusEl = document.getElementById("status-pedido-restaurante");
  if (statusEl) {
    statusEl.textContent = `${clienteDoPedidoAtual.nome} pediu ${pedidoAlvoAtual.emoji} ${pedidoAlvoAtual.nome}! Selecione o item certo.`;
  }

  atualizarHudRestaurante();
}

async function animarClientePegandoNaMesa(pedidoEntregue, clienteInfo, listaEntregues, palco, statusEl) {
  const clienteStage = document.getElementById("hamster-cliente-3d");
  const clienteCorpo = document.getElementById("hamster-cliente-corpo");
  const pedidoClienteMao = document.getElementById("pedido-na-mao-cliente-3d");
  const itemClienteMao = document.getElementById("item-pedido-cliente-mao");

  if (!clienteStage || !clienteCorpo || !pedidoClienteMao || !itemClienteMao) return;

  aplicarVisualPersonagem(clienteInfo, {
    cracha: "cracha-hamster-cliente",
    acessorio: "acessorio-hamster-cliente",
    corpo: "hamster-cliente-corpo",
    boca: "boca-hamster-cliente"
  }, false);

  const stageW = clienteStage.offsetWidth || 96;
  const { mesaX, maxX } = calcularPosicoesPalco(palco, stageW);
  const posSaida = Math.max(mesaX + 12, maxX);

  itemClienteMao.textContent = pedidoEntregue.emoji;
  pedidoClienteMao.hidden = true;
  clienteStage.hidden = false;
  clienteStage.style.transform = `translate3d(${posSaida}px, 0px, 12px)`;

  if (statusEl) {
    statusEl.textContent = `Cliente ${clienteInfo.nome} veio até a mesa pegar ${pedidoEntregue.emoji} ${pedidoEntregue.nome}!`;
  }

  await animarPassoRestaurante(1050, (p) => {
    const x = posSaida - p * (posSaida - mesaX);
    const pulo = -Math.abs(Math.sin(p * Math.PI * 3)) * 5;
    clienteStage.style.transform = `translate3d(${x}px, ${pulo}px, 14px)`;
    clienteCorpo.style.transform = `rotateZ(${Math.sin(p * Math.PI * 3) * -2.5}deg)`;
  });

  await esperarPausa(220);

  const primeiraBandeja = listaEntregues.firstElementChild;
  if (primeiraBandeja) {
    primeiraBandeja.classList.add("sendo-retirada");
    setTimeout(() => primeiraBandeja.remove(), 260);
  }
  pedidoClienteMao.hidden = false;

  await animarPassoRestaurante(450, (p) => {
    clienteStage.style.transform = `translate3d(${mesaX}px, ${-4 * Math.sin(p * Math.PI)}px, 20px) scale(${1 + p * 0.04})`;
  });

  await esperarPausa(340);

  await animarPassoRestaurante(1050, (p) => {
    const x = mesaX + p * (posSaida - mesaX);
    const pulo = -Math.abs(Math.sin(p * Math.PI * 3)) * 6;
    clienteStage.style.transform = `translate3d(${x}px, ${pulo}px, 14px) scale(1.04)`;
    clienteCorpo.style.transform = `rotateZ(${Math.sin(p * Math.PI * 3) * 2.5}deg)`;
  });

  await esperarPausa(180);

  pedidoClienteMao.hidden = true;
  clienteStage.hidden = true;
  clienteStage.style.transform = "translate3d(0px, 0px, 0px)";
  clienteCorpo.style.transform = "rotateZ(0deg)";
}

async function retirarPedidoComGarcomECliente(itemSelecionado, clienteInfo) {
  if (acaoEmAndamentoRestaurante) return;

  const palco = document.getElementById("palco-restaurante-3d");
  const garcom = document.getElementById("hamster-garcom-3d");
  const garcomCorpo = document.getElementById("hamster-garcom-corpo");
  const bandejaMao = document.getElementById("bandeja-na-mao-3d");
  const itemMao = document.getElementById("item-pedido-bandeja-mao");
  const listaEntregues = document.getElementById("bandejas-entregues-lista");
  const statusEl = document.getElementById("status-pedido-restaurante");

  if (!palco || !garcom || !garcomCorpo || !bandejaMao || !itemMao || !listaEntregues) return;

  acaoEmAndamentoRestaurante = true;
  atualizarHudRestaurante();

  const garcomDaVez = escolherProximoGarcom();
  aplicarVisualPersonagem(garcomDaVez, {
    cracha: "cracha-hamster-garcom",
    acessorio: "acessorio-hamster-3d",
    corpo: "hamster-garcom-corpo",
    boca: null
  }, false);

  const stageW = garcom.offsetWidth || 96;
  const { minX, balcaoX, mesaX } = calcularPosicoesPalco(palco, stageW);

  garcom.hidden = false;
  garcom.style.transform = `translate3d(${minX}px, 0px, 0px) scale(0.95)`;
  itemMao.textContent = itemSelecionado.emoji;
  bandejaMao.hidden = true;

  if (statusEl) {
    statusEl.textContent = `Garçom ${garcomDaVez.nome} veio pegar ${itemSelecionado.nome} para ${clienteInfo.nome}!`;
  }

  await animarPassoRestaurante(950, (p) => {
    const x = minX + p * (balcaoX - minX);
    const pulo = -Math.abs(Math.sin(p * Math.PI * 3)) * 6;
    garcom.style.transform = `translate3d(${x}px, ${pulo}px, 14px) scale(${0.95 + p * 0.05})`;
    garcomCorpo.style.transform = `rotateZ(${Math.sin(p * Math.PI * 3) * 2.5}deg)`;
  });

  bandejaMao.hidden = false;
  await animarPassoRestaurante(420, (p) => {
    garcom.style.transform = `translate3d(${balcaoX}px, ${-3.5 * Math.sin(p * Math.PI)}px, 20px)`;
    bandejaMao.style.transform = `translateX(-50%) scale(${0.8 + p * 0.2})`;
  });

  await esperarPausa(220);

  await animarPassoRestaurante(1050, (p) => {
    const x = balcaoX + p * (mesaX - balcaoX);
    const balanco = -Math.abs(Math.sin(p * Math.PI * 3)) * 5;
    garcom.style.transform = `translate3d(${x}px, ${balanco}px, 18px)`;
    garcomCorpo.style.transform = `rotateZ(${Math.sin(p * Math.PI * 2) * 2}deg)`;
  });

  bandejaMao.hidden = true;
  const bandejaServida = document.createElement("div");
  bandejaServida.className = "bandeja-servida-item";
  bandejaServida.title = `${itemSelecionado.nome} — entregue por ${garcomDaVez.nome}`;

  const spanComida = document.createElement("span");
  spanComida.className = "comida-prato";
  spanComida.textContent = itemSelecionado.emoji;

  const divBase = document.createElement("div");
  divBase.className = "prato-base";

  bandejaServida.append(spanComida, divBase);
  listaEntregues.appendChild(bandejaServida);

  pontuacaoRestaurante += 1;
  comboRestaurante += 1;
  atualizarHudRestaurante();

  await esperarPausa(320);

  await animarPassoRestaurante(780, (p) => {
    const x = mesaX - p * (mesaX - minX);
    garcom.style.transform = `translate3d(${x}px, 0px, 0px)`;
    garcomCorpo.style.transform = "rotateZ(0deg)";
  });
  garcom.hidden = true;

  await esperarPausa(220);

  await animarClientePegandoNaMesa(itemSelecionado, clienteInfo, listaEntregues, palco, statusEl);

  acaoEmAndamentoRestaurante = false;
  pedidoAlvoAtual = null;
  clienteDoPedidoAtual = null;
  gerarNovoPedidoMiniGame();
}

async function animarClienteBravoAoErrar(clienteInfo, itemErrado, itemCorreto) {
  if (acaoEmAndamentoRestaurante) return;

  const palco = document.getElementById("palco-restaurante-3d");
  const clienteStage = document.getElementById("hamster-cliente-3d");
  const clienteCorpo = document.getElementById("hamster-cliente-corpo");
  const pedidoClienteMao = document.getElementById("pedido-na-mao-cliente-3d");
  const statusEl = document.getElementById("status-pedido-restaurante");

  if (!palco || !clienteStage || !clienteCorpo) return;

  acaoEmAndamentoRestaurante = true;
  comboRestaurante = 0;
  atualizarHudRestaurante();

  const clienteBravo = clienteInfo || escolherProximoCliente();
  aplicarVisualPersonagem(clienteBravo, {
    cracha: "cracha-hamster-cliente",
    acessorio: "acessorio-hamster-cliente",
    corpo: "hamster-cliente-corpo",
    boca: "boca-hamster-cliente"
  }, true);

  if (pedidoClienteMao) pedidoClienteMao.hidden = true;

  const stageW = clienteStage.offsetWidth || 96;
  const { mesaX, maxX } = calcularPosicoesPalco(palco, stageW);
  const posEntrada = mesaX;
  const posSaida = maxX;

  if (statusEl) {
    statusEl.textContent = `Errou! Você escolheu ${itemErrado.emoji}, mas ${clienteBravo.nome} pediu ${itemCorreto.emoji} ${itemCorreto.nome}. Combo zerado e ${clienteBravo.nome} saiu bravo 😠!`;
  }

  clienteStage.hidden = false;
  clienteStage.style.transform = `translate3d(${posEntrada}px, 0px, 16px)`;

  await animarPassoRestaurante(720, (p) => {
    const tremedeira = Math.sin(p * Math.PI * 6) * 4 * (1 - p);
    clienteStage.style.transform = `translate3d(${posEntrada + tremedeira}px, ${-3.5 * Math.abs(Math.sin(p * Math.PI * 2))}px, 16px)`;
  });

  await esperarPausa(260);

  await animarPassoRestaurante(1050, (p) => {
    const x = posEntrada + p * (posSaida - posEntrada);
    const marchaBrava = -Math.abs(Math.sin(p * Math.PI * 4)) * 5;
    clienteStage.style.transform = `translate3d(${x}px, ${marchaBrava}px, 16px)`;
    clienteCorpo.style.transform = `rotateZ(${Math.sin(p * Math.PI * 4) * 4}deg)`;
  });

  await esperarPausa(220);

  clienteStage.hidden = true;
  clienteStage.style.transform = "translate3d(0px, 0px, 0px)";
  clienteCorpo.style.transform = "rotateZ(0deg)";

  acaoEmAndamentoRestaurante = false;
  pedidoAlvoAtual = null;
  clienteDoPedidoAtual = null;
  gerarNovoPedidoMiniGame();
}

function aoSelecionarItemPedido(botao) {
  if (acaoEmAndamentoRestaurante) return;
  if (!pedidoAlvoAtual || !clienteDoPedidoAtual) {
    gerarNovoPedidoMiniGame();
  }

  const selecionado = {
    emoji: botao.dataset.pedido || "🌻",
    nome: botao.dataset.nome || "Item"
  };

  if (pedidoAlvoAtual && selecionado.emoji === pedidoAlvoAtual.emoji) {
    retirarPedidoComGarcomECliente(selecionado, clienteDoPedidoAtual);
    return;
  }

  botao.classList.add("erro-selecao");
  setTimeout(() => botao.classList.remove("erro-selecao"), 360);

  animarClienteBravoAoErrar(
    clienteDoPedidoAtual,
    selecionado,
    pedidoAlvoAtual || CARDAPIO_PEDIDOS[0]
  );
}

function configurarRestauranteHamster() {
  const btnGerarAleatorio = document.getElementById("btn-gerar-pedido-aleatorio");
  const botoesPedido = document.querySelectorAll(".btn-pedido-restaurante");
  const btnLimpar = document.getElementById("btn-limpar-balcao-restaurante");
  const listaEntregues = document.getElementById("bandejas-entregues-lista");
  const statusEl = document.getElementById("status-pedido-restaurante");

  if (btnGerarAleatorio) {
    btnGerarAleatorio.addEventListener("click", () => gerarNovoPedidoMiniGame());
  }

  botoesPedido.forEach((btn) => {
    btn.addEventListener("click", () => aoSelecionarItemPedido(btn));
  });

  if (btnLimpar && listaEntregues) {
    btnLimpar.addEventListener("click", () => {
      listaEntregues.textContent = "";
      if (statusEl) {
        statusEl.textContent = "Mesa limpa! Continue atendendo os pedidos dos hamsters.";
      }
    });
  }

  gerarNovoPedidoMiniGame();
}

/* ---------------- 1. Modo Soneca ---------------- */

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
  } catch {}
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
      aplicarModoSoneca(!document.documentElement.classList.contains("modo-soneca"));
    });
  }
}

/* ---------------- 2. Votação Top 5 & Invasão Gatos ---------------- */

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

function atualizarIndicadoresInvasao() {
  const statusEl = document.getElementById("status-hacker-invasao");
  const logEl = document.getElementById("log-estado-invasao");
  const tituloTop5 = document.getElementById("titulo-top5");
  const gatosValidos = GATOS_INVASORES.filter((g) => Boolean(sanitizarUrlImagem(g.url)));

  if (statusEl) statusEl.textContent = invasaoAtiva ? "INVASÃO ATIVA" : "MODO HAMSTER";
  if (logEl) {
    logEl.textContent = invasaoAtiva
      ? `[100%] ${gatosValidos.length} foto(s) de gato assumiram a galeria!`
      : "[AGUARDANDO] Invasão não executada";
  }
  if (tituloTop5) {
    tituloTop5.textContent = invasaoAtiva ? "Top 5 Gatos Invasores" : "Top 5 Mais Fofos";
  }
}

function animarMensagemHacker() {
  const destino = document.getElementById("mensagem-hacker-gatos");
  if (!destino) return;
  if (intervaloDigitacaoHacker) clearInterval(intervaloDigitacaoHacker);
  destino.textContent = "";
  let i = 0;
  intervaloDigitacaoHacker = setInterval(() => {
    destino.textContent += MENSAGEM_HACKER_GATOS.charAt(i);
    i += 1;
    if (i >= MENSAGEM_HACKER_GATOS.length) {
      clearInterval(intervaloDigitacaoHacker);
      intervaloDigitacaoHacker = null;
    }
  }, 24);
}

function ativarInvasaoGatos() {
  const painel = document.getElementById("painel-hacker-gatos");
  invasaoAtiva = true;
  if (painel) painel.hidden = false;
  atualizarIndicadoresInvasao();
  renderizarTop5();
  renderizarGaleria(filtroAtual);
  animarMensagemHacker();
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

function restaurarHamsters() {
  const painel = document.getElementById("painel-hacker-gatos");
  invasaoAtiva = false;
  certificadoAdicionadoTopo = null;
  pararMiniGamePetiscos();
  if (painel) painel.hidden = true;
  atualizarIndicadoresInvasao();
  renderizarTop5();
  renderizarGaleria(filtroAtual);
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

  const maxX = Math.max(16, arena.clientWidth - 52);
  const maxY = Math.max(16, arena.clientHeight - 52);
  patinha.style.left = `${Math.floor(Math.random() * maxX)}px`;
  patinha.style.top = `${Math.floor(Math.random() * maxY)}px`;

  let clicada = false;
  patinha.addEventListener("click", () => {
    if (!mgRodando || clicada) return;
    clicada = true;
    mgPontos += 1;
    atualizarHudMiniGame();
    patinha.textContent = "💥";
    setTimeout(() => patinha.remove(), 140);
  });

  arena.appendChild(patinha);
  setTimeout(() => {
    if (!clicada && patinha.parentNode && mgRodando) {
      patinha.remove();
      mgVidas = Math.max(0, mgVidas - 1);
      atualizarHudMiniGame();
      if (mgVidas <= 0) finalizarMiniGame("Os gatos pegaram as sementes!");
    }
  }, 1550);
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
  mgTimerSpawn = setInterval(spawnPatinhaGato, 820);
  mgTimerRelogio = setInterval(() => {
    mgTempo -= 1;
    atualizarHudMiniGame();
    if (mgTempo <= 0) finalizarMiniGame("Vitória! Você protegeu os petiscos dos hamsters!");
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
  if (btnIniciarMg) btnIniciarMg.addEventListener("click", iniciarMiniGamePetiscos);
}

/* ---------------- Cartões Galeria, Top 5 e Curiosidades ---------------- */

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

  const img = document.createElement("img");
  img.src = urlSegura;
  img.alt = tituloLimpo;
  img.loading = "lazy";
  img.addEventListener("error", () => artigo.remove());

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
  btnVoto.textContent = `🌻 ${totalVotos}`;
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
  cardCert.style.borderRadius = "14px";
  cardCert.style.padding = "1rem";
  cardCert.style.textAlign = "center";

  const tituloCert = document.createElement("div");
  tituloCert.style.color = "#880e4f";
  tituloCert.style.fontWeight = "800";
  tituloCert.textContent = certificadoAdicionadoTopo.tituloTopo;

  const subHamster = document.createElement("div");
  subHamster.style.color = "#ad1457";
  subHamster.style.fontWeight = "600";
  subHamster.style.margin = "0.2rem 0 0.6rem";
  subHamster.textContent = certificadoAdicionadoTopo.nomeHamster;

  const imgCert = document.createElement("img");
  imgCert.src = urlSegura;
  imgCert.alt = certificadoAdicionadoTopo.nomeHamster;
  imgCert.style.width = "100%";
  imgCert.style.aspectRatio = "1 / 1";
  imgCert.style.objectFit = "cover";
  imgCert.style.borderRadius = "8px";

  const caixaLegenda = document.createElement("div");
  caixaLegenda.style.background = "#ffffff";
  caixaLegenda.style.border = "2px solid #e91e63";
  caixaLegenda.style.borderRadius = "8px";
  caixaLegenda.style.padding = "0.5rem";
  caixaLegenda.style.marginTop = "0.7rem";
  caixaLegenda.style.color = "#3b1226";
  caixaLegenda.style.fontWeight = "700";
  caixaLegenda.textContent = certificadoAdicionadoTopo.legendaFinal;

  cardCert.append(tituloCert, subHamster, imgCert, caixaLegenda);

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
  obterTop5Ordenado().forEach((item, indice) => {
    const card = criarCartaoHamster(item, indice + 1);
    if (card) fragmento.appendChild(card);
  });
  gridTop5.appendChild(fragmento);
}

function renderizarGaleria(filtroAtivo = "todos") {
  const container = document.getElementById("galeria-hamsters");
  if (!container) return;
  container.textContent = "";

  const filtroNorm = normalizarCategoria(filtroAtivo) || "todos";
  const listaFiltrada =
    filtroNorm === "todos"
      ? obterListaAtiva()
      : obterListaAtiva().filter((item) => normalizarCategoria(item.categoria) === filtroNorm);

  const fragmento = document.createDocumentFragment();
  listaFiltrada.forEach((item) => {
    const card = criarCartaoHamster(item);
    if (card) fragmento.appendChild(card);
  });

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
    topo.innerHTML = `<span>#${indice + 1}</span><span>${sanitizarTexto(item.tema, 30)}</span>`;

    const titulo = document.createElement("h3");
    titulo.textContent = sanitizarTexto(item.titulo, 90);

    const desc = document.createElement("p");
    desc.textContent = sanitizarTexto(item.texto, 320);

    card.append(topo, titulo, desc);
    fragmento.appendChild(card);
  });

  container.appendChild(fragmento);
}

/* ---------------- Quiz (10 Perguntas) ---------------- */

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
    btn.classList.toggle("ativo", normalizarCategoria(btn.dataset.filtro) === normalizarCategoria(categoria));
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

  const vencedora = Object.keys(pontuacaoQuiz).reduce((melhor, atual) =>
    pontuacaoQuiz[atual] > pontuacaoQuiz[melhor] ? atual : melhor
  );
  const perfil = PERFIS_QUIZ[vencedora] || PERFIS_QUIZ.fofura;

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
    aplicarFiltroExterno(vencedora);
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
  if (btnFechar && modal) btnFechar.addEventListener("click", () => { modal.hidden = true; });
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });
}

/* ---------------- Widget Alimentar Diário ---------------- */

function jaAlimentouHoje() {
  return estadoFofura.ultimaData === obterDataHojeLocal();
}

function obterGanhoPorComida(tipoComida) {
  return tipoComida === "morango" ? GANHO_MORANGO_PCT : GANHO_SEMENTE_PCT;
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
      labelSpan.textContent = completo100 ? "Hamster 100% Fofo!" : `Alimentar (${nivel}%)`;
    }
  }

  const bloquear = completo100 || comeuHoje;
  comidas.forEach((btn) => {
    btn.disabled = bloquear;
    btn.style.opacity = bloquear ? "0.55" : "1";
  });

  if (completo100) {
    if (avatar) avatar.textContent = "🥰🐹💖";
    if (fala) fala.textContent = "100% DE FOFURA ATINGIDO! Obrigado por cuidar de mim!";
  } else if (comeuHoje) {
    if (avatar) avatar.textContent = "😴🐹";
    if (fala) fala.textContent = "Já comi hoje! Volte amanhã para continuar subindo até 100%.";
  } else {
    if (avatar) avatar.textContent = "🐹";
    if (fala) fala.textContent = `Refeição diária (+${GANHO_SEMENTE_PCT}% semente / +${GANHO_MORANGO_PCT}% morango).`;
  }
}

function alimentarHamsterPet(tipoComida) {
  if (estadoFofura.nivel >= 100 || jaAlimentouHoje()) {
    atualizarInterfaceAlimentacaoDiaria();
    return;
  }

  estadoFofura = {
    nivel: Math.min(100, (Number(estadoFofura.nivel) || 20) + obterGanhoPorComida(tipoComida)),
    ultimaData: obterDataHojeLocal()
  };

  salvarJsonStorage(FOFURA_ESTADO_KEY, estadoFofura);
  atualizarInterfaceAlimentacaoDiaria();
}

function configurarWidgetAlimentar() {
  const btnToggle = document.getElementById("btn-toggle-widget-hamster");
  const corpo = document.getElementById("widget-alimentar-corpo");
  const comidas = document.querySelectorAll(".item-comida");

  const salvo = lerJsonStorage(FOFURA_ESTADO_KEY, null);
  if (salvo && typeof salvo.nivel === "number") {
    estadoFofura = {
      nivel: Math.max(0, Math.min(100, salvo.nivel)),
      ultimaData: typeof salvo.ultimaData === "string" ? salvo.ultimaData : ""
    };
  }

  if (corpo && btnToggle) {
    btnToggle.addEventListener("click", () => {
      const escondido = !corpo.hidden;
      corpo.hidden = escondido;
      btnToggle.setAttribute("aria-expanded", String(!escondido));
    });
  }

  atualizarInterfaceAlimentacaoDiaria();

  comidas.forEach((btnComida) => {
    btnComida.addEventListener("click", () => {
      alimentarHamsterPet(btnComida.dataset.comida || "semente");
    });
  });
}

/* ---------------- Modal & Certificado / Meme ---------------- */

function liberarBlobCertificadoAnterior() {
  if (urlBlobCertificadoAtual) {
    try { URL.revokeObjectURL(urlBlobCertificadoAtual); } catch {}
    urlBlobCertificadoAtual = "";
  }
}

function sortearFraseMemeAleatoria() {
  const disponiveis = FRASES_MEME_HAMSTER.filter((f) => f !== ultimaFraseMemeSorteada);
  const lista = disponiveis.length ? disponiveis : FRASES_MEME_HAMSTER;
  ultimaFraseMemeSorteada = lista[Math.floor(Math.random() * lista.length)];
  return ultimaFraseMemeSorteada;
}

function sincronizarBotaoFraseMeme(aplicarFraseAleatoria = false) {
  const tipoSelect = document.getElementById("select-tipo-moldura");
  const inputLegenda = document.getElementById("input-legenda-meme");
  const btnGerarFrase = document.getElementById("btn-gerar-frase-meme");
  const ehMeme = Boolean(tipoSelect && tipoSelect.value === "meme");

  if (btnGerarFrase) {
    btnGerarFrase.hidden = !ehMeme;
  }

  if (ehMeme && aplicarFraseAleatoria && inputLegenda) {
    inputLegenda.value = sortearFraseMemeAleatoria();
  }
}

function obterDadosCertificado() {
  const tipoSelect = document.getElementById("select-tipo-moldura");
  const inputLegenda = document.getElementById("input-legenda-meme");
  const tipo = tipoSelect ? tipoSelect.value : "certificado";
  const textoDigitado = sanitizarTexto(inputLegenda ? inputLegenda.value : "", 70);
  const nomeHamster = sanitizarTexto(itemModalAtual ? itemModalAtual.titulo : "", 40) || "Hamster Rosado";
  const legendaFinal =
    textoDigitado || (tipo === "meme" ? sortearFraseMemeAleatoria() : `Concedido oficialmente a ${nomeHamster}`);

  return {
    tipo,
    nomeHamster,
    legendaFinal,
    tituloTopo: tipo === "meme" ? "MEME OFICIAL • PINKPAWS 3D" : "CERTIFICADO DE FOFURA"
  };
}

function desenharCertificadoNoCanvas() {
  const canvas = document.getElementById("canvas-certificado");
  const modalImg = document.getElementById("modal-img");
  if (!canvas || !modalImg || !itemModalAtual) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const baseW = 600;
  const baseH = 720;
  if (canvas.width !== baseW * dpr || canvas.height !== baseH * dpr) {
    canvas.width = baseW * dpr;
    canvas.height = baseH * dpr;
  }

  ctx.save();
  ctx.scale(dpr, dpr);

  const { nomeHamster, legendaFinal, tituloTopo } = obterDadosCertificado();
  const grad = ctx.createLinearGradient(0, 0, baseW, baseH);
  grad.addColorStop(0, "#ffd6e7");
  grad.addColorStop(1, "#ff9ec4");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, baseW, baseH);

  ctx.strokeStyle = "#e91e63";
  ctx.lineWidth = 14;
  ctx.strokeRect(18, 18, baseW - 36, baseH - 36);

  ctx.fillStyle = "#880e4f";
  ctx.font = "bold 28px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(tituloTopo, 300, 82);

  ctx.fillStyle = "#ad1457";
  ctx.font = "600 18px system-ui, sans-serif";
  ctx.fillText(nomeHamster, 300, 114);

  if (modalImg.complete && modalImg.naturalWidth > 0) {
    ctx.drawImage(modalImg, 90, 138, 420, 420);
  }

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(52, 582, 496, 86);
  ctx.fillStyle = "#3b1226";
  ctx.font = "bold 21px system-ui, sans-serif";
  ctx.fillText(legendaFinal.slice(0, 36), 300, 622);
  if (legendaFinal.length > 36) ctx.fillText(legendaFinal.slice(36, 70), 300, 650);

  ctx.restore();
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
  } catch {}
  modalImg.onload = () => { if (painelCert) desenharCertificadoNoCanvas(); };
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
  sincronizarBotaoFraseMeme(Boolean(tipoSelect && tipoSelect.value === "meme"));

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
  const btnGerarFrase = document.getElementById("btn-gerar-frase-meme");
  const btnAdicionarCert = document.getElementById("btn-baixar-certificado");

  if (fecharBtn) fecharBtn.addEventListener("click", fecharModal);
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) fecharModal(); });

  if (btnAlternarCert && painelCert) {
    btnAlternarCert.addEventListener("click", () => {
      painelCert.hidden = !painelCert.hidden;
      if (!painelCert.hidden) {
        sincronizarBotaoFraseMeme(Boolean(tipoSelect && tipoSelect.value === "meme" && inputLegenda && !inputLegenda.value.trim()));
        desenharCertificadoNoCanvas();
      }
    });
  }

  if (tipoSelect) {
    tipoSelect.addEventListener("change", () => {
      sincronizarBotaoFraseMeme(tipoSelect.value === "meme");
      desenharCertificadoNoCanvas();
    });
  }

  if (btnGerarFrase && inputLegenda) {
    btnGerarFrase.addEventListener("click", () => {
      inputLegenda.value = sortearFraseMemeAleatoria();
      desenharCertificadoNoCanvas();
    });
  }

  if (inputLegenda) inputLegenda.addEventListener("input", desenharCertificadoNoCanvas);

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
    });
  }
}

/* ---------------- Filtros, Aviso Inferior & LGPD ---------------- */

function configurarAvisoInferior() {
  const imgEl = document.getElementById("img-proibido-gatos");
  const textoEl = document.querySelector(".aviso-ambiente-texto");
  if (!imgEl || !textoEl) return;
  const urlSegura = sanitizarUrlImagem(IMAGEM_AVISO_INFERIOR.url);
  if (urlSegura) imgEl.src = urlSegura;
  textoEl.textContent = sanitizarTexto(IMAGEM_AVISO_INFERIOR.frase, 100);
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

  if (btnExecutar) btnExecutar.addEventListener("click", ativarInvasaoGatos);
}

function configurarLgpd() {
  const aviso = document.getElementById("lgpd-aviso");
  const aceitarBtn = document.getElementById("aceitar-lgpd");
  if (!aviso || !aceitarBtn) return;

  let jaAceitou = false;
  try { jaAceitou = localStorage.getItem(LGPD_KEY) === "1"; } catch { jaAceitou = false; }
  aviso.hidden = jaAceitou;

  aceitarBtn.addEventListener("click", () => {
    try { localStorage.setItem(LGPD_KEY, "1"); } catch {}
    aviso.hidden = true;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  votosExtrasUsuario = lerJsonStorage(VOTOS_KEY, {});
  configurarModoSoneca();
  configurarPainelHacker();
  configurarRestauranteHamster();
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
