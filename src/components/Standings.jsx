

export default function Standings({ranks}){
    const tiers = {"S":[],"A":[],"B":[],"C":[],"F":[]}
    ranks.forEach((t, ind)=>{tiers[t]?.push(ind)})
    return <>
    <div className = "tierlist">
        <div className = "tier">
            <p className = "tierLabel">S</p>
            <div className = "tierItems">
                {tiers["S"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
        <div className = "tier">
            <p className = "tierLabel">A</p>
            <div className = "tierItems">
                {tiers["A"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
        <div className = "tier">
            <p className = "tierLabel">B</p>
            <div className = "tierItems">
                {tiers["B"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
        <div className = "tier">
            <p className = "tierLabel">C</p>
            <div className = "tierItems">
                {tiers["C"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
        <div className = "tier">
            <p className = "tierLabel">F</p>
            <div className = "tierItems">
                {tiers["F"].map((ind) => <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${ind+1}.png`}/>)}
            </div>
        </div>
    </div>
    </>
}