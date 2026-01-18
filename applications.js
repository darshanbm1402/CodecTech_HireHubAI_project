// applications.js

document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".applications-container");
    let applications = JSON.parse(localStorage.getItem("appliedJobs")) || [];

    // Remove static cards
    document.querySelectorAll(".application-card").forEach(card => card.remove());
    if (applications.length === 0) {
        container.innerHTML += `<p>No applications yet.</p>`;
        return;
    }

    applications.forEach((job, index) => {
        const card = document.createElement("div");
        card.className = "application-card";
        card.innerHTML = `
            <div class="job-info">
                <h3>${job.title}</h3>
                <p class="company">${job.company}</p>
                <p>${job.location}</p>
            </div>
            <span class="status applied">${job.status}</span>

            <button class="remove-btn" data-index="${index}">
                Remove
            </button>
        `;
        container.appendChild(card);
    });

    // REMOVE APPLICATION
    container.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-btn")) {
            const index = e.target.dataset.index;
            applications.splice(index, 1);
            localStorage.setItem("appliedJobs", JSON.stringify(applications));
            location.reload();
        }
    });
});
