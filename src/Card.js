import React from "react";

export default function Card({ value, suit }) {
  const isRed = suit === "♥" || suit === "♦";
  return (
    <div className={`card ${isRed ? "red" : "black"}`}>
      <div>{value}</div>
      <div>{suit}</div>
    </div>
  );
}
