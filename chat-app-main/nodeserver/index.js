const { Server } = require("socket.io");

const PORT = process.env.PORT || 8000;

const io = new Server(PORT, {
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

console.log("Server running on http://localhost:8000");