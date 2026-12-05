import type { DigitalProduct } from "./types.ts";

interface EditionChapter {
  title: string;
  body: string;
  exercise?: string;
}

interface EditionStudyContent {
  subtitle: string;
  editionCode: string;
  chapters: EditionChapter[];
  bibliography: string[];
}

const EDITION_CONTENTS: Record<string, EditionStudyContent> = {
  "complete-classical-harmony-workbook": {
    subtitle: "Manual de Conservatório — Análise Funcional, Condução SATB e Modulação",
    editionCode: "CMA-ED-001",
    chapters: [
      {
        title: "Capítulo 1 — Tríades, Inversões e Cifrado Baixo Contínuo",
        body: "Na escrita tonal clássica a quatro vozes (Soprano, Contralto, Tenor e Baixo), a clareza acústica depende do dobramento equilibrado da fundamental em tríades no estado fundamental e da resolução rigorosa das sensíveis. Na primeira inversão (6), evita-se dobrar a terça quando esta funciona como sensível; na segunda inversão (6/4), trata-se o intervalo de quarta com o baixo como dissonância estrutural sujeita a preparação e resolução cadencial.",
        exercise:
          "Exercício 1.1: Realize em SATB a progressão I – I6 – IV – V6/4 – V5/3 – I na tonalidade de Fá Maior, mantendo todas as vozes dentro de suas extensões idiomáticas e sem quintas ou oitavas paralelas.",
      },
      {
        title: "Capítulo 2 — Cadências Tonal-Funcionais e Sétima da Dominante",
        body: "O acorde de V7 contém o trítono entre o 7º grau (sensível) e o 4º grau (sétima do acorde). Sua resolução normativa exige que a sensível ascenda um semitom à tônica enquanto a sétima desce por grau conjunto à terça da tônica. Em cadências deceptivas (V7 – vi), a fundamental da submediante substitui a tônica esperada enquanto a sensível continua resolvendo regularmente.",
        exercise:
          "Exercício 1.2: Analise por algarismos romanos os primeiros 8 compassos da Sonata em Dó Maior, K. 545 de W.A. Mozart, identificando o baixo de Alberti e o ponto exato de semicadência.",
      },
      {
        title: "Capítulo 3 — Modulação para Tonalidades Vizinhas e Acordes Pivotais",
        body: "A transição modulatória no Classicismo raramente ocorre por ruptura abrupta; utiliza-se um acorde diatônico comum entre a tonalidade de partida e a de chegada (acorde pivô) imediatamente antes de apresentar a nota característica alterada da nova dominante (como o Fá# ao modular de Dó Maior para Sol Maior).",
      },
    ],
    bibliography: [
      "Aldwell, Edward & Schachter, Carl. Harmony and Voice Leading.",
      "Schoenberg, Arnold. Harmonia (Trad. Marden Maluf, Editora UNESP).",
      "Piston, Walter. Harmony (5ª Edição).",
    ],
  },
  "bach-to-debussy-history-compendium": {
    subtitle: "Compêndio Cronológico das Oito Eras da Música Erudita Ocidental",
    editionCode: "CMA-ED-002",
    chapters: [
      {
        title: "Parte I — Da Monodia Medieval à Polifonia Renascentista",
        body: "Da sistematização da pauta por Guido d'Arezzo no século XI até as missas imitativas de Josquin des Prez e Giovanni Pierluigi da Palestrina, a música ocidental conquistou a representação precisa do tempo e da altura, permitindo arquiteturas polifônicas com controle estrito das dissonâncias.",
      },
      {
        title: "Parte II — O Teatro dos Afetos Barroco e a Síntese Clássica",
        body: "Entre 1600 e 1750, o nascimento da ópera florentina e a codificação do baixo contínuo transformaram a retórica musical. Na sequência, o Iluminismo vienense (Haydn, Mozart, Beethoven) consolidou a forma sonata-allegro e o quarteto de cordas como veículos de drama instrumental absoluto.",
      },
      {
        title: "Parte III — Subjetivismo Romântico, Impressionismo e Século XX",
        body: "De Chopin e Liszt a Wagner e Mahler, o cromatismo expandiu a orquestra sinfônica até os limites do sistema tonal. A resposta simbolista de Claude Debussy (1889–1918) libertou o acorde como cor autônoma, abrindo caminho para o modernismo rítmico e as vanguardas contemporâneas.",
      },
    ],
    bibliography: [
      "Grout, Donald Jay & Palisca, Claude V. História da Música Ocidental.",
      "Taruskin, Richard. Oxford History of Western Music.",
      "Rosen, Charles. The Classical Style.",
    ],
  },
  "piano-technique-and-etude-companion": {
    subtitle: "Metodologia de Conservatório — Ergonomia, Peso Natural e Pedalização",
    editionCode: "CMA-ED-003",
    chapters: [
      {
        title: "Capítulo 1 — Mecânica do Braço, Punho Livre e Articulação Digital",
        body: "A produção sonora cantabile ao piano nasce da queda gravitacional controlada do peso do braço até a ponta firme dos dedos, evitando fixação muscular no antebraço. Movimentos circulares suaves de punho integram agrupamentos de notas em único gesto respiratório.",
        exercise:
          "Rotina Diária: Pratique as primeiras 4 invenções a duas vozes de J.S. Bach com mãos separadas em dinâmica piano, destacando o sujeito em cada entrada.",
      },
      {
        title: "Capítulo 2 — Pedal Sincopado, Meia-Pedalização e Cantabile Romântico",
        body: "Nos Noturnos de Chopin e nas peças líricas de Schumann, o pedal direito deve baixar frações de segundo após o ataque da nova harmonia (pedal sincopado), garantindo ligação plena da melodia sem misturar ressonâncias incompatíveis.",
      },
    ],
    bibliography: [
      "Neuhaus, Heinrich. A Arte do Piano.",
      "Sandor, Gyorgy. On Piano Playing.",
      "Eigeldinger, Jean-Jacques. Chopin: Pianist and Teacher.",
    ],
  },
  "violin-bow-mechanics-and-intonation-manual": {
    subtitle: "Manual Técnico de Cordas — Ponto de Contato, Golpes de Arco e Afinação",
    editionCode: "CMA-ED-004",
    chapters: [
      {
        title: "Capítulo 1 — Equilíbrio Entre Velocidade, Peso e Ponto de Contato",
        body: "O som focado no violino resulta da equação contínua entre três variáveis: velocidade do arco, peso natural do braço direito (transmitido via pronação do indicador) e distância até o cavalete (cinco faixas clássicas de sonoridade).",
        exercise:
          "Estudo de Cordas Soltas: Execute notas longas de 8 tempos a 60 BPM mantendo a crina paralela ao cavalete em todo o curso do talão à ponta.",
      },
      {
        title: "Capítulo 2 — Mudanças de Posição e Afinação Pitagórica vs. Justa",
        body: "Em passagens melódicas expressivas, a afinação tende a estreitar semitons sensíveis (afinação expressiva), enquanto acordes de cordas duplas exigem terças e sextas ajustadas acusticamente pela eliminação de batimentos.",
      },
    ],
    bibliography: [
      "Flesch, Carl. The Art of Violin Playing.",
      "Galamian, Ivan. Principles of Violin Playing and Teaching.",
      "Fischer, Simon. Basics & Practice.",
    ],
  },
  "symphonic-score-analysis-collection": {
    subtitle: "Análises Estruturais Compasso a Compasso do Repertório Sinfônico",
    editionCode: "CMA-ED-005",
    chapters: [
      {
        title: "Estudo I — W.A. Mozart: Sinfonia Nº 40 em Sol Menor, K. 550 (1º Movimento)",
        body: "Abertura imediata com figuração ofegante de semínima–colcheia sobre pulso agitado nas violas. A transição modular conduz ao relativo Si bemol maior, onde o segundo tema lírico contrasta cromatismos descendentes entre cordas e madeiras.",
      },
      {
        title: "Estudo II — L. van Beethoven: Sinfonia Nº 5 em Dó Menor, Op. 67",
        body: "Compressão motívica total em torno da célula curto-curto-curto-longo. Na transição contínua do III para o IV movimento, o tímpano sustenta um pedal de Dó menor sobre fragmentos temáticos antes da irrupção em Dó maior com trombones.",
      },
      {
        title: "Estudo III — Johannes Brahms: Sinfonia Nº 4 em Mi Menor, Op. 98",
        body: "Síntese extraordinária entre o desenvolvimento contínuo romântico e a forma barroca da passacaglia/chacona no IV movimento: 30 variações contínuas sobre um baixo ostinato cromatizado derivado da Cantata BWV 150 de Bach.",
      },
    ],
    bibliography: [
      "Rosen, Charles. Sonata Forms.",
      "Tovey, Donald Francis. Essays in Musical Analysis.",
    ],
  },
  "classical-appreciation-listener-ebook": {
    subtitle: "O Ouvinte Informado — Guia Essencial de Gêneros, Catálogos e Concertos",
    editionCode: "CMA-ED-006",
    chapters: [
      {
        title: "Capítulo 1 — Decifrando Títulos, Tonalidades e Números de Catálogo",
        body: "Entender o nome de uma obra clássica revela seu mapa inteiro: gênero (Sinfonia, Concerto, Quarteto), numeração cronológica (Opus, BWV para Bach, K. para Mozart, D. para Schubert, RV para Vivaldi), tonalidade principal e designação formal dos movimentos.",
      },
      {
        title: "Capítulo 2 — Como Escutar uma Sinfonia e um Concerto em Sala de Concertos",
        body: "Em uma sinfonia em quatro movimentos, cada parte cumpre um papel dramático distinto: conflito inicial (Allegro em forma sonata), contemplação lírica (Adagio/Andante), dança ou energia rítmica (Minueto ou Scherzo) e resolução conclusiva (Finale em Rondó ou Sonata).",
      },
    ],
    bibliography: [
      "Copland, Aaron. Como Ouvir e Entender Música.",
      "Bernstein, Leonard. The Joy of Music.",
    ],
  },
};

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderDigitalEditionHtml(product: DigitalProduct): string {
  const study = EDITION_CONTENTS[product.slug] || {
    subtitle: product.category,
    editionCode: `CMA-${product.id.toUpperCase()}`,
    chapters: [
      {
        title: "Nota Editorial da Edição",
        body: product.description,
      },
    ],
    bibliography: ["Acervo Pedagógico da CLASSICAL MUSIC ACADEMY."],
  };

  const chaptersHtml = study.chapters
    .map(
      (ch) => `
      <section class="chapter">
        <h2>${escapeHtml(ch.title)}</h2>
        <p>${escapeHtml(ch.body)}</p>
        ${ch.exercise ? `<div class="exercise"><strong>Prática Guiada:</strong> ${escapeHtml(ch.exercise)}</div>` : ""}
      </section>`
    )
    .join("\n");

  const highlightsHtml = product.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("\n");
  const bibHtml = study.bibliography.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n");

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(product.title)} — CLASSICAL MUSIC ACADEMY</title>
  <style>
    body { font-family: Georgia, "Times New Roman", serif; background: #FAF8F3; color: #17131A; max-width: 820px; margin: 40px auto; padding: 32px; line-height: 1.7; }
    header { border-bottom: 2px solid #541F32; padding-bottom: 20px; margin-bottom: 32px; }
    .kicker { font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #541F32; font-weight: 700; }
    h1 { font-size: 32px; margin: 8px 0; color: #17131A; }
    .subtitle { font-style: italic; color: #541F32; font-size: 17px; margin: 0; }
    .meta { margin-top: 12px; font-family: system-ui, sans-serif; font-size: 12px; color: #555; }
    .box { background: #F0E9DC; border: 1px solid rgba(84,31,50,0.25); padding: 18px 22px; border-radius: 6px; margin-bottom: 28px; }
    .chapter { margin-bottom: 30px; }
    h2 { color: #541F32; font-size: 22px; border-bottom: 1px solid rgba(84,31,50,0.2); padding-bottom: 6px; }
    .exercise { background: #17131A; color: #F0E9DC; padding: 14px 18px; border-radius: 6px; margin-top: 14px; font-size: 14px; }
    .exercise strong { color: #E4C78B; }
    footer { margin-top: 48px; padding-top: 18px; border-top: 1px solid rgba(84,31,50,0.25); font-family: system-ui, sans-serif; font-size: 12px; color: #555; }
    .print-bar { font-family: system-ui, sans-serif; margin-bottom: 24px; }
    .print-btn { background: #541F32; color: #E4C78B; border: none; padding: 10px 18px; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; }
    @media print { .print-bar { display: none; } body { margin: 0; background: #fff; } }
  </style>
</head>
<body>
  <div class="print-bar">
    <button class="print-btn" onclick="window.print()">Imprimir / Salvar em PDF</button>
  </div>
  <header>
    <div class="kicker">CLASSICAL MUSIC ACADEMY · A ARTE DA MÚSICA. A CIÊNCIA DO SOM.</div>
    <h1>${escapeHtml(product.title)}</h1>
    <p class="subtitle">${escapeHtml(study.subtitle)}</p>
    <div class="meta">Categoria: ${escapeHtml(product.category)} · Código da Edição: ${escapeHtml(study.editionCode)}</div>
  </header>
  <div class="box">
    <strong>Escopo desta Edição:</strong>
    <p>${escapeHtml(product.description)}</p>
    <ul>${highlightsHtml}</ul>
  </div>
  ${chaptersHtml}
  <section class="chapter">
    <h2>Referências Bibliográficas Recomendadas</h2>
    <ul>${bibHtml}</ul>
  </section>
  <footer>
    © ${new Date().getFullYear()} CLASSICAL MUSIC ACADEMY — Material digital licenciado para estudo individual do assinante/comprador.
  </footer>
</body>
</html>`;
}
