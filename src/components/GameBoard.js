import React, { useEffect, useState } from "react";

const config = {
  easy: 8,
  normal: 16,
  hard: 32,
};

export default function GameBoard({ level }) {
  const [cells, setCells] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    const total = config[level];
    const pairs = total / 2;

    let arr = [];
    for (let i = 1; i <= pairs; i++) {
      arr.push(i);
      arr.push(i);
    }

    arr.sort(() => Math.random() - 0.5);

    setCells(arr);
    setFlipped([]);
    setMatched([]);
  }, [level]);

  const handleClick = (i) => {
    if (flipped.length === 2) return;
    if (flipped.includes(i)) return;
    if (matched.includes(i)) return;

    const newFlip = [...flipped, i];
    setFlipped(newFlip);

    if (newFlip.length === 2) {
      const [a, b] = newFlip;

      if (cells[a] === cells[b]) {
        setMatched([...matched, a, b]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 500);
      }
    }
  };

  return (
    <div className="cells_container">
      {cells.map((num, i) => {
        const show = flipped.includes(i) || matched.includes(i);

        return (
          <div
            key={i}
            onClick={() => handleClick(i)}
            style={{
              width: "60px",
              height: "60px",
              border: "1px solid black",
              display: "inline-flex",
              justifyContent: "center",
              alignItems: "center",
              margin: "5px",
              cursor: "pointer",
            }}
          >
            {show ? num : ""}
          </div>
        );
      })}
    </div>
  );
}