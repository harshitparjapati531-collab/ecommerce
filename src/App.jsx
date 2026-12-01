import React from 'react'
import {BrowserRouter , Route , Routes} from "react-router-dom"
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import HomePage from './Components/Pages/HomePage'

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route Path="" element={<HomePage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
 <h1> 
  hllo my world
 </h1>
    </>
  )
}
