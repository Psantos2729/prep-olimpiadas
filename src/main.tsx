import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import { App } from '@/app/App';
import { syncTabs } from '@/state/progress';
import '@/ui/theme.css';
import '@/ui/app.css';

const root = document.getElementById('root');
if (!root) throw new Error('No se encontró el elemento #root');

syncTabs();
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
