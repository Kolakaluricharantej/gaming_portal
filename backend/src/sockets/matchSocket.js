export default function matchSocket(io, socket) {
  socket.on("joinMatchRoom", (matchId) => {
    socket.join(`match-${matchId}`);
  });

  socket.on("matchScore", (data) => {
    io.to(`match-${data.matchId}`).emit(
      "scoreUpdated",
      data
    );
  });
}