import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { WatchLaterProvider } from './context/WatchLaterContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WatchLaterProvider>
      <App />
    </WatchLaterProvider>
  </React.StrictMode>,
)