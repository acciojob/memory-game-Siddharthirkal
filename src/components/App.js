import React, { useState } from "react";
import GameBoard from "./GameBoard";

export default function App() {
  const [level, setLevel] = useState(null);

  return (
    <div>
      {/* ✅ REQUIRED TEXT */}
      <h1>Welcome!</h1>

      {!level && (
        <div className="levels_container">
          {/* ✅ MUST BE BUTTONS */}
          <button id="easy" onClick={() => setLevel("easy")}>
            Easy
          </button>

          <button id="normal" onClick={() => setLevel("normal")}>
            Normal
          </button>

          <button id="hard" onClick={() => setLevel("hard")}>
            Hard
          </button>
        </div>
      )}

      {level && <GameBoard level={level} />}
    </div>
  );
}