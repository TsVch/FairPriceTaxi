import { createServer } from "http";
import next from "next";
import { Server } from "socket.io";
import { buildSnapshot } from "./lib/simulation";

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME ?? "0.0.0.0";
const port = Number(process.env.PORT ?? 3000);
const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

async function main() {
  await app.prepare();
  const httpServer = createServer(handler);
  const io = new Server(httpServer, { cors: { origin: "*" } });

  io.on("connection", (socket) => {
    socket.emit("snapshot", buildSnapshot());
    socket.on("driver:status", (payload) => io.emit("driver:status", payload));
    socket.on("ride:create", (payload) => io.emit("ride:created", payload));
    socket.on("ride:accept", (payload) => io.emit("ride:accepted", payload));
  });

  setInterval(() => io.emit("snapshot", buildSnapshot()), 2_000);
  httpServer.listen(port, hostname, () => console.log(`TAXIMETER PRO ready on http://${hostname}:${port}`));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
