const { test, expect } = require("@playwright/test");

test("Two users can exchange messages", async ({ browser }) => {

    const userA = await browser.newPage();
    const userB = await browser.newPage();

    try {
        // Accept username popups automatically
        userA.on("dialog", dialog => dialog.accept("Harsh"));
        userB.on("dialog", dialog => dialog.accept("Aman"));

        // Open first user and wait for the username popup
        await Promise.all([
            userA.waitForEvent("dialog"),
            userA.goto("/")
        ]);

        // Open second user
        await Promise.all([
            userB.waitForEvent("dialog"),
            userB.goto("/")
        ]);

        // Confirm second user joined
        await expect(
            userA.getByText("Aman joined the chat")
        ).toBeVisible();

        // Send a message
        await userA.locator("#messageInp").fill("Hello Aman");
        await userA.getByRole("button", {
            name: "Send"
        }).click();

        // Check sender's screen
        await expect(
            userA.getByText("You: Hello Aman")
        ).toBeVisible();

        // Check receiver's screen
        await expect(
            userB.getByText("Harsh: Hello Aman")
        ).toBeVisible();

    } finally {
        await userA.close();
        await userB.close();
    }

});