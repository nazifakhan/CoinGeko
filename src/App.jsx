import './App.css'
import { CurrencyContext } from './components/context/CurrencyContext'
import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import Routing from './components/Routing/Routing'

function App() {
  const [currency, setCurrency] = useState('usd');

  return (
    <BrowserRouter>
      <CurrencyContext.Provider value={{ currency, setCurrency }}>
        <Routing />
      </CurrencyContext.Provider>
    </BrowserRouter>
  )
}

export default App;
