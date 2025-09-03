import React from 'react'
import {Routes,Route,BrowserRouter as Router} from "react-router-dom"
import Profileview from '../Components/Profileview'
const Routing = () => {
  return (
    <div>
      <Router>
       <Routes>
        <Route path='/' element={<Profileview/>}  />
       </Routes>
      </Router>
    </div>
  )
}

export default Routing
