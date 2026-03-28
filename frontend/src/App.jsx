import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Create from './pages/Create'
import NoteUpdate from './pages/NoteUpdate'


const App = () => {
  return (
    <div data-theme='synthwave'>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/create' element={<Create/>}/>
        <Route path='/note/:id' element={<NoteUpdate/>}/>
      </Routes>
    </div>
  )
}

export default App