"use client";

import { useParams } from "next/navigation";
import Navbar from "../../../../components/Navbar";
import Bracket from "../../../../components/Bracket";

export default function BracketPage() {
  const params = useParams();

  const matches = [
    {
      id: 1,
      teamOne: "Skyfall",
      teamTwo: "Volt",
      round: "Quarter Final",
    },
    {
      id: 2,
      teamOne: "Nova",
      teamTwo: "Kraken",
      round: "Quarter Final",
    },
    {
      id: 3,
      teamOne: "Pixel",
      teamTwo: "Orbit",
      round: "Semi Final",
    },
  ];

  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <h1>Tournament Bracket</h1>

        <p>Tournament ID: {params.id}</p>

        <Bracket matches={matches} />
      </section>
    </main>
  );
}