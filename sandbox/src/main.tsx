import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Tokens: the generated files themselves, not copies.
import '../../build/css/tokens.css';
import '../../build/css/tokens.dark.css';

// Fonts from npm (@fontsource), weights 300–700 = font/weight light … bold.
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/ibm-plex-sans-arabic/300.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';

import './no-token.css';
import './sandbox.css';
import './button.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
