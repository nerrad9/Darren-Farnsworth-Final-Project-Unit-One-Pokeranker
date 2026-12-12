import AboutForm from "./Form.jsx"

export default function About(){
    return <div className = "aboutPage">
    <h2 className ="aboutHeader">About PokeRanker</h2>
    <p className ="aboutText">
        PokeRanker is a simple tool created to solve the massive scope creep problem known as the PokeDex.  
        Not for Game Freak, but for the fans.
        As of writing there are over 1000 Pokemon and finding the ones you truly love out of that pile can be an exhausting process.  
        That is where PokeRanker comes in.  
        Using a quick keyboard input sorting system you are able to rapidly construct a tier list showing your opinions on every Pokemon.  
        Once all are sorted you are able to further refine your opinions using our True Rank system.
        This uses a multiplayer implementation of the Elo system, with your previous Quick Rank tier list as the starting Elo for every Pokemon.
    </p>
    <br/>
    <h2 className ="aboutHeader">Thanks</h2>
    <p className ="aboutText">
        PokeRanker is made possible by viewers like you.
        In actuality though this project would be impossible without the fine folks at PokeApi.
        With the rise of AI, webscraping is dead and simple projects like this would have no data to work with if it wasn't for the unsung heroes hosting public API's.
        Please make sure to send the people who create and host these API's love and be responsible when utilizing public API endpoints. 
    </p>
    <br/>
    <AboutForm/>
    </div>
}