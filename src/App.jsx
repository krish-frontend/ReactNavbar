
import './App.css'
import Signup from './components/signup'
import Contact from './components/Contact'
import Home from './components/home'
import NavBar from './components/NavBar'
import { BrowserRouter,Routes, Route } from 'react-router'

function App() {

  return (
    <BrowserRouter>
    <NavBar>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/ContactUs" element={<ContactUs/>}></Route>
        <Route></Route>
      </Routes>
    </NavBar>
    </BrowserRouter>
  )
}

export default App
