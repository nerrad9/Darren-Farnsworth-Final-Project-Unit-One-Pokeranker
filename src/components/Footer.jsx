

export default function Footer(){
    function reset(){
        //why would I bother resetting a bunch of values when I can just abuse mounting/unmounting to wipe data lol
        localStorage.clear()
        window.location.reload()
    }
    return <footer className="footer">
        &copy; Darren Farnsworth 2026
        <button type ="button" className = "clear" onClick = {reset}>Clear User Data</button>
    </footer>
}