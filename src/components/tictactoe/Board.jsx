import React from 'react';
import Square from './Square';
import calculateWinner from './calculateWinner';

function Board({ xIsNext, squares, onPlay }) {
    const { winner, line } = calculateWinner(squares);

    function handleClick(i) {
        if (squares[i] || winner) return; // stop further moves after win
        const nextSquares = squares.slice();
        nextSquares[i] = xIsNext ? 'X' : 'O';
        onPlay(nextSquares);
    }

    let status;
    if (winner) {
        status = `Winner: ${winner}`;
    } else if (!squares.includes(null)) {
        status = "Draw!";
    } else {
        status = `Next player: ${xIsNext ? 'X' : 'O'}`;
    }

    return (
        <div className="flex flex-col items-center">
            <div className="text-lg font-semibold mb-4">{status}</div>
            <div className="grid grid-cols-3 gap-2">
                {squares.map((value, i) => (
                    <Square
                        key={i}
                        value={value}
                        onSquareClick={() => handleClick(i)}
                        isWinning={line?.includes(i)}
                    />
                ))}
            </div>
        </div>
    );
}

export default Board;
