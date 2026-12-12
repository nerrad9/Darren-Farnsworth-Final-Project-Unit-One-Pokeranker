
import Tier from "./Tier.jsx"

export default function Standings({ranks}){
    const tiers = {"S":[],"A":[],"B":[],"C":[],"F":[]}
    ranks.forEach((t, ind)=>{tiers[t]?.push(ind)})
    return <>
    <div className = "tierlist">
        {Object.keys(tiers).map((l) => <Tier key = {l} letter = {l} tiers = {tiers}/>)}
    </div>
    </>
}