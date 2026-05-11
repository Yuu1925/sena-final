import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar   from './components/Navbar.jsx'
import Footer   from './components/Footer.jsx'
import Home     from './pages/Home.jsx'
import Destino  from './pages/Destino.jsx'
import Contacto from './pages/Contacto.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"                  element={<Home />} />
          <Route path="/destino/:slug"     element={<Destino />} />
          <Route path="/contacto"          element={<Contacto />} />
          <Route path="*"                  element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
