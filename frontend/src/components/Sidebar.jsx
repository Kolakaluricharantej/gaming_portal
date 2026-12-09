import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Player Menu</h3>

      <Link href="/dashboard">Dashboard</Link>
      <Link href="/tournaments">Tournaments</Link>
      <Link href="/teams">My Teams</Link>
      <Link href="/wallet">Wallet</Link>
      <Link href="/profile">Profile</Link>
    </aside>
  );
}