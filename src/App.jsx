import './App.css'
import {Routes, Route} from "react-router"
import About from "./components/About.jsx"
import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Home from "./components/Home.jsx"
import QuickRank from "./components/QuickRank.jsx"
import TrueRank from "./components/TrueRank.jsx"
import Standings from "./components/Standings.jsx"

import {useState, useMemo, useRef, useEffect} from "react"


function* giveIndex(tierRanks){
  let indices = tierRanks.map((rank, ind) => (rank === null ? ind : null)).filter((ind) => ind !== null)
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  for(const i of indices){yield i}
  return -1
}

function App() {
  const [tierRanks, setRank] = useState(() => {
    const saved = localStorage.getItem('tierRanks')
    return saved ? JSON.parse(saved) : Array(1025).fill(null)
  })
  const [elo, setElo] = useState(() => {
    const saved = localStorage.getItem('elo')
    return saved ? JSON.parse(saved) : Array(1025).fill(0)
  })
  useEffect(() => {
    localStorage.setItem('tierRanks', JSON.stringify(tierRanks));
  }, [tierRanks])

  useEffect(() => {
    localStorage.setItem('elo', JSON.stringify(elo));
  }, [elo])

  const indexGen = useMemo(() => giveIndex(tierRanks), [])
  const [currPoke, setPoke] = useState(()=>indexGen.next().value)
  const tierToElo = useRef(!elo.every(score => score === 0))
  useEffect(()=>{
    if (!tierToElo.current && !tierRanks.includes(null)){
      const temp = {S:1600,A:1400,B:1200,C:1000,F:800}
      //v sneaky ?? 1000 because I am stupid and will surely fault in about 30 minutes 
      const init = tierRanks.map(rank => temp[rank]??1000)
      setElo(init)
      //again, im sure I will somehow accidentally touch tierRanks and hard reset every Elo if I dont do this 
      tierToElo.current = true
    }
  },[tierRanks])

  return (
    <>
    <Routes>
      <Route path="/" element = {<Home/>}/>
      <Route path="/about" element = {<><Header/><About/></>}/>
      <Route path="/rank" element = {<><Header/>{tierToElo.current?<TrueRank tier = {tierRanks}/>:<QuickRank curr = {currPoke} set = {setPoke} indexGen = {indexGen} setRank = {setRank}/>}</>}/>
      <Route path="/rank" element = {<><Header/><TrueRank tier = {tierRanks}/></>}/>
      <Route path="/standings" element = {<><Header/><Standings ranks = {tierRanks}/></>}/>
    </Routes>
    <Footer tier = {tierRanks} elo = {elo}/>
    </>
  )
}

export default App