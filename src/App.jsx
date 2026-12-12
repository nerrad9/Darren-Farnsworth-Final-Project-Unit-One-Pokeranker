import './App.css'
import {Routes, Route} from "react-router"
import About from "./components/About.jsx"
import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Home from "./components/Home.jsx"
import QuickRank from "./components/QuickRank.jsx"
import Standings from "./components/Standings.jsx"

import {useState, useEffect, useMemo} from "react"


function* giveIndex(){
  let indices = Array.from({length:1025},(_,ind) =>ind)
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  for(const i of indices){yield i}
  return -1
}

function App() {
  const [tierRanks, setRank] = useState(() => Array(1025).fill(null))
  const indexGen = useMemo(() => giveIndex(), [])
  const [currPoke, setPoke] = useState(()=>indexGen.next().value)
  return (
    <>
    
    <Routes>
      <Route path="/" element = {<Home/>}/>
      <Route path="/about" element = {<><Header/><About/></>}/>
      <Route path="/quickrank" element = {<><Header/><QuickRank curr = {currPoke} set = {setPoke} indexGen = {indexGen} setRank = {setRank}/></>}/>\
      <Route path="/standings" element = {<><Header/><Standings ranks = {tierRanks}/></>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App