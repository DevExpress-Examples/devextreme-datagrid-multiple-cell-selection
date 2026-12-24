import config from 'devextreme/core/config';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { licenseKey } from './devextreme-license';
import './index.css';
import App from './App.tsx';

config({ licenseKey });

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
