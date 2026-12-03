

export default function Standings({ranks}){
    const tiers = {"S":[],"A":[],"B":[],"C":[],"F":[]}
    ranks.forEach((t, ind)=>{tiers[t]?.push(ind)})
    return <>
    <div className = "tierlist">
        <div className = "sTier">
            <p className = "tierLabel">S</p>
            <div className = "tierItems">
                {tiers["S"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
        <div className = "aTier">
            <p className = "tierLabel">A</p>
            <div className = "tierItems">
                {tiers["A"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
        <div className = "bTier">
            <p className = "tierLabel">B</p>
            <div className = "tierItems">
                {tiers["B"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
        <div className = "cTier">
            <p className = "tierLabel">C</p>
            <div className = "tierItems">
                {tiers["C"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
        <div className = "fTier">
            <p className = "tierLabel">F</p>
            <div className = "tierItems">
                {tiers["F"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
    </div>
    </>
}