import React, { useState } from "react";
import { Link } from "react-router-dom";
import { collection, doc, serverTimestamp, setDoc } from "firebase/firestore";
import { BookOpen, ShieldCheck, Scale, Mail, CheckCircle2, ArrowRight, Landmark } from "lucide-react";
import { usePageMeta } from "../lib/seo.ts";
import { useAcademy } from "../lib/academy-context.tsx";
import { db, handleFirestoreError, OperationType } from "../lib/firebase.ts";

export function AboutPage() {
  usePageMeta({
    title: "Sobre a Academia",
    description:
      "Conheça a missão, a curadoria musicológica e a arquitetura educacional da CLASSICAL MUSIC ACADEMY.",
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-16">
      <section className="space-y-5 border-b border-wine/15 pb-12">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Institucional</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian leading-tight">
          Sobre a CLASSICAL MUSIC ACADEMY
        </h1>
        <p className="text-lg text-obsidian/80 leading-relaxed max-w-3xl">
          A CLASSICAL MUSIC ACADEMY é uma plataforma internacional dedicada ao ensino rigoroso da música erudita,
          unindo documentação histórica verificável, análise estrutural de repertório, organologia e ferramentas
          acústicas interativas em um conservatório digital aberto ao mundo.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="p-7 rounded-lg bg-ivory border border-wine/20 space-y-3">
          <Landmark className="w-6 h-6 text-wine" />
          <h2 className="font-serif text-2xl text-obsidian">Tradição Conservatorial</h2>
          <p className="text-sm text-obsidian/80 leading-relaxed">
            Estruturamos cada tema segundo o cânone dos grandes conservatórios europeus — do contraponto barroco e das
            formas sonata clássicas às técnicas orquestrais românticas e do século XX.
          </p>
        </div>
        <div className="p-7 rounded-lg bg-ivory border border-wine/20 space-y-3">
          <BookOpen className="w-6 h-6 text-wine" />
          <h2 className="font-serif text-2xl text-obsidian">Rigor Musicológico</h2>
          <p className="text-sm text-obsidian/80 leading-relaxed">
            Biografias de compositores, catálogos temáticos (BWV, Köchel, Deutsch, Ryom), análises de obras e artigos
            editoriais passam por verificação cronológica e bibliográfica contínua.
          </p>
        </div>
        <div className="p-7 rounded-lg bg-ivory border border-wine/20 space-y-3">
          <ShieldCheck className="w-6 h-6 text-wine" />
          <h2 className="font-serif text-2xl text-obsidian">Prática Acústica</h2>
          <p className="text-sm text-obsidian/80 leading-relaxed">
            Conceitos teóricos ganham vida através de sintetizador Web Audio nativo, piano virtual interativo, pauta
            musical em tempo real e exercícios progressivos de percepção auditiva.
          </p>
        </div>
      </section>

      <section className="p-8 sm:p-10 rounded-xl bg-obsidian text-ivory border border-gold/30 space-y-6">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Pilares do Acervo</p>
        <h2 className="font-serif text-3xl text-parchment">Um Ecossistema Completo de Formação Erudita</h2>
        <div className="grid sm:grid-cols-2 gap-6 text-sm text-ivory/85 leading-relaxed">
          <div>
            <h3 className="font-serif text-lg text-gold mb-1">Biblioteca Histórica e Organológica</h3>
            <p>
              Estudos aprofundados sobre compositores fundamentais, oito grandes períodos da música ocidental e dezessete
              famílias instrumentais com registro de extensão, produção sonora e repertório essencial.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg text-gold mb-1">Edições Digitais e Domínio Público</h3>
            <p>
              Partituras históricas em domínio público associadas a cadernos analíticos exclusivos, apostilas estruturadas
              e cursos guiados para estudantes, regentes, professores e pesquisadores.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            to="/theory"
            className="inline-flex items-center gap-2 px-5 py-3 rounded bg-gold text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-ivory transition-colors"
          >
            <span>Explorar Teoria Musical</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine/40 transition-colors"
          >
            <span>Falar com a Diretoria</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export function ContactPage() {
  usePageMeta({
    title: "Contato e Atendimento",
    description:
      "Entre em contato com a equipe editorial, suporte acadêmico ou diretoria institucional da CLASSICAL MUSIC ACADEMY.",
  });

  const { user, firebaseUser, apiRequest } = useAcademy();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2 || cleanSubject.length < 2 || cleanMessage.length < 5) {
      setError("Preencha nome, assunto e uma mensagem com pelo menos 5 caracteres.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiRequest<{ error?: string }>("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
        }),
      });

      if (!res.ok) {
        setError(res.data?.error || "Não foi possível registrar sua mensagem. Verifique os campos.");
        return;
      }

      if (firebaseUser && firebaseUser.emailVerified) {
        const msgRef = doc(collection(db, "contactMessages"));
        try {
          await setDoc(msgRef, {
            userId: firebaseUser.uid,
            name: cleanName.slice(0, 120),
            subject: cleanSubject.slice(0, 120),
            message: cleanMessage.slice(0, 4000),
            status: "OPEN",
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `contactMessages/${msgRef.id}`);
        }
      }

      setSent(true);
      setSubject("");
      setMessage("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Secretaria Digital</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Contato com a Academia</h1>
        <p className="text-base text-obsidian/80 max-w-2xl leading-relaxed">
          Utilize o formulário abaixo para dúvidas acadêmicas, suporte ao Portal do Aluno, solicitações de privacidade
          (LGPD), parcerias institucionais ou revisão musicológica de verbetes.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 p-8 rounded-xl bg-ivory border border-wine/20">
          {sent ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
              <h2 className="font-serif text-2xl text-obsidian">Mensagem Recebida</h2>
              <p className="text-sm text-obsidian/80 max-w-md mx-auto">
                Sua solicitação foi registrada em nossa secretaria acadêmica e será analisada pela equipe responsável.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-5 py-2.5 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider hover:bg-obsidian transition-colors"
              >
                Enviar Nova Mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-wine mb-1.5" htmlFor="contact-name">
                    Nome Completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full px-3.5 py-2.5 rounded border border-wine/25 bg-parchment text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-wine mb-1.5" htmlFor="contact-email">
                    E-mail para Retorno
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={200}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@exemplo.com"
                    className="w-full px-3.5 py-2.5 rounded border border-wine/25 bg-parchment text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-wine mb-1.5" htmlFor="contact-subject">
                  Assunto
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ex.: Dúvida sobre curso, suporte a edição digital, LGPD"
                  className="w-full px-3.5 py-2.5 rounded border border-wine/25 bg-parchment text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-wine mb-1.5" htmlFor="contact-message">
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  required
                  minLength={5}
                  maxLength={4000}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Descreva sua solicitação com os detalhes relevantes..."
                  className="w-full px-3.5 py-2.5 rounded border border-wine/25 bg-parchment text-sm"
                />
              </div>
              {error && <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider hover:bg-obsidian transition-colors disabled:opacity-60"
              >
                <Mail className="w-4 h-4" />
                <span>{submitting ? "Enviando..." : "Enviar Mensagem"}</span>
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-5">
          <div className="p-6 rounded-xl bg-obsidian text-ivory border border-gold/25 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Canais Diretos</p>
            <p className="text-xs text-ivory/80 leading-relaxed">
              Mensagens enviadas por aqui são registradas com protocolo no Console da Diretoria da Academia.
            </p>
            <div className="pt-2 border-t border-gold/15 text-xs space-y-2 text-ivory/75">
              <p>
                <strong className="text-gold">Atendimento Acadêmico:</strong> Segunda a Sexta
              </p>
              <p>
                <strong className="text-gold">Encarregado LGPD:</strong> Via formulário com assunto &ldquo;Privacidade LGPD&rdquo;
              </p>
            </div>
          </div>
          <div className="p-6 rounded-xl bg-ivory border border-wine/20 space-y-3 text-xs text-obsidian/80">
            <h3 className="font-serif text-lg text-obsidian">Transparência Legal</h3>
            <p>Consulte nossas diretrizes de tratamento de dados e direitos educacionais:</p>
            <div className="flex flex-col gap-2 pt-1 font-semibold text-wine">
              <Link to="/privacy" className="hover:underline">
                Política de Privacidade (LGPD) →
              </Link>
              <Link to="/terms" className="hover:underline">
                Termos de Uso da Plataforma →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  usePageMeta({
    title: "Política de Privacidade e LGPD",
    description:
      "Diretrizes de proteção de dados pessoais, autenticação, pagamentos e conformidade com a LGPD na CLASSICAL MUSIC ACADEMY.",
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-4 border-b border-wine/15 pb-8">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-wine font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Conformidade LGPD · Lei nº 13.709/2018</span>
        </div>
        <h1 className="font-serif text-4xl text-obsidian">Política de Privacidade</h1>
        <p className="text-sm text-obsidian/70">Última atualização: Dezembro de 2026</p>
      </div>

      <article className="space-y-8 text-sm text-obsidian/85 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-obsidian">1. Dados Coletados e Finalidades</h2>
          <p>
            A CLASSICAL MUSIC ACADEMY coleta estritamente os dados necessários para autenticação educacional,
            sincronização de progresso de estudos, emissão de pedidos de edições digitais e atendimento institucional:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Conta do Estudante (Google / Firebase Authentication):</strong> nome de exibição, identificador
              único e endereço de e-mail mantido em subcoleção privada com acesso restrito ao titular e à administração.
            </li>
            <li>
              <strong>Progresso Acadêmico:</strong> compositores favoritados, artigos salvos, matrículas em cursos,
              lições concluídas e pontuações em quizzes avaliativos.
            </li>
            <li>
              <strong>Newsletter e Mensagens de Contato:</strong> endereço de e-mail para envio editorial (com opção de
              descadastro imediato em <Link to="/unsubscribe" className="text-wine underline">/unsubscribe</Link>) e
              registros de contato voluntário.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-obsidian">2. Pagamentos e Processamento Externo (Stripe)</h2>
          <p>
            Transações referentes à Assinatura Premium ou à aquisição avulsa de edições digitais são processadas
            diretamente em ambiente criptografado da Stripe. A CLASSICAL MUSIC ACADEMY não coleta nem armazena números
            de cartão de crédito ou códigos de segurança em seus servidores.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-obsidian">3. Cookies, Analítica e Publicidade</h2>
          <p>
            Recursos externos de medição ou Google AdSense somente são carregados quando expressamente configurados e
            habilitados nas preferências institucionais da plataforma. O estado de sessão de estudo utiliza armazenamento
            autenticado seguro no navegador.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-obsidian">4. Direitos do Titular (Art. 18 da LGPD)</h2>
          <p>
            Você pode solicitar, a qualquer tempo, confirmação de tratamento, acesso, correção, portabilidade ou
            eliminação dos seus dados pessoais enviando uma solicitação pela página de{" "}
            <Link to="/contact" className="text-wine underline font-semibold">
              Contato Institucional
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}

export function TermsPage() {
  usePageMeta({
    title: "Termos de Uso",
    description:
      "Condições de uso educacional, direitos autorais sobre partituras históricas, edições digitais e assinaturas da CLASSICAL MUSIC ACADEMY.",
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-4 border-b border-wine/15 pb-8">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-wine font-semibold">
          <Scale className="w-4 h-4" />
          <span>Normas Acadêmicas e Licenciamento</span>
        </div>
        <h1 className="font-serif text-4xl text-obsidian">Termos de Uso</h1>
        <p className="text-sm text-obsidian/70">Vigência: Dezembro de 2026</p>
      </div>

      <article className="space-y-8 text-sm text-obsidian/85 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-obsidian">1. Natureza Educacional da Plataforma</h2>
          <p>
            A CLASSICAL MUSIC ACADEMY disponibiliza acervo enciclopédico, cursos teóricos, laboratório auditivo Web
            Audio, piano virtual e partituras de referência destinados ao ensino e à pesquisa musical.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-obsidian">2. Domínio Público e Conteúdo Editorial Próprio</h2>
          <p>
            As partituras históricas listadas no índice de Domínio Público referem-se a composições cujos direitos
            patrimoniais originais expiraram conforme a legislação internacional. Contudo, os textos críticos, análises
            formais, comentários de audição, organização curricular e edições digitais da loja são de titularidade da
            CLASSICAL MUSIC ACADEMY.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-obsidian">3. Edições Digitais e Assinatura Premium</h2>
          <p>
            A aquisição de cadernos analíticos e apostilas digitais concede licença pessoal, intransferível e não
            comercial de leitura, impressão individual e estudo em sala de aula pelo titular autenticado no Portal do
            Aluno. É vedada a redistribuição comercial ou republicação integral sem autorização formal.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-obsidian">4. Disposições Gerais e Foro</h2>
          <p>
            Estes termos podem ser atualizados periodicamente para refletir melhorias pedagógicas ou adequações legais.
            Eventuais dúvidas devem ser encaminhadas à secretaria pela página de{" "}
            <Link to="/contact" className="text-wine underline font-semibold">
              Contato
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
