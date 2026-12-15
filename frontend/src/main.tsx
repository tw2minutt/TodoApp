import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './utils/hooks/use-case/common/AuthContext'
import App from './pages/App'
import { t } from './i18n/vi/i18n3'
import './styles/index.css'
import './styles/global.css'

document.title = t('appTitle')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
