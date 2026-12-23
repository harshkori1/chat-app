const http = require("http");
const { Server } = require("socket.io");

const PORT = Number(process.env.PORT) || 8000;

const server = http.createServer((req, res) => {
    res.end("Chat backend is running");
});

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

const users = {};

io.on("connection", (socket) => {

    socket.on("new-user-joined", (name) => {
        users[socket.id] = name;
        socket.broadcast.emit("user-joined", name);
    });

    socket.on("send", (message) => {
        socket.broadcast.emit("receive", {
            message: message,
            name: users[socket.id]
        });
    });

    socket.on("disconnect", () => {
        socket.broadcast.emit("user-left", users[socket.id]);
        delete users[socket.id];
    });

});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});