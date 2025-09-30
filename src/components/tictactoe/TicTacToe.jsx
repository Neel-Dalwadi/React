import React, { useState } from 'react';
import Board from './Board';

function TicTacToe() {
    const [history, setHistory] = useState([Array(9).fill(null)]);
    const [currentMove, setCurrentMove] = useState(0);

    const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove];

    function handlePlay(nextSquares) {
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }

    function jumpTo(nextMove) {
        setCurrentMove(nextMove);
    }

    function restartGame() {
        setHistory([Array(9).fill(null)]);
        setCurrentMove(0);
    }

    const moves = history.map((squares, move) => {
        const desc = move ? `Go to move ${move}` : 'Go to game start';
        return (
            <li key={move} className="mb-2">
                <button
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    onClick={() => jumpTo(move)}
                >
                    {desc}
                </button>
            </li>
        );
    });

    return (
        <div className="game flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
            <h1 className="text-4xl font-bold mb-6 text-yellow-400">Tic Tac Toe</h1>
            <div className="game-content flex flex-col md:flex-row gap-6">
                <div className="game-board">
                    <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
                </div>
            </div>
            <div className="game-info flex flex-col items-start gap-4 mt-6">
                <div className="controls">
                    <button
                        onClick={restartGame}
                        className="px-4 py-2 bg-red-500 rounded hover:bg-red-600 text-white"
                    >
                        Restart Game
                    </button>
                </div>
                
            </div>
        </div>
    );
}

export default TicTacToe;
