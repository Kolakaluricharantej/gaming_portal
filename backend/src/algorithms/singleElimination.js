export function createSingleElimination(teams) {
  const matches = [];

  for (let i = 0; i < teams.length; i += 2) {
    if (teams[i + 1]) {
      matches.push({
        round: "Round 1",
        teamOne: teams[i],
        teamTwo: teams[i + 1],
      });
    }
  }

  return matches;
}