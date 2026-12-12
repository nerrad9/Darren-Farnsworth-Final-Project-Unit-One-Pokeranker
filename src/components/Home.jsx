import {Link} from "react-router"

export default function Home(){
    return <main className = "home">
    <h1 className = "title">PokeRanker</h1>
    <Link to="/quickrank"><button type = "button" className = "getStarted">Get Started</button></Link>
    </main>
}