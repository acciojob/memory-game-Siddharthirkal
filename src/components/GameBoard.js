import React, { useEffect, useState } from "react";

const levelConfig = {
  easy: 8,
  normal: 16,
  hard: 32,
};

export default function GameBoard({ level }) {
  const [cells, setCells] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    const total = levelConfig[level];
    const pairs = total / 2;

    let numbers = [];
    for (let i = 1; i <= pairs; i++) {
      numbers.push(i);
      numbers.push(i);
    }

    numbers.sort(() => Math.random() - 0.5);

    setCells(numbers);
    setFlipped([]);
    setMatched([]);
  }, [level]);

  const handleClick = (index) => {
    if (flipped.length === 2) return;
    if (flipped.includes(index)) return;
    if (matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [i1, i2] = newFlipped;

      if (cells[i1] === cells[i2]) {
        setMatched([...matched, i1, i2]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 500);
      }
    }
  };

  return (
    <div className="cells_container">
      {cells.map((num, i) => {
        const isFlipped = flipped.includes(i) || matched.includes(i);

        return (
          <div
            key={i}
            onClick={() => handleClick(i)}
            style={{
              display: "inline-block",
              width: "60px",
              height: "60px",
              margin: "5px",
              border: "1px solid black",
              textAlign: "center",
              lineHeight: "60px",
              cursor: "pointer",
              fontSize: "20px",
            }}
          >
            {isFlipped ? num : "?"}
          </div>
        );
      })}
    </div>
  );
}