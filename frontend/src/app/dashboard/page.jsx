"use client";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import TournamentCard from "../../components/TournamentCard";
import useAuth from "../../hooks/useAuth";

const myTournaments = [
  {
    id: "1",
    name: "BGMI Squad Showdown",
    game: "BGMI",
    mode: "Squad • Erangel",
    prize: "50000",
    date: "25 Oct 2026",
    status: "Registered",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <main className="main-page">
      <Navbar />

      <div className="dashboard-layout page-container">
        <Sidebar />

        <section className="dashboard-content">
          <h1>Welcome, {user ? user.name : "Player"}</h1>

          <div className="stats-grid">
            <div className="stat-box">
              <b>3</b>
              <span>Registered Events</span>
            </div>

            <div className="stat-box">
              <b>1,240</b>
              <span>Leaderboard Points</span>
            </div>

            <div className="stat-box">
              <b>₹500</b>
              <span>Wallet Balance</span>
            </div>
          </div>

          <h2 className="section-title">My Tournaments</h2>

          <div className="tournament-grid">
            {myTournaments.map((item) => (
              <TournamentCard key={item.id} tournament={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}