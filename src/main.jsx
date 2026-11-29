import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/tokens.css'
import './index.css'
// Preserve the original theme cascade; later files intentionally override earlier ones.
import './styles/legacy/base-theme.css'
import './styles/legacy/premium-buttons.css'
import './styles/legacy/typewriter.css'
import './styles/legacy/legacy-reveal.css'
import './styles/legacy/platform-diagram.css'
import './styles/legacy/integration-marquee.css'
import './styles/legacy/testimonials.css'
import './styles/legacy/atmosphere-overrides.css'
import './styles/legacy/eyebrow.css'
import './styles/legacy/typography.css'
import './styles/design-system.css'
import './components/sections/HomepageRefinements.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

