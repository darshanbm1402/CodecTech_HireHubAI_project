// Apply Job & Save Job Logic – HireHubAI,  job-details.html

document.addEventListener("DOMContentLoaded", () => {
    const applyButtons = document.querySelectorAll(".apply-btn");
    const saveButtons = document.querySelectorAll(".save-btn");
    // Fetch stored data or initialize
    let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];
    let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

    // ---------------- APPLY JOB ----------------
    applyButtons.forEach(button => {
        button.addEventListener("click", () => {
            const jobCard = button.closest(".job-card");
            const jobData = getJobData(jobCard);
            const alreadyApplied = appliedJobs.some(
                job => job.id === jobData.id
            );
            if (alreadyApplied) {
                alert("You have already applied for this job.");
                return;
            }
            appliedJobs.push(jobData);
            localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
            button.textContent = "Applied";
            button.disabled = true;
            alert("Job applied successfully!");
        });
    });

    // ---------------- SAVE JOB ----------------
    saveButtons.forEach(button => {
        const jobCard = button.closest(".job-card");
        const jobId = jobCard.id;
        // If already saved, update UI
        if (savedJobs.some(job => job.id === jobId)) {
            button.textContent = "Saved";
        }
        button.addEventListener("click", () => {
            const jobData = getJobData(jobCard);
            const alreadySaved = savedJobs.some(
                job => job.id === jobData.id
            );
            if (alreadySaved) {
                alert("Job already saved.");
                return;
            }
            savedJobs.push(jobData);
            localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
            button.textContent = "Saved";
            alert("Job saved successfully!");
        });
    });

});

// ---------------- JOB DATA EXTRACTOR ----------------
function getJobData(jobCard) {
    return {
        id: jobCard.id,
        title: jobCard.querySelector("h2").innerText,
        company: jobCard.querySelector(".company").innerText,
        location: jobCard.querySelector(".location").innerText,
        appliedOn: new Date().toLocaleDateString()
    };
}
