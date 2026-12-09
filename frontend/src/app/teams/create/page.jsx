"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../../components/Navbar";
import { createTeam } from "../../../services/team";

export default function CreateTeamPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [game, setGame] = useState("BGMI");
  const [message, setMessage] = useState("");

  async function handleCreate(event) {
    event.preventDefault();

    try {
      await createTeam({
        name,
        game,
      });

      router.push("/teams");
    } catch (error) {
      setMessage("Could not create team. Start backend first.");
    }
  }

  return (
    <main className="main-page">
      <Navbar />

      <form className="form-box" onSubmit={handleCreate}>
        <h1>Create Team</h1>

        {message && <p className="error-message">{message}</p>}

        <input
          required
          placeholder="Team name"
          onChange={(event) => setName(event.target.value)}
        />

        <select onChange={(event) => setGame(event.target.value)}>
          <option>BGMI</option>
          <option>Free Fire</option>
          <option>Valorant</option>
          <option>Call of Duty</option>
        </select>

        <button className="primary-button">Create Team</button>
      </form>
    </main>
  );
}