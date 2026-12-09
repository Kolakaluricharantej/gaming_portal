import Match from "../models/Match.js";

export async function finishMatch(matchId, scoreOne, scoreTwo) {
  const match = await Match.findById(matchId);

  match.scoreOne = scoreOne;
  match.scoreTwo = scoreTwo;
  match.status = "Completed";

  if (scoreOne > scoreTwo) {
    match.winner = match.teamOne;
  }

  if (scoreTwo > scoreOne) {
    match.winner = match.teamTwo;
  }

  await match.save();

  return match;
}