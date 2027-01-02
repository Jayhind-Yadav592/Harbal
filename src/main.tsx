import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './design-system/tokens.css';
import './design-system/motion.css';
import './design-system/reset.css';
import { App } from './App';

const rootElement = document.getElementById('root')!;
const appTree = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, appTree);
} else {
  createRoot(rootElement).render(appTree);
}
