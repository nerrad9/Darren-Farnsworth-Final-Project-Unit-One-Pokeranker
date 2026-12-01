import {Link} from "react-router"

export default function Header(){
    return <>
    <nav>
        <button type = "button"><Link to="/">Home</Link></button>
        <button type = "button"><Link to="/about">About</Link></button>
        <button type = "button"><Link to="/quickrank">Rank</Link></button>
    </nav>
    </>
}