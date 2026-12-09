"use client";

import { useContext } from "react";
import { TournamentContext } from "../context/TournamentContext";

export default function useTournament() {
  return useContext(TournamentContext);
}