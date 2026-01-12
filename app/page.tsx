"use client";

import { useState } from "react";

type Player = "🍎" | "🍌" | null;
type Board = Player[];

export default function Home() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState<Player>(null);

  const calculateWinner = (squares: Board): Player => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xIsNext ? "🍎" : "🍌";
    setBoard(newBoard);
    setXIsNext(!xIsNext);

    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    }
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setWinner(null);
  };

  const isDraw = !winner && board.every((cell) => cell !== null);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center justify-center gap-8 p-8 bg-white dark:bg-black rounded-2xl shadow-lg sm:p-12">
        <h1 className="text-4xl font-bold text-black dark:text-zinc-50">
          Tic Tac Yum
        </h1>

        {(winner || isDraw) && (
          <p className="text-2xl font-semibold text-zinc-600 dark:text-zinc-400">
            {winner ? `Winner: ${winner}` : "Draw!"}
          </p>
        )}

        {!winner && !isDraw && (
          <p className="text-xl text-zinc-600 dark:text-zinc-400">
            Current player: <span className="font-bold text-black dark:text-zinc-50">{xIsNext ? "🍎" : "🍌"}</span>
          </p>
        )}

        <div className="grid grid-cols-3 gap-2">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className="flex h-24 w-24 items-center justify-center text-5xl font-bold border-2 border-zinc-300 bg-white text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 sm:h-32 sm:w-32 sm:text-6xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors disabled:cursor-not-allowed"
              disabled={cell !== null || winner !== null}
            >
              {cell}
            </button>
          ))}
        </div>

        <button
          onClick={handleReset}
          className="mt-4 px-8 py-3 text-lg font-medium bg-black text-white dark:bg-white dark:text-black rounded-full hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
        >
          Restart Game
        </button>
      </main>
    </div>
  );
}
