import { useState } from "react"

export default function Main() {

    const [cell, setCell] = useState(() => createCells())
    const [player, setPlayer] = useState(0)
    const [winner, setWinner] = useState("")

    const playerOne = "X"
    const playerTwo = "O"

    function createCells() {
        return new Array(9)
                    .fill("")
                    .map(item => ({
                        value: "",
                        isOccupied: false
                    }))
    }
    
    const winningCombo = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ]

    const tie = cell.every(item => item.isOccupied && !winner)

    console.log(tie)

    const callCells = cell.map((item, index) => 
        <button id={index} key={index} onClick={() => playerTurn(index)} disabled={item.isOccupied ? "disable" : null}>{item.value}</button>
    )

    function playerTurn(cellId) {
        setPlayer(prevCount => prevCount + 1)
        if (player %2 === 0) {
            const updatedCell = cell.map((item, index) => {
                return index === cellId && winner === "" ? {...item, value: playerOne, isOccupied: !item.isOccupied} : item
            })
            const forPlayerOne = winningCombo.some((item) => (
                updatedCell[item[0]].value === playerOne &&
                updatedCell[item[1]].value === playerOne &&
                updatedCell[item[2]].value === playerOne
            ))
            setCell(updatedCell)
            if(forPlayerOne) {
                setWinner("Player 1 wins")
            }
        } else {
            const updatedCell = cell.map((item, index) => {
                return index === cellId && winner === "" ? {...item, value: playerTwo, isOccupied: !item.isOccupied} : item
            })
            const forPlayerTwo = winningCombo.some((item) => (
                updatedCell[item[0]].value === playerTwo &&
                updatedCell[item[1]].value === playerTwo &&
                updatedCell[item[2]].value === playerTwo
            ))
            setCell(updatedCell)
            if(forPlayerTwo) {
                setWinner("Player 2 wins")
            }
        }
    }

    function newGame() {
        setCell(cell.map(item => ({
            ...item, value: "", isOccupied: false
        })))
        setWinner("")
        setPlayer(0)
    }

    
    return (
        <main>
<<<<<<< HEAD
            {player %2 === 0 ? <section className="player1-turn">Player 1 turn - X</section> : <section className="player2-turn">Player 2 turn - O</section>}
=======
            {player %2 === 0 ? <section className="player1-turn">Player 1 turn - X</section> : <section className="player2-turn">Player 2 turn - X</section>}
>>>>>>> 53e25ee3b34700fc819c1942f8e3bbeb059e9b6b
            <section className="board-container">
                {callCells}
            </section>

            {winner && <section className={`winner-container ${winner ? "display-winner" : null}`}><div>{winner}</div></section>}

            {tie && <section className={`tie-container ${tie ? "display-tie" : null}`}><div>It's a tie</div></section>}
            
            <button onClick={newGame} className="new-game">New Game</button>
        </main>
    )
}
