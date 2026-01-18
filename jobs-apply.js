document.addEventListener("DOMContentLoaded", () => {
    const applyButtons = document.querySelectorAll(".apply-btn");
    let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];

    applyButtons.forEach((button, index) => {
        const jobCard = button.closest(".job-card");
        // Create unique ID if missing
        if (!jobCard.dataset.jobId) {
            jobCard.dataset.jobId = "job-" + index;
        }
        const jobId = jobCard.dataset.jobId;

        // If already applied
        if (appliedJobs.some(job => job.id === jobId)) {
            button.textContent = "Applied";
            button.disabled = true;
        }
        button.addEventListener("click", () => {
            const jobData = {
                id: jobId,
                title: jobCard.querySelector("h3").innerText,
                company: jobCard.querySelector(".company").innerText,
                location: jobCard.querySelector(".location").innerText,
                status: "Applied",
                appliedOn: new Date().toLocaleDateString()
            };
            if (appliedJobs.some(job => job.id === jobId)) {
                alert("You already applied for this job.");
                return;
            }
            appliedJobs.push(jobData);
            localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
            button.textContent = "Applied";
            button.disabled = true;
            alert("Job applied successfully!");
        });
    });

});
