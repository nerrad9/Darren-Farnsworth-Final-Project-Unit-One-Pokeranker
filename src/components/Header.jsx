import {Link} from "react-router"

export default function Header(){
    return <header className = "headDiv">
    <h1 className = "title">PokeRanker</h1>
    <nav className = "navbar">
        <Link to="/about"><button type = "button" className = "navButton">About</button></Link>
        <Link to="/quickrank"><button type = "button" className = "navButton">Rank</button></Link>
        <Link to="/standings"><button type = "button" className = "navButton">Standings</button></Link>
    </nav>
    </header>
}