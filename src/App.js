import React, { useState } from "react";
import "./App.css";

function App() {
    const [count, setCount] = useState(0);

    const increment = () => setCount((prev) => prev + 1);

    const decrement = () => setCount((prev) => prev - 1);

    const reset = () => setCount(0);

    const containerStyle = {
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial, sans-serif",
    };

    const buttonStyle = {
        margin: "10px",
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer",
    };

    const countStyle = {
        fontSize: "32px",
        margin: "20px 0",
        fontWeight: "bold",
    };

    return (
        <div style={containerStyle}>
            <h1>React Counter</h1>

            <div style={countStyle}>Count: {count}</div>

            <button
                style={{ ...buttonStyle, backgroundColor: "#4CAF50", color: "white" }}
                onClick={increment}
            >
                Increment
            </button>

            <button
                style={{ ...buttonStyle, backgroundColor: "#f44336", color: "white" }}
                onClick={decrement}
            >
                Decrement
            </button>

            <button
                style={{ ...buttonStyle, backgroundColor: "#2196F3", color: "white" }}
                onClick={reset}
            >
                Reset
            </button>
        </div>
    );
}

export default App;