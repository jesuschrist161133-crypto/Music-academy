import type { Instrument, TheoryModule } from "./types.ts";

export const THEORY_DATA: TheoryModule[] = [
  {
    slug: "music-notation-staff",
    title: "Notação Musical e Leitura em Pentagrama",
    level: "BEGINNER",
    sortOrder: 1,
    summary: "Compreenda o pentagrama de cinco linhas, as claves de Sol, Fá e Dó, e o posicionamento das alturas.",
    explanation:
      "A notação ocidental organiza a altura no eixo vertical de cinco linhas e quatro espaços enquanto o eixo horizontal representa o tempo. As claves fixam uma altura de referência: Sol 4 na segunda linha (Clave de Sol), Fá 3 na quarta linha (Clave de Fá) e Dó 4 central nas claves de Dó.",
    isPremium: false,
    musicalExample: {
      label: "Pentacorde Ascendente de Dó Maior (C4 – G4)",
      notes: ["C4", "D4", "E4", "F4", "G4"],
      tempoBpm: 96,
      description: "Ouça como o movimento ascendente grau por grau na pauta corresponde ao aumento gradual de frequência sonora.",
    },
    practiceExercise: {
      prompt: "Na notação padrão em pentagrama ocidental, o que representa o eixo vertical das notas?",
      options: [
        "Intensidade dinâmica",
        "Altura relativa das notas",
        "Timbre instrumental",
        "Velocidade do andamento",
      ],
      answerIndex: 1,
      rationale: "A posição vertical indica a altura (grave ou agudo), enquanto o eixo horizontal representa o decorrer do tempo.",
    },
  },
  {
    slug: "rhythm-and-meter",
    title: "Ritmo, Figuras Musicais e Compasso",
    level: "BEGINNER",
    sortOrder: 2,
    summary: "Subdivisões binárias e ternárias, compassos simples (2/4, 3/4, 4/4) e compostos (6/8, 9/8).",
    explanation:
      "As figuras de duração dividem o tempo em proporções exatas (semibreve, mínima, semínima, colcheia, semicolcheia). Nos compassos simples a unidade de tempo subdivide-se em duas partes; nos compassos compostos (como 6/8), subdivide-se em três colcheias por pulso.",
    isPremium: false,
    musicalExample: {
      label: "Pulso Ternário em 3/4 (Minueto)",
      notes: ["G4", "B4", "D5", "G4", "B4", "D5"],
      tempoBpm: 108,
      description: "Acentuação no primeiro tempo seguida de dois tempos leves em compasso ternário.",
    },
    practiceExercise: {
      prompt: "Qual fórmula de compasso possui dois pulsos principais subdivididos em grupos de três colcheias cada?",
      options: ["2/4", "3/4", "4/4", "6/8"],
      answerIndex: 3,
      rationale: "Em 6/8 há dois tempos de semínima pontuada, cada qual subdividido em três colcheias.",
    },
  },
  {
    slug: "pitch-scales",
    title: "Alturas, Semitons e Escalas Maiores",
    level: "BEGINNER",
    sortOrder: 3,
    summary: "Estrutura de tons e semitons (T–T–S–T–T–T–S) da escala diatônica maior.",
    explanation:
      "Entre cada grau vizinho da escala maior há um padrão assimétrico fixo de dois tetracordes idênticos (Tom–Tom–Semitom) separados por um tom inteiro, criando atração gravitacional do 7º grau (sensível) para a tônica.",
    isPremium: false,
    musicalExample: {
      label: "Escala de Dó Maior Completa (Dó 4 – Dó 5)",
      notes: ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"],
      tempoBpm: 112,
      description: "Semitons naturais ocorrem entre Mi–Fá e Si–Dó.",
    },
    practiceExercise: {
      prompt: "Entre quais graus da escala maior natural ocorrem os semitons?",
      options: ["1º–2º e 5º–6º", "3º–4º e 7º–8º", "2º–3º e 6º–7º", "4º–5º e 7º–8º"],
      answerIndex: 1,
      rationale: "Na escala maior, os semitons diatônicos localizam-se entre o 3º e 4º graus e entre a sensível (7º) e a tônica (8º).",
    },
  },
  {
    slug: "key-signatures",
    title: "Armaduras de Clave e Ciclo das Quintas",
    level: "BEGINNER",
    sortOrder: 4,
    summary: "Ordem de sustenidos e bemóis e tonalidades relativas maiores e menores.",
    explanation:
      "O ciclo das quintas ordena todas as doze tonalidades por quintas justas ascendentes (adicionando Fá–Dó–Sol–Ré–Lá–Mi–Si em sustenidos) ou quintas descendentes (Si–Mi–Lá–Ré–Sol–Dó–Fá em bemóis). Toda tonalidade maior compartilha sua armadura com uma relativa menor uma terça menor abaixo.",
    isPremium: false,
    musicalExample: {
      label: "Arpejo de Sol Maior (1 sustenido: Fá#)",
      notes: ["G4", "B4", "D5", "F#5", "G5"],
      tempoBpm: 96,
      description: "A presença do Fá# define a sensível de Sol maior.",
    },
    practiceExercise: {
      prompt: "Qual é a tonalidade relativa menor de Dó Maior?",
      options: ["Mi menor", "Ré menor", "Lá menor", "Sol menor"],
      answerIndex: 2,
      rationale: "Uma terça menor abaixo de Dó encontra-se Lá menor, também sem acidentes fixos na armadura.",
    },
  },
  {
    slug: "intervals",
    title: "Intervalos Melódicos e Harmônicos",
    level: "BEGINNER",
    sortOrder: 5,
    summary: "Classificação quantitativa e qualitativa (Justo, Maior, Menor, Aumentado e Diminuto).",
    explanation:
      "Um intervalo mede a distância entre duas alturas tanto numericamente (graus diatônicos) quanto qualitativamente (semitons). Uníssonos, quartas, quintas e oitavas são justos; segundas, terças, sextas e sétimas são maiores ou menores.",
    isPremium: false,
    musicalExample: {
      label: "Salto de Quinta Justa (Dó 4 – Sol 4)",
      notes: ["C4", "G4", "C4", "E4", "G4"],
      tempoBpm: 88,
      description: "Comparação entre a consonância aberta de quinta justa e a terça maior da tríade.",
    },
    practiceExercise: {
      prompt: "Quantos semitons formam uma Quinta Justa?",
      options: ["5", "6", "7", "8"],
      answerIndex: 2,
      rationale: "Sete semitons separam a fundamental de sua quinta justa (ex.: Dó a Sol).",
    },
  },
  {
    slug: "chords-triads",
    title: "Acordes, Tríades e Inversões",
    level: "BEGINNER",
    sortOrder: 6,
    summary: "Construção de tríades Maiores, Menores, Diminutas e Aumentadas e cifra analítica (6 e 6/4).",
    explanation:
      "Empilhando terças sobre uma fundamental formam-se quatro qualidades básicas de tríade. Colocar a terça no baixo gera a primeira inversão (cifrada como 6); colocar a quinta no baixo gera a segunda inversão (6/4).",
    isPremium: false,
    musicalExample: {
      label: "Comparação: Tríade Maior vs. Tríade Menor",
      notes: ["C4", "E4", "G4", "C4", "Eb4", "G4"],
      tempoBpm: 84,
      description: "A redução da terça em um semitom (Mi para Mi♭) transforma imediatamente o caráter luminoso em menor.",
    },
    practiceExercise: {
      prompt: "Qual nota ocupa o baixo em uma tríade em primeira inversão?",
      options: ["A fundamental", "A terça do acorde", "A quinta do acorde", "A sétima do acorde"],
      answerIndex: 1,
      rationale: "Na primeira inversão, a terça da tríade encontra-se na voz mais grave.",
    },
  },
  {
    slug: "minor-scales-modes",
    title: "Escalas Menores (Natural, Harmônica, Melódica) e Modos",
    level: "INTERMEDIATE",
    sortOrder: 7,
    summary: "As três variantes do modo menor e os sete modos diatônicos gregos/eclesiásticos.",
    explanation:
      "A escala menor harmônica eleva o 7º grau para criar uma sensível rumo à tônica, gerando uma segunda aumentada entre o 6º e 7º graus. A menor melódica ascendente eleva também o 6º grau para suavizar a linha melódica.",
    isPremium: false,
    musicalExample: {
      label: "Lá Menor Harmônica (com Sol#)",
      notes: ["A3", "B3", "C4", "D4", "E4", "F4", "G#4", "A4"],
      tempoBpm: 108,
      description: "Note a tensão característica do salto de segunda aumentada Fá–Sol#.",
    },
    practiceExercise: {
      prompt: "Qual alteração distingue a escala menor harmônica da escala menor natural?",
      options: ["6º grau abaixado", "7º grau elevado em um semitom", "3º grau elevado", "5º grau diminuto"],
      answerIndex: 1,
      rationale: "Elevar o 7º grau cria a sensível necessária para formar o acorde de dominante maior (V).",
    },
  },
  {
    slug: "functional-harmony",
    title: "Harmonia Funcional e Funções Tonais",
    level: "INTERMEDIATE",
    sortOrder: 8,
    summary: "Tônica (T), Subdominante (S) e Dominante (D) como motor de tensão e repouso.",
    explanation:
      "Na harmonia tonal funcional (Rameau e Riemann), os acordes agrupam-se em três funções: repouso (I, vi), afastamento/preparação (IV, ii) e tensão direcional máxima (V, vii°).",
    isPremium: false,
    musicalExample: {
      label: "Ciclo Funcional Clássico I – IV – V – I",
      notes: ["C4", "F4", "D4", "G4", "B4", "C5"],
      tempoBpm: 88,
      description: "Percurso completo de partida, tensão dominante e resolução.",
    },
    practiceExercise: {
      prompt: "Qual função harmônica é representada pelo acorde de V grau com sétima (V7)?",
      options: ["Função Tônica", "Função Subdominante", "Função Dominante", "Função Modal"],
      answerIndex: 2,
      rationale: "O acorde de V7 concentra o trítono entre a sensível e a sétima, exigindo resolução para a Tônica.",
    },
  },
  {
    slug: "cadences",
    title: "Cadências Musicais e Pontuação Frasal",
    level: "INTERMEDIATE",
    sortOrder: 9,
    summary: "Cadência Autêntica (V–I), Plagal (IV–I), Semicadência (–V) e Deceptiva (V–vi).",
    explanation:
      "Cadências atuam como vírgulas e pontos finais no discurso sonoro, articulando frases e períodos em perguntas abertas (semicadências) e respostas conclusivas (cadências autênticas perfeitas).",
    isPremium: false,
    musicalExample: {
      label: "Cadência Deceptiva (Sol – Lá menor)",
      notes: ["G4", "B4", "D5", "F5", "E5", "C5", "A4"],
      tempoBpm: 84,
      description: "Em vez da resolução esperada para Dó, a harmonia desvia para o VI grau (Lá menor).",
    },
    practiceExercise: {
      prompt: "Qual sequência caracteriza a Cadência Plagal (conhecida como cadência 'Amém')?",
      options: ["V – I", "IV – I", "V – vi", "ii – V"],
      answerIndex: 1,
      rationale: "A Cadência Plagal resolve da Subdominante (IV) diretamente para a Tônica (I).",
    },
  },
  {
    slug: "voice-leading",
    title: "Condução de Vozes e Escrita Coral a Quatro Partes",
    level: "INTERMEDIATE",
    sortOrder: 10,
    summary: "Movimento contrário e oblíquo, resolução de sensíveis e prevenção de quintas e oitavas paralelas.",
    explanation:
      "A escrita SATB clássica equilibra independência melódica de cada voz com plenitude harmônica, evitando movimentações paralelas de quintas e oitavas justas que comprometem a independência polifônica.",
    isPremium: true,
    musicalExample: {
      label: "Movimento Contrário em Vozes Extremas",
      notes: ["C4", "G4", "B3", "A4", "C4", "G4"],
      tempoBpm: 76,
      description: "Enquanto o baixo desce, a voz superior equilibra o contorno por movimento contrário.",
    },
    practiceExercise: {
      prompt: "Por que se evitam quintas e oitavas justas paralelas na escrita contrapontística tradicional?",
      options: [
        "Porque são impossíveis de afinar no piano",
        "Porque fundem duas vozes acusticamente, anulando sua independência polifônica",
        "Porque pertencem apenas ao Impressionismo",
        "Porque exigem pedal de sustentação",
      ],
      answerIndex: 1,
      rationale: "Quintessências acústicas idênticas movendo-se juntas fundem-se no ouvido e quebram a autonomia das linhas.",
    },
  },
  {
    slug: "counterpoint",
    title: "Contraponto Imitativo e Técnica de Fuga",
    level: "INTERMEDIATE",
    sortOrder: 11,
    summary: "Sujeito, resposta tonal e real, contrassujeito, episódios, inversão, aumentação e stretto.",
    explanation:
      "Codificado por Johann Joseph Fux e elevado ao auge por J.S. Bach, o contraponto combina linhas melódicas autônomas sujeitas a regras precisas de consonância e tratamento de dissonâncias preparadas (retardos).",
    isPremium: true,
    musicalExample: {
      label: "Sujeito em Imitação Canônica",
      notes: ["D4", "A4", "F4", "D4", "C#4", "D4", "E4", "F4"],
      tempoBpm: 92,
      description: "Motivo fugal clássico em Ré menor com salto de quinta seguido de semitom sensível.",
    },
    practiceExercise: {
      prompt: "Como se denomina a sobreposição de entradas do sujeito antes que a voz anterior termine de apresentá-lo?",
      options: ["Baixo de Alberti", "Stretto", "Cadenza", "Ostinato"],
      answerIndex: 1,
      rationale: "O stretto intensifica o clímax final de uma fuga sobrepondo rapidamente o sujeito entre as vozes.",
    },
  },
  {
    slug: "modulation-chromatic",
    title: "Modulação Tonal e Harmonia Cromática",
    level: "INTERMEDIATE",
    sortOrder: 12,
    summary: "Acordes pivotais, dominantes secundárias, sexta napolitana e sextas aumentadas.",
    explanation:
      "A modulação desloca o centro gravitacional tonal através de acordes comuns (pivotais), alterações cromáticas ou acordes de sexta aumentada (Italiana, Francesa e Alemã) que convergem para a dominante da nova região.",
    isPremium: true,
    musicalExample: {
      label: "Dominante Secundária (V7/V para Sol)",
      notes: ["C4", "E4", "D4", "F#4", "A4", "G4"],
      tempoBpm: 88,
      description: "A introdução do Fá# cria tensão de dominante apontando para Sol Maior.",
    },
    practiceExercise: {
      prompt: "Qual é a função do acorde de Sexta Napolitana (bII6) na harmonia clássica?",
      options: [
        "Substituir a tônica no início da peça",
        "Atuar como predominante expressiva preparando a dominante V",
        "Concluir uma cadência plagal",
        "Eliminar todas as sensíveis",
      ],
      answerIndex: 1,
      rationale: "O acorde de bII6 funciona como forte preparação predominante antes da dominante cadencial.",
    },
  },
  {
    slug: "musical-forms",
    title: "Formas Musicais: Binária, Ternária, Rondó e Sonata",
    level: "INTERMEDIATE",
    sortOrder: 13,
    summary: "Arquitetura em grande escala do repertório instrumental barroco, clássico e romântico.",
    explanation:
      "A forma resulta da interação entre memória temática e contraste tonal. A forma sonata-allegro organiza o drama instrumental em Exposição (I–V), Desenvolvimento (instabilidade modulatória) e Recapitulação (resolução unificada em I).",
    isPremium: false,
    musicalExample: {
      label: "Tema Contrastante em Forma Ternária (ABA)",
      notes: ["G4", "B4", "D5", "G4", "Eb4", "G4", "Bb4", "G4"],
      tempoBpm: 94,
      description: "Contraste modal imediato entre a seção A (Sol Maior) e a seção central (Sol Menor).",
    },
    practiceExercise: {
      prompt: "Na Exposição de uma forma sonata em tonalidade maior, para qual tonalidade normalmente modula o Segundo Tema?",
      options: ["Subdominante (IV)", "Dominante (V)", "Napolitana (bII)", "Trítono (#IV)"],
      answerIndex: 1,
      rationale: "A polaridade clássica em tonalidades maiores estabelece o conflito entre Tônica (I) e Dominante (V).",
    },
  },
  {
    slug: "orchestration",
    title: "Orquestração e Equilíbrio de Naipes",
    level: "ADVANCED",
    sortOrder: 14,
    summary: "Registros idiomáticos de cordas, madeiras, metais e percussão; misturas de timbre e partituras transpostas.",
    explanation:
      "Orquestrar vai além de distribuir acordes: exige compreender o timbre específico de cada faixa de registro (ex.: o registro grave chalumeau do clarinete ou a projeção dos trombones), a leitura em claves e a transposição de instrumentos como trompa em Fá e clarinete em Si♭.",
    isPremium: true,
    musicalExample: {
      label: "Série Harmônica Aberta de Trompa e Cordas",
      notes: ["C3", "G3", "C4", "E4", "G4", "C5"],
      tempoBpm: 80,
      description: "Espaçamento acústico inspirado na série harmônica natural garante transparência orquestral.",
    },
    practiceExercise: {
      prompt: "Se um clarinete em Si bemol lê um Dó escrito na partitura, qual nota real soa acusticamente?",
      options: ["Ré", "Si bemol", "Lá", "Mi bemol"],
      answerIndex: 1,
      rationale: "Todo instrumento transpositor em Si♭ soa um tom inteiro (segunda maior) abaixo da nota escrita.",
    },
  },
  {
    slug: "composition",
    title: "Técnicas de Composição e Desenvolvimento Motívico",
    level: "ADVANCED",
    sortOrder: 15,
    summary: "Desenvolvimento de células germinais, inversão, retrogradação, fragmentação e continuidade frasal.",
    explanation:
      "De Beethoven a Brahms e Bartók, grandes arquiteturas musicais crescem a partir de células motívicas minúsculas transformadas por fragmentação rítmica, liquidação, inversão intervalar e mudança de métrica.",
    isPremium: true,
    musicalExample: {
      label: "Célula Motívica e Inversão Espelhada",
      notes: ["C4", "E4", "G4", "G4", "E4", "C4"],
      tempoBpm: 100,
      description: "Espelhamento ascendente-descendente preservando o perfil rítmico original.",
    },
    practiceExercise: {
      prompt: "O que significa aplicar 'inversão melódica' a um motivo musical?",
      options: [
        "Tocar a linha de trás para frente no tempo",
        "Espelhar a direção de cada intervalo (o que subia desce na mesma proporção)",
        "Repetir o motivo uma oitava acima",
        "Aumentar o andamento ao dobro",
      ],
      answerIndex: 1,
      rationale: "Na inversão intervalar, intervalos ascendentes tornam-se descendentes mantendo sua distância (enquanto de trás para frente é retrogradação).",
    },
  },
  {
    slug: "score-analysis",
    title: "Análise de Partituras e Redução Orquestral",
    level: "ADVANCED",
    sortOrder: 16,
    summary: "Leitura de grande grade sinfônica, extração estrutural ao piano e segmentação fraseológica.",
    explanation:
      "Analisar uma grade sinfônica requer identificar imediatamente os instrumentos transpositores, condensar as vozes dobradas para sua função harmônica essencial (redução) e mapear os grandes pontos de articulação cadencial.",
    isPremium: true,
    musicalExample: {
      label: "Esqueleto Harmônico Reduzido (Baixo e Soprano)",
      notes: ["C3", "E5", "F3", "D5", "G3", "B4", "C3", "C5"],
      tempoBpm: 78,
      description: "Reduzir a grade às vozes extremas revela a condução contrapontística fundamental da orquestra.",
    },
    practiceExercise: {
      prompt: "Na leitura de uma grade orquestral moderna, qual naipe aparece normalmente no topo da página?",
      options: ["Cordas", "Metais", "Madeiras", "Percussão"],
      answerIndex: 2,
      rationale: "A convenção orquestral dispõe, de cima para baixo: Madeiras, Metais, Percussão/Teclados e Cordas na base.",
    },
  },
  {
    slug: "acoustic-physics",
    title: "Acústica Musical, Série Harmônica e Temperamentos",
    level: "ADVANCED",
    sortOrder: 17,
    summary: "Parciais acústicos naturais, coma pitagórica, temperamento mesotônico e igual.",
    explanation:
      "Cada nota acústica vibrante gera uma família de parciais harmônicos múltiplos inteiros da fundamental. O conflito matemático entre oitavas puras (2:1) e quintas justas puras (3:2) levou à adoção do temperamento igual dividindo a oitava em doze semitons idênticos.",
    isPremium: true,
    musicalExample: {
      label: "Primeiros Seis Harmônicos sobre Dó 2",
      notes: ["C2", "C3", "G3", "C4", "E4", "G4"],
      tempoBpm: 88,
      description: "Sequência natural de parciais que fundamenta acusticamente a tríade maior.",
    },
    practiceExercise: {
      prompt: "Qual razão matemática de frequências define acusticamente uma oitava justa?",
      options: ["3:2", "4:3", "2:1", "5:4"],
      answerIndex: 2,
      rationale: "Dobrar a frequência fundamental (razão 2:1) produz exatamente uma oitava acima.",
    },
  },
  {
    slug: "twentieth-century-harmony",
    title: "Harmonia do Século XX: Modalismo, Tons Inteiros e Serialismo",
    level: "ADVANCED",
    sortOrder: 18,
    summary: "Escalas simétricas, quartas empilhadas, politonalidade e matrizes dodecafônicas.",
    explanation:
      "A ruptura com o eixo tônica-dominante abriu caminho às escalas simétricas de Debussy e Messiaen, aos acordes quartais de Bartók e Hindemith, e à série de doze sons de Schoenberg (Original, Retrógrada, Inversa e Retrógrada da Inversa).",
    isPremium: true,
    musicalExample: {
      label: "Escala de Tons Inteiros sobre Dó",
      notes: ["C4", "D4", "E4", "F#4", "G#4", "A#4", "C5"],
      tempoBpm: 96,
      description: "Seis tons inteiros simétricos diluem qualquer sensação de tônica tradicional.",
    },
    practiceExercise: {
      prompt: "Quantos sons distintos compõem uma série dodecafônica completa antes de qualquer repetição?",
      options: ["7", "8", "10", "12"],
      answerIndex: 3,
      rationale: "O sistema dodecafônico ordena todas as doze classes de altura da escala cromática antes de repeti-las.",
    },
  },
];

export const INSTRUMENTS_DATA: Instrument[] = [
  {
    slug: "piano",
    name: "Piano",
    family: "Teclados",
    history:
      "Inventado por volta de 1700 em Florença por Bartolomeo Cristofori como 'gravicembalo col piano e forte', o piano superou os limites dinâmicos fixos do cravo ao empregar martelos revestidos com escape imediato.",
    originEvolution:
      "Do delicado fortepiano de cinco oitavas de Mozart ao piano de cauda moderno com armação de ferro fundido, encordoamento cruzado e mecanismo de duplo escape de Érard.",
    construction:
      "Tampo harmônico de abeto, armação interna de ferro capaz de suportar até vinte toneladas de tensão das cordas e 88 teclas com três pedais funcionais.",
    soundProduction:
      "O abaixamento da tecla lança um martelo revestido de feltro contra uma a três cordas afinadas, permitindo controle contínuo da intensidade pela velocidade do ataque.",
    techniques: ["Legato por peso natural do braço", "Pedal sincopado", "Meia-pedalização", "Una corda", "Oitavas e arpejos polifônicos"],
    musicalTraits: "Ampla extensão de mais de sete oitavas unindo clareza polifônica e projeção orquestral.",
    associatedComposers: ["J.S. Bach", "W.A. Mozart", "L. van Beethoven", "Frédéric Chopin", "Franz Liszt", "Claude Debussy", "Sergei Rachmaninoff"],
    recommendedRep: ["Bach: Prelúdios e Fugas (Cravo Bem Temperado)", "Beethoven: Sonatas para Piano", "Chopin: Baladas e Noturnos"],
    orchestralRole: "Instrumento solista soberano, parceiro essencial de câmara e Lied, além de presença pontual na orquestra sinfônica moderna.",
  },
  {
    slug: "violin",
    name: "Violino",
    family: "Cordas Friccionadas",
    history:
      "Aperfeiçoado no norte da Itália no século XVI pelos grandes luthiers de Cremona — Andrea Amati, Antonio Stradivari e Giuseppe Guarneri del Gesù.",
    originEvolution:
      "Consolidou-se como voz soprano do quarteto e da orquestra a partir do Barroco (Vivaldi e Corelli), ampliando o braço e a tensão no século XIX.",
    construction:
      "Tampo de abeto esculpido, fundo e faixas laterais de ácer, alma interna acústica e quatro cordas afinadas em quintas justas (Sol 3, Ré 4, Lá 4, Mi 5).",
    soundProduction:
      "O atrito da crina de cavalo revestida de breu posta em movimento sobre as cordas vibra o tampo através do cavalete e da barra harmônica.",
    techniques: ["Vibrato contínuo", "Détaché, Martelé e Spiccato", "Cordas duplas e harmônicos", "Pizzicato", "Mudanças de posição"],
    musicalTraits: "Timbre ágil, brilhante e profundamente próximo à expressividade cantabile da voz humana.",
    associatedComposers: ["Antonio Vivaldi", "Giuseppe Tartini", "J.S. Bach", "Niccolò Paganini", "Johannes Brahms", "P.I. Tchaikovsky"],
    recommendedRep: ["Bach: Sonatas e Partitas para Violino Solo", "Vivaldi: As Quatro Estações", "Mendelssohn: Concerto em Mi menor"],
    orchestralRole: "Dividido em Primeiros e Segundos Violinos, conduz o naipe principal melódico da orquestra e tem no spalla seu líder.",
  },
  {
    slug: "viola",
    name: "Viola",
    family: "Cordas Friccionadas",
    history:
      "Voz contralto-tenor da família do violino, uma quinta justa abaixo deste, preservando proporções variáveis para manter projeção grave manejável no braço humano.",
    originEvolution:
      "Da posição de simples preenchimento harmônico no Barroco ao protagonismo solista em Mozart (Sinfonia Concertante), Berlioz (Harold en Italie) e Bartók.",
    construction:
      "Caixa acústica ligeiramente maior e mais profunda que a do violino, afinada em Dó 3, Sol 3, Ré 4 e Lá 4 e lida predominantemente na Clave de Dó na 3ª linha.",
    soundProduction:
      "Fricção com arco mais pesado e espesso que ressalta ressonâncias médias aveludadas e ligeiramente veladas.",
    techniques: ["Sustentação expressiva na Clave de Dó", "Sul ponticello e Sul tasto", "Pizzicato ressonante", "Spiccato controlado"],
    musicalTraits: "Cor sonoramente escura, acolhedora e melancólica, ligando violinos e violoncelos.",
    associatedComposers: ["W.A. Mozart", "Hector Berlioz", "Johannes Brahms", "Béla Bartók", "Paul Hindemith"],
    recommendedRep: ["Mozart: Sinfonia Concertante K. 364", "Brahms: Sonatas Op. 120", "Berlioz: Harold en Italie"],
    orchestralRole: "Centro harmônico e rítmico vital no coração da orquestra e do quarteto de cordas.",
  },
  {
    slug: "cello",
    name: "Violoncelo",
    family: "Cordas Friccionadas",
    history:
      "Consolidado no final do século XVII com as proporções perfeitas de Stradivari (forma B), emancipando-se do baixo contínuo pelas Suítes solo de J.S. Bach e quintetos de Luigi Boccherini.",
    originEvolution:
      "A introdução do espigão metálico no século XIX estabilizou a postura e multiplicou a potência romântica para grandes salas de concerto.",
    construction:
      "Quatro cordas em quintas (Dó 2, Sol 2, Ré 3, Lá 3) lidas nas claves de Fá, Dó na 4ª linha e Sol.",
    soundProduction:
      "Grande câmara de ressonância excitada por arco curto e firme apoiado entre os joelhos do intérprete.",
    techniques: ["Posição do polegar (capotasto)", "Vibrato amplo barítono/tenor", "Cordas duplas", "Pizzicato cantabile"],
    musicalTraits: "Extensão extraordinária de mais de quatro oitavas indo do baixo profundo à cantilena apaixonada aguda.",
    associatedComposers: ["J.S. Bach", "Luigi Boccherini", "L. van Beethoven", "Edward Elgar", "Antonín Dvořák"],
    recommendedRep: ["Bach: 6 Suítes para Violoncelo Solo", "Dvořák: Concerto em Si menor", "Elgar: Concerto em Mi menor"],
    orchestralRole: "Sustenta a linha do baixo ao lado dos contrabaixos e assume frequentemente as grandes melodias românticas da orquestra.",
  },
  {
    slug: "double-bass",
    name: "Contrabaixo",
    family: "Cordas Friccionadas",
    history:
      "Descendente direto do violone renascentista e da família da viola da gamba (mantendo ombros caídos e afinação em quartas justas).",
    originEvolution:
      "Tornou-se autônomo na orquestra clássica sob Beethoven e conquistou repertório solista com Domenico Dragonetti, Giovanni Bottesini e Sergei Koussevitzky.",
    construction:
      "Maior instrumento de cordas friccionadas da orquestra, com cerca de 1,80 m e afinação padrão em Mi 1, Lá 1, Ré 2, Sol 2 (notada uma oitava acima).",
    soundProduction:
      "Arco francês ou alemão friccionando cordas longas e espessas, além de pizzicato rico em grave.",
    techniques: ["Arco Alemão vs. Francês", "Pizzicato orquestral e jazzístico", "Harmônicos naturais", "Polegar agudo"],
    musicalTraits: "Peso subgrave que ancora acusticamente todos os acordes da orquestra sinfônica.",
    associatedComposers: ["L. van Beethoven", "Giovanni Bottesini", "Gustav Mahler", "Camille Saint-Saëns"],
    recommendedRep: ["Bottesini: Concerto Nº 2 em Si menor", "Saint-Saëns: O Elefante", "Mahler: Sinfonia Nº 1 (Solo do III mov.)"],
    orchestralRole: "Fundação acústica absoluta da orquestra sinfônica.",
  },
  {
    slug: "flute",
    name: "Flauta Transversal",
    family: "Madeiras",
    history:
      "Do traverso barroco cônico de madeira com apenas uma chave à flauta cilíndrica metálica revolucionada por Theobald Boehm em 1847.",
    originEvolution:
      "O sistema de chaves de Boehm permitiu furos maiores acústica e ergonomicamente perfeitos, igualando todas as doze tonalidades cromáticas.",
    construction:
      "Tubo cilíndrico em prata, ouro ou platina dividido em bocal, corpo e pé (em Dó ou Si grave).",
    soundProduction:
      "Jato de ar soprado transversalmente contra a aresta afiada da embocadura gera oscilações da coluna de ar sem uso de palheta.",
    techniques: ["Staccato simples, duplo e triplo", "Frullato (flutter-tonguing)", "Vibrato de diafragma", "Armônicos"],
    musicalTraits: "Agilidade luminosa, timbre prateado e extraordinária flexibilidade dinâmica no registro agudo.",
    associatedComposers: ["J.S. Bach", "W.A. Mozart", "Claude Debussy", "Sergei Prokofiev"],
    recommendedRep: ["Bach: Partita em Lá menor BWV 1013", "Mozart: Concertos para Flauta", "Debussy: Syrinx"],
    orchestralRole: "Voz soprano ágil e luminosa das madeiras, frequentemente dobrando violinos ou executando solos pastoris.",
  },
  {
    slug: "oboe",
    name: "Oboé",
    family: "Madeiras",
    history:
      "Evoluiu na corte de Luís XIV da França a partir da ruidosa charamela renascentista, conquistando refinamento expressivo como o 'hautbois' barroco.",
    originEvolution:
      "Adotou o sistema conservatório francês de chaves no século XIX mantendo sua perfuração cônica estreita característica.",
    construction:
      "Tubo cônico de madeira de ébano granadilla acionado por duas finíssimas lâminas de cana raspadas à mão pelo próprio instrumentista (palheta dupla).",
    soundProduction:
      "A pressão do ar faz as duas lâminas da palheta dupla vibrarem uma contra a outra, gerando um som rico em harmônicos agudos penetrantes.",
    techniques: ["Controle preciso da pressão aérea", "Raspa e ajuste artesanal de palhetas", "Cantabile sustentado", "Staccato incisivo"],
    musicalTraits: "Timbre lírico, ligeiramente nasal e intensamente patético ou pastoril; referência oficial do Lá 440 Hz na afinação orquestral.",
    associatedComposers: ["Antonio Vivaldi", "J.S. Bach", "W.A. Mozart", "Richard Strauss", "P.I. Tchaikovsky"],
    recommendedRep: ["Mozart: Concerto em Dó maior K. 314", "Strauss: Concerto para Oboé", "Tchaikovsky: Tema do Lago dos Cisnes"],
    orchestralRole: "Fornece o Lá padrão de afinação para toda a orquestra e protagoniza solos expressivos e pastoris.",
  },
  {
    slug: "clarinet",
    name: "Clarinete",
    family: "Madeiras",
    history:
      "Desenvolvido por Johann Christoph Denner por volta de 1700 a partir do chalumeau barroco, tornou-se indispensável a partir dos últimos concertos e sinfonias de Mozart.",
    originEvolution:
      "Adotou o sistema de anéis móveis adaptado por Hyacinthe Klosé em meados do século XIX.",
    construction:
      "Tubo cilíndrico em madeira de ébano com boquilha e palheta simples presa por abraçadeira, cobrindo quase quatro oitavas (chalumeau, garganta, clarion e altíssimo).",
    soundProduction:
      "A vibração de uma única palheta simples contra a boquilha atua como tubo cilíndrico fechado em uma extremidade, suprimindo os harmônicos pares.",
    techniques: ["Transições contínuas do pianissimo ao fortissimo", "Glissando", "Staccato leve", "Transposição em Si♭ e Lá"],
    musicalTraits: "Controle dinâmico quase silencioso ('niente') e contrastes dramáticos entre o grave escuro chalumeau e o brilho do clarion.",
    associatedComposers: ["W.A. Mozart", "Carl Maria von Weber", "Johannes Brahms", "Igor Stravinsky"],
    recommendedRep: ["Mozart: Concerto K. 622 e Quinteto K. 581", "Brahms: Sonatas Op. 120", "Debussy: Première Rhapsodie"],
    orchestralRole: "Voz versátil das madeiras capaz tanto de fundir-se às trompas e fagotes quanto de executar escalas brilhantes.",
  },
  {
    slug: "bassoon",
    name: "Fagote",
    family: "Madeiras",
    history:
      "Sucessor do baixão renascentista dobrado em U para abrigar mais de dois metros e meio de tubo cônico em formato manejável.",
    originEvolution:
      "No século XIX dividiu-se em duas escolas principais: o sistema alemão Heckel (padrão internacional contemporâneo) e o sistema francês Buffet.",
    construction:
      "Longa coluna cônica de bordo dobrada sobre si mesma, com bocal metálico curvo (tudel) e palheta dupla larga.",
    soundProduction:
      "Palheta dupla conectada ao tudel excitando quase 2,6 metros de coluna aérea cônica.",
    techniques: ["Dedicado 'flick' para notas médias limpas", "Staccato ágil humorístico", "Lirismo no registro tenor agudo"],
    musicalTraits: "Capaz tanto de saltos jocosos quanto de extrema melancolia no registro agudo (ex.: abertura de A Sagração da Primavera).",
    associatedComposers: ["Antonio Vivaldi", "W.A. Mozart", "Igor Stravinsky", "Camille Saint-Saëns"],
    recommendedRep: ["Mozart: Concerto em Si♭ maior K. 191", "Vivaldi: 39 Concertos para Fagote", "Stravinsky: Solo inicial de A Sagração"],
    orchestralRole: "Baixo natural do naipe das madeiras e ponte harmônica contínua com violoncelos e trompas.",
  },
  {
    slug: "french-horn",
    name: "Trompa Francesa",
    family: "Metais",
    history:
      "Nascida das trompas naturais de caça francesas em espiral, tornou-se símbolo da nobreza e da nostalgia romântica na orquestra.",
    originEvolution:
      "As trompas naturais usavam tubos adicionais de troca ('crooks') e técnica de mão na campana até a invenção das válvulas rotativas no século XIX.",
    construction:
      "Mais de 3,7 metros de latão enrolados em espiral terminando em ampla campana voltada para trás e bocal cônico estreito.",
    soundProduction:
      "Vibração labial ajustada sobre harmônicos agudos próximos da série natural, modulada pelas válvulas e pela posição da mão direita dentro da campana.",
    techniques: ["Sons abafados (bouché / stopped)", "Ligaduras expressivas (legato)", "Afinação controlada pela mão direita"],
    musicalTraits: "Timbre aveludado e heroico que serve de cimento acústico entre madeiras e metais.",
    associatedComposers: ["W.A. Mozart", "L. van Beethoven", "Johannes Brahms", "Richard Strauss", "Gustav Mahler"],
    recommendedRep: ["Mozart: 4 Concertos para Trompa", "Brahms: Trio Op. 40", "Strauss: Concertos para Trompa"],
    orchestralRole: "Liga timbricamente o naipe das madeiras aos metais com autoridade épica ou lirismo pastoral.",
  },
  {
    slug: "trumpet",
    name: "Trompete",
    family: "Metais",
    history:
      "Das fanfarras militares barrocas sem válvulas (clarino agudo) ao instrumento cromático de três pistões adotado nos séculos XIX e XX.",
    originEvolution:
      "A introdução dos pistões de Périnet na década de 1830 permitiu tocar qualquer nota cromática com igual brilho e agilidade.",
    construction:
      "Tubo majoritariamente cilíndrico de cerca de 1,4 metro dobrado em circuito compacto, equipado com três válvulas de pistão e bocal em taça.",
    soundProduction:
      "Vibração labial firme contra o bocal amplificada pelo pavilhão terminal.",
    techniques: ["Golpe de língua duplo e triplo", "Uso de surdinas (straight, cup, harmon)", "Ataque preciso em fanfarras"],
    musicalTraits: "Projeção solar, incisiva e brilhante capaz de cortar toda a massa sinfônica.",
    associatedComposers: ["J.S. Bach", "Joseph Haydn", "Gustav Mahler", "Dmitri Shostakovich"],
    recommendedRep: ["Haydn: Concerto em Mi♭ maior", "Hummel: Concerto em Mi maior", "Mahler: Abertura da Sinfonia Nº 5"],
    orchestralRole: "Voz soprano brilhante dos metais responsável por declarações heroicas e precisão rítmica.",
  },
  {
    slug: "trombone",
    name: "Trombone",
    family: "Metais",
    history:
      "Preserva essencialmente o desenho da sacabuxa renascentista há mais de quinhentos anos, sendo o único instrumento moderno a alterar o tubo por vara telescópica contínua.",
    originEvolution:
      "Originalmente reservado à música sacra e sobrenatural (Mozart em Don Giovanni e Réquiem), entrou definitivamente na sinfonia com o Finale da 5ª Sinfonia de Beethoven.",
    construction:
      "Tubo cilíndrico alongado por uma vara em U deslizante em sete posições cromáticas, frequentemente equipado com rotor em Fá no modelo tenor.",
    soundProduction:
      "Vibração labial com ajuste fino contínuo de afinação de ouvido diretamente na vara móvel.",
    techniques: ["Sete posições exatas da vara", "Glissando contínuo idiomático", "Legato suave de vara"],
    musicalTraits: "Solenidade vocal nobre em piano e potência avassaladora em fortissimo.",
    associatedComposers: ["Claudio Monteverdi", "W.A. Mozart", "L. van Beethoven", "Gustav Mahler", "Maurice Ravel"],
    recommendedRep: ["Beethoven: Sinfonia Nº 5 (IV mov.)", "Rimsky-Korsakov: Concerto", "Ravel: Solo de Boléro"],
    orchestralRole: "Sustenta em trio (dois tenores e um baixo) a espinha harmônica solene dos metais.",
  },
  {
    slug: "tuba",
    name: "Tuba",
    family: "Metais",
    history:
      "Patenteada em Berlim em 1835 por Wilhelm Wieprecht e Johann Gottfried Moritz para substituir o oficleide e oferecer aos metais um baixo verdadeiramente potente.",
    originEvolution:
      "Adotada entusiasticamente por Berlioz, Wagner e Strauss, dividiu-se em modelos contrabaixo em Dó/Si♭ e baixo em Fá/Mi♭.",
    construction:
      "Amplo tubo cônico enrolado com quatro a seis válvulas rotativas ou de pistão e larga campana vertical.",
    soundProduction:
      "Vibração labial lenta e profunda exigindo grande volume de ar em fluxo relaxado.",
    techniques: ["Respiração circular e fôlego amplo", "Articulação surpreendentemente ágil no grave", "Sordina de concerto"],
    musicalTraits: "Ressonância larga, acolhedora e imponente capaz de abraçar toda a harmonia orquestral.",
    associatedComposers: ["Hector Berlioz", "Richard Wagner", "Ralph Vaughan Williams", "Gustav Mahler"],
    recommendedRep: ["Vaughan Williams: Concerto para Tuba", "Mussorgsky/Ravel: Quadros de uma Exposição (Bydło)"],
    orchestralRole: "Alicerce grave definitivo dos metais, dobrando frequentemente os contrabaixos nos clímax sinfônicos.",
  },
  {
    slug: "harp",
    name: "Harpa de Concerto",
    family: "Cordas Dedilhadas",
    history:
      "Um dos instrumentos mais antigos da civilização, mecanizado para modulações cromáticas completas pelos sete pedais de dupla ação patenteados por Sébastien Érard em 1810.",
    originEvolution:
      "De instrumento de salão clássico a cor orquestral indispensável no Romantismo e no Impressionismo francês.",
    construction:
      "Coluna vertical esculpida, caixa harmônica inclinada e 47 cordas coloridas (Dó vermelho e Fá azul/preto) ligadas a sete pedais (bemol, natural, sustenido).",
    soundProduction:
      "Dedilhado direto com as polpas dos dedos (sem o dedo mínimo) sem palheta, produzindo ataque cristalino e reverberação envolvente.",
    techniques: ["Glissandos enarmônicos", "Arpejos amplos", "Harmônicos de oitava", "Pres de la table", "Abafamento (étouffé)"],
    musicalTraits: "Luminosidade líquida e transparência tímbrica únicas em toda a orquestra.",
    associatedComposers: ["W.A. Mozart", "Claude Debussy", "Maurice Ravel", "P.I. Tchaikovsky"],
    recommendedRep: ["Mozart: Concerto para Flauta e Harpa K. 299", "Debussy: Danses sacrée et profane", "Ravel: Introdução e Allegro"],
    orchestralRole: "Ilumina texturas orquestrais e conduz transições atmosféricas essenciais.",
  },
  {
    slug: "organ",
    name: "Órgão de Tubos",
    family: "Teclados",
    history:
      "Originário do hydraulis grego antigo, tornou-se durante a Idade Média e o Barroco o instrumento monumental das catedrais europeias — o 'Rei dos Instrumentos'.",
    originEvolution:
      "Dos órgãos mecânicos barrocos de Arp Schnitger e Gottfried Silbermann aos órgãos sinfônicos românticos de Aristide Cavaillé-Coll.",
    construction:
      "Centenas a milhares de tubos de madeira e metal (labiais e palhetas) organizados por fileiras de registros, acionados por múltiplos manuais e pedaleira completa para os pés.",
    soundProduction:
      "Ar pressurizado constante de foles ou turbinas alimenta tubos sintonizados por comprimento ao acionar registros combináveis.",
    techniques: ["Independência simultânea de mãos e pés", "Registro e troca de timbres", "Articulação barroca não-legato"],
    musicalTraits: "Sustentação sonora infinita e amplitude dinâmica desde um sussurro de flauta até o pleno de toda a nave.",
    associatedComposers: ["Johann Pachelbel", "Dietrich Buxtehude", "J.S. Bach", "César Franck", "Olivier Messiaen"],
    recommendedRep: ["Bach: Toccata e Fuga em Ré menor BWV 565", "Franck: Três Corais", "Saint-Saëns: Sinfonia Nº 3"],
    orchestralRole: "Solista monumental de igreja e sala de concertos, ampliando o peso sinfônico em grandes obras orquestrais.",
  },
  {
    slug: "classical-guitar",
    name: "Violão Clássico",
    family: "Cordas Dedilhadas",
    history:
      "Descendente da vihuela e da guitarra barroca, recebeu sua arquitetura acústica definitiva na Espanha de meados do século XIX pelas mãos do luthier Antonio de Torres.",
    originEvolution:
      "Revalorizado nos grandes teatros mundiais no século XX por Francisco Tárrega e Andrés Segovia.",
    construction:
      "Tampo de abeto ou cedro com leque harmônico interno de Torres e seis cordas de náilon ou carbono afinadas em Mi 2, Lá 2, Ré 3, Sol 3, Si 3 e Mi 4.",
    soundProduction:
      "Pinçamento direto com unhas e polpas da mão direita combinando polegar e dedos para realizar várias vozes simultâneas.",
    techniques: ["Apoyando (toque com apoio) e Tirando (toque livre)", "Rasgueado", "Trêmolo clássico", "Campanella e harmônicos"],
    musicalTraits: "Intimidade polifônica ricamente colorida com nuances tímbricas entre o cavalete (sul ponticello) e o braço (dolce).",
    associatedComposers: ["Luigi Boccherini", "Fernando Sor", "Francisco Tárrega", "Heitor Villa-Lobos", "Joaquín Rodrigo"],
    recommendedRep: ["Villa-Lobos: 12 Estudos e 5 Prelúdios", "Rodrigo: Concierto de Aranjuez", "Tárrega: Recuerdos de la Alhambra"],
    orchestralRole: "Instrumento solista e camerístico de primeira linha, protagonista em concertos com orquestra reduzida.",
  },
  {
    slug: "percussion",
    name: "Percussão Sinfônica",
    family: "Percussão",
    history:
      "Dos pares de tímpanos barrocos que acompanhavam trompetes nas fanfarras reais ao vasto arsenal colorido de altura definida e indefinida das orquestras modernas.",
    originEvolution:
      "A introdução de pedais de afinação rápida nos tímpanos e a incorporação de instrumentos orientais, africanos e latino-americanos transformaram a percussão no século XX.",
    construction:
      "Compreende instrumentos de altura definida (tímpanos de cobre, xilofone, marimba, vibrafone, glockenspiel, sinos tubulares) e indefinida (caixa, bombo, pratos, triângulo, tam-tam).",
    soundProduction:
      "Percussão por baquetas de feltro, madeira ou borracha sobre membranas esticadas, lâminas afinadas ou bronze resonante.",
    techniques: ["Rulo contínuo em tímpanos e caixa", "Abafamento imediato de ressonância", "Afinação por pedal durante a execução", "Quatro baquetas em marimba"],
    musicalTraits: "Fornece energia cinética, articulação dramática e paleta tímbrica cintilante à orquestra.",
    associatedComposers: ["L. van Beethoven", "Hector Berlioz", "Béla Bartók", "Igor Stravinsky", "Edgard Varèse"],
    recommendedRep: ["Bartók: Música para Cordas, Percussão e Celesta", "Varèse: Ionisation", "Beethoven: Sinfonia Nº 9 (Tímpanos)"],
    orchestralRole: "Articula a pulsação dramática, coroa clímax sinfônicos e colore paisagens atmosféricas contemporâneas.",
  },
];
