import Match from "../models/Match.js";

export async function getTournamentBracket(tournamentId) {
  return await Match.find({
    tournament: tournamentId,
  })
    .populate("teamOne", "name")
    .populate("teamTwo", "name");
}

export function getNextRoundName(currentRound) {
  if (currentRound === "Round 1") {
    return "Quarter Final";
  }

  if (currentRound === "Quarter Final") {
    return "Semi Final";
  }

  if (currentRound === "Semi Final") {
    return "Final";
  }

  return "Completed";
}