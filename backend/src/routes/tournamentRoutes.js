import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  getAllTournaments,
  getTournamentById,
  createTournament,
  updateTournament,
  deleteTournament,
  registerTournament,
} from "../controllers/tournamentController.js";

const router = express.Router();

router.get("/", getAllTournaments);

router.get("/:id", getTournamentById);

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createTournament
);

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateTournament
);

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteTournament
);

router.post(
  "/:id/register",
  authMiddleware,
  registerTournament
);

export default router;