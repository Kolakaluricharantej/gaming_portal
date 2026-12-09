import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  createDispute,
  getAllDisputes,
  updateDisputeStatus,
} from "../controllers/disputeController.js";

const router = express.Router();

router.post("/", authMiddleware, createDispute);

router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  getAllDisputes
);

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateDisputeStatus
);

export default router;