import { AuthProvider } from './Context/AuthContext.jsx'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./Style/Global.scss"


createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <App />
  </AuthProvider>
)
