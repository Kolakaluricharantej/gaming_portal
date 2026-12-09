import Tournament from "../models/Tournament.js";
import Registration from "../models/Registration.js";
import Team from "../models/Team.js";

export async function getAllTournaments(req, res) {
  try {
    const tournaments = await Tournament.find().sort({
      createdAt: -1,
    });

    res.json(tournaments);
  } catch (error) {
    res.status(500).json({
      message: "Tournament loading failed",
    });
  }
}

export async function getTournamentById(req, res) {
  try {
    const tournament = await Tournament.findById(req.params.id);

    if (!tournament) {
      return res.status(404).json({
        message: "Tournament not found",
      });
    }

    res.json(tournament);
  } catch (error) {
    res.status(500).json({
      message: "Tournament loading failed",
    });
  }
}

export async function createTournament(req, res) {
  try {
    const {
      name,
      game,
      mode,
      prize,
      date,
      maxTeams,
      rules,
    } = req.body;
    if (![name, game, mode, date].every((value) => typeof value === "string" && value.trim()) || !Number.isFinite(Number(prize)) || Number(prize) < 0) {
      return res.status(400).json({ message: "Tournament name, game, mode, date, and a valid prize are required" });
    }

    const tournament = await Tournament.create({
      name: name.trim(),
      game: game.trim(),
      mode: mode.trim(),
      prize: Number(prize),
      date: date.trim(),
      maxTeams,
      rules,
      createdBy: req.user._id,
    });

    res.status(201).json(tournament);
  } catch (error) {
    res.status(500).json({
      message: "Tournament creation failed",
    });
  }
}

export async function updateTournament(req, res) {
  try {
    const allowedFields = ["name", "game", "mode", "prize", "date", "maxTeams", "status", "rules"];
    const update = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowedFields.includes(key)));
    if (!Object.keys(update).length) return res.status(400).json({ message: "No editable tournament fields provided" });
    const tournament = await Tournament.findByIdAndUpdate(
      req.params.id,
      update,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!tournament) return res.status(404).json({ message: "Tournament not found" });

    res.json(tournament);
  } catch (error) {
    res.status(500).json({
      message: "Tournament update failed",
    });
  }
}

export async function deleteTournament(req, res) {
  try {
    const tournament = await Tournament.findByIdAndDelete(req.params.id);
    if (!tournament) return res.status(404).json({ message: "Tournament not found" });
    await Registration.deleteMany({ tournament: req.params.id });

    res.json({
      message: "Tournament deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: "Tournament delete failed",
    });
  }
}

export async function registerTournament(req, res) {
  try {
    const { teamId } = req.body;
    if (!teamId) return res.status(400).json({ message: "Team is required" });

    const [tournament, team] = await Promise.all([
      Tournament.findById(req.params.id),
      Team.findById(teamId),
    ]);
    if (!tournament) return res.status(404).json({ message: "Tournament not found" });
    if (!team) return res.status(404).json({ message: "Team not found" });
    if (team.captain.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Only the team captain can register this team" });
    }
    if (team.game.toLowerCase() !== tournament.game.toLowerCase()) {
      return res.status(400).json({ message: "Team game does not match tournament game" });
    }

    const registeredCount = await Registration.countDocuments({ tournament: req.params.id });
    if (registeredCount >= tournament.maxTeams) {
      return res.status(400).json({ message: "Tournament is full" });
    }

    const oldRegistration = await Registration.findOne({
      tournament: req.params.id,
      team: teamId,
    });

    if (oldRegistration) {
      return res.status(400).json({
        message: "Team already registered",
      });
    }

    const registration = await Registration.create({
      tournament: req.params.id,
      team: teamId,
    });

    res.status(201).json(registration);
  } catch (error) {
    if (error.code === 11000) return res.status(400).json({ message: "Team already registered" });
    res.status(500).json({
      message: "Tournament registration failed",
    });
  }
}
