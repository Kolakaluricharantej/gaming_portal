"use client";

import { useParams } from "next/navigation";
import Navbar from "../../../components/Navbar";
import MatchScore from "../../../components/MatchScore";

export default function MatchDetailsPage() {
  const params = useParams();

  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <h1>Match Details</h1>

        <p>Match ID: {params.id}</p>
        <p>Game: BGMI</p>
        <p>Round: Grand Final</p>
        <p>Time: 25 Oct 2026 • 6:30 PM</p>

        <MatchScore teamOne="Skyfall" teamTwo="Volt" />
      </section>
    </main>
  );
}