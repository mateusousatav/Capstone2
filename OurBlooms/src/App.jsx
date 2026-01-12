import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Gallery from './pages/Gallery'
import Home from './components/Home'
import About from './pages/About'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <div>
      
      
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/gallery' element={ <Gallery /> } />
          <Route path='/about' element={ <About /> } />
        </Routes>
      </BrowserRouter>
      
      <Footer />
    </div>
  )
}

export default App
