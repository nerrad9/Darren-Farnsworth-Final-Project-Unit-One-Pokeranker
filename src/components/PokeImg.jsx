

export default function PokeImg({className, num}){
    //spent 30 minutes changing the CSS and watching nothing happen before I found out that className, depsite being a reserved keyword, behaves like a prop on Components and not a keyword.
    return <img className = {className} alt = {num}  src = {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${num}.png`}/>
}