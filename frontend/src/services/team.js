import api from "./api";

export async function getMyTeams() {
  const response = await api.get("/teams/my-teams");

  return response.data;
}

export async function getTeamById(id) {
  const response = await api.get(`/teams/${id}`);

  return response.data;
}

export async function createTeam(data) {
  const response = await api.post("/teams", data);

  return response.data;
}