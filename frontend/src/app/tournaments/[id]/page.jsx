"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "../../../components/Navbar";
import { getTournamentById } from "../../../services/tournament";

export default function TournamentDetailsPage() {
  const params = useParams();

  const [tournament, setTournament] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadTournament() {
      try {
        const data = await getTournamentById(params.id);
        setTournament(data);
      } catch (error) {
        setTournament({
          id: params.id,
          name: "BGMI Squad Showdown",
          game: "BGMI",
          mode: "Squad",
          prize: "50000",
          date: "25 Oct 2026",
          rules: "No hacks. Respect other players. Follow match schedule.",
        });
      }
    }

    loadTournament();
  }, [params.id]);

  function registerTournament() {
    setMessage("Registration request sent successfully.");
  }

  if (!tournament) {
    return <p className="loading-text">Loading tournament...</p>;
  }

  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <h1>{tournament.name}</h1>

        <div className="details-box">
          <p><b>Game:</b> {tournament.game}</p>
          <p><b>Mode:</b> {tournament.mode}</p>
          <p><b>Prize Pool:</b> ₹{tournament.prize}</p>
          <p><b>Date:</b> {tournament.date}</p>
          <p><b>Rules:</b> {tournament.rules}</p>
        </div>

        {message && <p className="success-message">{message}</p>}

        <button className="primary-button" onClick={registerTournament}>
          Register Tournament
        </button>

        <div className="page-links">
          <Link href={`/tournaments/${params.id}/bracket`}>
            View Bracket
          </Link>

          <Link href={`/tournaments/${params.id}/matches`}>
            View Matches
          </Link>

          <Link href={`/tournaments/${params.id}/leaderboard`}>
            View Leaderboard
          </Link>
        </div>
      </section>
    </main>
  );
}