import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { Server } from "socket.io";
import ioClient from "socket.io-client";

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "localhost";
const port = parseInt(process.env.PORT || "3001", 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

const backendApiUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000/api";
const BACKEND_URL = backendApiUrl.replace(/\/api\/?$/, "");

console.log(`[Server] Backend URL: ${BACKEND_URL}`);
console.log(`[Server] Starting in ${dev ? "development" : "production"} mode`);

app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error("Error occurred handling", req.url, err);
      res.statusCode = 500;
      res.end("internal server error");
    }
  });

  const io = new Server(server, {
    path: "/socket.io",
    cors: {
      origin: ["http://localhost:3001", "http://www.localhost:3001"],
      credentials: true,
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type", "Authorization"],
    },
    transports: ["websocket", "polling"],
  });

  const connectionMap = new Map();

  io.on("connection", (clientSocket) => {
    console.log(`[Proxy] Client connected: ${clientSocket.id}`);

    const cookies = clientSocket.handshake.headers.cookie || "";
    if (cookies) {
      console.log(
        `[Proxy] Cookies from client: ${cookies.substring(0, 100)}...`
      );
    } else {
      console.warn(`[Proxy] No cookies found for client ${clientSocket.id}`);
    }

    const backendSocket = ioClient(BACKEND_URL, {
      path: "/socket.io",
      transports: ["websocket", "polling"],
      extraHeaders: {
        Cookie: cookies,
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    connectionMap.set(clientSocket.id, backendSocket);

    clientSocket.onAny((eventName, ...args) => {
      // Ignorer les événements réservés de Socket.IO
      const reservedEvents = [
        "connect",
        "connect_error",
        "disconnect",
        "disconnecting",
        "error",
        "reconnect",
        "reconnect_attempt",
        "reconnect_error",
        "reconnect_failed",
      ];
      if (
        eventName.startsWith("socket.io") ||
        reservedEvents.includes(eventName)
      ) {
        return;
      }
      console.log(`[Proxy] Client -> Backend: ${eventName}`);
      backendSocket.emit(eventName, ...args);
    });

    backendSocket.onAny((eventName, ...args) => {
      const reservedEvents = [
        "connect",
        "connect_error",
        "disconnect",
        "disconnecting",
        "error",
        "reconnect",
        "reconnect_attempt",
        "reconnect_error",
        "reconnect_failed",
      ];
      if (
        eventName.startsWith("socket.io") ||
        reservedEvents.includes(eventName)
      ) {
        return;
      }
      console.log(`[Proxy] Backend -> Client: ${eventName}`);
      clientSocket.emit(eventName, ...args);
    });

    backendSocket.on("connect", () => {
      console.log(`[Proxy] Backend connected for client ${clientSocket.id}`);
    });

    clientSocket.on("disconnect", (reason) => {
      console.log(
        `[Proxy] Client disconnected: ${clientSocket.id}, reason: ${reason}`
      );
      if (backendSocket.connected) {
        backendSocket.disconnect();
      }
      connectionMap.delete(clientSocket.id);
    });

    backendSocket.on("disconnect", (reason) => {
      console.log(
        `[Proxy] Backend disconnected for client ${clientSocket.id}, reason: ${reason}`
      );
      // Ne pas émettre "disconnect" - c'est un événement réservé
      // Utiliser un événement personnalisé pour notifier le client
      clientSocket.emit("backend_disconnect", reason);
    });

    backendSocket.on("connect_error", (error) => {
      console.error(
        `[Proxy] Backend connection error for client ${clientSocket.id}:`,
        error.message
      );
      // Ne pas émettre "connect_error" - c'est un événement réservé
      // Utiliser un événement personnalisé pour notifier le client
      clientSocket.emit("backend_connect_error", error);
    });

    clientSocket.on("error", (error) => {
      console.error(`[Proxy] Client error for ${clientSocket.id}:`, error);
    });
  });

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
    console.log(
      `> Socket.IO proxy ready at ws://${hostname}:${port}/socket.io`
    );
  });
});
