// Saved Jobs Page  – HireHubAI

document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".saved-container");
    let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
    // Remove old static cards (if any)
    document.querySelectorAll(".saved-card").forEach(card => card.remove());
    if (savedJobs.length === 0) {
        container.innerHTML += `<p>No saved jobs yet.</p>`;
        return;
    }
    savedJobs.forEach((job, index) => {
        const card = document.createElement("div");
        card.className = "saved-card";
        card.innerHTML = `
            <div>
                <h3>${job.title}</h3>
                <p class="company">${job.company}</p>
                <p>${job.location}</p>
            </div>
            <div class="actions">
                <a href="job-details.html#${job.id}" class="view-btn">View</a>
                <button class="remove-btn" data-index="${index}">Remove</button>
            </div>
        `;
        container.appendChild(card);
    });

    // REMOVE JOB
    container.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-btn")) {
            const index = e.target.getAttribute("data-index");
            savedJobs.splice(index, 1);
            localStorage.setItem("savedJobs", JSON.stringify(savedJobs));

            location.reload();
        }
    });

});
