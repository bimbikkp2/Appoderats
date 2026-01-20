import http from "http";
import app from "./app";
import { initSocket } from "./socket";

export const createServer = () => {
  const server = http.createServer(app);
  initSocket(server);
  return server;
};
