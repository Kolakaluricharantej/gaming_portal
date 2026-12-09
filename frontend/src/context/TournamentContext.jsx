"use client";

import { createContext, useEffect, useState } from "react";
import { getAllTournaments } from "../services/tournament";

export const TournamentContext = createContext();

export default function TournamentProvider({ children }) {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadTournaments() {
    try {
      const data = await getAllTournaments();
      setTournaments(data);
    } catch (error) {
      console.log("Tournament loading error:", error.message);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadTournaments();
  }, []);

  return (
    <TournamentContext.Provider
      value={{
        tournaments,
        loading,
        loadTournaments,
      }}
    >
      {children}
    </TournamentContext.Provider>
  );
}