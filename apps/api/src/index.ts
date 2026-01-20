import { env } from "./config/env";
import { createServer } from "./server";

const server = createServer();

server.listen(env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API escuchando en http://localhost:${env.PORT}`);
});
