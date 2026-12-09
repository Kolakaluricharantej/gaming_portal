import api from "./api";

export async function getAllTournaments() {
  const response = await api.get("/tournaments");

  return response.data;
}

export async function getTournamentById(id) {
  const response = await api.get(`/tournaments/${id}`);

  return response.data;
}

export async function createTournament(data) {
  const response = await api.post("/tournaments", data);

  return response.data;
}

export async function registerForTournament(id, teamId) {
  const response = await api.post(`/tournaments/${id}/register`, {
    teamId,
  });

  return response.data;
}