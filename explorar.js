// ArteENEM — Explorar: jogo de fases contra a Desinformação
// Cada fase = um período histórico. Cada desafio = uma "notícia"
// que pode ser verdadeira ou falsa (desinformação).

const AVATARES = [
  { id: "menino1", emoji: "👦🏻", genero: "menino" },
  { id: "menino2", emoji: "👦🏽", genero: "menino" },
  { id: "menino3", emoji: "👦🏿", genero: "menino" },
  { id: "menina1", emoji: "👧🏻", genero: "menina" },
  { id: "menina2", emoji: "👧🏽", genero: "menina" },
  { id: "menina3", emoji: "👧🏿", genero: "menina" },
  { id: "neutro1", emoji: "🧑🏽", genero: "neutro" },
  { id: "neutro2", emoji: "🧑🏿", genero: "neutro" },
];

// Cenas visuais de cada fase (mergulho visual inspirado em Rio Branco/Acre)
const CENAS = {
  prehistoria: `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="c1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5a8f"/><stop offset="0.55" stop-color="#e8955a"/><stop offset="1" stop-color="#f9d36b"/></linearGradient></defs><rect width="400" height="150" fill="url(#c1)"/><circle cx="300" cy="72" r="30" fill="#fde9a8" opacity="0.75"/><path d="M0,150 L0,38 Q80,8 160,50 Q210,75 225,150 Z" fill="#5c4433"/><path d="M225,150 Q265,78 325,68 Q380,62 400,88 L400,150 Z" fill="#6b4f3a"/><g stroke="#e8d5b7" stroke-width="3" fill="none" stroke-linecap="round"><circle cx="58" cy="80" r="7"/><path d="M95,70 l8,26 M95,70 l-8,26 M95,70 l0,22"/><path d="M122,78 l8,20 M122,78 l-6,18"/></g><rect y="120" width="400" height="30" fill="#2e5f96"/><g stroke="#f9c46b" stroke-width="2" opacity="0.6"><line x1="275" y1="128" x2="330" y2="128"/><line x1="290" y1="137" x2="320" y2="137"/></g></svg>`,
  antiguidade: `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="c2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3f7a"/><stop offset="0.6" stop-color="#e08a4a"/><stop offset="1" stop-color="#f9d36b"/></linearGradient></defs><rect width="400" height="150" fill="url(#c2)"/><circle cx="90" cy="66" r="26" fill="#fde9a8" opacity="0.8"/><polygon points="230,110 300,40 370,110" fill="#c9a86a"/><polygon points="150,115 200,65 250,115" fill="#d9b26a"/><rect y="112" width="400" height="38" fill="#e0c58a"/><g fill="#a8865a"><rect x="40" y="80" width="12" height="34"/><rect x="60" y="80" width="12" height="34"/><rect x="80" y="80" width="12" height="34"/></g><rect x="36" y="74" width="62" height="8" fill="#c9a86a"/></svg>`,
  medieval: `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="c3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2447"/><stop offset="0.6" stop-color="#5a4a7a"/><stop offset="1" stop-color="#c98a5a"/></linearGradient></defs><rect width="400" height="150" fill="url(#c3)"/><circle cx="320" cy="40" r="18" fill="#fdf3c0"/><g fill="#fff" opacity="0.8"><circle cx="60" cy="30" r="1.6"/><circle cx="140" cy="22" r="1.2"/><circle cx="220" cy="40" r="1.4"/><circle cx="100" cy="55" r="1.2"/></g><g fill="#3a3552"><rect x="60" y="70" width="30" height="55"/><rect x="100" y="55" width="26" height="70"/><rect x="135" y="70" width="30" height="55"/></g><polygon points="55,70 75,48 95,70" fill="#4a4368"/><polygon points="95,55 113,32 131,55" fill="#4a4368"/><polygon points="130,70 150,48 170,70" fill="#4a4368"/><rect y="122" width="400" height="28" fill="#2e5f96"/></svg>`,
  renascimento: `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="c4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3a6b"/><stop offset="0.55" stop-color="#e8955a"/><stop offset="1" stop-color="#f9d36b"/></linearGradient></defs><rect width="400" height="150" fill="url(#c4)"/><circle cx="300" cy="60" r="26" fill="#fde9a8" opacity="0.8"/><rect y="105" width="400" height="45" fill="#2e5f96"/><g stroke="#f9c46b" stroke-width="2" opacity="0.55"><line x1="250" y1="115" x2="330" y2="115"/><line x1="270" y1="126" x2="315" y2="126"/></g><g><rect x="150" y="92" width="90" height="16" fill="#6b4a2b"/><polygon points="150,92 195,70 240,92" fill="#8a5a2b"/><line x1="195" y1="70" x2="195" y2="20" stroke="#4a3520" stroke-width="3"/><polygon points="195,24 230,36 195,48" fill="#e07a5f"/></g></svg>`,
  iluminismo: `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="c5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa0d8"/><stop offset="1" stop-color="#cfe8f5"/></linearGradient><radialGradient id="luz" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3b0"/><stop offset="0.5" stop-color="#f9a03f"/><stop offset="1" stop-color="#f9a03f" stop-opacity="0"/></radialGradient></defs><rect width="400" height="150" fill="url(#c5)"/><circle cx="200" cy="60" r="60" fill="url(#luz)"/><g stroke="#2b2340" stroke-width="4" fill="none"><path d="M160,120 Q200,20 240,120"/><path d="M160,120 Q200,30 240,120"/></g><rect x="180" y="115" width="40" height="18" rx="6" fill="#5c5752"/><path d="M185,120 Q200,80 215,120 Z" fill="#f9c46b"/><path d="M197,95 Q200,70 203,95 Z" fill="#fff3b0"/></svg>`,
  seculo20: `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="c6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a67"/><stop offset="0.6" stop-color="#7c5cff"/><stop offset="1" stop-color="#f2a35e"/></linearGradient></defs><rect width="400" height="150" fill="url(#c6)"/><g fill="#2a2740"><rect x="40" y="70" width="34" height="60"/><rect x="84" y="52" width="30" height="78"/><rect x="124" y="80" width="40" height="50"/><rect x="176" y="44" width="34" height="86"/><rect x="220" y="72" width="44" height="58"/><rect x="276" y="60" width="34" height="70"/><rect x="320" y="84" width="46" height="46"/></g><g fill="#fbd000" opacity="0.9"><rect x="92" y="62" width="6" height="6"/><rect x="104" y="62" width="6" height="6"/><rect x="184" y="56" width="6" height="6"/><rect x="196" y="56" width="6" height="6"/><rect x="286" y="72" width="6" height="6"/></g><g stroke="#fff3b0" stroke-width="2" fill="none" opacity="0.8"><path d="M200,40 q-14,-10 -28,0"/><path d="M200,40 q14,-10 28,0"/><path d="M200,28 q-20,-14 -40,0"/><path d="M200,28 q20,-14 40,0"/></g></svg>`,
  atuais: `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="c7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2b6b"/><stop offset="0.6" stop-color="#3a5fa0"/><stop offset="1" stop-color="#6aa0c8"/></linearGradient></defs><rect width="400" height="150" fill="url(#c7)"/><g stroke="#8fc0e8" stroke-width="2.5" fill="none" opacity="0.7"><path d="M40,60 q20,-24 44,-4 q22,18 42,-2"/><path d="M260,40 q22,-26 48,-4 q22,18 44,-2"/><path d="M150,90 q18,-20 40,-2 q18,16 38,-2"/></g><circle cx="330" cy="45" r="22" fill="#fde9a8" opacity="0.85"/><g stroke="#fff3b0" stroke-width="1.6" opacity="0.8"><circle cx="90" cy="35" r="4" fill="#fde9a8"/><circle cx="210" cy="30" r="3" fill="#fde9a8"/></g><g><line x1="200" y1="110" x2="200" y2="52" stroke="#4a3520" stroke-width="3"/><polygon points="200,54 250,64 200,80" fill="#e8b23a"/><polygon points="200,80 250,64 250,84 200,100" fill="#43b047"/><circle cx="228" cy="72" r="4" fill="#e52521"/></g><rect y="132" width="400" height="18" fill="#2e5f96"/></svg>`,
  escola: `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a8fe0"/><stop offset="1" stop-color="#a8d8ff"/></linearGradient></defs><rect width="400" height="150" fill="url(#ce)"/><circle cx="330" cy="36" r="22" fill="#fde9a8"/><rect y="118" width="400" height="32" fill="#5fb85f"/><rect x="80" y="62" width="240" height="60" fill="#fff8e7" stroke="#14142b" stroke-width="4"/><polygon points="70,62 200,24 330,62" fill="#e52521" stroke="#14142b" stroke-width="4"/><rect x="180" y="86" width="40" height="36" fill="#8a5a2b" stroke="#14142b" stroke-width="3"/><g fill="#8cb8ff" stroke="#14142b" stroke-width="3"><rect x="98" y="76" width="26" height="22"/><rect x="140" y="76" width="26" height="22"/><rect x="234" y="76" width="26" height="22"/><rect x="276" y="76" width="26" height="22"/></g><line x1="200" y1="24" x2="200" y2="6" stroke="#14142b" stroke-width="3"/><polygon points="200,6 228,13 200,20" fill="#fbd000"/></svg>`,
  floresta: `<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="cf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d78e0"/><stop offset="1" stop-color="#8cb8ff"/></linearGradient></defs><rect width="400" height="150" fill="url(#cf)"/><circle cx="320" cy="34" r="20" fill="#fde9a8"/><path d="M0,110 Q80,70 160,100 Q240,60 320,96 Q370,84 400,100 L400,150 L0,150 Z" fill="#2e7d32"/><rect y="122" width="400" height="28" fill="#3a8fd1"/><g><rect x="62" y="70" width="10" height="58" fill="#6b4a2b"/><circle cx="67" cy="58" r="26" fill="#43b047"/><circle cx="48" cy="68" r="18" fill="#2e7d32"/><circle cx="86" cy="68" r="18" fill="#2e7d32"/></g><g><rect x="292" y="76" width="9" height="52" fill="#6b4a2b"/><circle cx="296" cy="64" r="22" fill="#43b047"/><circle cx="280" cy="74" r="15" fill="#2e7d32"/><circle cx="313" cy="74" r="15" fill="#2e7d32"/></g><g fill="#fff"><circle cx="130" cy="46" r="2"/><circle cx="160" cy="34" r="1.6"/><circle cx="220" cy="50" r="1.8"/></g></svg>`
};

// Categorias de classificação (o roteiro amplia as opções conforme a fase avança)
const CLASSIFICACOES = {
  verdadeira: { rotulo: "✅ Confirmada pelas evidências", curto: "Confirmada" },
  falsa: { rotulo: "❌ Falsa", curto: "Falsa" },
  enganosa: { rotulo: "🌀 Enganosa pelo contexto", curto: "Enganosa" },
  insuficiente: { rotulo: "❓ Evidências insuficientes", curto: "Insuficiente" },
};

// Fases 1 a 5: confirmada/falsa · fase 6: + enganosa · fases 7 e 8: + insuficiente
function opcoesDaFase(fase) {
  if (!fase) return ["verdadeira", "falsa"];
  if (Array.isArray(fase.opcoes)) return fase.opcoes;
  const i = FASES.findIndex((f) => f.id === fase.id);
  if (i >= 6) return ["verdadeira", "falsa", "insuficiente"];
  if (i === 5) return ["verdadeira", "falsa", "enganosa"];
  return ["verdadeira", "falsa"];
}

// A resposta certa: o caso pode trazer a sua própria, senão vale o campo "fake"
function corretaDoCaso(d) {
  if (d && d.correta) return d.correta;
  return d && d.fake ? "falsa" : "verdadeira";
}

// Pistas essenciais ficam sempre dentro do jogo (método de checagem + pistas do caso)
function pistasDoCaso(d) {
  const base = [
    { rotulo: "Fonte", texto: "Quem produziu este registro? Onde ele foi publicado primeiro?" },
    { rotulo: "Data e lugar", texto: "Quando e onde isso aconteceu? O material informa?" },
    { rotulo: "Evidência", texto: "Que prova sustenta a afirmação? Dá para confirmar só com o que está aqui?" },
  ];
  return Array.isArray(d && d.pistas) ? d.pistas.concat(base) : base;
}

function justificativaDoCaso(d) {
  return d && d.justificativa ? d.justificativa : null;
}

const FASES_MEDIO = [
  {
    id: "prehistoria", dificuldade: { inimigos: 2, buracos: 1 },
    nome: "Pré-História",
    periodo: "até 4000 a.C.",
    emoji: "🦴",
    cor: "#8a5a2b",
    cena: "prehistoria",
    intro: "Nas cavernas às margens do rio, os primeiros humanos pintam, contam histórias, observam a natureza e criam padrões. A Desinformação sussurra mentiras nas sombras...",
    desafios: [
      { area: "linguagens", noticia: "As pinturas rupestres serviam apenas para decorar as cavernas.", fake: true, explica: "FALSA! As pinturas rupestres eram formas de comunicação, registro e ritual — uma das primeiras linguagens da humanidade." },
      { area: "humanas", noticia: "A agricultura começou no período Neolítico, há cerca de 10 mil anos.", fake: false, explica: "VERDADEIRA! A Revolução Agrícola no Neolítico transformou a vida humana e deu origem às primeiras aldeias." },
      { area: "natureza", noticia: "O domínio do fogo ajudou os humanos a cozinhar alimentos e se aquecer.", fake: false, explica: "VERDADEIRA! O fogo foi uma das primeiras grandes tecnologias humanas." },
      { area: "matematica", noticia: "Os povos pré-históricos não tinham nenhuma forma de contar.", fake: true, explica: "FALSA! Eles faziam marcas em ossos e pedras para contar — uma matemática primitiva." },
    ],
  },
  {
    id: "antiguidade", dificuldade: { inimigos: 3, buracos: 2 },
    nome: "Antiguidade",
    periodo: "4000 a.C. – 476 d.C.",
    emoji: "🏛️",
    cor: "#c9a000",
    cena: "antiguidade",
    intro: "Surgem as cidades, as escritas e os grandes impérios. Egito, Mesopotâmia, Grécia e Roma constroem conhecimento — e a Desinformação tenta reescrever a História.",
    desafios: [
      { area: "linguagens", noticia: "A escrita cuneiforme foi criada pelos sumérios na Mesopotâmia.", fake: false, explica: "VERDADEIRA! A cuneiforme, feita com placas de argila, é uma das escritas mais antigas do mundo." },
      { area: "humanas", noticia: "A democracia ateniense incluía mulheres, escravizados e estrangeiros.", fake: true, explica: "FALSA! Em Atenas, só homens livres e cidadãos podiam votar." },
      { area: "natureza", noticia: "Arquimedes estudou a força de empuxo na Grécia Antiga.", fake: false, explica: "VERDADEIRA! O princípio de Arquimedes explica por que os corpos flutuam." },
      { area: "matematica", noticia: "Os egípcios usavam geometria para medir terras e construir pirâmides.", fake: false, explica: "VERDADEIRA! A geometria nasceu de necessidades práticas como medir terras." },
    ],
  },
  {
    id: "medieval", dificuldade: { inimigos: 4, buracos: 2 },
    nome: "Idade Média",
    periodo: "476 – 1453",
    emoji: "🏰",
    cor: "#5c8d89",
    cena: "medieval",
    intro: "Castelos, mosteiros e universidades. Muito se inventa sobre essa época — e a Desinformação adora espalhar exageros.",
    desafios: [
      { area: "linguagens", noticia: "Na Idade Média, ninguém sabia ler nem escrever.", fake: true, explica: "FALSA! Mosteiros e universidades preservaram e copiaram livros; muita gente sabia ler." },
      { area: "humanas", noticia: "As primeiras universidades surgiram na Europa medieval.", fake: false, explica: "VERDADEIRA! Bolonha, Oxford e Paris nasceram nesse período." },
      { area: "natureza", noticia: "Na Idade Média acreditava-se que a Terra era plana e isso nunca mudou até Colombo.", fake: true, explica: "FALSA! Desde a Grécia Antiga já se sabia que a Terra é esférica." },
      { area: "matematica", noticia: "Os algarismos que usamos hoje chegaram à Europa via mundo árabe.", fake: false, explica: "VERDADEIRA! Por isso são chamados de 'algarismos arábicos'." },
    ],
  },
  {
    id: "renascimento", dificuldade: { inimigos: 5, buracos: 3 },
    nome: "Renascimento e Navegações",
    periodo: "1453 – 1600",
    emoji: "🚢",
    cor: "#e07a5f",
    cena: "renascimento",
    intro: "Arte, ciência e mares desconhecidos. Leonardo, Copérnico e os navegadores misturam as quatro áreas — e a Desinformação tenta afundar as descobertas.",
    desafios: [
      { area: "linguagens", noticia: "Leonardo da Vinci foi artista e também estudou anatomia e engenharia.", fake: false, explica: "VERDADEIRA! Leonardo é o símbolo do artista-cientista renascentista." },
      { area: "humanas", noticia: "As Grandes Navegações só foram possíveis sem nenhum conhecimento de cartografia.", fake: true, explica: "FALSA! Mapas, bússolas e astronomia foram essenciais para navegar." },
      { area: "natureza", noticia: "Copérnico propôs que a Terra gira em torno do Sol.", fake: false, explica: "VERDADEIRA! O heliocentrismo mudou para sempre nossa visão de mundo." },
      { area: "matematica", noticia: "No Renascimento, a matemática da perspectiva revolucionou a pintura.", fake: false, explica: "VERDADEIRA! A perspectiva usa geometria para dar profundidade às obras." },
    ],
  },
  {
    id: "iluminismo", dificuldade: { inimigos: 6, buracos: 3 },
    nome: "Iluminismo e Revolução Industrial",
    periodo: "séc. XVIII – XIX",
    emoji: "⚙️",
    cor: "#43b047",
    cena: "iluminismo",
    intro: "A razão ilumina o mundo e as máquinas mudam tudo. A Desinformação tenta frear o progresso com mentiras.",
    desafios: [
      { area: "linguagens", noticia: "O Iluminismo valorizava a razão e a liberdade de pensamento.", fake: false, explica: "VERDADEIRA! 'Sapere aude' — ouse saber — era o lema iluminista." },
      { area: "humanas", noticia: "A Revolução Francesa ocorreu em 1789.", fake: false, explica: "VERDADEIRA! 1789 marcou o fim do Antigo Regime na França." },
      { area: "natureza", noticia: "A máquina a vapor foi inventada muito antes da Revolução Industrial.", fake: true, explica: "FALSA! O aperfeiçoamento da máquina a vapor impulsionou a Revolução Industrial." },
      { area: "matematica", noticia: "A estatística não tem nenhuma relação com a ciência e a indústria.", fake: true, explica: "FALSA! A estatística passou a ser usada para medir, prever e melhorar a produção." },
    ],
  },
  {
    id: "seculo20", dificuldade: { inimigos: 7, buracos: 3 },
    nome: "Século XX",
    periodo: "1900 – 2000",
    emoji: "🎬",
    cor: "#7c5cff",
    cena: "seculo20",
    intro: "Guerras, revoluções, arte moderna e tecnologia. A Desinformação se torna arma — e você precisa desmascará-la.",
    desafios: [
      { area: "linguagens", noticia: "A Semana de Arte Moderna ocorreu em 1922 no Brasil.", fake: false, explica: "VERDADEIRA! Ela rompeu com o academicismo e valorizou a cultura brasileira." },
      { area: "humanas", noticia: "A Segunda Guerra Mundial terminou em 1935.", fake: true, explica: "FALSA! A Segunda Guerra terminou em 1945." },
      { area: "natureza", noticia: "A penicilina foi descoberta por Alexander Fleming.", fake: false, explica: "VERDADEIRA! A penicilina revolucionou a medicina e salvou milhões." },
      { area: "matematica", noticia: "A computação moderna se desenvolveu a partir da matemática e da lógica.", fake: false, explica: "VERDADEIRA! Turing e outros matemáticos lançaram as bases dos computadores." },
    ],
  },
  {
    id: "atuais", dificuldade: { inimigos: 8, buracos: 3 },
    nome: "Dias Atuais",
    periodo: "2000 – hoje",
    emoji: "🌐",
    cor: "#e52521",
    cena: "atuais",
    intro: "Internet, redes sociais e emergência climática. É o covil da Desinformação — as fake news se espalham mais rápido que a verdade. Enfrente-as!",
    desafios: [
      { area: "linguagens", noticia: "Toda notícia compartilhada nas redes sociais é verdadeira.", fake: true, explica: "FALSA! É preciso checar a fonte antes de compartilhar. Desconfie de manchetes alarmistas." },
      { area: "humanas", noticia: "A Constituição de 1988 é chamada de 'Constituição Cidadã'.", fake: false, explica: "VERDADEIRA! Ela ampliou direitos sociais e individuais no Brasil." },
      { area: "natureza", noticia: "As mudanças climáticas estão ligadas à emissão de gases do efeito estufa.", fake: false, explica: "VERDADEIRA! A ciência é clara: a atividade humana intensifica o efeito estufa." },
      { area: "matematica", noticia: "Gráficos e estatísticas nunca podem ser usados para enganar.", fake: true, explica: "FALSA! Gráficos com escalas manipuladas podem distorcer a informação. Leia com atenção!" },
    ],
  },
  {
    id: "fortaleza",
    nome: "Fortaleza da Desinformação",
    periodo: "síntese — espaço fictício",
    emoji: "🏰",
    cor: "#3a3552",
    cena: "atuais",
    dificuldade: { inimigos: 8, buracos: 3 },
    opcoes: ["verdadeira", "falsa", "enganosa", "insuficiente"],
    intro: "A Fortaleza é feita de títulos soltos, imagens cortadas e páginas sem autoria. Quatro salas guardam os mecanismos que sustentam a névoa. Aqui nenhum salto resolve tudo: observe as pistas e escolha o próximo passo da investigação. Os casos desta fase são simulações didáticas — não são notícias reais.",
    desafios: [
      {
        area: "linguagens",
        sala: "Sala 1 — Fonte Oculta",
        material: "Uma mensagem afirma que “o Museu da Ponte fechará amanhã”, sem indicar a publicação original. O dossiê traz apenas o encaminhamento e um calendário antigo, que não esclarece o dia citado.",
        noticia: "O Museu da Ponte fechará amanhã.",
        correta: "insuficiente",
        pistas: [
          { rotulo: "Fonte", texto: "A mensagem não indica a publicação original: não se sabe quem publicou primeiro." },
          { rotulo: "Data", texto: "O calendário do dossiê é antigo e não esclarece o dia citado." },
          { rotulo: "Evidência", texto: "Não há comunicação do museu nem documento que confirme o fechamento." },
        ],
        justificativa: {
          pergunta: "Qual pista sustenta a sua conclusão?",
          opcoes: [
            "A mensagem não indica a publicação original e o calendário não esclarece a data.",
            "Muitas pessoas encaminharam a mensagem, então ela deve ser verdadeira.",
            "O texto está em letras grandes e parece oficial.",
          ],
          correta: 0,
        },
        explica: "Você identificou uma informação que ainda precisa de confirmação. A ausência de comprovação aqui não demonstra, por si só, que o museu ficará aberto.",
      },
      {
        area: "humanas",
        sala: "Sala 2 — Imagem Deslocada",
        material: "Uma publicação usa uma fotografia fictícia de 2019, identificada no arquivo como “Ponte Azul”, para anunciar um acontecimento “hoje, na Ponte Verde”. A imagem original e a sua ficha estão disponíveis.",
        noticia: "Aconteceu hoje, na Ponte Verde (com a foto da Ponte Azul).",
        correta: "enganosa",
        pistas: [
          { rotulo: "Fonte", texto: "A ficha original da fotografia está no arquivo e pode ser consultada." },
          { rotulo: "Data e lugar", texto: "A ficha diz 2019 e “Ponte Azul”; a legenda nova diz “hoje” e “Ponte Verde”." },
          { rotulo: "Evidência", texto: "A imagem não comprova o evento — ela é usada com outra legenda." },
        ],
        justificativa: {
          pergunta: "Qual pista sustenta a sua conclusão?",
          opcoes: [
            "A ficha original identifica a foto como de 2019, na Ponte Azul.",
            "A fotografia tem boa qualidade.",
            "A postagem recebeu muitas reações.",
          ],
          correta: 0,
        },
        explica: "A fotografia não comprova o evento anunciado. Um material autêntico pode ser associado a uma legenda enganosa.",
      },
      {
        area: "matematica",
        sala: "Sala 3 — Recorte Enganoso",
        material: "Um painel afirma “quase todos escolheram a trilha curta” e destaca apenas 8 votos. A tabela completa da enquete fictícia mostra: trilha curta, 8; trilha longa, 12; total, 20 participantes.",
        noticia: "Quase todos escolheram a trilha curta.",
        correta: "falsa",
        pistas: [
          { rotulo: "Fonte", texto: "A tabela completa da enquete está disponível, não só o destaque." },
          { rotulo: "Data e lugar", texto: "Enquete fictícia com 20 participantes." },
          { rotulo: "Evidência", texto: "8 de 20 é 40% — menos da metade." },
        ],
        justificativa: {
          pergunta: "Qual pista sustenta a sua conclusão?",
          opcoes: [
            "Oito de vinte votos são 40%, então a trilha curta não é a maioria.",
            "A barra destacada é colorida.",
            "O título aparece acima da tabela.",
          ],
          correta: 0,
        },
        explica: "O total e a comparação entre as opções mudam a leitura. Nesta enquete, a trilha curta recebeu menos votos que a longa.",
      },
      {
        area: "natureza",
        sala: "Sala 4 — Compartilhamento Responsável",
        material: "A agenda original e a página do organizador do fictício Festival das Pontes informam a mesma data e o mesmo local. Uma postagem reproduz esses dados sem alterar o sentido. As duas páginas pertencem à organização e representam a mesma origem.",
        noticia: "O Festival das Pontes acontece na data e no local da agenda.",
        correta: "verdadeira",
        pistas: [
          { rotulo: "Fonte", texto: "As duas páginas são da própria organização — a mesma origem, não fontes independentes." },
          { rotulo: "Data e lugar", texto: "As duas trazem a mesma data e o mesmo local." },
          { rotulo: "Evidência", texto: "Os dados da postagem conferem com a agenda original." },
        ],
        justificativa: {
          pergunta: "Qual é a ação correta ao compartilhar esta informação?",
          opcoes: [
            "Compartilhar com o link da agenda original, preservando data e contexto.",
            "Retirar a data para poder reutilizar a postagem depois.",
            "Acrescentar uma atração que não consta da programação.",
          ],
          correta: 0,
        },
        explica: "Você encontrou a origem e preservou o contexto. A checagem também serve para reconhecer e comunicar informações sustentadas por evidências.",
      },
    ],
  },
];

const FASES_FUND1 = [
  {
    "id": "f1-escola",
    "nivel": "fund1",
    "dificuldade": {
      "inimigos": 1,
      "buracos": 0
    },
    "nome": "Minha escola, minha turma",
    "periodo": "1º ao 5º ano",
    "emoji": "🏫",
    "cor": "#43b047",
    "cena": "escola",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Nossa aventura começa na escola: ler, contar, brincar e conviver com respeito. A Desinformação tenta espalhar boatos pela sala — vamos investigar!",
    "desafios": [
      {
        "area": "linguagens",
        "noticia": "Ler e escrever são formas de comunicar ideias e sentimentos.",
        "fake": false,
        "explica": "VERDADEIRA! A leitura e a escrita nos ajudam a entender o mundo e contar nossas histórias."
      },
      {
        "area": "humanas",
        "noticia": "Na escola, todos devem ser tratados com respeito, sem bullying.",
        "fake": false,
        "explica": "VERDADEIRA! Respeitar as diferenças deixa a escola um lugar melhor para todas as pessoas."
      },
      {
        "area": "natureza",
        "noticia": "Lavar as mãos antes de comer ajuda a evitar doenças.",
        "fake": false,
        "explica": "VERDADEIRA! A higiene cuida da nossa saúde e da saúde de quem está perto."
      },
      {
        "area": "matematica",
        "noticia": "Para dividir um lanche igualmente entre dois colegas, cada um fica com a metade.",
        "fake": false,
        "explica": "VERDADEIRA! Metade é quando dividimos algo em duas partes iguais."
      }
    ]
  },
  {
    "id": "f1-historias",
    "nivel": "fund1",
    "dificuldade": {
      "inimigos": 1,
      "buracos": 1
    },
    "nome": "Contar e ouvir histórias",
    "periodo": "Leitura e cultura",
    "emoji": "📖",
    "cor": "#e07a5f",
    "cena": "escola",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Livros, músicas, lendas e histórias da nossa terra guardam memórias. Mas cuidado: alguém anda mudando as histórias por aí!",
    "desafios": [
      {
        "area": "linguagens",
        "noticia": "Uma história pode ser contada de muitas formas: falada, escrita, desenhada ou encenada.",
        "fake": false,
        "explica": "VERDADEIRA! Cada linguagem tem o seu jeito de contar."
      },
      {
        "area": "humanas",
        "noticia": "Os povos indígenas do Acre têm histórias, línguas e conhecimentos que fazem parte da cultura brasileira.",
        "fake": false,
        "explica": "VERDADEIRA! Valorizar os povos originários é respeitar a história do nosso país."
      },
      {
        "area": "natureza",
        "noticia": "As plantas e os animais também aparecem nas histórias e nas lendas da Amazônia.",
        "fake": false,
        "explica": "VERDADEIRA! A floresta inspira histórias e precisa ser cuidada."
      },
      {
        "area": "matematica",
        "noticia": "Os números aparecem em histórias, músicas e parlendas para contar e organizar ideias.",
        "fake": false,
        "explica": "VERDADEIRA! Contamos personagens, dias e objetos em muitas histórias."
      }
    ]
  },
  {
    "id": "f1-natureza",
    "nivel": "fund1",
    "dificuldade": {
      "inimigos": 2,
      "buracos": 1
    },
    "nome": "Bichos, plantas e corpo",
    "periodo": "Ciências do dia a dia",
    "emoji": "🌿",
    "cor": "#2e7d32",
    "cena": "floresta",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "A floresta, o quintal e o nosso corpo são cheios de descobertas. Será que tudo o que dizem sobre a natureza é verdade?",
    "desafios": [
      {
        "area": "natureza",
        "noticia": "Lavar as frutas antes de comer é um cuidado importante com a saúde.",
        "fake": false,
        "explica": "VERDADEIRA! A água limpa tira sujeiras e micróbios da superfície."
      },
      {
        "area": "natureza",
        "noticia": "As árvores produzem o oxigênio que precisamos para respirar.",
        "fake": false,
        "explica": "VERDADEIRA! As folhas, com a luz do Sol, produzem oxigênio na fotossíntese."
      },
      {
        "area": "humanas",
        "noticia": "Cuidar dos rios e das matas ajuda a proteger os animais e as pessoas da Amazônia.",
        "fake": false,
        "explica": "VERDADEIRA! A floresta em pé protege a água, o clima e a vida."
      },
      {
        "area": "matematica",
        "noticia": "Contei 5 pássaros e depois mais 3: ao todo são 8 pássaros.",
        "fake": false,
        "explica": "VERDADEIRA! 5 + 3 = 8."
      }
    ]
  },
  {
    "id": "f1-lugares",
    "nivel": "fund1",
    "dificuldade": {
      "inimigos": 2,
      "buracos": 1
    },
    "nome": "O lugar onde eu vivo",
    "periodo": "Minha rua, meu estado",
    "emoji": "🏡",
    "cor": "#e8a33d",
    "cena": "escola",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Rio Branco, os rios, as feiras e as festas contam a história do Acre. Vamos conferir o que é verdade sobre o nosso lugar!",
    "desafios": [
      {
        "area": "humanas",
        "noticia": "O Acre fica na região Norte do Brasil, na Amazônia.",
        "fake": false,
        "explica": "VERDADEIRA! O Acre é um estado da região Norte, dentro da floresta amazônica."
      },
      {
        "area": "humanas",
        "noticia": "Rio Branco é a capital do estado do Acre.",
        "fake": false,
        "explica": "VERDADEIRA! Rio Branco é a capital acreana."
      },
      {
        "area": "linguagens",
        "noticia": "As festas e brincadeiras populares fazem parte da cultura de um povo.",
        "fake": false,
        "explica": "VERDADEIRA! Elas guardam memórias e tradições das comunidades."
      },
      {
        "area": "matematica",
        "noticia": "Um mapa ajuda a localizar ruas, rios e lugares.",
        "fake": false,
        "explica": "VERDADEIRA! O mapa é uma representação do lugar vista de cima."
      }
    ]
  },
  {
    "id": "f1-numeros",
    "nivel": "fund1",
    "dificuldade": {
      "inimigos": 2,
      "buracos": 2
    },
    "nome": "Contar, medir e comparar",
    "periodo": "Matemática divertida",
    "emoji": "🔢",
    "cor": "#5c8d89",
    "cena": "atuais",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Tem boato no mercado e na feira! Use números para descobrir quem está certo.",
    "desafios": [
      {
        "area": "matematica",
        "noticia": "Se uma dezena tem 10 unidades, duas dezenas têm 20 unidades.",
        "fake": false,
        "explica": "VERDADEIRA! 2 × 10 = 20."
      },
      {
        "area": "matematica",
        "noticia": "Um relógio que marca 14:00 no formato de 24 horas indica 2 horas da tarde.",
        "fake": false,
        "explica": "VERDADEIRA! 14 − 12 = 2 horas da tarde."
      },
      {
        "area": "linguagens",
        "noticia": "Quando dizemos “metade”, estamos falando de uma parte de duas iguais.",
        "fake": false,
        "explica": "VERDADEIRA! Metade é dividir em duas partes iguais."
      },
      {
        "area": "natureza",
        "noticia": "O termômetro ajuda a saber se a água está quente ou fria.",
        "fake": false,
        "explica": "VERDADEIRA! O termômetro mede a temperatura."
      }
    ]
  },
  {
    "id": "f1-agua",
    "nivel": "fund1",
    "dificuldade": {
      "inimigos": 3,
      "buracos": 2
    },
    "nome": "Água, floresta e cuidado",
    "periodo": "Meio ambiente",
    "emoji": "💧",
    "cor": "#3a8fd1",
    "cena": "floresta",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Nossos rios, a chuva e a floresta são tesouros. A Desinformação tenta fazer parecer que cuidar deles não é importante.",
    "desafios": [
      {
        "area": "natureza",
        "noticia": "Desperdiçar água limpa pode deixar o recurso mais escasso para todos.",
        "fake": false,
        "explica": "VERDADEIRA! A água doce é um bem precioso e precisa ser usada com cuidado."
      },
      {
        "area": "natureza",
        "noticia": "O lixo jogado nos rios pode deixar a água suja e machucar os animais.",
        "fake": false,
        "explica": "VERDADEIRA! O lixo polui a água e prejudica peixes, bichos e pessoas."
      },
      {
        "area": "humanas",
        "noticia": "As queimadas na floresta prejudicam o ar que respiramos.",
        "fake": false,
        "explica": "VERDADEIRA! A fumaça das queimadas faz mal à saúde e à natureza."
      },
      {
        "area": "matematica",
        "noticia": "Separar o lixo em reciclável e não reciclável ajuda a reduzir o desperdício.",
        "fake": false,
        "explica": "VERDADEIRA! A reciclagem reduz o lixo e protege o meio ambiente."
      }
    ]
  },
  {
    "id": "f1-internet",
    "nivel": "fund1",
    "dificuldade": {
      "inimigos": 3,
      "buracos": 2
    },
    "nome": "Cuidados na internet",
    "periodo": "Cidadania digital",
    "emoji": "📱",
    "cor": "#7c5cff",
    "cena": "atuais",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Mensagens chegam rapidinho no celular. Nem tudo o que aparece na tela é verdade — vamos aprender a checar antes de compartilhar!",
    "desafios": [
      {
        "area": "linguagens",
        "noticia": "Antes de compartilhar uma notícia, precisamos ver de onde ela veio.",
        "fake": false,
        "explica": "VERDADEIRA! Checar a fonte evita espalhar mentiras."
      },
      {
        "area": "linguagens",
        "noticia": "Tudo o que aparece na internet é verdade, só porque tem muitas curtidas.",
        "fake": true,
        "explica": "FALSA! Curtidas não provam que uma informação é verdadeira. É preciso checar a fonte."
      },
      {
        "area": "humanas",
        "noticia": "Na internet, também devemos respeitar as pessoas e não ofender ninguém.",
        "fake": false,
        "explica": "VERDADEIRA! O respeito vale também no mundo digital."
      },
      {
        "area": "natureza",
        "noticia": "Ficar muito tempo olhando para telas sem descansar pode cansar os olhos.",
        "fake": false,
        "explica": "VERDADEIRA! Fazer pausas e brincar lá fora faz bem."
      }
    ]
  },
  {
    "id": "f1-festa",
    "nivel": "fund1",
    "dificuldade": {
      "inimigos": 4,
      "buracos": 2
    },
    "nome": "Festa da verdade",
    "periodo": "Síntese — 1º ao 5º ano",
    "emoji": "🎉",
    "cor": "#e52521",
    "cena": "atuais",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Última rodada! Mostre que você aprendeu a investigar antes de acreditar.",
    "desafios": [
      {
        "area": "linguagens",
        "noticia": "Ler com atenção e perguntar “quem disse isso?” é um jeito de investigar.",
        "fake": false,
        "explica": "VERDADEIRA! Boas perguntas ajudam a descobrir a verdade."
      },
      {
        "area": "humanas",
        "noticia": "As pessoas podem ter opiniões diferentes, e é importante ouvir com respeito.",
        "fake": false,
        "explica": "VERDADEIRA! Dialogar com respeito ajuda a conviver."
      },
      {
        "area": "natureza",
        "noticia": "A ciência busca respostas observando, testando e comparando evidências.",
        "fake": false,
        "explica": "VERDADEIRA! A ciência usa observação e testes para entender o mundo."
      },
      {
        "area": "matematica",
        "noticia": "Se uma conta parece estranha, podemos conferir usando outro cálculo ou um desenho.",
        "fake": false,
        "explica": "VERDADEIRA! Conferir de outro jeito ajuda a encontrar erros."
      }
    ]
  }
];

const FASES_FUND2 = [
  {
    "id": "f2-origens",
    "nivel": "fund2",
    "dificuldade": {
      "inimigos": 3,
      "buracos": 1
    },
    "nome": "Povos e primeiras sociedades",
    "periodo": "Antiguidade",
    "emoji": "🏺",
    "cor": "#c9a000",
    "cena": "antiguidade",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Do Egito à Amazônia: povos antigos deixaram marcas. A Desinformação tenta apagar ou distorcer essas histórias.",
    "desafios": [
      {
        "area": "linguagens",
        "noticia": "A escrita egípcia feita com desenhos e símbolos é chamada de hieróglifos.",
        "fake": false,
        "explica": "VERDADEIRA! Os hieróglifos egípcios uniam imagens e sons."
      },
      {
        "area": "humanas",
        "noticia": "Os povos originários do Brasil já viviam aqui milhares de anos antes da chegada dos europeus.",
        "fake": false,
        "explica": "VERDADEIRA! Há registros de presença humana no Brasil há mais de 10 mil anos."
      },
      {
        "area": "natureza",
        "noticia": "Os rios foram importantes para o surgimento de cidades na Antiguidade, como no Egito.",
        "fake": false,
        "explica": "VERDADEIRA! As cheias do Nilo fertilizavam as terras e ajudavam a agricultura."
      },
      {
        "area": "matematica",
        "noticia": "Os egípcios usavam frações e geometria para medir terras e construir.",
        "fake": false,
        "explica": "VERDADEIRA! Eles desenvolveram técnicas de cálculo e medição."
      }
    ]
  },
  {
    "id": "f2-brasil",
    "nivel": "fund2",
    "dificuldade": {
      "inimigos": 4,
      "buracos": 2
    },
    "nome": "Brasil: colônia e resistências",
    "periodo": "1500 – 1822",
    "emoji": "⛵",
    "cor": "#e07a5f",
    "cena": "renascimento",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "O Brasil foi construído por muitos povos e por muitas lutas. Há quem queira contar essa história pela metade.",
    "desafios": [
      {
        "area": "humanas",
        "noticia": "O Brasil foi colonizado por Portugal a partir de 1500.",
        "fake": false,
        "explica": "VERDADEIRA! Os portugueses chegaram em 1500 e impuseram a colonização."
      },
      {
        "area": "humanas",
        "noticia": "Os quilombos foram comunidades formadas por pessoas escravizadas que resistiam à escravidão.",
        "fake": false,
        "explica": "VERDADEIRA! O Quilombo dos Palmares foi um dos maiores exemplos de resistência."
      },
      {
        "area": "linguagens",
        "noticia": "A carta de Pero Vaz de Caminha é um documento histórico sobre a chegada dos portugueses ao Brasil.",
        "fake": false,
        "explica": "VERDADEIRA! Ela foi escrita em 1500 narrando a chegada ao Brasil."
      },
      {
        "area": "natureza",
        "noticia": "A exploração do pau-brasil e de outras riquezas naturais marcou o período colonial.",
        "fake": false,
        "explica": "VERDADEIRA! O pau-brasil foi amplamente extraído e quase desapareceu."
      }
    ]
  },
  {
    "id": "f2-ciencia",
    "nivel": "fund2",
    "dificuldade": {
      "inimigos": 4,
      "buracos": 2
    },
    "nome": "Ciência e revoluções",
    "periodo": "Séculos XVI – XVIII",
    "emoji": "🔬",
    "cor": "#3a8fd1",
    "cena": "iluminismo",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Da imprensa às descobertas científicas, o mundo mudou. Vamos separar o que é ciência do que é boato.",
    "desafios": [
      {
        "area": "humanas",
        "noticia": "A imprensa de Gutenberg ajudou a espalhar ideias e livros pela Europa.",
        "fake": false,
        "explica": "VERDADEIRA! A prensa de tipos móveis barateou a produção de livros."
      },
      {
        "area": "natureza",
        "noticia": "As vacinas ajudam o corpo a se defender de doenças.",
        "fake": false,
        "explica": "VERDADEIRA! Elas treinam o sistema imunológico para reconhecer os agentes causadores."
      },
      {
        "area": "matematica",
        "noticia": "No século XVII, Newton e Leibniz desenvolveram o cálculo.",
        "fake": false,
        "explica": "VERDADEIRA! O cálculo é uma ferramenta matemática fundamental."
      },
      {
        "area": "linguagens",
        "noticia": "O Iluminismo defendia a razão, a liberdade e a crítica ao poder absoluto.",
        "fake": false,
        "explica": "VERDADEIRA! Os iluministas questionavam privilégios e defendiam direitos."
      }
    ]
  },
  {
    "id": "f2-sec20",
    "nivel": "fund2",
    "dificuldade": {
      "inimigos": 5,
      "buracos": 2
    },
    "nome": "Século XX e direitos",
    "periodo": "1900 – 2000",
    "emoji": "🕊️",
    "cor": "#7c5cff",
    "cena": "seculo20",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Guerras, direitos e conquistas marcaram o século passado. A Desinformação adora confundir datas e fatos.",
    "desafios": [
      {
        "area": "humanas",
        "noticia": "A Declaração Universal dos Direitos Humanos foi proclamada pela ONU em 1948.",
        "fake": false,
        "explica": "VERDADEIRA! Ela nasceu após a Segunda Guerra Mundial."
      },
      {
        "area": "humanas",
        "noticia": "O regime militar no Brasil durou de 1964 a 1985.",
        "fake": false,
        "explica": "VERDADEIRA! Foram 21 anos de ditadura militar."
      },
      {
        "area": "linguagens",
        "noticia": "A Semana de Arte Moderna, em 1922, valorizou elementos da cultura brasileira.",
        "fake": false,
        "explica": "VERDADEIRA! O movimento rompeu com padrões acadêmicos."
      },
      {
        "area": "natureza",
        "noticia": "A penicilina, descoberta por Fleming, foi um marco da medicina no século XX.",
        "fake": false,
        "explica": "VERDADEIRA! O antibiótico salvou milhões de vidas."
      }
    ]
  },
  {
    "id": "f2-brasil-hoje",
    "nivel": "fund2",
    "dificuldade": {
      "inimigos": 5,
      "buracos": 2
    },
    "nome": "Brasil hoje e Amazônia",
    "periodo": "Democracia e território",
    "emoji": "🌳",
    "cor": "#2e7d32",
    "cena": "floresta",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Democracia, Amazônia e direitos: assuntos que aparecem todos os dias nas notícias. Vamos checar!",
    "desafios": [
      {
        "area": "humanas",
        "noticia": "A Constituição de 1988 é conhecida como Constituição Cidadã.",
        "fake": false,
        "explica": "VERDADEIRA! Ela ampliou direitos sociais e políticos."
      },
      {
        "area": "natureza",
        "noticia": "A floresta amazônica ajuda a regular o clima e o ciclo da água.",
        "fake": false,
        "explica": "VERDADEIRA! A vegetação influencia as chuvas e o equilíbrio climático."
      },
      {
        "area": "humanas",
        "noticia": "Os povos indígenas e as comunidades ribeirinhas têm direito à terra e à cultura.",
        "fake": false,
        "explica": "VERDADEIRA! A Constituição garante esses direitos."
      },
      {
        "area": "matematica",
        "noticia": "Gráficos podem ser manipulados com escalas diferentes para enganar quem lê.",
        "fake": false,
        "explica": "VERDADEIRA! Olhar eixo, escala e fonte evita cair em distorções."
      }
    ]
  },
  {
    "id": "f2-cultura-digital",
    "nivel": "fund2",
    "dificuldade": {
      "inimigos": 6,
      "buracos": 3
    },
    "nome": "Cultura digital e redes",
    "periodo": "Internet e cidadania",
    "emoji": "💻",
    "cor": "#e52521",
    "cena": "atuais",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Memes, vídeos e mensagens voam em segundos. Como saber o que é confiável?",
    "desafios": [
      {
        "area": "linguagens",
        "noticia": "Um vídeo editado pode fazer uma fala parecer diferente do que foi dito.",
        "fake": false,
        "explica": "VERDADEIRA! Cortes e edições podem mudar o sentido."
      },
      {
        "area": "humanas",
        "noticia": "A LGPD (Lei Geral de Proteção de Dados) protege nossos dados pessoais.",
        "fake": false,
        "explica": "VERDADEIRA! Ela regula como dados são coletados e usados no Brasil."
      },
      {
        "area": "natureza",
        "noticia": "O uso excessivo de telas pode prejudicar o sono e a atenção.",
        "fake": false,
        "explica": "VERDADEIRA! A luz das telas à noite atrapalha o sono."
      },
      {
        "area": "matematica",
        "noticia": "Um gráfico com dados incompletos pode levar a conclusões erradas.",
        "fake": false,
        "explica": "VERDADEIRA! Sem todos os dados, a leitura fica distorcida."
      }
    ]
  },
  {
    "id": "f2-fontes",
    "nivel": "fund2",
    "dificuldade": {
      "inimigos": 6,
      "buracos": 3
    },
    "nome": "Investigadores das fontes",
    "periodo": "Método de checagem",
    "emoji": "🕵️",
    "cor": "#c9a000",
    "cena": "atuais",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "Um bom investigador não olha só o título. Ele busca a fonte, a data e as evidências.",
    "desafios": [
      {
        "area": "linguagens",
        "noticia": "Manchetes alarmistas costumam usar letras grandes para chamar atenção, mesmo sem provas.",
        "fake": false,
        "explica": "VERDADEIRA! Apelo emocional não substitui evidência."
      },
      {
        "area": "humanas",
        "noticia": "Uma foto antiga pode ser usada para ilustrar um fato atual e enganar as pessoas.",
        "fake": false,
        "explica": "VERDADEIRA! Isso é desinformação por contexto errado."
      },
      {
        "area": "natureza",
        "noticia": "Para confirmar um resultado científico, é importante ver se outros estudos chegaram a conclusões parecidas.",
        "fake": false,
        "explica": "VERDADEIRA! A ciência se fortalece com repetição e revisão."
      },
      {
        "area": "matematica",
        "noticia": "Porcentagens devem sempre ser lidas junto com o total a que se referem.",
        "fake": false,
        "explica": "VERDADEIRA! 10% de 50 é diferente de 10% de 1000."
      }
    ]
  },
  {
    "id": "f2-fortaleza",
    "nivel": "fund2",
    "dificuldade": {
      "inimigos": 7,
      "buracos": 3
    },
    "nome": "Fortaleza da Desinformação II",
    "periodo": "Síntese — 6º ao 9º ano",
    "emoji": "🏰",
    "cor": "#3a3552",
    "cena": "atuais",
    "opcoes": [
      "verdadeira",
      "falsa"
    ],
    "intro": "A última sala da fortaleza guarda boatos de vários tipos. Use tudo o que aprendeu para desmontá-los.",
    "desafios": [
      {
        "area": "linguagens",
        "noticia": "Se uma notícia não informa quem escreveu nem onde foi publicada, desconfie.",
        "fake": false,
        "explica": "VERDADEIRA! Fonte e autoria são pistas essenciais."
      },
      {
        "area": "humanas",
        "noticia": "Correntes no WhatsApp são fontes confiáveis, porque vieram de amigos.",
        "fake": true,
        "explica": "FALSA! Amizade não garante veracidade; sempre confira em fontes confiáveis."
      },
      {
        "area": "natureza",
        "noticia": "Dizer “a ciência comprovou” sem indicar o estudo não é prova suficiente.",
        "fake": false,
        "explica": "VERDADEIRA! É preciso citar a pesquisa e quem a fez."
      },
      {
        "area": "matematica",
        "noticia": "Um número fora de contexto pode parecer maior do que realmente é.",
        "fake": false,
        "explica": "VERDADEIRA! Compare com o total e com outros dados antes de concluir."
      }
    ]
  }
];

const NIVEIS_EXPLORAR = [
  { id: "fund1", nome: "Ensino Fundamental I", curto: "Fund. I", emoji: "🧸", desc: "1º ao 5º ano — investigar o mundo com curiosidade e respeito." },
  { id: "fund2", nome: "Ensino Fundamental II", curto: "Fund. II", emoji: "🔎", desc: "6º ao 9º ano — checar fontes, comparar evidências e desmontar boatos." },
  { id: "medio", nome: "Ensino Médio", curto: "Ensino Médio", emoji: "🎓", desc: "Da Pré-História aos dias atuais — a trilha completa contra a Desinformação." },
];

const FASES_POR_NIVEL = {
  fund1: FASES_FUND1,
  fund2: FASES_FUND2,
  medio: FASES_MEDIO,
};

let FASES = FASES_MEDIO;
function definirNivelExplorar(nivel) {
  FASES = FASES_POR_NIVEL[nivel] || FASES_MEDIO;
  return FASES;
}

if (typeof module !== "undefined") {
  module.exports = { FASES, FASES_POR_NIVEL, FASES_MEDIO, FASES_FUND1, FASES_FUND2, NIVEIS_EXPLORAR, definirNivelExplorar, AVATARES, CENAS, CLASSIFICACOES, opcoesDaFase, corretaDoCaso, pistasDoCaso, justificativaDoCaso };
}
