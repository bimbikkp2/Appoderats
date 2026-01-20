import type { Server as HttpServer } from "http";
import { Server as SocketIOServer } from "socket.io";

let io: SocketIOServer | null = null;

export const initSocket = (server: HttpServer) => {
  io = new SocketIOServer(server, {
    cors: {
      origin: "http://localhost:5173"
    }
  });

  return io;
};

export const emitEvent = (event: string, payload: unknown) => {
  if (!io) {
    throw new Error("Socket.io no inicializado");
  }

  io.emit(event, payload);
};
