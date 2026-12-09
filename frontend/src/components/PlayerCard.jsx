export default function PlayerCard({ player }) {
  return (
    <div className="player-card">
      <div className="player-avatar">
        {player.name.charAt(0)}
      </div>

      <div>
        <h3>{player.name}</h3>
        <p>Level: {player.level}</p>
        <p>Points: {player.points}</p>
      </div>
    </div>
  );
}