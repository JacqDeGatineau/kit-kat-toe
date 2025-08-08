import './App.css'
import { useState } from 'react';
//export makes the file accessible outside the file
//default tells it is the main function of the file

function Square({value, onSquareClick}) {
  
  return (
  <button className="square" onClick={onSquareClick}>
    {value === "X" && <img src="/monni.PNG" alt="X" />}
    {value === "O" && <img src="/muikku.PNG" alt="O" />}
  </button>
  ); 
}

//TODO 3: add music responsive to the gamestate
//TODO 4: Add AI to play against
export default function Board() {
  const [xIsNext, setXIsNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));
  
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  //TODO 1: make the images smaller, under 500KB 
  const winner = calculateWinner(squares);
  let statusImage;
  if (winner === "X") {
    statusImage = "/monni_win.PNG";
  } else if (winner === "O") {
    statusImage = "/muikku_win.PNG";
  } else if (!winner && squares.every(square => square != null)) {
    statusImage = "nowinner.PNG";
  } else if (xIsNext) {
    statusImage = "/monni_turn.PNG";
  } else {
    statusImage = "/muikku_turn.PNG";
  }

  return (
  <>
  <div className="status">
    <img src={statusImage} alt="Game Status" />
  </div>
  <div className="board">
  <div className="board-row">
    <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
    <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
    <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
  </div>
  <div className="board-row">
    <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
    <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
    <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
  </div>
  <div className="board-row">
    <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
    <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
    <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
  </div>
  </div>
  </>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
    ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

