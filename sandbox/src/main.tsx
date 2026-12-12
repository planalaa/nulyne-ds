import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './base';
import './sandbox.css';
import './button.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
