import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { StrictMode } from 'react'
import { CityProvider } from './context/cityContext.jsx'



createRoot(document.getElementById('root')).render(
<Provider store = {store}> 
  <AuthProvider >
    <CityProvider>
      <StrictMode>
      <App />
    </StrictMode> 
    </CityProvider>
  </AuthProvider>
</Provider>
  
)
