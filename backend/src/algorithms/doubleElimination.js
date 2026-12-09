export function createDoubleElimination(teams) {
  const winnerBracket = [];
  const loserBracket = [];

  for (let i = 0; i < teams.length; i += 2) {
    if (teams[i + 1]) {
      winnerBracket.push({
        teamOne: teams[i],
        teamTwo: teams[i + 1],
        round: "Winner Bracket Round 1",
      });

      loserBracket.push({
        teamOne: null,
        teamTwo: null,
        round: "Loser Bracket Round 1",
      });
    }
  }

  return {
    winnerBracket,
    loserBracket,
  };
}