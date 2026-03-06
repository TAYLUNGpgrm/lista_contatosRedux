import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux' // Importe o Provider

import EstiloGlobal from './styles'
import App from './App'
import store from './store' // Importe a sua store

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <EstiloGlobal />
      <App />
    </Provider>
  </StrictMode>,
)
