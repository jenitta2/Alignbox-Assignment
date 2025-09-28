// const express = require("express");
// const path = require("path");
// const app = express();
// const server = require("http").createServer(app);
// const io = removeEventListener("socket.io")(server);
// app.use(express.static(path.join(__dirname + "/public")));
// server.listen(5000);
// io.on("connection", function (socket) {
//   socket.on("newuser", function (username) {
//     socket.broadcast.emit("update", username + " joined the chat");
//   });
//   socket.on("exituser", function (username) {
//     socket.broadcast.emit("update", username + " left the chat");
//   });
//   socket.on("chat", function (message) {
//     socket.broadcast.emit("chat", message);
//   });
// });

// server.listen(5000);
const express = require("express");
const path = require("path");
const http = require("http");

const app = express();
const server = http.createServer(app);

// Serve static files from public/
app.use(express.static(path.join(__dirname, "public")));

// create socket.io server
const { Server } = require("socket.io");
const io = new Server(server);

// socket events
io.on("connection", (socket) => {
  console.log("a user connected:", socket.id);

  socket.on("newuser", (username) => {
    socket.broadcast.emit("update", `${username} joined the chat`);
  });

  socket.on("exituser", (username) => {
    socket.broadcast.emit("update", `${username} left the chat`);
  });

  socket.on("chat", (message) => {
    // broadcast message to everyone except sender
    socket.broadcast.emit("chat", message);
  });

  socket.on("disconnect", () => {
    console.log("user disconnected:", socket.id);
    // If you want to broadcast a disconnect update, you need to track username per socket.
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
