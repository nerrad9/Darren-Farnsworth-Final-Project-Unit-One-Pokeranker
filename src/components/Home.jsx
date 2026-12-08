import {Link} from "react-router"

export default function Home(){
    return <main className = "home">
    <h1 className = "title">PokeRanker</h1>
    <button type = "button" className = "getStarted"><Link to="/quickrank">Get Started</Link></button>
    </main>
}