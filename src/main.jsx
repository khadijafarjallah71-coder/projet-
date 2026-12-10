import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { FilmsProvider } from './context/FilmsContext';
import './styles/global.css';
import './demo/demo.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FilmsProvider>
        <App />
      </FilmsProvider>
    </BrowserRouter>
  </StrictMode>,
);
