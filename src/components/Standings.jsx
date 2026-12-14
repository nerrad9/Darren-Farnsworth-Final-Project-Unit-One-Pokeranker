import TierList from "./TierList.jsx"
import EloList from "./EloList.jsx"
import {useState} from "react"

export default function Standings({ranks, elo}){
    const [mode, setMode] = useState("tier")

    const tiers = {"S":[],"A":[],"B":[],"C":[],"F":[]}
    ranks.forEach((t, ind)=>{tiers[t]?.push(ind)})
    //this takes all the pokemon and resorts them by Elo. Score is final elo, ind is the pokemon number
    const sortedElo = elo.map((score, ind) => ({ score, ind })).sort((a, b) => b.score - a.score)
    const eloRanks = []
    //remember, poke is an object so poke.ind != i, very confusing but it works but we have to keep the pokemons number for the image and its actual rank position both in the same array so
    sortedElo.forEach((poke, i) => {
        if (i > 0 && poke.score === sortedElo[i - 1].score) {
            eloRanks[poke.ind] = eloRanks[sortedElo[i - 1].ind]
        } else {
            eloRanks[poke.ind] = i + 1
        }
    })
    return <>
    <div className="standingsToggle">
        <button type="button" className={"toggleBtn"} onClick={() => setMode("tier")}>Tier List</button>
        <button type="button" className={"toggleBtn"} onClick={() => setMode("elo")}>Elo List</button>
    </div>
    {mode=="tier" && <TierList tiers = {tiers}/>}
    {mode=="elo" && <EloList elo = {sortedElo} eloRanks = {eloRanks}/>}
    </>
}