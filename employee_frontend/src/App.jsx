import React from 'react'

import Navbar from './Components/Navbar'
import EmployeeList from './Components/EmployeeList'
import AddEmployee from './Components/AddEmployee'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EditEmployee from './Components/EditEmployee'

const App = () => {
  return (
    <>

     <BrowserRouter>
        <Navbar />
        <Routes>
          <Route index element={<EmployeeList />} /> 
          <Route path='/' element={<EmployeeList />} />
          
          <Route path='/addemployee' element={<AddEmployee />} />
          <Route path='/editemployee/:id' element={<EditEmployee />} />
          </Routes>
        
      
        
    </BrowserRouter>
    </>

  )
}

export default App