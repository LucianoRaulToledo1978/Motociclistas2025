
import React from 'react';
import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import './app.css'

import Inicio from './Components/Inicio/inicio.jsx'
import Fotos from './Components/Fotos/fotos.jsx'



function App() {
 

  return (
     <BrowserRouter>

    <header>
      <figure >
               
                <img id="logo" src="frente_2.jpg" alt="logo de GDLC"/>
            
            </figure>
    </header>

    <h1 className='titulo-general'>Guardianes de la Cruz</h1>

       <nav>
        <Link to= "/" className='enlace'>Inicio</Link>
        <Link to= "/Fotos" className='enlace'>Fotos</Link>

        {/* 
        <Link to= "/Videos" className='videos'>Videos</Link>
        <Link to= "/Motos" className='motos'>Motos</Link> */}
      </nav> 
      

      <Routes>

        <Route path="/" element={ <Inicio/>} />
        <Route path="Fotos" element={ <Fotos/>}/>

        {/*  
         <Route path="Videos" element={ <Videos/>} />
        <Route path="Motos" element={ <Motos/>} /> */}
        

      </Routes>

    </BrowserRouter>
  )
}

export default App
