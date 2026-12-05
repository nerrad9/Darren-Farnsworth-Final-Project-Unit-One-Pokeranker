import {useState} from 'react'

export default function QuickRank({curr, set, indexGen, setRank}){
    
    function handleRank(rank){
        setRank(prev => {let n = [...prev]; n[curr] = rank; return n})
        set(indexGen.next().value)
    }
    if(curr == -1){return <>
    <p>All Pokemon have been ranked!</p>
    <button type = "button">See Standings</button>
    </>}
    return <>
    <img className = "pokeImgQuick" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${curr+1}.png`}/>
    <button onClick={() => handleRank("S")}>S</button>
    <button onClick={() => handleRank("A")}>A</button>
    <button onClick={() => handleRank("B")}>B</button>
    <button onClick={() => handleRank("C")}>C</button>
    <button onClick={() => handleRank("F")}>F</button>
    </>
}