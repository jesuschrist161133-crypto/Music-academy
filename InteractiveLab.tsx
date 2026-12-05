import { useState } from "react";
import { Volume2, RotateCw, CheckCircle2, XCircle } from "lucide-react";
import { playChord, playSequence } from "../lib/web-audio.ts";
import { useAcademy } from "../lib/academy-context.tsx";
import { VirtualPiano } from "./VirtualPiano.tsx";
import { Metronome } from "./Metronome.tsx";

interface QuizQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

const QUIZ_BANK: Record<string, QuizQuestion[]> = {
  "Teoria Musical": [
    {
      prompt: "Qual fórmula intervalar define uma tríade diminuta?",
      options: ["3ª Maior + 5ª Justa", "3ª Menor + 5ª Justa", "3ª Menor + 5ª Diminuta", "3ª Maior + 5ª Aumentada"],
      answer: 2,
      explanation: "Fundamental + terça menor + quinta diminuta formam a tensa tríade diminuta.",
    },
    {
      prompt: "Qual é a tonalidade relativa maior de Fá sustenido menor (três sustenidos)?",
      options: ["Ré Maior", "Lá Maior", "Mi Maior", "Sol Maior"],
      answer: 1,
      explanation: "Uma terça menor acima de Fá# encontra-se Lá Maior, compartilhando Fá#, Dó# e Sol#.",
    },
    {
      prompt: "Qual cadência resolve de V para vi em vez de V para I?",
      options: ["Cadência Autêntica", "Semicadência", "Cadência Plagal", "Cadência Deceptiva"],
      answer: 3,
      explanation: "A cadência deceptiva (ou evitada) substitui a tônica esperada I pelo VI grau.",
    },
  ],
  "Identificação de Compositores": [
    {
      prompt: "Qual compositor recebeu o apelido de 'Il Prete Rosso' e ensinou no Ospedale della Pietà em Veneza?",
      options: ["G.F. Handel", "Antonio Vivaldi", "Giuseppe Verdi", "Claudio Monteverdi"],
      answer: 1,
      explanation: "Antonio Vivaldi era sacerdote ordenado de cabelos ruivos e escreveu centenas de concertos na Pietà.",
    },
    {
      prompt: "Quem regeu em 1829, em Berlim, a histórica retomada da Paixão segundo São Mateus de J.S. Bach?",
      options: ["Robert Schumann", "Felix Mendelssohn", "Franz Liszt", "Johannes Brahms"],
      answer: 1,
      explanation: "Aos vinte anos, Felix Mendelssohn resgatou a obra um século após sua estreia.",
    },
    {
      prompt: "Qual compositor dedicou o Concerto para Piano Nº 2, Op. 18 ao médico Dr. Nikolai Dahl?",
      options: ["P.I. Tchaikovsky", "Sergei Rachmaninoff", "Camille Saint-Saëns", "Frédéric Chopin"],
      answer: 1,
      explanation: "O Dr. Dahl auxiliou Rachmaninoff a superar seu bloqueio criativo após 1897.",
    },
  ],
  "Períodos Históricos": [
    {
      prompt: "Baixo contínuo e Teoria dos Afetos caracterizam principalmente qual período?",
      options: ["Renascimento", "Barroco", "Classicismo", "Impressionismo"],
      answer: 1,
      explanation: "A música barroca apoiava-se no baixo cifrado contínuo e em estados afetivos unificados.",
    },
    {
      prompt: "Qual movimento priorizou escalas de tons inteiros, acordes paralelos e timbres orquestrais velados?",
      options: ["Classicismo", "Medieval", "Impressionismo", "Barroco"],
      answer: 2,
      explanation: "Claude Debussy e Maurice Ravel lideraram o Impressionismo musical francês.",
    },
    {
      prompt: "Qual período consolidou a forma sonata-allegro e a sinfonia em quatro movimentos com centro em Viena?",
      options: ["Classicismo", "Medieval", "Barroco", "Contemporâneo"],
      answer: 0,
      explanation: "Haydn, Mozart e Beethoven cristalizaram a arquitetura sinfônica clássica em Viena.",
    },
  ],
  "Identificação de Instrumentos": [
    {
      prompt: "Qual instrumento de madeira soa o Lá 440 Hz para afinar toda a orquestra sinfônica moderna?",
      options: ["Clarinete", "Flauta Transversal", "Oboé", "Fagote"],
      answer: 2,
      explanation: "O timbre penetrante de palheta dupla do oboé projeta-se com clareza estável por toda a sala.",
    },
    {
      prompt: "Qual instrumento de metal altera a altura continuamente por meio de uma vara telescópica em U?",
      options: ["Trompa", "Tuba", "Trombone", "Trompete"],
      answer: 2,
      explanation: "O trombone preserva a linhagem direta da sacabuxa renascentista.",
    },
    {
      prompt: "Qual instrumento de cordas dedilhadas utiliza sete pedais de dupla ação para execução cromática plena?",
      options: ["Órgão de Tubos (pedaleira de 32 notas)", "Harpa de Concerto (7 pedais de dupla ação)", "Cravo", "Celesta"],
      answer: 1,
      explanation: "O sistema patenteado por Sébastien Érard em 1810 permite à harpa modular cromaticamente.",
    },
  ],
  "Terminologia Musical": [
    {
      prompt: "O que a indicação 'Rubato' orienta o intérprete a aplicar?",
      options: [
        "Métrica estritamente mecânica",
        "Flexibilidade sutil e expressiva de andamento",
        "Execução com surdina nas cordas",
        "Repetição desde o início",
      ],
      answer: 1,
      explanation: "Tempo rubato ('tempo roubado') autoriza respiração poética preservando o equilíbrio frasal.",
    },
    {
      prompt: "Qual termo designa um movimento vigoroso e espirituoso que substituiu o Minueto clássico?",
      options: ["Largo", "Noturno", "Scherzo", "Fuga"],
      answer: 2,
      explanation: "Beethoven consagrou o Scherzo ('brincadeira') como terceiro movimento energético.",
    },
    {
      prompt: "O que indica a marcação dinâmica 'Pianissimo (pp)' na partitura?",
      options: ["Gradualmente mais forte", "Muito suave e sussurrado", "Destacado e curto", "Muito rápido"],
      answer: 1,
      explanation: "Pianissimo exige extrema delicadeza sonora com controle preciso de projeção.",
    },
  ],
};

const FLASHCARDS = [
  { front: "BWV", back: "Bach-Werke-Verzeichnis — Catálogo temático das obras de J.S. Bach compilado por Wolfgang Schmieder." },
  { front: "K. (KV)", back: "Catálogo Köchel — Índice cronológico das composições de W.A. Mozart organizado por Ludwig von Köchel." },
  { front: "D.", back: "Catálogo Deutsch — Catálogo temático das obras de Franz Schubert organizado por Otto Erich Deutsch." },
  { front: "RV", back: "Ryom-Verzeichnis — Catálogo padrão das composições de Antonio Vivaldi compilado por Peter Ryom." },
  { front: "Sonata-Allegro", back: "Arquitetura dramática em três atos: Exposição (polaridade tonal), Desenvolvimento e Recapitulação (resolução)." },
  { front: "Stretto", back: "Sobreposição de entradas do sujeito em uma fuga antes que a voz anterior conclua sua frase." },
  { front: "Baixo Contínuo", back: "Base harmônica barroca unindo instrumento grave (violoncelo/fagote) à realização de acordes (cravo/órgão)." },
];

const EAR_DRILLS = [
  {
    label: "Reconhecimento Intervalar",
    prompt: "Ouça e identifique o intervalo ascendente:",
    play: () => playSequence(["C4", "G4"], 84),
    options: ["Terça Maior", "Quarta Justa", "Quinta Justa", "Oitava"],
    answer: 2,
    rationale: "Dó 4 a Sol 4 abrange sete semitons — uma Quinta Justa pura.",
  },
  {
    label: "Qualidade de Tríade",
    prompt: "Ouça e identifique a qualidade harmônica do acorde:",
    play: () => playChord(["C4", "Eb4", "G4"]),
    options: ["Tríade Maior", "Tríade Menor", "Tríade Diminuta", "Tríade Aumentada"],
    answer: 1,
    rationale: "Dó–Mi♭–Sol empilha terça menor e quinta justa formando uma tríade de Dó Menor.",
  },
  {
    label: "Modo da Escala",
    prompt: "Ouça esta escala e identifique seu modo:",
    play: () => playSequence(["A4", "B4", "C5", "D5", "E5", "F5", "G#5", "A5"], 118),
    options: ["Escala Maior", "Menor Natural", "Menor Harmônica", "Escala de Tons Inteiros"],
    answer: 2,
    rationale: "O 7º grau elevado (Sol#) gera a segunda aumentada característica da Menor Harmônica.",
  },
  {
    label: "Tensão Diminuta",
    prompt: "Ouça e identifique esta sonoridade acordal simétrica:",
    play: () => playChord(["B3", "D4", "F4"]),
    options: ["Tríade Maior", "Tríade Menor", "Tríade Diminuta", "Acorde Suspenso (sus4)"],
    answer: 2,
    rationale: "Si–Ré–Fá contém um trítono (Si–Fá), definindo a tríade diminuta.",
  },
];

export function InteractiveLab() {
  const { user, apiRequest, refreshPortal } = useAcademy();
  const [tab, setTab] = useState<"quizzes" | "flashcards" | "ear" | "piano" | "metronome">("quizzes");
  const [topic, setTopic] = useState<string>("Teoria Musical");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [savedMsg, setSavedMsg] = useState("");
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [earAnswers, setEarAnswers] = useState<Record<number, number>>({});

  const questions = QUIZ_BANK[topic];
  const score = questions.reduce((acc, q, i) => (answers[i] === q.answer ? acc + 1 : acc), 0);
  const allAnswered = Object.keys(answers).length === questions.length;

  async function saveAttempt() {
    if (!user) {
      setSavedMsg("Entre no Portal do Aluno para registrar sua pontuação de avaliação.");
      return;
    }
    const res = await apiRequest("/api/student/action", {
      method: "POST",
      body: JSON.stringify({ action: "record_quiz", topic, score, total: questions.length }),
    });
    if (res.ok) {
      await refreshPortal();
      setSavedMsg("Pontuação registrada no seu Portal do Aluno.");
    } else {
      setSavedMsg("Não foi possível registrar a pontuação. Tente novamente.");
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 p-1.5 bg-ivory rounded-lg border border-wine/15 w-fit">
        {[
          { id: "quizzes", label: "Quizzes Avaliativos" },
          { id: "flashcards", label: "Cartões de Memória" },
          { id: "ear", label: "Percepção Auditiva Web Audio" },
          { id: "piano", label: "Piano Virtual e Pauta" },
          { id: "metronome", label: "Metrônomo de Estudo" },
        ].map((t) => (
          <button
            type="button"
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`px-4 py-2 rounded text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              tab === t.id ? "bg-wine text-gold" : "text-obsidian hover:bg-parchment"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "quizzes" && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {Object.keys(QUIZ_BANK).map((k) => (
              <button
                type="button"
                key={k}
                onClick={() => {
                  setTopic(k);
                  setAnswers({});
                  setSavedMsg("");
                }}
                className={`px-4 py-2 rounded text-xs border transition-colors whitespace-nowrap shrink-0 ${
                  topic === k
                    ? "bg-obsidian text-gold border-obsidian font-semibold"
                    : "border-wine/25 text-wine bg-parchment hover:bg-ivory"
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            {questions.map((q, qi) => (
              <div key={qi} className="p-6 rounded-lg bg-ivory border border-wine/20">
                <p className="font-serif text-xl text-obsidian mb-4">
                  <span className="tabular-nums text-wine mr-2">{qi + 1}.</span>
                  {q.prompt}
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {q.options.map((opt, oi) => {
                    const picked = answers[qi] === oi;
                    const answered = answers[qi] !== undefined;
                    const right = oi === q.answer;
                    return (
                      <button
                        type="button"
                        key={oi}
                        onClick={() => setAnswers((p) => ({ ...p, [qi]: oi }))}
                        className={`p-3.5 rounded text-left text-sm border transition-colors flex items-center justify-between gap-3 ${
                          !answered
                            ? "bg-parchment border-wine/20 hover:border-wine"
                            : right
                              ? "bg-emerald-50 border-emerald-700 text-emerald-950"
                              : picked
                                ? "bg-rose-50 border-rose-700 text-rose-950"
                                : "bg-parchment/60 border-wine/10 opacity-70"
                        }`}
                      >
                        <span>{opt}</span>
                        {answered && right && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
                        {answered && picked && !right && <XCircle className="w-4 h-4 text-rose-700 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {answers[qi] !== undefined && (
                  <p className="mt-4 text-xs text-obsidian/85 bg-parchment p-3.5 rounded border border-wine/15">
                    <strong className="text-wine">Fundamentação:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          {allAnswered && (
            <div className="p-6 rounded-lg bg-obsidian text-ivory flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-gold/30">
              <div>
                <p className="font-serif text-2xl text-gold tabular-nums">
                  Pontuação na Avaliação: {score} / {questions.length}
                </p>
                {savedMsg && <p className="text-xs text-ivory/80 mt-1">{savedMsg}</p>}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSavedMsg("");
                  }}
                  className="px-4 py-2.5 rounded border border-gold/35 text-xs text-gold hover:bg-wine/40 transition-colors whitespace-nowrap shrink-0"
                >
                  Refazer Quiz
                </button>
                <button
                  type="button"
                  onClick={saveAttempt}
                  className="px-5 py-2.5 rounded bg-gold text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-ivory transition-colors whitespace-nowrap shrink-0"
                >
                  Salvar no Portal do Aluno
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === "flashcards" && (
        <div className="max-w-xl mx-auto text-center space-y-6 py-4">
          <p className="text-xs text-obsidian/65 tabular-nums">
            Cartão {cardIdx + 1} de {FLASHCARDS.length}
          </p>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full cursor-pointer min-h-[240px] rounded-xl bg-gradient-to-br from-obsidian via-wine to-obsidian text-ivory p-8 border border-gold/40 flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.01]"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-gold mb-3">
              {flipped ? "Definição e Contexto" : "Catálogo / Conceito · Clique para Virar"}
            </span>
            <p className="font-serif text-2xl sm:text-3xl text-parchment leading-relaxed">
              {flipped ? FLASHCARDS[cardIdx].back : FLASHCARDS[cardIdx].front}
            </p>
          </button>
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
              }}
              className="px-4 py-2 rounded border border-wine/30 text-sm hover:bg-ivory transition-colors whitespace-nowrap shrink-0"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-wine text-gold text-sm hover:bg-obsidian transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCw className="w-4 h-4" />
              <span>Virar Cartão</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % FLASHCARDS.length);
              }}
              className="px-4 py-2 rounded border border-wine/30 text-sm hover:bg-ivory transition-colors whitespace-nowrap shrink-0"
            >
              Próximo
            </button>
          </div>
        </div>
      )}

      {tab === "ear" && (
        <div className="grid md:grid-cols-2 gap-6">
          {EAR_DRILLS.map((drill, idx) => (
            <div key={idx} className="p-6 rounded-lg bg-ivory border border-wine/20 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] text-wine font-semibold">{drill.label}</span>
                <p className="font-serif text-xl text-obsidian mt-1">{drill.prompt}</p>
              </div>
              <button
                type="button"
                onClick={drill.play}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine transition-colors whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-4 h-4" />
                <span>Ouvir Exercício Auditivo</span>
              </button>
              <div className="space-y-2">
                {drill.options.map((opt, oi) => {
                  const chosen = earAnswers[idx] === oi;
                  const answered = earAnswers[idx] !== undefined;
                  const right = oi === drill.answer;
                  return (
                    <button
                      type="button"
                      key={oi}
                      onClick={() => setEarAnswers((p) => ({ ...p, [idx]: oi }))}
                      className={`w-full p-3 text-left text-xs rounded border flex items-center justify-between transition-colors ${
                        !answered
                          ? "bg-parchment border-wine/20 hover:border-wine"
                          : right
                            ? "bg-emerald-50 border-emerald-700 font-semibold text-emerald-950"
                            : chosen
                              ? "bg-rose-50 border-rose-700 text-rose-950"
                              : "bg-parchment/50 border-wine/10 opacity-65"
                      }`}
                    >
                      <span>{opt}</span>
                      {answered && right && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
                      {answered && chosen && !right && <XCircle className="w-4 h-4 text-rose-700 shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {earAnswers[idx] !== undefined && (
                <p className="text-xs text-obsidian/80 bg-parchment p-3 rounded border border-wine/15">
                  {drill.rationale}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "piano" && <VirtualPiano />}

      {tab === "metronome" && <Metronome />}
    </div>
  );
}
