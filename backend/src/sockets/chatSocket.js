export default function chatSocket(io, socket) {
  socket.on("joinChatRoom", (tournamentId) => {
    socket.join(`chat-${tournamentId}`);
  });

  socket.on("sendChatMessage", (data) => {
    io.to(`chat-${data.tournamentId}`).emit(
      "receiveChatMessage",
      data
    );
  });
}