import './App.css'
import Header from './components/Header'
import Gallery from './pages/Gallery'
import Home from './pages/Home'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={ <Home />}/>
        <Route path='/galeria' element={<div><Gallery/></div>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App