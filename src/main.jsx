import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { currentTheme } from './brandArt'

// Browser tab icon: the holiday bridge during Thanksgiving and Christmas
const theme = currentTheme()
if (theme) {
  const icon = document.querySelector('link[rel="icon"]')
  if (icon) icon.href = icon.href.replace('favicon.svg', `favicon-${theme}.svg`)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
