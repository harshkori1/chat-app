const isLocal =
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1";

window.CHAT_SERVER_URL = isLocal
    ? "http://localhost:8000"
    : "https://chat-app-backend-zf8y.onrender.com";

const socketScript = document.createElement("script");

socketScript.src =
    `${window.CHAT_SERVER_URL}/socket.io/socket.io.js`;

socketScript.onload = () => {
    const clientScript = document.createElement("script");
    clientScript.src = "js/client.js";
    document.head.appendChild(clientScript);
};

document.head.appendChild(socketScript);