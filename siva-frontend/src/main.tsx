import './theme/init-theme'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'

import './index.css'
import App from './App.tsx'
import { AppMotionConfig } from './components/ui/AppMotionConfig.tsx'
import { AuthProvider } from './features/auth/auth-provider.tsx'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Elemento #root não encontrado no documento.')
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AppMotionConfig>
          <App />
        </AppMotionConfig>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
