export function shuffleTeams(teams) {
  const copiedTeams = [...teams];

  for (let i = copiedTeams.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    const temporaryTeam = copiedTeams[i];

    copiedTeams[i] = copiedTeams[randomIndex];
    copiedTeams[randomIndex] = temporaryTeam;
  }

  return copiedTeams;
}