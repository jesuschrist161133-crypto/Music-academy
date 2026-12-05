import React from "react";

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = "Ocorreu um erro inesperado ao carregar esta seção.";
    try {
      const parsed = JSON.parse(error.message) as { operationType?: string; path?: string };
      if (parsed.operationType) {
        readable = "Não foi possível sincronizar os dados da sua conta neste momento. Tente entrar novamente.";
      }
    } catch {
      if (error.message) readable = error.message;
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error) {
    console.error("Academy ErrorBoundary:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-parchment">
          <div className="max-w-lg w-full p-8 rounded-lg bg-ivory border border-wine/25 text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">CLASSICAL MUSIC ACADEMY</p>
            <h1 className="font-serif text-3xl text-obsidian">Interrupção Temporária</h1>
            <p className="text-sm text-obsidian/80 leading-relaxed">{this.state.message}</p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, message: "" })}
                className="px-5 py-2.5 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider"
              >
                Tentar Novamente
              </button>
              <a
                href="/"
                className="px-5 py-2.5 rounded border border-wine/30 text-wine text-xs font-semibold uppercase tracking-wider"
              >
                Página Inicial
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
