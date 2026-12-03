import './App.css'
import {Routes, Route} from "react-router"
import About from "./components/About.jsx"
import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Home from "./components/Home.jsx"
import QuickRank from "./components/QuickRank.jsx"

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
  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element = {<Home/>}/>
      <Route path="/about" element = {<About/>}/>
      <Route path="/quickrank" element = {<QuickRank indexGen = {indexGen} setRank = {setRank}/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App


/*import { useState } from "react"

export default function QuickRank({ indexGenerator, setRank }) {
  // Grab the first Pokémon index once when QuickRank mounts
  const [currentIndex, setCurrentIndex] = useState(() => indexGenerator.next().value)

  function handleRank(tier) {
    // 1. Save the ranked Pokémon
    setRank(prev => [...prev, { pokemonId: currentIndex + 1, tier }])

    // 2. Pull the next index from the generator
    const next = indexGenerator.next()
    setCurrentIndex(next.value) // Will be -1 when finished
  }

  // 3. Stop rendering sprites once the generator returns -1
  if (currentIndex === -1 || currentIndex === undefined) {
    return <h2>All 1,025 Pokémon have been ranked!</h2>
  }

  return (
    <>
      <img
        className="pokeImgQuick"
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${currentIndex + 1}.png`}
        alt={`Pokemon #${currentIndex + 1}`}
      />
      <div>
        <button onClick={() => handleRank("S")}>S Tier</button>
        <button onClick={() => handleRank("A")}>A Tier</button>
        <button onClick={() => handleRank("B")}>B Tier</button>
      </div>
    </>
  )
}
*/