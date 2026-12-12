

export default function PokeImg({num}){
    return <img className = "pokeImgTierList" src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${num}.png`}/>
}