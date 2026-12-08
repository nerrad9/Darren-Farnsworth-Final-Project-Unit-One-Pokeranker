import {Link} from "react-router"

export default function Header(){
    return <>
    <nav className = "header">
        <button type = "button" className = "navButton"><Link to="/about">About</Link></button>
        <button type = "button" className = "navButton"><Link to="/quickrank">Rank</Link></button>
        <button type = "button" className = "navButton"><Link to="/standings">Standings</Link></button>
    </nav>
    </>
}