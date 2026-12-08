import {Link} from "react-router"

export default function Home(){
    return <>
    <p>PokeRanker</p>
    <button type = "button" className = "getStarted"><Link to="/quickrank">Get Started</Link></button>
    </>
}