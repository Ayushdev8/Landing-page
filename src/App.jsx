import { useState } from 'react'
import './index.css'
import Navbar from './components/ui/navbar'
import LayoutCom from './components/ui/layout'
import { Route, Routes } from 'react-router-dom'
import HomeCom from './components/home.jsx/homepage'


function App() {
  

  return (
    <>
    <Routes>
      <Route element={<LayoutCom/>}>
        <Route path='/' element={<HomeCom/>} />

      </Route>
    </Routes>
      
  </>

    
  )
}

export default App
