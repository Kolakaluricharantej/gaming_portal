import User from "../models/User.js";

export async function getProfile(req, res) {
  res.json(req.user);
}

export async function updateProfile(req, res) {
  try {
    const { name, gameName } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        name,
        gameName,
      },
      {
        new: true,
      }
    ).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: "Profile update failed",
    });
  }
}

export async function getLeaderboard(req, res) {
  try {
    const users = await User.find()
      .select("name gameName points")
      .sort({
        points: -1,
      })
      .limit(20);

    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: "Leaderboard loading failed",
    });
  }
}

export async function getAllUsers(req, res) {
  try {
    const users = await User.find().select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: "Users loading failed",
    });
  }
}