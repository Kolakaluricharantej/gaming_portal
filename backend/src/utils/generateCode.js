export function generateTournamentCode() {
  const randomNumber = Math.floor(
    1000 + Math.random() * 9000
  );

  return `ARENA-${randomNumber}`;
}