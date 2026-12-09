"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";

export default function ProfilePage() {
  const [name, setName] = useState("Arena Player");
  const [gameName, setGameName] = useState("ShadowFox");
  const [message, setMessage] = useState("");

  function saveProfile(event) {
    event.preventDefault();
    setMessage("Profile saved successfully.");
  }

  return (
    <main className="main-page">
      <Navbar />

      <form className="form-box" onSubmit={saveProfile}>
        <h1>My Profile</h1>

        {message && <p className="success-message">{message}</p>}

        <label>Full Name</label>

        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <label>In-Game Name</label>

        <input
          value={gameName}
          onChange={(event) => setGameName(event.target.value)}
        />

        <button className="primary-button">Save Profile</button>
      </form>
    </main>
  );
}