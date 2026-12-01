import './App.css'
import {Routes, Route} from "react-router"
import About from "./components/About.jsx"
import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Home from "./components/Home.jsx"
import QuickRank from "./components/QuickRank.jsx"

function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element = {<Home/>}/>
      <Route path="/about" element = {<About/>}/>
      <Route path="/quickrank" element = {<QuickRank/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
