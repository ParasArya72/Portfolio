import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './gsapClient.js'
import './index.css'
import App from './App.jsx'

const GraphicVideoApp = lazy(() => import('./GraphicVideoApp.jsx'))

const isGraphicVideoRoute = /^\/graphic-video(\.html)?\/?$/i.test(
  window.location.pathname
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isGraphicVideoRoute ? (
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <GraphicVideoApp />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
)
