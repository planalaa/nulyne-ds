import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './base';
import './sandbox.css';
import './button.css';
import { App } from './App';
import { IconDefaults } from './IconDefaults';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IconDefaults>
      <App />
    </IconDefaults>
  </StrictMode>,
);
