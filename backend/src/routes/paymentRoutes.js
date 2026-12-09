import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  getAllPayments,
  createPayment,
} from "../controllers/paymentController.js";

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  getAllPayments
);

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createPayment
);

export default router;