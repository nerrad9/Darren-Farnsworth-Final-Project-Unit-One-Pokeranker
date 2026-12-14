import PokeImg from "./PokeImg.jsx"

export default function TrueRank({tier}){
    function getClosest(list){
        const map = list.map((val, ind) => ({"val":val, "ind":ind}))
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
        return map.slice(bestStartIndex, bestStartIndex + 25).map(item => item.ind)
    }
    function handleEloChange(){
        return
    }

    return <>
    <h2 className = "trueInfo">Please select 3-7 Pokemon</h2>
    <div className = "trueGrid">
        {getClosest(tier).map(num => <PokeImg key={num} className = "pokeImgTrue" num = {num+1}/>)}
    </div>
    </>
}