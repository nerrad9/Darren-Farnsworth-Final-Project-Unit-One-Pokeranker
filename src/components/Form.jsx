import {useState} from "react"



export default function AboutForm(){
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [mess, setMess] = useState("")
    const [error, setError] = useState("")
    const [sub, setSub] = useState(false)

    function handle(e){
        const setters = {name: setName, email: setEmail, mess: setMess}
        setters[e.target.name](e.target.value)
    }
    function submit(e){
        e.preventDefault()
        if(!name || !email || !mess){
            setError("Please fill all fields")
            return
        }
        if(!email.includes("@") || !email.includes(".")){
            setError("Please enter a valid email")
            return
        }
        setError("")
        setSub(true)
        setName("")
        setEmail("")
        setMess("")
    }
    return <>
    <h2 className ="aboutHeader">Contact me</h2>
    <form className = "form" onSubmit = {submit}>
        <label className = "formLabel">Name:
            <input className = "formInp" type="text" name = "name" value={name} onChange={handle}/>
        </label>
        <label className = "formLabel">Email:
            <input className = "formInp" type="email" name = "email" value={email} onChange={handle}/>
        </label>
        <label className = "formLabel">Message:
            <textarea className = "formInp" name = "mess" value={mess} onChange={handle}/>
        </label>
        {error && <p className = "formError">{error}</p>}
        {sub && <p className = "formSucc">Feedback sent to an inbox no one checks</p>}
        <button className="formSub" type="submit">Submit</button>
    </form>
    </>
}