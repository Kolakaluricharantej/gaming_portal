import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  getProfile,
  updateProfile,
  getLeaderboard,
  getAllUsers,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/profile", authMiddleware, getProfile);

router.put("/profile", authMiddleware, updateProfile);

router.get("/leaderboard", getLeaderboard);

router.get(
  "/all",
  authMiddleware,
  adminMiddleware,
  getAllUsers
);

export default router;