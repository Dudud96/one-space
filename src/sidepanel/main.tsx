import React from 'react';
import ReactDOM from 'react-dom/client';
import { KinerjaApp } from './KinerjaApp';
import '../styles/globals.css';

// Apply saved theme
const saved = localStorage.getItem('one-space-app');
if (saved) {
  try {
    const { state } = JSON.parse(saved);
    if (state?.theme) document.documentElement.setAttribute('data-theme', state.theme);
  } catch { /* ignore */ }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <KinerjaApp />
  </React.StrictMode>
);
