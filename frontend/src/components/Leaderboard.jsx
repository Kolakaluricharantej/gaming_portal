export default function Leaderboard({ players }) {
  return (
    <div className="leaderboard">
      <h2>Leaderboard</h2>

      <div className="leaderboard-header">
        <span>Rank</span>
        <span>Player / Team</span>
        <span>Points</span>
      </div>

      {players.map((player, index) => (
        <div className="leaderboard-row" key={player.id}>
          <span>0{index + 1}</span>
          <span>{player.name}</span>
          <b>{player.points}</b>
        </div>
      ))}
    </div>
  );
}