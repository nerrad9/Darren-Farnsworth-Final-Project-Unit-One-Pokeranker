import {Link} from "react-router"

export default function Header(){
    return <>
    <nav className = "header">
        <Link to="/about"><button type = "button" className = "navButton">About</button></Link>
        <Link to="/quickrank"><button type = "button" className = "navButton">Rank</button></Link>
        <Link to="/standings"><button type = "button" className = "navButton">Standings</button></Link>
    </nav>
    </>
}