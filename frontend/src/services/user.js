import api from "./api";

export async function getMyProfile() {
  const response = await api.get("/users/profile");

  return response.data;
}

export async function updateProfile(data) {
  const response = await api.put("/users/profile", data);

  return response.data;
}

export async function getLeaderboard() {
  const response = await api.get("/users/leaderboard");

  return response.data;
}