import Wallet from "../models/Wallet.js";
import Transaction from "../models/Transaction.js";

export async function getWallet(req, res) {
  try {
    const wallet = await Wallet.findOne({
      user: req.user._id,
    });

    const transactions = await Transaction.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.json({
      wallet,
      transactions,
    });
  } catch (error) {
    res.status(500).json({
      message: "Wallet loading failed",
    });
  }
}

export async function addMoney(req, res) {
  res.status(501).json({ message: "Wallet deposits are unavailable until a payment provider is configured" });
}

export async function withdrawMoney(req, res) {
  try {
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) return res.status(400).json({ message: "Enter a positive amount" });

    const wallet = await Wallet.findOne({
      user: req.user._id,
    });
    if (!wallet) return res.status(404).json({ message: "Wallet not found" });

    if (wallet.balance < amount) {
      return res.status(400).json({
        message: "Insufficient wallet balance",
      });
    }

    wallet.balance = wallet.balance - amount;

    await wallet.save();

    await Transaction.create({
      user: req.user._id,
      amount,
      type: "Debit",
      message: "Money withdrawn from wallet",
    });

    res.json(wallet);
  } catch (error) {
    res.status(500).json({
      message: "Withdraw failed",
    });
  }
}
