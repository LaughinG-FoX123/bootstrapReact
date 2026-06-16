
import { redirect, Route, Routes } from "react-router"
import Header from "./components/Header"
import LoginPage from "./pages/LoginPage"
import MainPage from "./pages/MainPage"
import { useState } from "react"

function App() {

  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')))

  function logout() {
    localStorage.clear()
    return window.location.replace('./')
  }

  function login(token) {
    localStorage.setItem('user', JSON.stringify(token));
    return window.location.replace('../')
  }

  return (
    <>
      <Header logout={logout} user={user} />
      
      <Routes>
        
        <Route path="/" element={<MainPage/>} />
        
        <Route path="/login" element={<LoginPage login={login}/>} />


      </Routes>


    </>
  )
}

export default App
