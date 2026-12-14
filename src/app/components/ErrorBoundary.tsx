import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Erro inesperado na aplicação.", error, errorInfo);
  }

  private reloadPage = () => {
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <main
          role="alert"
          className="flex min-h-screen items-center justify-center bg-[#060913] px-6 text-white"
        >
          <div className="max-w-md text-center">
            <h1 className="text-2xl font-semibold">Algo correu mal</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Ocorreu um erro inesperado. Recarregue a página para tentar
              novamente.
            </p>
            <button
              type="button"
              onClick={this.reloadPage}
              className="mt-6 rounded-lg bg-cyan-500 px-5 py-2.5 font-medium text-white hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              Recarregar página
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
