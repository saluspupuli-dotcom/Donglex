import React from "react";
import Card from "./Card";

export default function Player({ title, cards, score }) {
  return (
    <div className="player-box">
      <div className="cards">
        {cards.length === 0
          ? Array(3)
              .fill()
              .map((_, i) => <div key={i} className="card empty"></div>)
          : cards.map((card, i) => (
              <Card key={i} value={card.value} suit={card.suit} />
            ))}
      </div>
      <h2>{title}</h2>
      <p className="score">Score = {score}</p>
    </div>
  );
}
