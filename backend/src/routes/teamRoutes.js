import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  createTeam,
  getMyTeams,
  getTeamById,
  addMember,
} from "../controllers/teamController.js";

const router = express.Router();

router.post("/", authMiddleware, createTeam);

router.get("/my-teams", authMiddleware, getMyTeams);

router.get("/:id", authMiddleware, getTeamById);

router.post("/:id/add-member", authMiddleware, addMember);

export default router;
