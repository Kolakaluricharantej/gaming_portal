export function createRoundRobin(teams) {
  const matches = [];

  for (let i = 0; i < teams.length; i++) {
    for (let j = i + 1; j < teams.length; j++) {
      matches.push({
        teamOne: teams[i],
        teamTwo: teams[j],
        round: "League Match",
      });
    }
  }

  return matches;
}