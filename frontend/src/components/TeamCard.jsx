import Link from "next/link";

export default function TeamCard({ team }) {
  return (
    <div className="team-card">
      <div className="team-logo">
        {team.name.charAt(0)}
      </div>

      <h3>{team.name}</h3>

      <p>Game: {team.game}</p>

      <p>Captain: {team.captain}</p>

      <p>Members: {team.members}</p>

      <Link href={`/teams/${team.id}`} className="card-button">
        View Team
      </Link>
    </div>
  );
}