// Shared base for the sandbox app and Storybook: tokens (the generated files, not copies),
// fonts from npm (@fontsource, weights 300–700 = font/weight light … bold), no-token values, page base.
import '../../build/css/tokens.css';
import '../../build/css/tokens.dark.css';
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
import './base.css';
import './components/shared/VisuallyHidden.css';
