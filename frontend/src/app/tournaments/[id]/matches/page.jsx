"use client";

import { useParams } from "next/navigation";
import Navbar from "../../../../components/Navbar";
import MatchCard from "../../../../components/MatchCard";

export default function TournamentMatchesPage() {
  const params = useParams();

  const matches = [
    {
      id: "101",
      game: "BGMI",
      teamOne: "Skyfall",
      teamTwo: "Volt",
      round: "Grand Final",
      time: "25 Oct 2026 • 6:30 PM",
    },
    {
      id: "102",
      game: "BGMI",
      teamOne: "Nova",
      teamTwo: "Kraken",
      round: "Semi Final",
      time: "25 Oct 2026 • 5:00 PM",
    },
  ];

  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <h1>Tournament Matches</h1>

        <p>Tournament ID: {params.id}</p>

        <div className="match-list">
          {matches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </section>
    </main>
  );
}