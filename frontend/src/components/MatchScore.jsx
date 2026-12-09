"use client";

import { useState } from "react";

export default function MatchScore({ teamOne, teamTwo }) {
  const [scoreOne, setScoreOne] = useState(0);
  const [scoreTwo, setScoreTwo] = useState(0);

  return (
    <div className="match-score">
      <div>
        <h3>{teamOne}</h3>

        <button onClick={() => setScoreOne(scoreOne - 1)}>
          -
        </button>

        <b>{scoreOne}</b>

        <button onClick={() => setScoreOne(scoreOne + 1)}>
          +
        </button>
      </div>

      <strong>VS</strong>

      <div>
        <h3>{teamTwo}</h3>

        <button onClick={() => setScoreTwo(scoreTwo - 1)}>
          -
        </button>

        <b>{scoreTwo}</b>

        <button onClick={() => setScoreTwo(scoreTwo + 1)}>
          +
        </button>
      </div>
    </div>
  );
}