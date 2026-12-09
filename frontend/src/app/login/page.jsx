"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginUser } from "../../services/auth";
import useAuth from "../../hooks/useAuth";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin(event) {
    event.preventDefault();

    try {
      const data = await loginUser(email, password);

      login(data.user);

      router.push("/dashboard");
    } catch (error) {
      setMessage("Login failed. Check email and password.");
    }
  }

  return (
    <main className="main-page">
      <form className="form-box" onSubmit={handleLogin}>
        <h1>Log in to ArenaX</h1>

        {message && <p className="error-message">{message}</p>}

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

        <button className="primary-button">Log in</button>

        <p>
          New player? <Link href="/register">Create an account</Link>
        </p>
      </form>
    </main>
  );
}
