"use client";

import Navbar from "../../../../components/Navbar";
import Leaderboard from "../../../../components/Leaderboard";

export default function TournamentLeaderboardPage() {
  const players = [
    { id: 1, name: "LunarEcho", points: 2840 },
    { id: 2, name: "VexNova", points: 2610 },
    { id: 3, name: "MakoRush", points: 2390 },
    { id: 4, name: "Kiiro", points: 2215 },
  ];

  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <Leaderboard players={players} />
      </section>
    </main>
  );
}