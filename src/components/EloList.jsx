import PokeImg from "./PokeImg.jsx"

export default function EloList({elo, eloRanks}){
    return <div className="eloList">
            {elo.map((poke) => (
                <div key={poke.ind} className="pokeElo">
                    <p className="eloText">#{eloRanks[poke.ind]}</p>
                    <PokeImg className="eloPokeImg" num={poke.ind + 1} />
                    <p className="eloText">{poke.score}</p>
                </div>
            ))}
        </div>
}