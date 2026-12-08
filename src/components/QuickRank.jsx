import {useState} from 'react'

export default function QuickRank({curr, set, indexGen, setRank}){
    
    function handleRank(rank){
        setRank(prev => {let n = [...prev]; n[curr] = rank; return n})
        set(indexGen.next().value)
    }
    if(curr == -1){return <main>
    <p>All Pokemon have been ranked!</p>
    <button type = "button" className = "getStarted">See Standings</button>
    </main>}
    return <main>
    <img className = "pokeImgQuick" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${curr+1}.png`}/>
    <button className = "rankButton" onClick={() => handleRank("S")}>S</button>
    <button className = "rankButton" onClick={() => handleRank("A")}>A</button>
    <button className = "rankButton" onClick={() => handleRank("B")}>B</button>
    <button className = "rankButton" onClick={() => handleRank("C")}>C</button>
    <button className = "rankButton" onClick={() => handleRank("F")}>F</button>
    </main>
}