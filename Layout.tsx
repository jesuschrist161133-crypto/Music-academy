import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ConservatoryCrest } from "./ConservatoryArt.tsx";
import { useAcademy } from "../lib/academy-context.tsx";

const PRIMARY_LINKS = [
  { to: "/composers", label: "Compositores" },
  { to: "/history", label: "História" },
  { to: "/theory", label: "Teoria" },
  { to: "/courses", label: "Cursos" },
  { to: "/articles", label: "Revista" },
];

const DIRECTORY_LINKS = [
  { to: "/instruments", label: "Instrumentos" },
  { to: "/works", label: "Grandes Obras" },
  { to: "/interactive", label: "Laboratório Interativo" },
  { to: "/dictionary", label: "Dicionário" },
  { to: "/scores", label: "Partituras" },
  { to: "/listening-room", label: "Sala de Audição" },
  { to: "/membership", label: "Assinatura" },
  { to: "/store", label: "Loja Digital" },
  { to: "/search", label: "Pesquisa Global" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { user } = useAcademy();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-obsidian">
      {/* Barra Superior Estrita em 1 Linha e 3 Zonas */}
      <header className="sticky top-0 z-50 bg-obsidian text-ivory border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zona 1: Marca Nominal em Linha Única */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-gold font-serif text-base sm:text-lg tracking-[0.12em] uppercase whitespace-nowrap shrink-0"
          >
            <ConservatoryCrest className="w-7 h-7 shrink-0" />
            <span>CLASSICAL MUSIC ACADEMY</span>
          </Link>

          {/* Zona 2: 5 links concisos em linha única */}
          <nav aria-label="Navegação Principal" className="hidden lg:flex items-center gap-7">
            {PRIMARY_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                    isActive
                      ? "text-gold border-gold"
                      : "text-ivory/85 border-transparent hover:text-gold hover:border-gold/40"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zona 3: Ação Principal Única + Menu Mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={user ? (user.role === "ADMIN" ? "/admin" : "/dashboard") : "/login"}
              className="px-4 py-2 rounded bg-gold text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-ivory transition-colors whitespace-nowrap shrink-0"
            >
              {user ? (user.role === "ADMIN" ? "Console Admin" : user.name.split(" ")[0]) : "Portal do Aluno"}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Alternar menu de navegação"
              className="lg:hidden p-2 rounded border border-gold/30 text-gold hover:bg-wine/50 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileOpen && (
          <div className="lg:hidden bg-obsidian border-t border-gold/20 px-4 py-5 space-y-4">
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[...PRIMARY_LINKS, ...DIRECTORY_LINKS].map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-2 rounded text-ivory/90 hover:text-gold hover:bg-wine/30 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              {user?.role === "ADMIN" && (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-2 rounded text-gold hover:bg-wine/30 transition-colors"
                >
                  Portal do Aluno
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Faixa Secundária de Diretório do Conservatório */}
      <div className="bg-ivory border-b border-wine/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-5 overflow-x-auto text-xs text-obsidian/80">
          {DIRECTORY_LINKS.map((item) => {
            const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap shrink-0 transition-colors ${
                  active ? "text-wine font-semibold underline underline-offset-4" : "hover:text-wine"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      <main className="flex-1">{children}</main>

      <footer className="bg-obsidian text-ivory border-t border-gold/30 pt-16 pb-10 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <ConservatoryCrest className="w-9 h-9 shrink-0" />
              <div>
                <p className="font-serif text-lg text-gold tracking-wide">CLASSICAL MUSIC ACADEMY</p>
                <p className="text-[11px] tracking-[0.16em] text-ivory/70 uppercase">
                  A ARTE DA MÚSICA. A CIÊNCIA DO SOM.
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-ivory/75">
              Conservatório digital internacional dedicado à pesquisa musicológica, educação estruturada em teoria
              musical, organologia, leitura de partituras em domínio público e apreciação erudita guiada.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-gold text-base mb-3">Acervo e Referência</h3>
            <ul className="space-y-2 text-xs text-ivory/80">
              <li><Link to="/composers" className="hover:text-gold transition-colors">Biblioteca de Compositores</Link></li>
              <li><Link to="/history" className="hover:text-gold transition-colors">História da Música Ocidental</Link></li>
              <li><Link to="/instruments" className="hover:text-gold transition-colors">Instrumentos Musicais</Link></li>
              <li><Link to="/works" className="hover:text-gold transition-colors">Grandes Obras e Análises</Link></li>
              <li><Link to="/dictionary" className="hover:text-gold transition-colors">Dicionário Musical</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-gold text-base mb-3">Conservatório Digital</h3>
            <ul className="space-y-2 text-xs text-ivory/80">
              <li><Link to="/theory" className="hover:text-gold transition-colors">Academia de Teoria Musical</Link></li>
              <li><Link to="/courses" className="hover:text-gold transition-colors">Cursos Estruturados</Link></li>
              <li><Link to="/interactive" className="hover:text-gold transition-colors">Laboratório e Percepção</Link></li>
              <li><Link to="/scores" className="hover:text-gold transition-colors">Partituras em Domínio Público</Link></li>
              <li><Link to="/listening-room" className="hover:text-gold transition-colors">Sala de Audição Comentada</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-gold text-base mb-3">Acesso &amp; Institucional</h3>
            <ul className="space-y-2 text-xs text-ivory/80">
              <li><Link to="/membership" className="hover:text-gold transition-colors">Assinatura Premium</Link></li>
              <li><Link to="/store" className="hover:text-gold transition-colors">Loja de Publicações Digitais</Link></li>
              <li><Link to="/articles" className="hover:text-gold transition-colors">Revista Editorial</Link></li>
              <li><Link to="/dashboard" className="hover:text-gold transition-colors">Portal de Estudos do Aluno</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">Sobre a Academia</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contato Institucional</Link></li>
              <li><Link to="/admin" className="hover:text-gold transition-colors">Console Administrativo</Link></li>
              <li><Link to="/search" className="hover:text-gold transition-colors">Pesquisa Global no Acervo</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 pt-6 border-t border-gold/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-ivory/60">
          <p>© {new Date().getFullYear()} CLASSICAL MUSIC ACADEMY. Todos os direitos educacionais reservados.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-gold transition-colors">Política de Privacidade (LGPD)</Link>
            <Link to="/terms" className="hover:text-gold transition-colors">Termos de Uso</Link>
            <Link to="/contact" className="hover:text-gold transition-colors">Atendimento</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
