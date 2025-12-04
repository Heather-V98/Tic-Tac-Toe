import { useState } from "react";

function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleSquareClick(index) {
    if (squares[index] || getWinner(squares)) return;

    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  }

  const winner = getWinner(squares);
  const isDraw = !winner && squares.every(Boolean);

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "Draw! No more moves.";
  } else {
    status = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onClick={() => handleSquareClick(0)} />
        <Square value={squares[1]} onClick={() => handleSquareClick(1)} />
        <Square value={squares[2]} onClick={() => handleSquareClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onClick={() => handleSquareClick(3)} />
        <Square value={squares[4]} onClick={() => handleSquareClick(4)} />
        <Square value={squares[5]} onClick={() => handleSquareClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onClick={() => handleSquareClick(6)} />
        <Square value={squares[7]} onClick={() => handleSquareClick(7)} />
        <Square value={squares[8]} onClick={() => handleSquareClick(8)} />
      </div>
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [moveIndex, setMoveIndex] = useState(0);

  const currentSquares = history[moveIndex];
  const xIsNext = moveIndex % 2 === 0;

  function handlePlay(nextSquares) {
    const trimmedHistory = history.slice(0, moveIndex + 1);
    const updatedHistory = [...trimmedHistory, nextSquares];
    setHistory(updatedHistory);
    setMoveIndex(updatedHistory.length - 1);
  }

  function jumpToMove(nextMove) {
    setMoveIndex(nextMove);
  }

  function handleRestart() {
    setHistory([Array(9).fill(null)]);
    setMoveIndex(0);
  }

  const moves = history.map((squares, move) => {
    const label = move === 0 ? "Go to game start" : `Go to move #${move}`;
    return (
      <li key={move}>
        <button onClick={() => jumpToMove(move)}>{label}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board
          xIsNext={xIsNext}
          squares={currentSquares}
          onPlay={handlePlay}
        />
        <button className="restart-btn" onClick={handleRestart}>
          Restart game
        </button>
      </div>
      <div className="game-info">
        <h2>Move history</h2>
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

function getWinner(squares) {
  const patterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of patterns) {
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }
  return null;
}
