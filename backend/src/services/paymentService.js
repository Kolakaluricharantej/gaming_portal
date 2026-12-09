import Wallet from "../models/Wallet.js";
import Transaction from "../models/Transaction.js";

export async function addPrizeMoney(userId, amount, message) {
  const wallet = await Wallet.findOne({
    user: userId,
  });

  wallet.balance = wallet.balance + amount;

  await wallet.save();

  const transaction = await Transaction.create({
    user: userId,
    amount,
    type: "Prize",
    message,
  });

  return {
    wallet,
    transaction,
  };
}