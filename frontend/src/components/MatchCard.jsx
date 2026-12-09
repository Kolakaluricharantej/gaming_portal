import Link from "next/link";

export default function MatchCard({ match }) {
  return (
    <div className="match-card">
      <p className="match-game">{match.game}</p>

      <h3>{match.teamOne} vs {match.teamTwo}</h3>

      <p>{match.round}</p>

      <p>{match.time}</p>

      <Link href={`/matches/${match.id}`} className="card-button">
        View Match
      </Link>
    </div>
  );
}