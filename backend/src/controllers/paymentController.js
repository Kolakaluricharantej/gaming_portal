import Transaction from "../models/Transaction.js";

export async function getAllPayments(req, res) {
  try {
    const transactions = await Transaction.find()
      .populate("user", "name email")
      .sort({
        createdAt: -1,
      });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({
      message: "Payments loading failed",
    });
  }
}

export async function createPayment(req, res) {
  try {
    const { userId, amount, type, message } = req.body;

    const payment = await Transaction.create({
      user: userId,
      amount,
      type,
      message,
    });

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({
      message: "Payment creation failed",
    });
  }
}