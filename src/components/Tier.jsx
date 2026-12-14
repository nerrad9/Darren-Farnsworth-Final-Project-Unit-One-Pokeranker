import PokeImg from "./PokeImg.jsx"

export default function Tier({letter, tiers}){
    return <div className = "tier">
        <p className = "tierLabel">{letter}</p>
        <div className = "tierItems">
            {tiers[letter].map((ind) => <PokeImg className = "pokeImgTierList" key = {ind+1} num = {ind+1}/>)}
        </div>
    </div>
}