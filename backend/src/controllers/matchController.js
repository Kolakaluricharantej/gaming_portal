import Match from "../models/Match.js";
import { getIo } from "../config/socket.js";

export async function getMatchById(req, res) {
  try {
    const match = await Match.findById(req.params.id)
      .populate("teamOne", "name")
      .populate("teamTwo", "name")
      .populate("winner", "name");

    if (!match) {
      return res.status(404).json({
        message: "Match not found",
      });
    }

    res.json(match);
  } catch (error) {
    res.status(500).json({
      message: "Match loading failed",
    });
  }
}

export async function getTournamentMatches(req, res) {
  try {
    const matches = await Match.find({
      tournament: req.params.tournamentId,
    })
      .populate("teamOne", "name")
      .populate("teamTwo", "name");

    res.json(matches);
  } catch (error) {
    res.status(500).json({
      message: "Matches loading failed",
    });
  }
}

export async function updateMatchScore(req, res) {
  try {
    const { scoreOne, scoreTwo } = req.body;
    if (!Number.isInteger(Number(scoreOne)) || !Number.isInteger(Number(scoreTwo)) || Number(scoreOne) < 0 || Number(scoreTwo) < 0) {
      return res.status(400).json({ message: "Scores must be non-negative whole numbers" });
    }

    const match = await Match.findById(req.params.id);

    if (!match) {
      return res.status(404).json({
        message: "Match not found",
      });
    }

    match.scoreOne = Number(scoreOne);
    match.scoreTwo = Number(scoreTwo);
    match.status = "Completed";

    if (Number(scoreOne) > Number(scoreTwo)) {
      match.winner = match.teamOne;
    }

    if (Number(scoreTwo) > Number(scoreOne)) {
      match.winner = match.teamTwo;
    }

    await match.save();

    const io = getIo();

    if (io) {
      io.emit("matchScoreUpdated", await match.populate(["teamOne", "teamTwo", "winner"]));
    }

    res.json(match);
  } catch (error) {
    res.status(500).json({
      message: "Score update failed",
    });
  }
}   
