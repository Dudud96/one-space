import React, { Component, ErrorInfo, ReactNode } from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import '../styles/globals.css';

// Apply saved theme before render to prevent flash
try {
  const saved = localStorage.getItem('one-space-app');
  if (saved) {
    const { state } = JSON.parse(saved);
    if (state?.theme) document.documentElement.setAttribute('data-theme', state.theme);
  }
} catch (e) {
  console.warn('[ONE SPACE] Error reading saved theme:', e);
}

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: string }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ONE SPACE] Runtime Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24, color: '#f87171', background: '#0f1117', height: '100%', width: '100%' }}>
          <h3>Terjadi Kesalahan Aplikasi</h3>
          <p style={{ marginTop: 8, fontSize: 13, color: '#94a3b8' }}>{this.state.error}</p>
          <button
            onClick={() => window.location.reload()}
            style={{ marginTop: 16, padding: '8px 16px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}
          >
            Muat Ulang
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  );
}
