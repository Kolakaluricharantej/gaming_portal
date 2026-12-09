export default function Bracket({ matches }) {
  return (
    <div className="bracket">
      <h2>Tournament Bracket</h2>

      <div className="bracket-list">
        {matches.map((match) => (
          <div className="bracket-match" key={match.id}>
            <p>{match.teamOne}</p>
            <p>{match.teamTwo}</p>
            <small>{match.round}</small>
          </div>
        ))}
      </div>
    </div>
  );
}