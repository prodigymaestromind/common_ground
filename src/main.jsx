import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { isChristmas } from './brandArt'

// Browser tab icon: the Christmas bridge in December
if (isChristmas()) {
  const icon = document.querySelector('link[rel="icon"]')
  if (icon) icon.href = icon.href.replace('favicon.svg', 'favicon-christmas.svg')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
