import { useState } from 'react'
import viteLogo from '/vite.svg'
import Header from './components/header/Header'
import Cards from './components/cards/Cards'
import Footer from './components/footer/Footer'
import './App.css'


function App() {
  
  return (
    <>
      <Header/>   
      <Cards/>
      <Footer/>
    </>
  )
}

export default App;
