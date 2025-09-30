import React from 'react';

export default function Square({ value, onSquareClick, isWinning }) {
    return (
        <button
            className={`w-20 h-20 flex items-center justify-center text-2xl font-bold border-2 border-gray-500 
                ${isWinning ? 'bg-green-600 text-white' : 'bg-gray-800 hover:bg-gray-700'} rounded`}
            onClick={onSquareClick}
        >
            {value}
        </button>
    );
}
