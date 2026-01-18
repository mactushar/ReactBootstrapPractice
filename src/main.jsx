import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// main.jsx or main.tsx
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import App from './App.jsx'
import './components/style/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
