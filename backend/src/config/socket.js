import { Server } from "socket.io";

let io;

export default function setupSocket(httpServer, allowedOrigins = ["http://localhost:3000"]) {
  io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins,
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("Player connected:", socket.id);

    socket.on("joinTournament", (tournamentId) => {
      socket.join(tournamentId);
    });

    socket.on("disconnect", () => {
      console.log("Player disconnected:", socket.id);
    });
  });
}

export function getIo() {
  return io;
}
