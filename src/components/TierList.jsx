import Tier from "./Tier.jsx"

export default function TierList({tiers}){
    return <div className = "tierlist">
        {Object.keys(tiers).map((l) => <Tier key = {l} letter = {l} tiers = {tiers}/>)}
    </div>
}