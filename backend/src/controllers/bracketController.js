import Registration from "../models/Registration.js";
import Match from "../models/Match.js";
import Tournament from "../models/Tournament.js";

export async function createBracket(req, res) {
  try {
    const tournament = await Tournament.findById(req.params.id);
    if (!tournament) return res.status(404).json({ message: "Tournament not found" });
    const existingMatches = await Match.countDocuments({ tournament: req.params.id });
    if (existingMatches) return res.status(409).json({ message: "Bracket has already been created" });
    const registrations = await Registration.find({
      tournament: req.params.id,
    }).sort({ createdAt: 1 });
    if (registrations.length < 2) return res.status(400).json({ message: "At least two registered teams are required" });

    const matches = [];

    for (let i = 0; i < registrations.length; i += 2) {
      const firstTeam = registrations[i];
      const secondTeam = registrations[i + 1];

      if (firstTeam && secondTeam) {
        const match = await Match.create({
          tournament: req.params.id,
          teamOne: firstTeam.team,
          teamTwo: secondTeam.team,
          round: "Round 1",
        });

        matches.push(match);
      }
    }

    res.status(201).json(matches);
  } catch (error) {
    res.status(500).json({
      message: "Bracket creation failed",
    });
  }
}

export async function getBracket(req, res) {
  try {
    const matches = await Match.find({
      tournament: req.params.id,
    })
      .populate("teamOne", "name")
      .populate("teamTwo", "name");

    res.json(matches);
  } catch (error) {
    res.status(500).json({
      message: "Bracket loading failed",
    });
  }
}
