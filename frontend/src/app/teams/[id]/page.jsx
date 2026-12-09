"use client";

import { useParams } from "next/navigation";
import Navbar from "../../../components/Navbar";
import PlayerCard from "../../../components/PlayerCard";

export default function TeamDetailsPage() {
  const params = useParams();

  const players = [
    { id: 1, name: "Charan", level: 30, points: 1240 },
    { id: 2, name: "Ravi", level: 26, points: 960 },
    { id: 3, name: "Kiran", level: 22, points: 830 },
    { id: 4, name: "Arjun", level: 19, points: 700 },
  ];

  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <h1>Team Skyfall</h1>

        <p>Team ID: {params.id}</p>
        <p>Game: BGMI</p>
        <p>Captain: Charan</p>

        <h2 className="section-title">Team Members</h2>

        <div className="player-grid">
          {players.map((player) => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      </section>
    </main>
  );
}