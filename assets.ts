export const ACADEMY_IMAGES = {
  heroHall: "/src/assets/images/hero_concert_hall_1796438901808.jpg",
  grandPiano: "/src/assets/images/grand_piano_keys_1796438902139.jpg",
  violinAtelier: "/src/assets/images/violin_luthier_atelier_1796438903225.jpg",
  manuscriptScore: "/src/assets/images/historical_manuscript_score_1796438903384.jpg",
  orchestraStage: "/src/assets/images/symphony_orchestra_stage_1796438903056.jpg",
  conservatoryLibrary: "/src/assets/images/conservatory_library_study_1796438902964.jpg",
} as const;

export interface ComposerPortraitMeta {
  src: string;
  credit: string;
}

export const COMPOSER_PORTRAITS: Record<string, ComposerPortraitMeta> = {
  "johann-sebastian-bach": {
    src: "/src/assets/images/composers/johann-sebastian-bach.jpg",
    credit: "Óleo de Elias Gottlob Haussmann, 1746 · Domínio Público",
  },
  "wolfgang-amadeus-mozart": {
    src: "/src/assets/images/composers/wolfgang-amadeus-mozart.jpg",
    credit: "Óleo de Barbara Krafft, 1819 · Domínio Público",
  },
  "ludwig-van-beethoven": {
    src: "/src/assets/images/composers/ludwig-van-beethoven.jpg",
    credit: "Óleo de Joseph Karl Stieler, 1820 · Domínio Público",
  },
  "frederic-chopin": {
    src: "/src/assets/images/composers/frederic-chopin.jpg",
    credit: "Óleo de Eugène Delacroix, 1838 (Museu do Louvre) · Domínio Público",
  },
  "franz-liszt": {
    src: "/src/assets/images/composers/franz-liszt.jpg",
    credit: "Óleo de Henri Lehmann, 1839 (Museu Carnavalet) · Domínio Público",
  },
  "antonio-vivaldi": {
    src: "/src/assets/images/composers/antonio-vivaldi.jpg",
    credit: "Retrato a óleo, c. 1723 (Museu da Música de Bolonha) · Domínio Público",
  },
  "pyotr-ilyich-tchaikovsky": {
    src: "/src/assets/images/composers/pyotr-ilyich-tchaikovsky.jpg",
    credit: "Óleo de Nikolai Kuznetsov, 1893 · Domínio Público",
  },
  "johannes-brahms": {
    src: "/src/assets/images/composers/johannes-brahms.jpg",
    credit: "Retrato por Jean-Joseph Bonaventure Laurens, 1853 · Domínio Público",
  },
  "claude-debussy": {
    src: "/src/assets/images/composers/claude-debussy.jpg",
    credit: "Óleo de Marcel Baschet, 1884 (Museu d'Orsay) · Domínio Público",
  },
  "joseph-haydn": {
    src: "/src/assets/images/composers/joseph-haydn.jpg",
    credit: "Óleo de Thomas Hardy, 1791 (Royal College of Music) · Domínio Público",
  },
  "george-frideric-handel": {
    src: "/src/assets/images/composers/george-frideric-handel.jpg",
    credit: "Óleo de Balthasar Denner, c. 1727 (National Portrait Gallery) · Domínio Público",
  },
  "richard-wagner": {
    src: "/src/assets/images/composers/richard-wagner.jpg",
    credit: "Óleo de Franz von Lenbach, 1895 (Alte Nationalgalerie) · Domínio Público",
  },
  "giuseppe-verdi": {
    src: "/src/assets/images/composers/giuseppe-verdi.jpg",
    credit: "Óleo de Giovanni Boldini, 1886 (Galleria Nazionale d'Arte Moderna) · Domínio Público",
  },
  "felix-mendelssohn": {
    src: "/src/assets/images/composers/felix-mendelssohn.jpg",
    credit: "Óleo de Eduard Magnus, 1846 · Domínio Público",
  },
  "robert-schumann": {
    src: "/src/assets/images/composers/robert-schumann.jpg",
    credit: "Retrato por Jean-Joseph Bonaventure Laurens, 1853 · Domínio Público",
  },
  "sergei-rachmaninoff": {
    src: "/src/assets/images/composers/sergei-rachmaninoff.jpg",
    credit: "Óleo de Konstantin Somov, 1925 · Domínio Público",
  },
  "franz-schubert": {
    src: "/src/assets/images/composers/franz-schubert.jpg",
    credit: "Óleo de Wilhelm August Rieder, 1875 · Domínio Público",
  },
  "camille-saint-saens": {
    src: "/src/assets/images/composers/camille-saint-saens.jpg",
    credit: "Óleo de Jean-Joseph Benjamin-Constant, 1898 (Museu d'Orsay) · Domínio Público",
  },
  "claudio-monteverdi": {
    src: "/src/assets/images/composers/claudio-monteverdi.jpg",
    credit: "Óleo de Bernardo Strozzi, c. 1630 (Tiroler Landesmuseum) · Domínio Público",
  },
  "johann-pachelbel": {
    src: "/src/assets/images/composers/johann-pachelbel.jpg",
    credit: "Retrato a óleo, 1748 (tradição iconográfica Pachelbel) · Domínio Público",
  },
  "giuseppe-tartini": {
    src: "/src/assets/images/composers/giuseppe-tartini.jpg",
    credit: "Retrato a óleo, século XVIII (Pádua) · Domínio Público",
  },
  "farinelli": {
    src: "/src/assets/images/composers/farinelli.jpg",
    credit: "Óleo de Bartolomeo Nazari, 1734 (Royal College of Music) · Domínio Público",
  },
  "luigi-boccherini": {
    src: "/src/assets/images/composers/luigi-boccherini.jpg",
    credit: "Óleo italiano, c. 1764–1767 (National Gallery of Victoria) · Domínio Público",
  },
};

export function getComposerPortrait(slug: string): ComposerPortraitMeta | null {
  return COMPOSER_PORTRAITS[slug] || null;
}

export interface InstrumentMediaMeta {
  src: string;
  credit: string;
  rangeNotes: string[];
  tempoBpm: number;
  rangeDescription: string;
}

export const INSTRUMENT_MEDIA: Record<string, InstrumentMediaMeta> = {
  piano: {
    src: ACADEMY_IMAGES.grandPiano,
    credit: "Acervo Fotográfico do Conservatório · Piano de Cauda",
    rangeNotes: ["C2", "C3", "G3", "C4", "E4", "G4", "C5", "C6"],
    tempoBpm: 112,
    rangeDescription: "Ampla extensão polifônica de 88 teclas (Lá 0 a Dó 8); aqui exibida da oitava grave à aguda.",
  },
  violin: {
    src: ACADEMY_IMAGES.violinAtelier,
    credit: "Acervo Fotográfico do Conservatório · Luthieria Cremonesa",
    rangeNotes: ["G3", "D4", "A4", "E5", "G5", "C6"],
    tempoBpm: 96,
    rangeDescription: "Quatro cordas soltas em quintas justas (Sol 3 – Ré 4 – Lá 4 – Mi 5) ascendendo ao registro agudo.",
  },
  viola: {
    src: "/src/assets/images/instruments/viola.jpg",
    credit: "The Metropolitan Museum of Art (Open Access CC0)",
    rangeNotes: ["C3", "G3", "D4", "A4", "D5"],
    tempoBpm: 92,
    rangeDescription: "Cordas soltas em quintas (Dó 3 – Sol 3 – Ré 4 – Lá 4), voz contralto-tenor das cordas.",
  },
  cello: {
    src: "/src/assets/images/instruments/cello.jpg",
    credit: "The Metropolitan Museum of Art (Open Access CC0)",
    rangeNotes: ["C2", "G2", "D3", "A3", "E4", "A4"],
    tempoBpm: 88,
    rangeDescription: "Cordas soltas (Dó 2 – Sol 2 – Ré 3 – Lá 3) alcançando o lirismo tenor agudo.",
  },
  "double-bass": {
    src: "/src/assets/images/instruments/double-bass.jpg",
    credit: "The Metropolitan Museum of Art (Open Access CC0)",
    rangeNotes: ["E2", "A2", "D3", "G3", "C4"],
    tempoBpm: 80,
    rangeDescription: "Notação em quartas justas (soando uma oitava abaixo da escrita orquestral).",
  },
  flute: {
    src: "/src/assets/images/instruments/flute.jpg",
    credit: "The Metropolitan Museum of Art (Open Access CC0)",
    rangeNotes: ["C4", "E4", "G4", "C5", "E5", "G5", "C6"],
    tempoBpm: 108,
    rangeDescription: "Registro ágil soprano de Dó 4 às cintilações agudas da terceira oitava.",
  },
  oboe: {
    src: "/src/assets/images/instruments/oboe.jpg",
    credit: "Scenkonstmuseet / Wikimedia Commons (CC BY-SA 4.0)",
    rangeNotes: ["Bb3", "D4", "F4", "A4", "D5", "F5"],
    tempoBpm: 92,
    rangeDescription: "Extensão expressiva centrada no Lá 4 (440 Hz) de referência da afinação orquestral.",
  },
  clarinet: {
    src: "/src/assets/images/instruments/clarinet.jpg",
    credit: "Scenkonstmuseet / Wikimedia Commons (CC BY-SA 4.0)",
    rangeNotes: ["D3", "G3", "C4", "G4", "D5", "G5"],
    tempoBpm: 98,
    rangeDescription: "Da profundidade aveludada do registro chalumeau (Ré 3) ao brilho do clarion agudo.",
  },
  bassoon: {
    src: "/src/assets/images/instruments/bassoon.jpg",
    credit: "Scenkonstmuseet / Wikimedia Commons (CC BY-SA 4.0)",
    rangeNotes: ["Bb1", "F2", "Bb2", "F3", "C4", "G4"],
    tempoBpm: 86,
    rangeDescription: "Forte presença na Clave de Fá indo até o lirismo tenor na Clave de Dó na 4ª linha.",
  },
  "french-horn": {
    src: "/src/assets/images/instruments/french-horn.jpg",
    credit: "The Metropolitan Museum of Art (Open Access CC0)",
    rangeNotes: ["C3", "G3", "C4", "E4", "G4", "C5"],
    tempoBpm: 92,
    rangeDescription: "Série harmônica nobre centrada na Clave de Sol e Fá (soando uma quinta justa abaixo da escrita em Fá).",
  },
  trumpet: {
    src: "/src/assets/images/instruments/trumpet.jpg",
    credit: "The Metropolitan Museum of Art (Open Access CC0)",
    rangeNotes: ["G3", "C4", "E4", "G4", "C5", "E5"],
    tempoBpm: 110,
    rangeDescription: "Registro heroico em fanfarra cobrindo do Sol 3 aos agudos brilhantes.",
  },
  trombone: {
    src: "/src/assets/images/instruments/trombone.jpg",
    credit: "Wikimedia Commons (CC BY-SA 4.0)",
    rangeNotes: ["E2", "Bb2", "F3", "Bb3", "D4", "F4"],
    tempoBpm: 86,
    rangeDescription: "Série fundamental em Si♭ grave até a expressividade solista da região tenor.",
  },
  tuba: {
    src: "/src/assets/images/instruments/tuba.jpg",
    credit: "Wikimedia Commons (CC BY-SA 4.0)",
    rangeNotes: ["F1", "Bb1", "F2", "Bb2", "D3", "F3"],
    tempoBpm: 76,
    rangeDescription: "Alicerce subgrave dos metais sustentando toda a orquestra sinfônica.",
  },
  harp: {
    src: "/src/assets/images/instruments/harp.jpg",
    credit: "The Metropolitan Museum of Art (Open Access CC0)",
    rangeNotes: ["C3", "E3", "G3", "B3", "D4", "F#4", "A4", "C5"],
    tempoBpm: 120,
    rangeDescription: "Arpejos ressonantes percorrendo simultaneamente Clave de Fá e Clave de Sol.",
  },
  organ: {
    src: "/src/assets/images/instruments/organ.jpg",
    credit: "Catedral de Albi · Wikimedia Commons (CC BY 3.0)",
    rangeNotes: ["C2", "G2", "C3", "E3", "G3", "C4", "E4", "G4"],
    tempoBpm: 84,
    rangeDescription: "Integração entre pedaleira grave de 16/32 pés e manuais polifônicos superiores.",
  },
  "classical-guitar": {
    src: "/src/assets/images/instruments/classical-guitar.jpg",
    credit: "Violão histórico de Antonio de Torres · Wikimedia Commons (CC BY-SA 3.0)",
    rangeNotes: ["E2", "A2", "D3", "G3", "B3", "E4"],
    tempoBpm: 92,
    rangeDescription: "As seis cordas soltas em altura real (Mi 2 – Lá 2 – Ré 3 – Sol 3 – Si 3 – Mi 4).",
  },
  percussion: {
    src: "/src/assets/images/instruments/percussion.jpg",
    credit: "Wikimedia Commons (CC BY-SA 3.0)",
    rangeNotes: ["F2", "C3", "G3", "C4", "E4", "G4"],
    tempoBpm: 100,
    rangeDescription: "Afinação clássica de tímpanos (Fá 2 – Dó 3) associada à claridade melódica dos teclados sinfônicos.",
  },
};

export function getInstrumentMedia(slug: string): InstrumentMediaMeta | null {
  return INSTRUMENT_MEDIA[slug] || null;
}

export interface PeriodBannerMeta {
  src: string;
  title: string;
  credit: string;
}

export const PERIOD_BANNERS: Record<string, PeriodBannerMeta> = {
  medieval: {
    src: "/src/assets/images/periods/medieval.jpg",
    title: "Alegoria do Bom Governo (detalhe com músicos e dançarinos)",
    credit: "Ambrogio Lorenzetti, c. 1338–1339 (Palazzo Pubblico, Siena) · Domínio Público",
  },
  renaissance: {
    src: "/src/assets/images/periods/renaissance.jpg",
    title: "Concerto Campestre (Le Concert champêtre)",
    credit: "Ticiano Vecellio, c. 1509 (Museu do Louvre, Paris) · Domínio Público",
  },
  baroque: {
    src: "/src/assets/images/periods/baroque.jpg",
    title: "Os Músicos (I Musici)",
    credit: "Michelangelo Merisi da Caravaggio, c. 1595 (The Metropolitan Museum of Art) · CC0 / Domínio Público",
  },
  classical: {
    src: "/src/assets/images/periods/classical.jpg",
    title: "Concerto de Flauta de Frederico, o Grande em Sanssouci",
    credit: "Adolph Menzel, 1852 (Alte Nationalgalerie, Berlim) · Domínio Público",
  },
  romantic: {
    src: "/src/assets/images/periods/romantic.jpg",
    title: "Franz Liszt ao Piano (com Chopin, Paganini, Berlioz e Beethoven)",
    credit: "Josef Danhauser, 1840 (Alte Nationalgalerie, Berlim) · Domínio Público",
  },
  impressionist: {
    src: "/src/assets/images/periods/impressionist.jpg",
    title: "Impressão, Nascer do Sol (Impression, soleil levant)",
    credit: "Claude Monet, 1872 (Museu Marmottan Monet, Paris) · Domínio Público",
  },
  modern: {
    src: "/src/assets/images/periods/modern.jpg",
    title: "Impressão III (Concerto — inspirada em Arnold Schoenberg)",
    credit: "Wassily Kandinsky, 1911 (Lenbachhaus, Munique) · Domínio Público",
  },
  contemporary: {
    src: "/src/assets/images/periods/contemporary.jpg",
    title: "Ad Parnassum (homenagem geométrica ao contraponto de Fux)",
    credit: "Paul Klee, 1932 (Kunstmuseum Bern) · Domínio Público",
  },
};

export function getPeriodBanner(slug: string): PeriodBannerMeta | null {
  return PERIOD_BANNERS[slug] || null;
}

export function formatConfiguredPrice(cents: number | null | undefined, currency = "BRL"): string {
  if (cents == null || Number.isNaN(cents) || cents <= 0) {
    return "Preço definido pelo Administrador";
  }
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(cents / 100);
}
