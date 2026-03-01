import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const rootEl = document.getElementById('root');
if (!rootEl) {
  document.body.innerHTML = '<p style="padding:20px;font-family:sans-serif;">No #root element.</p>';
} else {
  try {
    const root = createRoot(rootEl);
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  } catch (e) {
    rootEl.innerHTML = `<p style="padding:20px;font-family:sans-serif;">Failed to start: ${e?.message || e}</p>`;
    console.error(e);
  }
}
