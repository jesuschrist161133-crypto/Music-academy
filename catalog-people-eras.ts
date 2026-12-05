import type { Composer, MusicalPeriod } from "./types.ts";

export const PERIODS_DATA: MusicalPeriod[] = [
  {
    slug: "medieval",
    name: "Medieval",
    yearRange: "c. 500 – 1400",
    sortOrder: 1,
    historicalContext:
      "Centrada nos scriptoria monásticos, catedrais e cortes feudais da Europa, a música medieval codificou a notação ocidental em pauta por meio de Guido d'Arezzo e inaugurou a polifonia litúrgica.",
    characteristics: [
      "Cantochão gregoriano monofônico",
      "Organum primitivo e polifonia paralela",
      "Escalas modais (modos eclesiásticos)",
      "Modos rítmicos na Ars Antiqua e Ars Nova",
    ],
    culturalShifts:
      "A transição da transmissão oral litúrgica para a notação mensural possibilitou composições polifônicas complexas na Ars Nova do século XIV.",
    keyInstruments: ["Viela", "Alaúde", "Órgão Portativo", "Saltério", "Charamela", "Harpa"],
    keyStyles: ["Canto Gregoriano", "Organum", "Moteto", "Canção dos Trovadores"],
    landmarkWorks: [
      "Veni Creator Spiritus",
      "Pérotin: Viderunt omnes (c. 1198)",
      "Guillaume de Machaut: Messe de Nostre Dame (c. 1365)",
    ],
  },
  {
    slug: "renaissance",
    name: "Renascimento",
    yearRange: "c. 1400 – 1600",
    sortOrder: 2,
    historicalContext:
      "Impulsionada pelo humanismo renascentista e pela invenção da imprensa musical de tipos móveis (Ottaviano Petrucci, 1501), a polifonia vocal alcançou extraordinária clareza, proporção e equilíbrio expressivo.",
    characteristics: [
      "Polifonia imitativa com vozes independentes equilibradas",
      "Controle rigoroso no tratamento de consonâncias e dissonâncias",
      "Pintura de palavras expressiva nos madrigais seculares",
      "Ideal coral a cappella",
    ],
    culturalShifts:
      "A liturgia sacra em latim conviveu com o florescimento de madrigais cortesãos, chansons e suítes instrumentais independentes de dança.",
    keyInstruments: ["Viola da Gamba", "Alaúde", "Cravo", "Flauta Doce", "Cornetto", "Sacabuxa"],
    keyStyles: ["Missa Polifônica", "Moteto", "Madrigal", "Ricercar", "Pavana e Galharda"],
    landmarkWorks: [
      "Josquin des Prez: Ave Maria... virgo serena",
      "Palestrina: Missa Papae Marcelli (1567)",
      "Claudio Monteverdi: L'Orfeo (1607)",
    ],
  },
  {
    slug: "baroque",
    name: "Barroco",
    yearRange: "c. 1600 – 1750",
    sortOrder: 3,
    historicalContext:
      "Marcado pelo contraste dramático, pelo absolutismo das cortes e pelo nascimento da ópera em Florença, o período Barroco consolidou a tonalidade maior-menor e a arquitetura do baixo contínuo.",
    characteristics: [
      "Baixo contínuo (baixo cifrado) como alicerce harmônico",
      "Dinâmica em terraços e pulsação rítmica motora contínua",
      "Teoria dos Afetos (um estado expressivo unificado por movimento)",
      "Ornamentação elaborada e maestria contrapontística",
    ],
    culturalShifts:
      "Teatros públicos de ópera abriram em Veneza (1637), enquanto concertos, sonatas e fugas instrumentais conquistaram prestígio equivalente ao repertório vocal.",
    keyInstruments: ["Cravo", "Violino Barroco", "Órgão de Tubos", "Flauta Barroca", "Oboé", "Fagote"],
    keyStyles: ["Fuga", "Concerto Grosso", "Concerto Solo", "Opera Seria", "Oratório", "Suíte de Danças"],
    landmarkWorks: [
      "Antonio Vivaldi: As Quatro Estações (pub. 1725)",
      "J.S. Bach: Concertos de Brandemburgo (1721)",
      "G.F. Handel: O Messias (1741)",
    ],
  },
  {
    slug: "classical",
    name: "Período Clássico",
    yearRange: "c. 1750 – 1820",
    sortOrder: 4,
    historicalContext:
      "Alinhado aos ideais iluministas de simetria, proporção racional e clareza estrutural, tendo Viena como epicentro sob Haydn, Mozart e o jovem Beethoven.",
    characteristics: [
      "Arquitetura formal de sonata-allegro",
      "Frases periódicas simétricas de quatro e oito compassos",
      "Clareza homofônica com acompanhamento em baixo de Alberti",
      "Gradações dinâmicas progressivas (crescendo e diminuendo)",
    ],
    culturalShifts:
      "Ascensão dos concertos públicos por assinatura e substituição do cravo pelo fortepiano, capaz de nuances dinâmicas imediatas.",
    keyInstruments: ["Fortepiano", "Violino Clássico", "Clarinete", "Trompa Francesa", "Violoncelo", "Tímpanos"],
    keyStyles: ["Sinfonia", "Quarteto de Cordas", "Concerto Clássico", "Sonata para Piano", "Opera Buffa"],
    landmarkWorks: [
      "Joseph Haydn: Sinfonia Nº 94 'Surpresa' (1791)",
      "W.A. Mozart: Sinfonia Nº 41 'Júpiter' (1788)",
      "Ludwig van Beethoven: Sinfonia Nº 5 (1808)",
    ],
  },
  {
    slug: "romantic",
    name: "Romantismo",
    yearRange: "c. 1820 – 1900",
    sortOrder: 5,
    historicalContext:
      "Inspirado pela literatura, pelo nacionalismo, pela natureza e pela interioridade individual, o Romantismo expandiu drasticamente a orquestra, o cromatismo harmônico e o virtuosismo instrumental.",
    characteristics: [
      "Cromatismo expressivo e resoluções retardadas",
      "Música programática e poemas sinfônicos",
      "Ampla extensão dinâmica e flexibilidade temporal (rubato)",
      "Idiomas folclóricos nacionalistas e virtuosismo solista transcendente",
    ],
    culturalShifts:
      "Conservatórios se multiplicaram pela Europa, surgiu o piano de cauda moderno com armação de ferro fundido e o compositor afirmou-se como artista autônomo.",
    keyInstruments: [
      "Piano de Cauda Moderno",
      "Metais com Válvulas",
      "Madeiras Expandidas",
      "Harpa de Pedais",
      "Grande Orquestra de Cordas",
    ],
    keyStyles: [
      "Poema Sinfônico",
      "Canção de Câmara (Lied)",
      "Peça Característica (Noturno, Balada)",
      "Drama Musical",
      "Concerto Virtuosístico",
    ],
    landmarkWorks: [
      "Franz Schubert: Winterreise (1827)",
      "Frédéric Chopin: Balada Nº 1 (1835)",
      "Richard Wagner: Tristan und Isolde (1865)",
      "P.I. Tchaikovsky: Sinfonia Nº 6 (1893)",
    ],
  },
  {
    slug: "impressionist",
    name: "Impressionismo",
    yearRange: "c. 1880 – 1920",
    sortOrder: 6,
    historicalContext:
      "Emergindo sobretudo na França em diálogo com a poesia simbolista e a pintura impressionista, os compositores priorizaram a atmosfera tímbrica e a cor harmônica em vez do desenvolvimento teleológico germânico.",
    characteristics: [
      "Escalas de tons inteiros, pentatônicas e modais",
      "Movimento paralelo de acordes e sonoridades de nona e décima primeira",
      "Ritmo fluido e texturas orquestrais translúcidas",
      "Títulos evocativos dedicados à luz, à água e à sensação",
    ],
    culturalShifts:
      "Ruptura decisiva com o peso sinfônico tardo-germânico em direção à luminosidade orquestral conduzida por Claude Debussy e Maurice Ravel.",
    keyInstruments: ["Harpa", "Flauta", "Celesta", "Cordas com Surdina", "Piano de Cauda Moderno"],
    keyStyles: ["Esboço Orquestral", "Prelúdio para Piano", "Quarteto de Cordas", "Ópera Simbolista"],
    landmarkWorks: [
      "Claude Debussy: Prélude à l'après-midi d'un faune (1894)",
      "Claude Debussy: La Mer (1905)",
      "Maurice Ravel: Daphnis et Chloé (1912)",
    ],
  },
  {
    slug: "modern",
    name: "Música Moderna",
    yearRange: "c. 1900 – 1945",
    sortOrder: 7,
    historicalContext:
      "Definida por experimentação radical em Viena, Paris e Rússia, rompendo com a tonalidade funcional tradicional e a simetria métrica em meio às convulsões do século XX.",
    characteristics: [
      "Atonalidade e dodecafonismo serial",
      "Polirritmia, compassos assimétricos e vigor percussivo",
      "Neoclassicismo e politonalidade",
      "Emancipação da dissonância",
    ],
    culturalShifts:
      "Fragmentação de uma língua comum em Expressionismo, Primitivismo, Neoclassicismo e primeiras pesquisas eletroacústicas.",
    keyInstruments: [
      "Percussão Expandida",
      "Piano como Voz Orquestral",
      "Saxofone",
      "Orquestra em Registros Extremos",
    ],
    keyStyles: ["Serialismo Dodecafônico", "Suíte Neoclássica", "Balé Sinfônico", "Ópera Expressionista"],
    landmarkWorks: [
      "Igor Stravinsky: A Sagração da Primavera (1913)",
      "Arnold Schoenberg: Pierrot Lunaire (1912)",
      "Béla Bartók: Concerto para Orquestra (1943)",
    ],
  },
  {
    slug: "contemporary",
    name: "Música Contemporânea",
    yearRange: "c. 1945 – Presente",
    sortOrder: 8,
    historicalContext:
      "A globalização do pós-guerra e a tecnologia digital abriram a composição erudita ao minimalismo, ao espectralismo, à música aleatória, à eletroacústica e à síntese intercultural.",
    characteristics: [
      "Repetição minimalista e defasagem gradual",
      "Análise espectral dos harmônicos acústicos",
      "Técnicas instrumentais estendidas e notação gráfica",
      "Hibridização eletroacústica e eletrônica ao vivo",
    ],
    culturalShifts:
      "Superação da ortodoxia vanguardista estrita em favor do pluralismo estilístico e do intercâmbio internacional nos conservatórios.",
    keyInstruments: [
      "Conjunto Acústico e Sintetizadores",
      "Piano Preparado",
      "Cordas Microtonais",
      "Percussão Mundial",
    ],
    keyStyles: [
      "Minimalismo",
      "Música Espectral",
      "Música Aleatória",
      "Composição Eletroacústica",
      "Pós-Minimalismo",
    ],
    landmarkWorks: [
      "Olivier Messiaen: Quarteto para o Fim dos Tempos (1941)",
      "Steve Reich: Music for 18 Musicians (1976)",
      "Kaija Saariaho: L'Amour de loin (2000)",
    ],
  },
];

export const COMPOSERS_DATA: Composer[] = [
  {
    id: "comp-bach",
    slug: "johann-sebastian-bach",
    name: "Johann Sebastian Bach",
    birthYear: 1685,
    deathYear: 1750,
    nationality: "Alemão",
    periodSlug: "baroque",
    featured: true,
    biography:
      "Nascido em Eisenach no seio de uma célebre dinastia musical, Johann Sebastian Bach atuou como organista em Arnstadt e Weimar, mestre de capela (Kapellmeister) em Köthen e Thomaskantor em Leipzig de 1723 até sua morte.",
    historicalContext:
      "Atuou no ápice do Alto Barroco alemão, sintetizando o contraponto franco-flamengo, a clareza do concerto italiano (Vivaldi) e a escola luterana de órgão.",
    musicalTraining:
      "Formado inicialmente pelo pai Johann Ambrosius e pelo irmão mais velho Johann Christoph em Ohrdruf, copiando clandestinamente partituras de mestres tecladistas à luz da lua.",
    musicalLanguage:
      "Arquitetura contrapontística insuperável aliando rigor fugal a profunda expressividade harmônica e simbolismo numérico.",
    majorCompositions: [
      "O Cravo Bem Temperado, BWV 846–893",
      "Concertos de Brandemburgo, BWV 1046–1051",
      "Paixão segundo São Mateus, BWV 244",
      "Missa em Si menor, BWV 232",
      "Variações Goldberg, BWV 988",
    ],
    keyMasterpieces: [
      "Missa em Si menor, BWV 232",
      "Variações Goldberg, BWV 988",
      "Chacona da Partita Nº 2 em Ré menor, BWV 1004",
    ],
    curiosities: [
      "Caminhou cerca de 400 km de Arnstadt a Lübeck em 1705 apenas para ouvir Dietrich Buxtehude tocar órgão.",
      "Em 1829, a retomada da Paixão segundo São Mateus regida por Mendelssohn selou o renascimento histórico de sua obra.",
    ],
    influence:
      "Mozart, Beethoven, Chopin, Schumann e Brahms estudaram continuamente seus prelúdios, fugas e corais como gramática universal.",
    artisticLegacy:
      "Reverenciado como a síntese suprema da polifonia barroca e pilar da teoria musical acadêmica.",
    relatedSlugs: ["george-frideric-handel", "antonio-vivaldi", "felix-mendelssohn"],
    listeningGuides: [
      "Acompanhe as entradas do sujeito a três vozes na Fuga em Dó menor, BWV 847.",
      "Observe o diálogo solista do concertino no Concerto de Brandemburgo Nº 2.",
    ],
    bibliography: [
      "Wolff, Christoph. Johann Sebastian Bach: The Learned Musician.",
      "Forkel, Johann Nikolaus. Über Johann Sebastian Bachs Leben, Kunst und Kunstwerke.",
    ],
  },
  {
    id: "comp-mozart",
    slug: "wolfgang-amadeus-mozart",
    name: "Wolfgang Amadeus Mozart",
    birthYear: 1756,
    deathYear: 1791,
    nationality: "Austríaco",
    periodSlug: "classical",
    featured: true,
    biography:
      "Nascido em Salzburgo e instruído por seu pai Leopold Mozart, apresentou-se como prodígio pelas cortes europeias antes de estabelecer carreira independente em Viena.",
    historicalContext:
      "Encarnou o auge do Classicismo vienense sob o Iluminismo, transformando o concerto para piano, o quarteto de cordas e a ópera italiana e alemã.",
    musicalTraining:
      "Formação intensiva com Leopold Mozart, estudos de contraponto severo com Padre Martini em Bolonha e convivência fraterna com Joseph Haydn.",
    musicalLanguage:
      "Proporção melódica cristalina, modulações cromáticas sutis, equilíbrio formal perfeito e caracterização psicológica teatral na ópera.",
    majorCompositions: [
      "Sinfonia Nº 41 em Dó maior 'Júpiter', K. 551",
      "As Bodas de Fígaro, K. 492",
      "Don Giovanni, K. 527",
      "Concerto para Piano Nº 21 em Dó maior, K. 467",
      "Réquiem em Ré menor, K. 626",
    ],
    keyMasterpieces: [
      "Don Giovanni, K. 527",
      "Sinfonia Nº 40 em Sol menor, K. 550",
      "Réquiem em Ré menor, K. 626",
    ],
    curiosities: [
      "Em 1770 em Roma, transcreveu de memória o Miserere a nove vozes de Allegri após ouvi-lo uma única vez na Capela Sistina.",
      "Suas obras foram catalogadas cronologicamente por Ludwig von Köchel usando a sigla K. ou KV.",
    ],
    influence:
      "Referência direta para Beethoven, Schubert, Chopin e Tchaikovsky pela naturalidade melódica e síntese operística.",
    artisticLegacy:
      "Mais de 600 obras catalogadas mantendo o padrão máximo de fluidez, clareza e dramaturgia clássicas.",
    relatedSlugs: ["joseph-haydn", "ludwig-van-beethoven", "franz-schubert"],
    listeningGuides: [
      "Acompanhe o contraponto quíntuplo invertível na coda do IV movimento da Sinfonia 'Júpiter'.",
      "Observe o diálogo quase operístico entre piano e madeiras no Concerto K. 488.",
    ],
    bibliography: [
      "Solomon, Maynard. Mozart: A Life.",
      "Rosen, Charles. The Classical Style.",
    ],
  },
  {
    id: "comp-beethoven",
    slug: "ludwig-van-beethoven",
    name: "Ludwig van Beethoven",
    birthYear: 1770,
    deathYear: 1827,
    nationality: "Alemão",
    periodSlug: "classical",
    featured: true,
    biography:
      "Nascido em Bonn e radicado em Viena a partir de 1792, Ludwig van Beethoven conduziu a transição decisiva entre o equilíbrio clássico e a tempestade expressiva do Romantismo, mesmo diante da surdez progressiva.",
    historicalContext:
      "Contemporâneo da Revolução Francesa e das guerras napoleônicas, elevou o compositor à condição de pensador autônomo independente do patronato aristocrático tradicional.",
    musicalTraining:
      "Aulas de contraponto e órgão com Christian Gottlob Neefe em Bonn; posteriormente estudou com Joseph Haydn, Johann Albrechtsberger e Antonio Salieri em Viena.",
    musicalLanguage:
      "Desenvolvimento motívico concentrado, contrastes dinâmicos extremos, ampliação dramática da forma sonata e introdução da voz coral na sinfonia.",
    majorCompositions: [
      "Sinfonia Nº 3 em Mi bemol maior 'Eroica', Op. 55",
      "Sinfonia Nº 5 em Dó menor, Op. 67",
      "Sinfonia Nº 9 em Ré menor 'Coral', Op. 125",
      "Sonata para Piano Nº 14 'Ao Luar', Op. 27 Nº 2",
      "Quartetos de Cordas Tardios, Op. 127–135",
    ],
    keyMasterpieces: [
      "Sinfonia Nº 5, Op. 67",
      "Sinfonia Nº 9, Op. 125",
      "Missa Solemnis, Op. 123",
    ],
    curiosities: [
      "Escreveu o comovente Testamento de Heiligenstadt em 1802 ao enfrentar o desespero da perda auditiva.",
      "Os cadernos de esboços mostram dezenas de revisões até alcançar o tema definitivo de obras célebres.",
    ],
    influence:
      "Todo o século XIX sinfônico — de Brahms e Wagner a Mahler — dialogou com a arquitetura de suas nove sinfonias.",
    artisticLegacy:
      "Divisor de águas da história musical ocidental e símbolo universal de superação artística.",
    relatedSlugs: ["wolfgang-amadeus-mozart", "joseph-haydn", "johannes-brahms"],
    listeningGuides: [
      "Siga a metamorfose rítmica da célula de quatro notas ao longo da Sinfonia Nº 5.",
      "Note a introdução orquestral e a citação dos temas anteriores antes do barítono na Sinfonia Nº 9.",
    ],
    bibliography: [
      "Swafford, Jan. Beethoven: Anguish and Triumph.",
      "Lockwood, Lewis. Beethoven: The Music and the Life.",
    ],
  },
  {
    id: "comp-chopin",
    slug: "frederic-chopin",
    name: "Frédéric Chopin",
    birthYear: 1810,
    deathYear: 1849,
    nationality: "Polonês / Francês",
    periodSlug: "romantic",
    featured: true,
    biography:
      "Nascido perto de Varsóvia e estabelecido em Paris a partir de 1831, Chopin consagrou quase toda a sua produção ao piano solo, transformando-o em veículo de poesia íntima e nostalgia nacional.",
    historicalContext:
      "Figura central dos salões românticos parisienses e do exílio cultural polonês após o Levante de Novembro.",
    musicalTraining:
      "Estudos iniciais com Wojciech Żywny (apaixonado por Bach e Mozart) e composição no Conservatório de Varsóvia sob Józef Elsner.",
    musicalLanguage:
      "Melodia bel canto ornamentada, harmonia cromática fluida, pedais colorísticos refinados e ritmo rubato orgânico aliado às danças polonesas.",
    majorCompositions: [
      "Noturnos, Op. 9 e Op. 27",
      "Estudos, Op. 10 e Op. 25",
      "4 Baladas (Op. 23, 38, 47, 52)",
      "24 Prelúdios, Op. 28",
      "Concerto para Piano Nº 1 em Mi menor, Op. 11",
    ],
    keyMasterpieces: [
      "Balada Nº 1 em Sol menor, Op. 23",
      "Noturno em Ré bemol maior, Op. 27 Nº 2",
      "Estudo Revolucionário, Op. 10 Nº 12",
    ],
    curiosities: [
      "Preferia a intimidade acústica de salões parisienses com pianos Pleyel aos grandes auditórios públicos.",
      "A pedido próprio, seu coração foi levado de volta a Varsóvia e depositado na Igreja da Santa Cruz.",
    ],
    influence:
      "Moldou a escrita pianística e harmônica de Liszt, Rachmaninoff, Scriabin e Claude Debussy.",
    artisticLegacy:
      "Pilar absoluto da literatura para piano solo e mestre incomparável do fraseado lírico.",
    relatedSlugs: ["franz-liszt", "robert-schumann", "sergei-rachmaninoff"],
    listeningGuides: [
      "Observe como a mão direita canta livremente em fiorituras sobre o acompanhamento regular da esquerda nos Noturnos.",
      "Acompanhe o arco épico da Balada Nº 1 até a vertiginosa coda em 6/8.",
    ],
    bibliography: [
      "Zamoyski, Adam. Chopin: Prince of the Romantics.",
      "Eigeldinger, Jean-Jacques. Chopin: Pianist and Teacher.",
    ],
  },
  {
    id: "comp-liszt",
    slug: "franz-liszt",
    name: "Franz Liszt",
    birthYear: 1811,
    deathYear: 1886,
    nationality: "Húngaro",
    periodSlug: "romantic",
    featured: false,
    biography:
      "Pianista lendário do século XIX, maestro visionário em Weimar e inventor do recital solo moderno e do poema sinfônico.",
    historicalContext:
      "Protagonista da chamada 'Lisztomania' europeia e defensor incansável da vanguarda musical de Wagner, Berlioz e compositores nacionalistas.",
    musicalTraining:
      "Estudos em Viena com Carl Czerny (piano) e Antonio Salieri (composição); impacto decisivo ao ouvir Niccolò Paganini em Paris em 1832.",
    musicalLanguage:
      "Transformação temática cíclica, técnica pianística orquestral transcendente e ousadia harmônica tardia beirando a atonalidade.",
    majorCompositions: [
      "Sonata para Piano em Si menor, S. 178",
      "Estudos de Execução Transcendente, S. 139",
      "Les Préludes (Poema Sinfônico), S. 97",
      "Rapsódias Húngaras, S. 244",
    ],
    keyMasterpieces: [
      "Sonata em Si menor, S. 178",
      "La Campanella (Estudo de Paganini Nº 3)",
    ],
    curiosities: [
      "Foi o primeiro pianista a posicionar o piano de perfil no palco para o público ver seu perfil e suas mãos, inaugurando o formato moderno de recital.",
    ],
    influence:
      "Antecipou Richard Strauss no poema sinfônico e impressionistas franceses em obras como Nuages gris e Jeux d'eau à la Villa d'Este.",
    artisticLegacy:
      "Revolucionou a técnica pianística e a orquestração programática do século XIX.",
    relatedSlugs: ["frederic-chopin", "richard-wagner", "sergei-rachmaninoff"],
    listeningGuides: [
      "Acompanhe na Sonata em Si menor como o mesmo tema descendente se transforma em canto amoroso e em fuga dramática.",
    ],
    bibliography: [
      "Walker, Alan. Franz Liszt (3 Volumes).",
    ],
  },
  {
    id: "comp-vivaldi",
    slug: "antonio-vivaldi",
    name: "Antonio Vivaldi",
    birthYear: 1678,
    deathYear: 1741,
    nationality: "Italiano",
    periodSlug: "baroque",
    featured: true,
    biography:
      "Sacerdote veneziano apelidado de 'Il Prete Rosso' pelos cabelos ruivos, atuou por décadas como violinista e diretor musical do Ospedale della Pietà em Veneza.",
    historicalContext:
      "Elevou o concerto solo em três movimentos e a forma ritornello a modelos padrão de toda a Europa barroca.",
    musicalTraining:
      "Instruído no violino por seu pai Giovanni Battista Vivaldi, instrumentista titular da Basílica de São Marcos.",
    musicalLanguage:
      "Ritmo motor vigoroso, passagens brilhantes nas cordas, coloridos instrumentais inventivos e lirismo cantabile nos movimentos lentos.",
    majorCompositions: [
      "As Quatro Estações, Op. 8 (RV 269, 315, 293, 297)",
      "L'Estro Armonico, Op. 3",
      "Gloria em Ré maior, RV 589",
    ],
    keyMasterpieces: [
      "A Primavera, RV 269",
      "O Inverno, RV 297",
      "Gloria, RV 589",
    ],
    curiosities: [
      "Suas alunas no Ospedale della Pietà formavam uma das orquestras mais admiradas da Europa, famosa pela precisão e virtuosismo.",
      "Johann Sebastian Bach transcreveu vários concertos de Vivaldi para cravo e órgão solo para estudar a clareza da forma ritornello.",
    ],
    influence:
      "Fundamentou a arquitetura do concerto clássico e influenciou diretamente o estilo instrumental de Bach.",
    artisticLegacy:
      "Autor de mais de 500 concertos preservados no catálogo Ryom (RV).",
    relatedSlugs: ["johann-sebastian-bach", "george-frideric-handel", "giuseppe-tartini"],
    listeningGuides: [
      "Compare os episódios descritivos do violino solo com os sonetos poéticos de As Quatro Estações.",
    ],
    bibliography: [
      "Talbot, Michael. Vivaldi.",
    ],
  },
  {
    id: "comp-tchaikovsky",
    slug: "pyotr-ilyich-tchaikovsky",
    name: "Pyotr Ilyich Tchaikovsky",
    birthYear: 1840,
    deathYear: 1893,
    nationality: "Russo",
    periodSlug: "romantic",
    featured: true,
    biography:
      "Primeiro compositor russo com formação integral em conservatório ocidental, uniu a tradição sinfônica germânica à melodia folclórica e ao drama teatral russo.",
    historicalContext:
      "Atuou entre Moscou e São Petersburgo durante a era imperial, recebendo mecenato epistolar decisivo de Nadezhda von Meck por treze anos.",
    musicalTraining:
      "Formado no recém-fundado Conservatório de São Petersburgo com Anton Rubinstein.",
    musicalLanguage:
      "Arcos melódicos intensamente apaixonados, orquestração brilhante de madeiras e metais e clímax sinfônicos arrebatadores.",
    majorCompositions: [
      "O Lago dos Cisnes, Op. 20",
      "O Quebra-Nozes, Op. 71",
      "Concerto para Piano Nº 1 em Si bemol menor, Op. 23",
      "Sinfonia Nº 6 'Patética', Op. 74",
      "Abertura 1812, Op. 49",
    ],
    keyMasterpieces: [
      "Sinfonia Nº 6 'Patética', Op. 74",
      "Concerto para Violino, Op. 35",
      "O Lago dos Cisnes, Op. 20",
    ],
    curiosities: [
      "Em 1891, regeu pessoalmente a inauguração solene do Carnegie Hall em Nova York.",
    ],
    influence:
      "Elevou a música de balé à categoria sinfônica nobre, inspirando Igor Stravinsky e Sergei Rachmaninoff.",
    artisticLegacy:
      "Um dos mais amados sinfonistas e compositores teatrais de todo o repertório.",
    relatedSlugs: ["sergei-rachmaninoff", "johannes-brahms"],
    listeningGuides: [
      "Ouça o emprego pioneiro da celesta na Dança da Fada Açucarada em O Quebra-Nozes.",
    ],
    bibliography: [
      "Brown, David. Tchaikovsky: The Man and His Music.",
    ],
  },
  {
    id: "comp-brahms",
    slug: "johannes-brahms",
    name: "Johannes Brahms",
    birthYear: 1833,
    deathYear: 1897,
    nationality: "Alemão",
    periodSlug: "romantic",
    featured: false,
    biography:
      "Nascido em Hamburgo e radicado em Viena, Brahms fundiu o ardor romântico ao rigor formal herdado de Bach e Beethoven.",
    historicalContext:
      "Figura central do debate estético do século XIX contra a Nova Escola Alemã de Wagner e Liszt, defendendo a música absoluta.",
    musicalTraining:
      "Estudou piano e teoria com Eduard Marxsen; descoberto e exaltado aos vinte anos por Robert e Clara Schumann.",
    musicalLanguage:
      "Variação contínua e densa polirritmia (hemiolas, cruzamentos binário-ternários), cor orquestral quente em registros graves e médios.",
    majorCompositions: [
      "Um Réquiem Alemão, Op. 45",
      "Sinfonia Nº 4 em Mi menor, Op. 98",
      "Concerto para Violino em Ré maior, Op. 77",
      "Intermezzos, Op. 117 e Op. 118",
    ],
    keyMasterpieces: [
      "Sinfonia Nº 4, Op. 98",
      "Um Réquiem Alemão, Op. 45",
    ],
    curiosities: [
      "Levou mais de vinte anos lapidando sua Sinfonia Nº 1 por sentir o peso da sombra de Beethoven.",
    ],
    influence:
      "Arnold Schoenberg celebrou sua técnica de 'variação em desenvolvimento' no ensaio clássico 'Brahms, o Progressivo'.",
    artisticLegacy:
      "Mestre supremo da síntese clássico-romântica na sinfonia, música de câmara e Lieder.",
    relatedSlugs: ["robert-schumann", "ludwig-van-beethoven", "franz-schubert"],
    listeningGuides: [
      "Acompanhe as 30 variações sobre o tema de passacaglia no Finale da Sinfonia Nº 4.",
    ],
    bibliography: [
      "Swafford, Jan. Johannes Brahms: A Biography.",
    ],
  },
  {
    id: "comp-debussy",
    slug: "claude-debussy",
    name: "Claude Debussy",
    birthYear: 1862,
    deathYear: 1918,
    nationality: "Francês",
    periodSlug: "impressionist",
    featured: true,
    biography:
      "Nascido em Saint-Germain-en-Laye e formado no Conservatório de Paris, Claude Debussy transformou a harmonia moderna ao priorizar timbre, cor acústica e sutileza atmosférica.",
    historicalContext:
      "Em contato íntimo com os poetas simbolistas Mallarmé e Verlaine, além das exposições de gamelão javanês em Paris (1889).",
    musicalTraining:
      "Conservatório de Paris sob Ernest Guiraud e Antoine Marmontel; Prêmio de Roma em 1884.",
    musicalLanguage:
      "Escalas de tons inteiros, modos eclesiásticos, pentatônica, paralelismo acordal ('planing') e texturas orquestrais diáfanas.",
    majorCompositions: [
      "Prélude à l'après-midi d'un faune (1894)",
      "La Mer (1905)",
      "Pelléas et Mélisande (1902)",
      "24 Prelúdios para Piano (Livros I e II)",
      "Suite Bergamasque (Clair de lune)",
    ],
    keyMasterpieces: [
      "Prélude à l'après-midi d'un faune",
      "La Mer",
      "La Cathédrale engloutie",
    ],
    curiosities: [
      "Rejeitava o rótulo 'impressionista', preferindo ser visto como um pesquisador das leis ocultas da cor e do som.",
    ],
    influence:
      "Abriu portas para Maurice Ravel, Olivier Messiaen, Toru Takemitsu, o espectralismo francês e a harmonia do jazz moderno.",
    artisticLegacy:
      "Libertou a música ocidental do determinismo funcional estrito ao inaugurar a modernidade sonora do século XX.",
    relatedSlugs: ["frederic-chopin", "camille-saint-saens"],
    listeningGuides: [
      "Note a sinuosa melodia inicial da flauta solo diluindo o centro tonal em Prélude à l'après-midi d'un faune.",
    ],
    bibliography: [
      "Lockspeiser, Edward. Debussy: His Life and Mind.",
    ],
  },
  {
    id: "comp-haydn",
    slug: "joseph-haydn",
    name: "Joseph Haydn",
    birthYear: 1732,
    deathYear: 1809,
    nationality: "Austríaco",
    periodSlug: "classical",
    featured: false,
    biography:
      "Chamado de 'Pai da Sinfonia' e do 'Quarteto de Cordas', Haydn serviu por quase três décadas como Kapellmeister na corte dos príncipes Esterházy antes de triunfar em Londres.",
    historicalContext:
      "O isolamento criativo no palácio de Esterháza permitiu-lhe experimentar incessantemente formas instrumentais e surpresas retóricas.",
    musicalTraining:
      "Menino de coro da Catedral de Santo Estêvão em Viena e assistente de Nicola Porpora.",
    musicalLanguage:
      "Desenvolvimento monotemático inventivo, humor intelectual, economia motívica e equilíbrio estrutural luminoso.",
    majorCompositions: [
      "104 Sinfonias (incluindo 'Surpresa' Nº 94 e 'Londres' Nº 104)",
      "Quartetos de Cordas, Op. 76",
      "A Criação (Oratório, 1798)",
    ],
    keyMasterpieces: [
      "A Criação",
      "Sinfonia Nº 104 'Londres'",
      "Quarteto 'Imperador', Op. 76 Nº 3",
    ],
    curiosities: [
      "Na Sinfonia Nº 45 'Adeus', instruiu os músicos a apagarem as velas das estantes e deixarem o palco um a um para pedir férias ao príncipe.",
    ],
    influence:
      "Professor de Beethoven e amigo fraterno de Mozart, estabelecendo a gramática de toda a música de câmara e sinfônica clássica.",
    artisticLegacy:
      "Pilar institucional da tradição clássica vienense.",
    relatedSlugs: ["wolfgang-amadeus-mozart", "ludwig-van-beethoven"],
    listeningGuides: [
      "Observe o súbito acorde fortíssimo no Andante da Sinfonia Nº 94 'Surpresa'.",
    ],
    bibliography: [
      "Landon, H.C. Robbins. Haydn: Chronicle and Works.",
    ],
  },
  {
    id: "comp-handel",
    slug: "george-frideric-handel",
    name: "George Frideric Handel",
    birthYear: 1685,
    deathYear: 1759,
    nationality: "Alemão / Britânico",
    periodSlug: "baroque",
    featured: false,
    biography:
      "Nascido no mesmo ano de Bach em Halle, formou-se na ópera italiana em Roma e Veneza e consagrou-se em Londres como mestre da opera seria e inventor do grande oratório inglês.",
    historicalContext:
      "Cosmopolita europeu adaptado ao gosto teatral e público da Londres georgiana.",
    musicalTraining:
      "Instruído por Friedrich Wilhelm Zachow em Halle e aperfeiçoado junto a Corelli e Alessandro Scarlatti na Itália.",
    musicalLanguage:
      "Grandeza coral majestosa, retórica dramática direta e fusão de ópera italiana com antemas ingleses.",
    majorCompositions: [
      "O Messias, HWV 56",
      "Música Aquática, HWV 348–350",
      "Música para os Reais Fogos de Artifício, HWV 351",
      "Giulio Cesare in Egitto, HWV 17",
    ],
    keyMasterpieces: [
      "O Messias ('Aleluia')",
      "Zadok the Priest",
    ],
    curiosities: [
      "Compôs todo o oratório O Messias em apenas vinte e quatro dias no verão de 1741.",
    ],
    influence:
      "Inspirou diretamente o formato monumental dos oratórios A Criação de Haydn e Elias de Mendelssohn.",
    artisticLegacy:
      "Símbolo máximo da dramaturgia vocal e orquestral barroca em solo britânico.",
    relatedSlugs: ["johann-sebastian-bach", "antonio-vivaldi", "farinelli"],
    listeningGuides: [
      "Perceba a alternância entre homofonia triunfante e entradas fugais no coro Aleluia de O Messias.",
    ],
    bibliography: [
      "Burrows, Donald. Handel.",
    ],
  },
  {
    id: "comp-wagner",
    slug: "richard-wagner",
    name: "Richard Wagner",
    birthYear: 1813,
    deathYear: 1883,
    nationality: "Alemão",
    periodSlug: "romantic",
    featured: false,
    biography:
      "Compositor, libretista e teórico teatral que concebeu a 'Obra de Arte Total' (Gesamtkunstwerk) e ergueu seu próprio teatro em Bayreuth.",
    historicalContext:
      "Transformou a ópera europeia do século XIX ao substituir números fechados pela melodia infinita sinfônica.",
    musicalTraining:
      "Estudou em Leipzig sob Christian Theodor Weinlig e formou-se sobretudo na regência de teatros alemães.",
    musicalLanguage:
      "Rede complexa de Leitmotifs (motivos condutores) e suspensão harmônica cromática exemplificada pelo célebre Acorde de Tristão.",
    majorCompositions: [
      "O Anel do Nibelungo (Tetralogia)",
      "Tristão e Isolda",
      "Os Mestres Cantores de Nuremberg",
      "Parsifal",
    ],
    keyMasterpieces: [
      "Prelúdio e Liebestod de Tristão e Isolda",
      "Cavalgada das Valquírias",
    ],
    curiosities: [
      "Mandou construir em Bayreuth um fosso de orquestra oculto sob o palco para equilibrar o som monumental com os cantores.",
    ],
    influence:
      "Desencadeou tanto a emancipação cromática de Mahler e Schoenberg quanto a reação impressionista de Debussy.",
    artisticLegacy:
      "Revolucionou a orquestração operística e influenciou até a linguagem dos leitmotifs no cinema sinfônico moderno.",
    relatedSlugs: ["franz-liszt", "giuseppe-verdi", "claude-debussy"],
    listeningGuides: [
      "Acompanhe o desejo harmônico contínuo na abertura do Prelúdio de Tristão e Isolda.",
    ],
    bibliography: [
      "Millington, Barry. The Wagner Compendium.",
    ],
  },
  {
    id: "comp-verdi",
    slug: "giuseppe-verdi",
    name: "Giuseppe Verdi",
    birthYear: 1813,
    deathYear: 1901,
    nationality: "Italiano",
    periodSlug: "romantic",
    featured: false,
    biography:
      "Figura máxima da ópera italiana do século XIX e emblema cultural do Risorgimento, evoluiu do bel canto dramático para obras-primas contínuas em Otello e Falstaff.",
    historicalContext:
      "Sua música expressou anseios de liberdade e paixão humana em teatros de Milão, Veneza, Paris e São Petersburgo.",
    musicalTraining:
      "Rejeitado pelo Conservatório de Milão na juventude por questões de idade e residência, estudou particularmente com Vincenzo Lavigna.",
    musicalLanguage:
      "Vocalidade apaixonada, concisão teatral fulminante e orquestração cada vez mais refinada e psicológica.",
    majorCompositions: [
      "La Traviata (1853)",
      "Rigoletto (1851)",
      "Aida (1871)",
      "Messa da Requiem (1874)",
      "Otello (1887)",
    ],
    keyMasterpieces: [
      "La Traviata",
      "Messa da Requiem",
      "Otello",
    ],
    curiosities: [
      "O coro 'Va, pensiero' de Nabucco tornou-se um hino patriótico extraoficial da unificação italiana.",
    ],
    influence:
      "Moldou Giacomo Puccini e todo o teatro lírico verista italiano.",
    artisticLegacy:
      "Referência imortal da dramaturgia operística universal.",
    relatedSlugs: ["richard-wagner"],
    listeningGuides: [
      "Observe a fusão de fervor operístico e rigor sacro no Dies Irae do Réquiem.",
    ],
    bibliography: [
      "Budden, Julian. The Operas of Verdi.",
    ],
  },
  {
    id: "comp-mendelssohn",
    slug: "felix-mendelssohn",
    name: "Felix Mendelssohn",
    birthYear: 1809,
    deathYear: 1847,
    nationality: "Alemão",
    periodSlug: "romantic",
    featured: false,
    biography:
      "Prodígio de cultura enciclopédica, fundador do Conservatório de Leipzig e regente responsável por reintroduzir J.S. Bach nas salas de concerto europeias.",
    historicalContext:
      "Equilibrou a clareza clássica de Mozart e Beethoven com o colorido literário e paisagístico romântico.",
    musicalTraining:
      "Estudou contraponto severo com Carl Friedrich Zelter em Berlim desde a infância.",
    musicalLanguage:
      "Texturas aéreas e feéricas em scherzos, arquitetura límpida e lirismo cantabile em suas Romanças sem Palavras.",
    majorCompositions: [
      "Concerto para Violino em Mi menor, Op. 64",
      "Sonho de uma Noite de Verão, Op. 61",
      "Sinfonia Nº 4 'Italiana', Op. 90",
      "Elias (Oratório), Op. 70",
    ],
    keyMasterpieces: [
      "Concerto para Violino, Op. 64",
      "Abertura As Hébridas, Op. 26",
    ],
    curiosities: [
      "Compôs a refinada Abertura de Sonho de uma Noite de Verão aos dezessete anos.",
    ],
    influence:
      "Elevou a profissão do regente moderno à frente da Orquestra Gewandhaus de Leipzig.",
    artisticLegacy:
      "Modelo de equilíbrio formal, elegância orquestral e preservação histórica.",
    relatedSlugs: ["johann-sebastian-bach", "robert-schumann"],
    listeningGuides: [
      "Note no Concerto para Violino a entrada imediata do solista já no segundo compasso e a cadenza antes da recapitulação.",
    ],
    bibliography: [
      "Todd, R. Larry. Mendelssohn: A Life in Music.",
    ],
  },
  {
    id: "comp-schumann",
    slug: "robert-schumann",
    name: "Robert Schumann",
    birthYear: 1810,
    deathYear: 1856,
    nationality: "Alemão",
    periodSlug: "romantic",
    featured: false,
    biography:
      "Compositor e influente crítico literário fundador da revista Neue Zeitschrift für Musik, traduziu poesia romântica para ciclos de piano e Lieder.",
    historicalContext:
      "Encarnou o diálogo entre música e literatura fantástica de Jean Paul e E.T.A. Hoffmann, ao lado de sua esposa, a célebre pianista Clara Schumann.",
    musicalTraining:
      "Abandonou o Direito para estudar piano com Friedrich Wieck; após lesão na mão direita, consagrou-se integralmente à composição e crítica.",
    musicalLanguage:
      "Miniaturas poéticas ligadas por cifras musicais e personagens imaginários contrapostos: o impetuoso Florestan e o sonhador Eusebius.",
    majorCompositions: [
      "Carnaval, Op. 9",
      "Cenas Infantis (Kinderszenen), Op. 15",
      "Dichterliebe (Amor de Poeta), Op. 48",
      "Concerto para Piano em Lá menor, Op. 54",
    ],
    keyMasterpieces: [
      "Carnaval, Op. 9",
      "Dichterliebe, Op. 48",
    ],
    curiosities: [
      "Em 1840, ano de seu casamento com Clara, compôs mais de cem canções (Lieder) em verdadeiro jorro criativo.",
    ],
    influence:
      "Descobriu e lançou o jovem Johannes Brahms ao público europeu em 1853.",
    artisticLegacy:
      "Mestre supremo do ciclo poético romântico para piano e voz.",
    relatedSlugs: ["johannes-brahms", "frederic-chopin", "felix-mendelssohn"],
    listeningGuides: [
      "Observe como o piano comenta e completa psicologicamente a linha vocal nos posfácios de Dichterliebe.",
    ],
    bibliography: [
      "Jensen, Eric Frederick. Schumann.",
    ],
  },
  {
    id: "comp-rachmaninoff",
    slug: "sergei-rachmaninoff",
    name: "Sergei Rachmaninoff",
    birthYear: 1873,
    deathYear: 1943,
    nationality: "Russo / Americano",
    periodSlug: "romantic",
    featured: false,
    biography:
      "Um dos maiores pianistas virtuoses do século XX e último grande porta-voz do sinfonismo tardo-romântico russo, conciliou nostalgia litúrgica ortodoxa e arrebatamento lírico.",
    historicalContext:
      "Exilado da Rússia após a Revolução de 1917, construiu carreira lendária em turnês internacionais radicado nos Estados Unidos.",
    musicalTraining:
      "Conservatório de Moscou sob Nikolai Zverev, Sergei Taneyev e Anton Arensky, formando-se com a Grande Medalha de Ouro.",
    musicalLanguage:
      "Largos arpejos de acordes amplos, polifonia melódica espessa e citação recorrente da melodia medieval Dies Irae.",
    majorCompositions: [
      "Concerto para Piano Nº 2 em Dó menor, Op. 18",
      "Concerto para Piano Nº 3 em Ré menor, Op. 30",
      "Rapsódia sobre um Tema de Paganini, Op. 43",
      "Vésperas (Vigília Noturna), Op. 37",
    ],
    keyMasterpieces: [
      "Concerto para Piano Nº 2, Op. 18",
      "Variação XVIII da Rapsódia de Paganini",
    ],
    curiosities: [
      "Dedicou o Concerto Nº 2 ao médico Dr. Nikolai Dahl, cuja hipnoterapia ajudou-o a superar um bloqueio criativo de três anos.",
    ],
    influence:
      "Definiu padrões modernos de interpretação pianística e cativou gerações inteiras de concertistas.",
    artisticLegacy:
      "Ponte suprema entre o lirismo romântico do século XIX e a sala de concertos moderna.",
    relatedSlugs: ["pyotr-ilyich-tchaikovsky", "frederic-chopin", "franz-liszt"],
    listeningGuides: [
      "Sinta os acordes iniciais semelhantes a sinos de catedral russa no Concerto Nº 2.",
    ],
    bibliography: [
      "Martyn, Barrie. Rachmaninoff: Composer, Pianist, Conductor.",
    ],
  },
  {
    id: "comp-schubert",
    slug: "franz-schubert",
    name: "Franz Schubert",
    birthYear: 1797,
    deathYear: 1828,
    nationality: "Austríaco",
    periodSlug: "romantic",
    featured: false,
    biography:
      "Em apenas trinta e um anos de vida em Viena, Schubert compôs mais de seiscentos Lieder, grandes sinfonias e obras de câmara que unem clareza clássica a profundeza íntima.",
    historicalContext:
      "Cercado por poetas e artistas nas famosas reuniões chamadas 'Schubertíadas', longe dos grandes cargos oficiais.",
    musicalTraining:
      "Konvikt Imperial de Viena, estudando composição diretamente com Antonio Salieri.",
    musicalLanguage:
      "Rápidas modulações por terças mediantes, alternâncias instantâneas entre modo maior e menor e cantabilidade infinita.",
    majorCompositions: [
      "Winterreise (Viagem de Inverno), D. 911",
      "Sinfonia Nº 8 'Inacabada', D. 759",
      "Quinteto de Cordas em Dó maior, D. 956",
      "Erlkönig, D. 328",
    ],
    keyMasterpieces: [
      "Winterreise, D. 911",
      "Quinteto em Dó maior, D. 956",
    ],
    curiosities: [
      "Carregava tanto respeito por Beethoven que se tornou um dos portadores de tocha no funeral do mestre em 1827.",
    ],
    influence:
      "Elevou o acompanhamento pianístico da canção a parceiro dramático equivalente ao canto.",
    artisticLegacy:
      "Referência eterna do Lied alemão e da música de câmara poética.",
    relatedSlugs: ["ludwig-van-beethoven", "wolfgang-amadeus-mozart", "johannes-brahms"],
    listeningGuides: [
      "Observe as galopantes oitavas do piano retratando o cavalo na noite em Erlkönig.",
    ],
    bibliography: [
      "Gibbs, Christopher H. The Life of Schubert.",
    ],
  },
  {
    id: "comp-saint-saens",
    slug: "camille-saint-saens",
    name: "Camille Saint-Saëns",
    birthYear: 1835,
    deathYear: 1921,
    nationality: "Francês",
    periodSlug: "romantic",
    featured: false,
    biography:
      "Prodígio parisiense, organista da Igreja da Madeleine, cientista amador e cofundador da Société Nationale de Musique para fomentar a música instrumental francesa.",
    historicalContext:
      "Ponte sólida entre o equilíbrio neoclássico francês e os poemas sinfônicos do final do século XIX.",
    musicalTraining:
      "Conservatório de Paris (órgão e composição); amigo próximo de Franz Liszt e mestre de Gabriel Fauré.",
    musicalLanguage:
      "Elegância contrapontística clara, orquestração colorida precisa e energia motriz vibrante.",
    majorCompositions: [
      "Sinfonia Nº 3 em Dó menor 'Com Órgão', Op. 78",
      "Danse Macabre, Op. 40",
      "O Carnaval dos Animais",
      "Sansão e Dalila, Op. 47",
    ],
    keyMasterpieces: [
      "Sinfonia Nº 3 'Com Órgão'",
      "O Cisne (O Carnaval dos Animais)",
    ],
    curiosities: [
      "Estreou em recital aos dez anos oferecendo como bis qualquer uma das 32 sonatas de Beethoven de memória.",
    ],
    influence:
      "Formou Gabriel Fauré e renovou a tradição sinfônica francesa.",
    artisticLegacy:
      "Arquitetura clara e refinamento instrumental francês exemplares.",
    relatedSlugs: ["claude-debussy", "franz-liszt"],
    listeningGuides: [
      "Escute a entrada arrebatadora do órgão em acorde pleno de Dó maior no Finale da Sinfonia Nº 3.",
    ],
    bibliography: [
      "Studd, Stephen. Saint-Saëns: A Critical Biography.",
    ],
  },
  {
    id: "comp-monteverdi",
    slug: "claudio-monteverdi",
    name: "Claudio Monteverdi",
    birthYear: 1567,
    deathYear: 1643,
    nationality: "Italiano",
    periodSlug: "renaissance",
    featured: false,
    biography:
      "Nascido em Cremona e ativo nas cortes de Mântua e como Maestro di Cappella da Basílica de São Marcos em Veneza, Claudio Monteverdi conduziu a transição histórica do Renascimento polifônico para o Barroco operístico.",
    historicalContext:
      "Defendeu a 'Seconda Prattica', sustentando que o texto poético e os afetos dramáticos devem governar as regras da harmonia e dissonância.",
    musicalTraining:
      "Discípulo de Marc'Antonio Ingegneri na Catedral de Cremona, publicando sua primeira coletânea de motetos aos quinze anos.",
    musicalLanguage:
      "Mestre tanto do contraponto vocal polifônico (Prima Prattica) quanto do estilo recitativo expressivo, do baixo contínuo e do estilo concitato instrumental.",
    majorCompositions: [
      "L'Orfeo, Favola in Musica (SV 318, 1607)",
      "Vespro della Beata Vergine (1610)",
      "Oito Livros de Madrigais (1587–1638)",
      "L'incoronazione di Poppea (1642)",
    ],
    keyMasterpieces: [
      "L'Orfeo (1607)",
      "Vespro della Beata Vergine (1610)",
      "Lamento della Ninfa",
    ],
    curiosities: [
      "Inovou a técnica das cordas ao introduzir o pizzicato e o tremolo rápido (stilo concitato) no Combattimento di Tancredi e Clorinda em 1624.",
    ],
    influence:
      "Fundamentou a ópera como grande gênero dramático ocidental.",
    artisticLegacy:
      "Considerado o primeiro grande gênio operístico da história da música ocidental.",
    relatedSlugs: ["antonio-vivaldi", "george-frideric-handel"],
    listeningGuides: [
      "Ouça a fanfarra solene da Toccata de abertura de L'Orfeo e a súbita intimidade expressiva do recitativo de Orfeu.",
    ],
    bibliography: [
      "Fabbri, Paolo. Monteverdi.",
      "Carter, Tim. Monteverdi's Musical Theatre.",
    ],
  },
  {
    id: "comp-pachelbel",
    slug: "johann-pachelbel",
    name: "Johann Pachelbel",
    birthYear: 1653,
    deathYear: 1706,
    nationality: "Alemão",
    periodSlug: "baroque",
    featured: false,
    biography:
      "Nascido em Nuremberg, Johann Pachelbel foi um dos maiores organistas e pedagogos do Barroco alemão central, atuando em Viena, Eisenach, Erfurt e na Igreja de São Sebaldo em Nuremberg.",
    historicalContext:
      "Conduziu o estilo do órgão do sul da Alemanha à clareza contrapontística, ligando diretamente a tradição de Frescobaldi à família Bach.",
    musicalTraining:
      "Estudou em Altdorf, Regensburg e na Catedral de Santo Estêvão em Viena sob Johann Kaspar Kerll.",
    musicalLanguage:
      "Clareza melódica transparente, fugas cantáveis e tratamento engenhoso de variações sobre corais e baixos ostinatos.",
    majorCompositions: [
      "Cânone e Giga em Ré maior, P. 37",
      "Hexachordum Apollinis (1699)",
      "Chacona em Fá menor",
      "Prelúdios de Coral e Magnificats",
    ],
    keyMasterpieces: [
      "Cânone em Ré maior, P. 37",
      "Chacona em Fá menor",
    ],
    curiosities: [
      "Ensinou Johann Christoph Bach em Erfurt, que por sua vez passou essa técnica tecladista diretamente ao irmão caçula Johann Sebastian Bach.",
      "Seu Cânone em Ré maior ficou praticamente esquecido por quase dois séculos até ser redescoberto no século XX.",
    ],
    influence:
      "Moldou a técnica de prelúdio coral e fuga que floresceria na obra organística de J.S. Bach.",
    artisticLegacy:
      "Autor da progressão harmônica canônica mais reconhecida da música ocidental.",
    relatedSlugs: ["johann-sebastian-bach", "george-frideric-handel"],
    listeningGuides: [
      "Acompanhe os 28 compassos em que três violinos entram em cânone estrito sobre as 8 notas fixas do baixo.",
    ],
    bibliography: [
      "Welter, Kathryn J. Johann Pachelbel: Organist, Teacher, Composer.",
    ],
  },
  {
    id: "comp-tartini",
    slug: "giuseppe-tartini",
    name: "Giuseppe Tartini",
    birthYear: 1692,
    deathYear: 1770,
    nationality: "Italiano",
    periodSlug: "baroque",
    featured: false,
    biography:
      "Violinista lendário, teórico acústico e fundador da 'Escola das Nações' em Pádua, Giuseppe Tartini uniu a tradição barroca italiana à sensibilidade galante pré-clássica.",
    historicalContext:
      "Como mestre de capela da Basílica de Santo Antônio em Pádua, formou discípulos vindos de toda a Europa.",
    musicalTraining:
      "Formação jurídica em Pádua e aperfeiçoamento autodidata do violino durante um retiro em Assis.",
    musicalLanguage:
      "Lirismo cantabile vocalizado, aperfeiçoamento técnico das arcadas e virtuosismo extremo em cordas duplas e trinados.",
    majorCompositions: [
      "Sonata para Violino em Sol menor 'Il trillo del diavolo'",
      "Sonata em Sol menor 'Didone abbandonata'",
      "L'arte dell'arco (50 variações sobre Corelli)",
      "Mais de 130 Concertos para Violino",
    ],
    keyMasterpieces: [
      "Sonata 'Il trillo del diavolo'",
      "L'arte dell'arco",
    ],
    curiosities: [
      "Descobriu os 'terceiros sons' (sons diferenciais acústicos gerados ao tocar cordas duplas afinadas), conhecidos como tons de Tartini.",
      "Relatou ter concebido a Sonata 'Il trillo del diavolo' após sonhar com o diabo executando trinados vertiginosos em seu violino.",
    ],
    influence:
      "Padrão técnico direto para a escola moderna de violino e referência em acústica musical.",
    artisticLegacy:
      "Ponte essencial entre Corelli, Vivaldi e a escola virtuose de Paganini.",
    relatedSlugs: ["antonio-vivaldi", "johann-sebastian-bach"],
    listeningGuides: [
      "Observe o contraste entre o tema siciliano melancólico e os extensos trinados sobre vozes paralelas na Sonata 'Il trillo del diavolo'.",
    ],
    bibliography: [
      "Brainard, Paul. Le sonate per violino di Giuseppe Tartini.",
    ],
  },
  {
    id: "comp-farinelli",
    slug: "farinelli",
    name: "Farinelli (Carlo Broschi)",
    birthYear: 1705,
    deathYear: 1782,
    nationality: "Italiano",
    periodSlug: "baroque",
    featured: false,
    biography:
      "Nascido Carlo Maria Michelangelo Nicola Broschi em Andria e célebre sob o nome artístico Farinelli, foi o cantor lírico mais admirado do Barroco europeu, além de autor de árias e peças vocais e conselheiro cultural da corte espanhola.",
    historicalContext:
      "Triunfou nos teatros de Nápoles, Roma, Veneza e Londres antes de permanecer mais de duas décadas na corte de Madri cantando privadamente para os reis Filipe V e Fernando VI.",
    musicalTraining:
      "Formado no Conservatório dei Poveri di Gesù Cristo em Nápoles por Nicola Porpora.",
    musicalLanguage:
      "Extensão vocal lendária de mais de três oitavas, controle absoluto do fôlego (messa di voce), agilidade pirotécnica em árias da capo e cadenzas autógrafas.",
    majorCompositions: [
      "Ária 'Ossequioso ringraziamento'",
      "Recitativos e Árias com cadenzas autógrafas (Arquivo de Madri)",
      "Cadenzas ornamentadas sobre obras de Riccardo Broschi e Hasse",
    ],
    keyMasterpieces: [
      "Son qual nave che agitata (execução de referência)",
      "Alto Giove (de Polifemo, de Porpora)",
    ],
    curiosities: [
      "Em Madri, cantava todas as noites quatro árias específicas para aliviar a melancolia profunda do rei Filipe V.",
      "Manteve amizade epistolar vitalícia com o libretista Pietro Metastasio e recebeu em Bolonha visitas de Mozart e Casanova.",
    ],
    influence:
      "Definiu o ápice técnico e expressivo da arte vocal italiana do século XVIII (bel canto barroco).",
    artisticLegacy:
      "Ícone histórico da técnica respiratória, ornamentação e mecenato musical europeu.",
    relatedSlugs: ["george-frideric-handel", "antonio-vivaldi"],
    listeningGuides: [
      "Estude as cadenzas registradas de Farinelli para compreender como o solista improvisava saltos de quase duas oitavas na retomada das árias da capo.",
    ],
    bibliography: [
      "Haböck, Franz. Die Gesangskunst der Kastraten.",
      "Heartz, Daniel. From Garrick to Gluck: Essays on Opera in the Age of Enlightenment.",
    ],
  },
  {
    id: "comp-boccherini",
    slug: "luigi-boccherini",
    name: "Luigi Boccherini",
    birthYear: 1743,
    deathYear: 1805,
    nationality: "Italiano",
    periodSlug: "classical",
    featured: false,
    biography:
      "Nascido em Lucca e estabelecido durante décadas em Madri sob proteção do Infante Dom Luís de Bourbon, Luigi Boccherini foi violoncelista virtuoso e um dos mestres máximos da música de câmara do Classicismo.",
    historicalContext:
      "Desenvolveu em paralelo a Joseph Haydn uma linguagem camerística singular, enriquecida pelas danças espanholas e pela escrita para dois violoncelos.",
    musicalTraining:
      "Instruído no violoncelo por seu pai Leopoldo Boccherini e em Roma por Giovanni Battista Costanzi.",
    musicalLanguage:
      "Graciosidade do estilo galante, sonoridade quente e aveludada de dois violoncelos, efeitos percussivos ibéricos e ornamentação delicada.",
    majorCompositions: [
      "Quinteto de Cordas em Mi maior, Op. 11 Nº 5 (G. 275 — Minueto Célebre)",
      "Quinteto com Violão em Ré maior, G. 448 ('Fandango')",
      "Concerto para Violoncelo Nº 9 em Si bemol maior, G. 482",
      "Musica notturna delle strade di Madrid, G. 324",
    ],
    keyMasterpieces: [
      "Minueto do Quinteto Op. 11 Nº 5, G. 275",
      "Quinteto 'Fandango', G. 448",
    ],
    curiosities: [
      "Compôs mais de 100 quintetos de cordas adotando uma formação própria com dois violoncelos em vez de duas violas.",
      "Em 'Musica notturna delle strade di Madrid', imitou com cordas o toque de recolher, sinos noturnos e violões das ruas madrilenhas.",
    ],
    influence:
      "Consolidou o repertório solista do violoncelo clássico e integrou o idioma espanhol à música de câmara europeia.",
    artisticLegacy:
      "Catalogado por Yves Gérard (índice G.), permanece entre os pilares da música de câmara do século XVIII.",
    relatedSlugs: ["joseph-haydn", "wolfgang-amadeus-mozart"],
    listeningGuides: [
      "Aprecie no Quinteto G. 448 a integração rítmica das castanholas e dos rasgueados do violão sobre as cordas.",
    ],
    bibliography: [
      "Speck, Christian. Boccherini Studies.",
      "Gérard, Yves. Thematic, Bibliographical and Critical Catalogue of the Works of Luigi Boccherini.",
    ],
  },
];
