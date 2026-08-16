import { useEffect, useState } from "react";
import "./App.css";

const createCards = () => {
  const cards = [];

  for (let i = 1; i <= 10; i++) {
    cards.push({ id: cards.length, number: i });
    cards.push({ id: cards.length, number: i });
  }

  return cards.sort(() => Math.random() - 0.5);
};

function App() {
  const [cards, setCards] = useState(createCards);
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [lives, setLives] = useState(10);
  const [match, setMatch] = useState(0);
  const [wrongPair, setWrongPair] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (selected.length === 2) {
      const first = cards[selected[0]];
      const second = cards[selected[1]];

      if (first.number === second.number) {
        setMatched((prev) => [...prev, first.id, second.id]);
        setMatch((prev) => prev + 1);
        setSelected([]);
      } else {
        setLives((prev) => prev - 1);
        setWrongPair(true);
      }
    }
  }, [selected, cards]);

  useEffect(() => {
    if (match === 10 || lives === 0) {
      setGameOver(true);
    }
  }, [match, lives]);

  const handleClick = (index) => {
    if (gameOver) return;

    if (matched.includes(cards[index].id)) return;

    if (selected.includes(index)) return;

    // Hide the previous wrong pair when clicking another card
    if (wrongPair) {
      setSelected([index]);
      setWrongPair(false);
      return;
    }

    // Only allow 2 cards to be selected
    if (selected.length >= 2) return;

    setSelected((prev) => [...prev, index]);
  };

  const isVisible = (index) => {
    return (
      selected.includes(index) ||
      matched.includes(cards[index].id)
    );
  };

  const resetGame = () => {
    setCards(createCards());
    setSelected([]);
    setMatched([]);
    setLives(10);
    setMatch(0);
    setWrongPair(false);
    setGameOver(false);
  };

  return (
    <div className="game">
      <h2>Memory Matching</h2>

      <div className="cards">
        {cards.map((card, index) => {
          const isMatched = matched.includes(card.id);
          const isSelected = selected.includes(index);

          return (
            <div
              key={card.id}
              className={`card ${
                isVisible(index) ? "visible" : ""
              } ${isMatched ? "matched" : ""} ${
                isSelected ? "selected" : ""
              }`}
              onClick={() => handleClick(index)}
            >
              {isVisible(index) && card.number}
            </div>
          );
        })}
      </div>

      <div className="status">
        <div>Match: {match}</div>

        <div>Live: {lives}</div>

        <div className="result">
          {match === 10 && "You WIN"}
          {lives === 0 && match !== 10 && "You LOSE"}
        </div>

        <button className="reset-button" onClick={resetGame}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;