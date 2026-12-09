"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";

export default function WalletPage() {
  const [balance, setBalance] = useState(500);
  const [amount, setAmount] = useState("");

  function addMoney() {
    const value = Number(amount);

    if (value > 0) {
      setBalance(balance + value);
      setAmount("");
    }
  }

  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <h1>My Wallet</h1>

        <div className="wallet-card">
          <p>Available Balance</p>
          <h2>₹{balance}</h2>
        </div>

        <div className="wallet-actions">
          <input
            type="number"
            value={amount}
            placeholder="Enter amount"
            onChange={(event) => setAmount(event.target.value)}
          />

          <button className="primary-button" onClick={addMoney}>
            Add Demo Money
          </button>
        </div>
      </section>
    </main>
  );
}