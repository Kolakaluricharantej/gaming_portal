export function createSwissRound(teams) {
  const sortedTeams = [...teams].sort((a, b) => {
    return b.points - a.points;
  });

  const matches = [];

  for (let i = 0; i < sortedTeams.length; i += 2) {
    if (sortedTeams[i + 1]) {
      matches.push({
        teamOne: sortedTeams[i],
        teamTwo: sortedTeams[i + 1],
        round: "Swiss Round",
      });
    }
  }

  return matches;
}