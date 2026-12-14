import PokeImg from "./PokeImg.jsx"
import {useState, useMemo} from 'react'

export default function TrueRank({elo, setElo}){
    const [sel, setSel] = useState([])
    const close = useMemo(() => getClosest(elo), [elo])

    function toggleSelect(index) {
        setSel((prev) => {
            if (prev.includes(index)) {
                return prev.filter((item) => item !== index)
            }
            if (prev.length >= 7) {
                return prev
            }
            return [...prev, index]
        })
    }

    function getClosest(list){
        const map = list.map((val, ind) => ({"val":val, "ind":ind}))
        for (let i = map.length - 1; i > 0; i--) {
            //This infuriated me so much and its my/pythons fault.  This is the one ONE time that a missing semicolon actually broke somthing
            //Previously I copy paster from stack overflow because its a shuffling method who cares
            //But then I try to type it out manually and it doesnt work because of a singular semicolon in the language that doesnt really care about semicolons
            const j = Math.floor(Math.random() * (i + 1));
            [map[i], map[j]] = [map[j], map[i]]
        }
        //"shuffle into sort are you stupid", well yes but this is actually useful. This means that if >25 pokemon have the same number, it will give a random assortment of those pokemon, not just the first 25 it finds
        map.sort((a,b) => a.val - b.val)
        let minDiff = 99999999
        let bestStartIndex = 0
        for (let i = map.length-25; i >= 0; i--) {
            const currDiff = map[i + 24].val - map[i].val
            if (currDiff < minDiff) {
                minDiff = currDiff
                bestStartIndex = i
            }
        }
        //maybe the hardest highscore code ive ever written. Probably like O(n^5) too but theres only 1000 pokemon so who cares
        return map.slice(bestStartIndex, bestStartIndex + 25).map(item => item.ind)
    }
    function processElo(close, sel){
        const winners = sel
        const losers = close.filter((index) => !sel.includes(index))
        const K = 8
        const updatedElo = [...elo]
        //not explaining elo math, just know every winner and loser fights a 1v1 and updates elo accordingly. Ties are not graded because of the selection requirements of 3-7 poke
        for (const winInd of winners) {
            for (const loseInd of losers) {
                const ratingW = elo[winInd]
                const ratingL = elo[loseInd]

                const expectedW = 1 / (1 + 10 ** ((ratingL - ratingW) / 400))
                const expectedL = 1 - expectedW

                updatedElo[winInd] += K * (1 - expectedW)
                updatedElo[loseInd] += K * (0 - expectedL)
            }
        }
        setElo(updatedElo.map((score) => Math.round(score)))
    }
    function handleSubmit(){
        processElo(close, sel)
        setSel([])
    }

    return <>
    <h2 className = "trueInfo">Please select 3-7 Pokemon</h2>
    <div className = "trueGrid">
        {close.map((num) => {
            const isSelected = sel.includes(num)
            return (
                <div key={num} onClick={() => toggleSelect(num)} className={`pokeDivTrue${isSelected ? "selected" : ""}`}>
                <PokeImg className="pokeImgTrue" num={num + 1} />
                </div>
            )}
        )}
    </div>
    <button type="button" className="submitElo" onClick={handleSubmit} disabled={sel.length < 3 || sel.length > 7}>Submit</button>
    </>
}