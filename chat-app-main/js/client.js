const socket = io(window.CHAT_SERVER_URL);
const form = document.getElementById("send-container");
const messageInput = document.getElementById("messageInp");
const messageContainer = document.querySelector(".container");
const audio = new Audio("notification_o14egLP.mp3");

const append = (message, position) => {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", position);
    messageElement.innerText = message;
    messageContainer.append(messageElement);
    messageContainer.scrollTop = messageContainer.scrollHeight;
    if (position === "left") {
    audio.currentTime = 0;
    audio.play().catch(console.error);
    }
};

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = messageInput.value;
    append(`You: ${message}`, "right");
    socket.emit("send", message);
    messageInput.value = "";
});

// Wait for socket to connect before prompting
socket.on("connect", () => {
    const name = prompt("Enter your name to join");
    socket.emit("new-user-joined", name);
});

socket.on("user-joined", name => {
    append(`${name} joined the chat`, "center");
});

socket.on("receive", data => {
    append(`${data.name}: ${data.message}`, "left");
});

socket.on("user-left", name => {
    append(`${name} left the chat`, "center");
});
