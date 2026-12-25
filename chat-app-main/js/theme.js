const themeBtn = document.getElementById("themeBtn");

function setTheme(isDark) {
    document.documentElement.dataset.theme =
        isDark ? "dark" : "light";

    themeBtn.setAttribute("aria-pressed", String(isDark));

    themeBtn.textContent =
        isDark ? "☀ Light Mode" : "☾ Dark Mode";

    localStorage.setItem(
        "chat-theme",
        isDark ? "dark" : "light"
    );
}

setTheme(localStorage.getItem("chat-theme") === "dark");

themeBtn.addEventListener("click", () => {
    const isDark =
        document.documentElement.dataset.theme === "dark";

    setTheme(!isDark);
});