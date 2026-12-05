import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendly = 'Something went wrong while syncing your NutraPol session.';
      try {
        const parsed = JSON.parse(this.state.message) as { error?: string };
        if (parsed?.error) {
          friendly = parsed.error;
        }
      } catch {
        if (this.state.message) {
          friendly = this.state.message;
        }
      }

      return (
        <div className="min-h-screen bg-[#070709] text-white flex items-center justify-center px-6">
          <div className="max-w-md w-full red-black-card border border-[#EF4444]/30 rounded-2xl p-8 space-y-5 shadow-2xl">
            <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#EF4444] font-bold">
              Session Notice
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              We hit a quick hiccup
            </h2>
            <p className="text-sm text-[#B3A4A8] leading-relaxed">{friendly}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-shine w-full py-3 px-5 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white text-sm font-bold cursor-pointer"
            >
              Reload Storefront
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
