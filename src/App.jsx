import { useState } from "react";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");

  const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const addLetter = (letter) => {
    setText((prev) => prev + letter);
  };

  const backspace = () => {
    setText((prev) => prev.slice(0, -1));
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Alphabet Buttons</h1>

        <p>Click letters</p>

        <div className="output">
          {text}
        </div>

        <div className="keyboard">
          {alphabets.map((letter) => (
            <button
              key={letter}
              className="key"
              onClick={() => addLetter(letter)}
            >
              {letter}
            </button>
          ))}

          <button
            className="key backspace"
            onClick={backspace}
          >
            Backspace
          </button>
        </div>
      </div>
    </div>
  );
}