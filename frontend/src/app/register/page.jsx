"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerUser } from "../../services/auth";
import useAuth from "../../hooks/useAuth";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleRegister(event) {
    event.preventDefault();

    try {
      const data = await registerUser(name, email, password);

      login(data.user);

      router.push("/dashboard");
    } catch (error) {
      setMessage("Registration failed. Try another email.");
    }
  }

  return (
    <main className="main-page">
      <form className="form-box" onSubmit={handleRegister}>
        <h1>Create ArenaX Account</h1>

        {message && <p className="error-message">{message}</p>}

        <input
          required
          placeholder="Player name"
          onChange={(event) => setName(event.target.value)}
        />

        <input
          required
          type="email"
          placeholder="Email address"
          onChange={(event) => setEmail(event.target.value)}
        />

        <input
          required
          type="password"
          placeholder="Password"
          onChange={(event) => setPassword(event.target.value)}
        />

        <button className="primary-button">Create Account</button>

        <p>
          Already have an account? <Link href="/login">Log in</Link>
        </p>
      </form>
    </main>
  );
}
