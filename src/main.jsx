import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './style.css'
import './upgrade.css'
import './showcase.css'
import './motion.css'

const root = document.getElementById('root')
const app = (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>
)
if (
  root.hasChildNodes() &&
  !location.search &&
  !document.querySelector('meta[name=robots]') &&
  !location.pathname.endsWith('/index.html')
)
  hydrateRoot(root, app)
else createRoot(root).render(app)
