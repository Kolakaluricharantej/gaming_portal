"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import TournamentCard from "../../components/TournamentCard";
import { getAllTournaments } from "../../services/tournament";

export default function TournamentsPage() {
  const [tournaments, setTournaments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAllTournaments();
        setTournaments(data);
      } catch (error) {
        console.log("Using sample tournament data");
      }
    }

    loadData();
  }, []);

  const sampleTournaments = [
    {
      id: "1",
      name: "BGMI Squad Showdown",
      game: "BGMI",
      mode: "Squad • Erangel",
      prize: "50000",
      date: "25 Oct 2026",
      status: "Live",
    },
    {
      id: "2",
      name: "Free Fire Clash Series",
      game: "Free Fire",
      mode: "Squad • Bermuda",
      prize: "30000",
      date: "28 Oct 2026",
      status: "Upcoming",
    },
  ];

  const list = tournaments.length ? tournaments : sampleTournaments;

  const filteredList = list.filter((item) => {
    return `${item.name} ${item.game}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <h1>Gaming Tournaments</h1>

        <input
          className="search-input"
          placeholder="Search game or tournament"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="tournament-grid">
          {filteredList.map((item) => (
            <TournamentCard key={item.id || item._id} tournament={item} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}