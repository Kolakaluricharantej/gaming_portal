"use client";

import Link from "next/link";
import Navbar from "../../components/Navbar";
import TeamCard from "../../components/TeamCard";

export default function TeamsPage() {
  const teams = [
    {
      id: "1",
      name: "Skyfall",
      game: "BGMI",
      captain: "Charan",
      members: 4,
    },
    {
      id: "2",
      name: "Nova Squad",
      game: "Valorant",
      captain: "Ravi",
      members: 5,
    },
  ];

  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <div className="section-row">
          <h1>Gaming Teams</h1>

          <Link href="/teams/create" className="primary-button">
            Create Team
          </Link>
        </div>

        <div className="team-grid">
          {teams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      </section>
    </main>
  );
}