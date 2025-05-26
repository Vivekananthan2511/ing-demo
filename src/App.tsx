import { useState } from 'react'
import { RouterConfig } from './routes/RouterConfig'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store'
import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <BrowserRouter>
      <Provider store={store}>
        <RouterConfig/>
        <ToastContainer/>
      </Provider>
    </BrowserRouter>
  )
}

export default App
