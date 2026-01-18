// main.js

// Logout functionality
document.addEventListener("DOMContentLoaded", () => {
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            // Clear user session
            localStorage.removeItem("loggedInUser");

            alert("Logged out successfully!");
            window.location.href = "login.html";
        });
    }
});
