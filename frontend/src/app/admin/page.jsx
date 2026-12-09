import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function AdminPage() {
  return (
    <main className="main-page">
      <Navbar />

      <section className="page-container content-page">
        <h1>Admin Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-box">
            <b>8</b>
            <span>Tournaments</span>
          </div>

          <div className="stat-box">
            <b>124</b>
            <span>Registrations</span>
          </div>

          <div className="stat-box">
            <b>3</b>
            <span>Live Matches</span>
          </div>

          <div className="stat-box">
            <b>6</b>
            <span>Completed Events</span>
          </div>
        </div>

        <div className="admin-links">
          <Link href="/admin/tournaments">Manage Tournaments</Link>
          <Link href="/admin/matches">Manage Matches</Link>
          <Link href="/admin/users">Manage Users</Link>
          <Link href="/admin/disputes">View Disputes</Link>
          <Link href="/admin/payments">Manage Payments</Link>
        </div>
      </section>
    </main>
  );
}