import api from "./api";

export async function getMatchById(id) {
  const response = await api.get(`/matches/${id}`);

  return response.data;
}

export async function getTournamentMatches(tournamentId) {
  const response = await api.get(
    `/matches/tournament/${tournamentId}`
  );

  return response.data;
}

export async function updateMatchScore(id, scoreData) {
  const response = await api.put(`/matches/${id}/score`, scoreData);

  return response.data;
}