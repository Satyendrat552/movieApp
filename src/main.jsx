import React from 'react'
import Store from './Store/Store.jsx'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  
   
   <Provider store={Store}>
    <BrowserRouter>
      <App />
      </BrowserRouter>
  </Provider>,

  
)
