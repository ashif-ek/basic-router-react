
import Admin from './admin'
import './App.css'
import {BrowserRouter as  Router, Routes, Route} from "react-router-dom"

import User from './user'
import Login from './login'
function App() {

  return (
    <>
<Router>
  <Routes>
    <Route path='/admin' element={<Admin/>}/>
        <Route path='/user' element={<User/>}/>
            <Route path='/' element={<Login/>}/>


  </Routes>
</Router>
    </>
  )
}

export default App
