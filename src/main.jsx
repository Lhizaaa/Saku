import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { SettingsProvider } from './context/SettingsContext'
import { StoreProvider } from './context/StoreContext'
import { SheetProvider } from './context/SheetContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <StoreProvider>
          <SheetProvider>
            <App />
          </SheetProvider>
        </StoreProvider>
      </SettingsProvider>
    </BrowserRouter>
  </React.StrictMode>
)
