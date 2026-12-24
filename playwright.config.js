const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
    testDir: "./tests",
    workers: 1,

    use: {
        browserName: "chromium",
        baseURL: "http://localhost:3100"
    },

    webServer: [
        {
            command: "node chat-app-main/nodeserver/index.js",
            url: "http://localhost:8000",
            env: { PORT: "8000" },
            reuseExistingServer: false
        },
        {
            command: "npx http-server chat-app-main -p 3100 -c-1",
            url: "http://localhost:3100",
            reuseExistingServer: false
        }
    ]
});