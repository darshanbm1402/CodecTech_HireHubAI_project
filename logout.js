// Logout  – HireHubAI

document.addEventListener("DOMContentLoaded", () => {
    const logoutBtn = document.querySelector(".btn");
    if (!logoutBtn) return;

    logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        // Remove login/session data
        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("isLoggedIn");
        // Optional: clear sessionStorage
        sessionStorage.clear();

        alert("Logged out successfully!");

        // Redirect to login page
        window.location.href = "login.html";
    });
});
