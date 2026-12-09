import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  getWallet,
  addMoney,
  withdrawMoney,
} from "../controllers/walletController.js";

const router = express.Router();

router.get("/", authMiddleware, getWallet);

router.post("/add-money", authMiddleware, addMoney);

router.post("/withdraw", authMiddleware, withdrawMoney);

export default router;