import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  getMatchById,
  getTournamentMatches,
  updateMatchScore,
} from "../controllers/matchController.js";

const router = express.Router();

router.get("/tournament/:tournamentId", getTournamentMatches);

router.get("/:id", getMatchById);

router.put(
  "/:id/score",
  authMiddleware,
  adminMiddleware,
  updateMatchScore
);

export default router;