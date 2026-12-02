import {Link} from "react-router"

export default function Header(){
    return <>
    <nav>
        <button type = "button" className = "navButton"><Link to="/">Home</Link></button>
        <button type = "button" className = "navButton"><Link to="/about">About</Link></button>
        <button type = "button" className = "navButton"><Link to="/quickrank">Rank</Link></button>
    </nav>
    </>
}