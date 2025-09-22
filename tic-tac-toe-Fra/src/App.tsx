import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React
 from 'react'
import { checkWinner, GameState, intitalGameState, makeMove, type Cell } from './logic'

function App() {

  /*
  type Cell = "X" | "O" | null
  type Row = [Cell, Cell, Cell]
  type Board = Cell[][]

  const emptyBoard: Board = Array.from({length:3}, () => Array(3).fill("_") as Row);

  const [board, setBoard] = React.useState<Board>(emptyBoard);

  const [player, setPlayer] = React.useState<Cell>("X");

  const handleClick = (rowIndex: any ,colIndex: any) => {
    setBoard(prev =>
    prev.map((row, ri) =>
      ri === rowIndex
        ? row.map((cell, ci) => (ci === colIndex ? player : cell))
        : row
    ))
    if(player == "X")
    {
      setPlayer("O");
    }
    else
    {
      setPlayer("X")
    }
  };


  return (
    <>
         <h1 className='title'>TIC TAC TOE</h1>
         <h3 className='subtitle'>by Nyan</h3>


    {board?.map((row, ri) => (
    <div key={ri} className='board'>
      {row.map((cell, ci) => (
        <div className='row' key={ci}>
          <button onClick={() => handleClick(ri, ci)}>
           {cell}
          </button></div>

      ))}
    </div>
      ))}
    </>
  
    )}
*/


const [gameState, setGameState] = React.useState<GameState>(intitalGameState);




function handleClick(ri: number, ci: number): void {
  setGameState(makeMove(gameState, ri,ci));   
}

return(
  <>
    <h1 className='title'>TIC TAC TOE</h1>
    <h3 className='subtitle'>by Nyan</h3>
    {gameState.winner && <p>Winner is {gameState.winner}</p>}
  <div className="flex flex-col items-center gap-2">

    {gameState.board.map((row, ri) => (
      <div className='row' key={ri}>
        {row.map((cell, ci) => (
            <button key={ci} onClick={() => handleClick(ri, ci)}>{cell}</button>
        ))}
      </div>

    ))}
    </div>

  </>
);


}
export default App
