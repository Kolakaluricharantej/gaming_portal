import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  createBracket,
  getBracket,
} from "../controllers/bracketController.js";

const router = express.Router();

router.get("/:id", getBracket);

router.post(
  "/:id/create",
  authMiddleware,
  adminMiddleware,
  createBracket
);

export default router;