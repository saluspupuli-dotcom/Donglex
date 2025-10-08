import React, { useState } from "react";
import Player from "./Player";
import "./App.css";

const suits = ["♠", "♥", "♦", "♣"];
const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

const getRandomCard = () => {
  const value = values[Math.floor(Math.random() * values.length)];
  const suit = suits[Math.floor(Math.random() * suits.length)];
  return { value, suit };
};

const getCardValue = (value) => {
  const map = { J: 11, Q: 12, K: 13, A: 14 };
  return map[value] || parseInt(value);
};

const checkPair = (cards) => {
  const valueCount = {};
  cards.forEach(card => {
    valueCount[card.value] = (valueCount[card.value] || 0) + 1;
  });
  return Object.values(valueCount).includes(2);
};

const getHighestCard = (cards) => {
  return Math.max(...cards.map(card => getCardValue(card.value)));
};

export default function App() {
  const [player1, setPlayer1] = useState([]);
  const [player2, setPlayer2] = useState([]);
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);

  const drawCards = () => {
    const newP1 = [getRandomCard(), getRandomCard(), getRandomCard()];
    const newP2 = [getRandomCard(), getRandomCard(), getRandomCard()];

    setPlayer1(newP1);
    setPlayer2(newP2);

    const p1Pair = checkPair(newP1);
    const p2Pair = checkPair(newP2);
    const p1High = getHighestCard(newP1);
    const p2High = getHighestCard(newP2);

    if (p2Pair && !p1Pair) {
      setScore2(score2 + 1);
    } else if (p1Pair && !p2Pair) {
      setScore1(score1 + 1);
    } else if (p1High > p2High) {
      setScore1(score1 + 1);
    } else if (p2High > p1High) {
      setScore2(score2 + 1);
    }
  };

  return (
    <div className="app">
      <h1>Three Cards</h1>
      <div className="container">
        <Player title="Player 1" cards={player1} score={score1} />
        <Player title="Player 2" cards={player2} score={score2} />
      </div>
      <button className="draw-btn" onClick={drawCards}>
        DRAW CARDS
      </button>
    </div>
  );
}
