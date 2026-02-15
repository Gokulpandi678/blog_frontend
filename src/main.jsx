import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeContextProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext.jsx'
import QueryProvider from './provider/QueryProvider.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <QueryProvider>
      <ThemeContextProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ThemeContextProvider>
    </QueryProvider>
  </BrowserRouter>,
)
