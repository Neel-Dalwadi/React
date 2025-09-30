import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    function increase() {
        setCount(prev => prev + 1);
        console.log("Increased count:", count + 1);
    }

    function decrease() {
        setCount(prev => prev - 1);
        console.log("Decreased count:", count - 1);
    }

    return (
        <div>
            <h1>Counter</h1>
            <h2>Count: {count}</h2>
            <button onClick={increase}>Click for increase(+)</button>
            <button onClick={decrease}>Click for decrease(-)</button>
        </div>
    );
}

export default Counter;
