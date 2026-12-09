export default function tournamentSocket(io, socket) {
  socket.on("joinTournamentRoom", (tournamentId) => {
    socket.join(`tournament-${tournamentId}`);
  });

  socket.on("leaveTournamentRoom", (tournamentId) => {
    socket.leave(`tournament-${tournamentId}`);
  });
}