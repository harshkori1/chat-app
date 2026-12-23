const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { io } = require("socket.io-client");

test("User A sends a message to User B", async (t) => {

    const server = spawn(process.execPath, ["index.js"], {
        cwd: __dirname,
        env: { ...process.env, PORT: "18080" }
    });

    t.after(() => server.kill());

    await once(server.stdout, "data", {
        signal: AbortSignal.timeout(5000)
    });

    const userA = io("http://localhost:18080", {
        autoConnect: false,
        reconnection: false
    });

    const userB = io("http://localhost:18080", {
        autoConnect: false,
        reconnection: false
    });

    t.after(() => {
        userA.disconnect();
        userB.disconnect();
    });

    const connectedA = once(userA, "connect", {
        signal: AbortSignal.timeout(5000)
    });

    const connectedB = once(userB, "connect", {
        signal: AbortSignal.timeout(5000)
    });

    userA.connect();
    userB.connect();

    await Promise.all([connectedA, connectedB]);

    const joined = once(userB, "user-joined", {
        signal: AbortSignal.timeout(5000)
    });

    userA.emit("new-user-joined", "Harsh");

    await joined;

    const received = once(userB, "receive", {
        signal: AbortSignal.timeout(5000)
    });

    userA.emit("send", "Hello Aman");

    const [data] = await received;

    assert.equal(data.message, "Hello Aman");
    assert.equal(data.name, "Harsh");

});