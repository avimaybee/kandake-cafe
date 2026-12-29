import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/shantell-sans'
import './style.css'
import './courtyard.css'
import './sections.css'
import './table.css'
import './menu.css'
import './community.css'
import './events.css'
import './reviews.css'
import './visit.css'
import './mobile.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
