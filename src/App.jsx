import React from 'react'
import {BrowserRouter , Route , Routes} from "react-router-dom"
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import HomePage from './Components/Pages/HomePage'
import About from './Components/Pages/About'
import Customersupport from './Components/Pages/Customersupport'
import Features from './Components/Pages/Features'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route Path="" element={<HomePage />} />
        </Routes>
        <Footer />
        <About/>
        <Customersupport/>
        <Features/>
      </BrowserRouter>

    </>
  )
}
