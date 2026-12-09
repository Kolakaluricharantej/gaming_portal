import Team from "../models/Team.js";
import User from "../models/User.js";

export async function createTeam(req, res) {
  try {
    const { name, game } = req.body;
    if (typeof name !== "string" || !name.trim() || typeof game !== "string" || !game.trim()) {
      return res.status(400).json({ message: "Team name and game are required" });
    }

    const team = await Team.create({
      name: name.trim(),
      game: game.trim(),
      captain: req.user._id,
      members: [req.user._id],
    });

    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({
      message: "Team creation failed",
    });
  }
}

export async function getMyTeams(req, res) {
  try {
    const teams = await Team.find({
      members: req.user._id,
    }).populate("captain", "name");

    res.json(teams);
  } catch (error) {
    res.status(500).json({
      message: "Teams loading failed",
    });
  }
}

export async function getTeamById(req, res) {
  try {
    const team = await Team.findById(req.params.id)
      .populate("captain", "name email")
      .populate("members", "name gameName points");

    if (!team) {
      return res.status(404).json({
        message: "Team not found",
      });
    }

    res.json(team);
  } catch (error) {
    res.status(500).json({
      message: "Team loading failed",
    });
  }
}

export async function addMember(req, res) {
  try {
    const { userId } = req.body;

    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({
        message: "Team not found",
      });
    }

    if (team.captain.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Only the team captain can add members" });
    }

    if (!userId || team.members.some((member) => member.toString() === userId)) {
      return res.status(400).json({ message: "Valid new member required" });
    }

    if (!(await User.exists({ _id: userId }))) {
      return res.status(404).json({ message: "Player not found" });
    }

    team.members.push(userId);

    await team.save();

    res.json(team);
  } catch (error) {
    res.status(500).json({
      message: "Member adding failed",
    });
  }
}
