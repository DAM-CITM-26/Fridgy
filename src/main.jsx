import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';

import NeveraProvider from './context/NeveraProvider.jsx';

import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <NeveraProvider>
        <App />
      </NeveraProvider>
    </HashRouter>
  </StrictMode>
);
