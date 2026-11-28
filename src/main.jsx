import React, { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { applyDesignConfig } from './utils/theme'
import App from './App.jsx'

applyDesignConfig()

const container = document.getElementById('root')

if (container?.hasChildNodes()) {
  hydrateRoot(container, <StrictMode><App /></StrictMode>)
} else {
  createRoot(container).render(<StrictMode><App /></StrictMode>)
}
