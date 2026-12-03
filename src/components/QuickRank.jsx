import {useState} from 'react'

export default function QuickRank({indexGen, setRank}){
    const [currPoke, setPoke] = useState(()=>indexGen.next().value)
    function handleRank(rank){
        setRank(prev => {let n = [...prev]; n[currPoke] = rank; return n})
        setPoke(indexGen.next().value)
    }
    if(currPoke == -1){return <>
    <p>All Pokemon have been ranked!</p>
    <button type = "button">See Standings</button>
    </>}
    return <>
    <img className = "pokeImgQuick" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${currPoke+1}.png`}/>
    <button onClick={() => handleRank("S")}>S</button>
    <button onClick={() => handleRank("A")}>A</button>
    <button onClick={() => handleRank("B")}>B</button>
    <button onClick={() => handleRank("C")}>C</button>
    <button onClick={() => handleRank("F")}>F</button>
    </>
}