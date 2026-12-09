import Tournament from "../models/Tournament.js";

export async function findTournament(id) {
  return await Tournament.findById(id);
}

export async function getTournamentCount() {
  return await Tournament.countDocuments();
}

export async function changeTournamentStatus(id, status) {
  return await Tournament.findByIdAndUpdate(
    id,
    {
      status,
    },
    {
      new: true,
    }
  );
}