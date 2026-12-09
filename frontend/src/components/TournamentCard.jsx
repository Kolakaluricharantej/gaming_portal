import Link from "next/link";

const gameArtwork = {
  bgmi: "/games/bgmi.svg",
  valorant: "/games/valorant.svg",
  "free fire": "/games/free-fire.svg",
  "call of duty": "/games/call-of-duty.svg",
  efootball: "/games/efootball.svg",
  "call of duty mobile": "/games/call-of-duty.svg",
};

export default function TournamentCard({ tournament, onDetails }) {
  const status = tournament.status || "Upcoming";
  const statusClass = status.toLowerCase().includes("live") ? "is-live" : status.toLowerCase().includes("complete") ? "is-complete" : "";
  const id = tournament.id || tournament._id;
  const prize = tournament.prizePool ?? tournament.prize ?? tournament.prizeMoney ?? "—";
  const date = tournament.date || tournament.startDate || "Registration open";
  const normalizedGame = String(tournament.game || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const image = tournament.image || gameArtwork[normalizedGame] || "/games/arenax.svg";
  return (
    <article className="tournament-card">
      <span className={`status ${statusClass}`}>{status}</span>
      <div className="card-image" style={{ backgroundImage: `linear-gradient(0deg, #08090ce8, transparent 75%), url("${image}")` }} aria-label={`${tournament.game || "ArenaX"} tournament artwork`} role="img"><span>{tournament.game || "ArenaX"}</span></div>
      <h3>{tournament.name}</h3>
      <p>{tournament.game} · {tournament.mode || "Open tournament"}</p>
      <div className="card-info"><div><small>PRIZE POOL</small><b>₹{Number(prize).toLocaleString("en-IN")}</b></div><div><small>{statusClass === "is-live" ? "LIVE NOW" : "STARTS"}</small><b>{date}</b></div></div>
      {onDetails ? <button className="card-button" type="button" onClick={() => onDetails(tournament)}>Tournament details ↗</button> : <Link className="card-button" href={id ? `/tournaments/${id}` : "/tournaments"}>View tournament ↗</Link>}
    </article>
  );
}
