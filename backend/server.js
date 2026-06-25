require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const initializeSocket = require("./sockets/socket");
const dishRoutes = require("./routes/dishes");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});
initializeSocket(io);

app.use(cors());
app.use(express.json());

app.use("/api/dishes", dishRoutes(io));

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

console.log("URL:", process.env.SUPABASE_URL);