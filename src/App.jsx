import { useState } from 'react'
import Newsapp from './components/Newsapp'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'


function App() {

  

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Newsapp />} />
        <Route path="/:category" element={<Newsapp />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
