const keywordInput = document.getElementById("keywordFilter");
const locationInput = document.getElementById("locationFilter");
const experienceSelect = document.getElementById("experienceFilter");
const typeSelect = document.getElementById("typeFilter");
const applyBtn = document.getElementById("applyFilters");
const jobCards = document.querySelectorAll(".job-card");

// Read URL params from index.html search
const params = new URLSearchParams(window.location.search);
keywordInput.value = params.get("keyword") || "";
locationInput.value = params.get("location") || "";

function filterJobs() {
    const keyword = keywordInput.value.toLowerCase();
    const location = locationInput.value.toLowerCase();
    const experience = experienceSelect.value;
    const type = typeSelect.value;

    jobCards.forEach(card => {
        const title = card.dataset.title;
        const jobLocation = card.dataset.location;
        const jobType = card.dataset.type;
        const jobExp = card.dataset.exp;
        const matchKeyword = title.includes(keyword);
        const matchLocation = jobLocation.includes(location);
        const matchType = type === "any" || jobType === type;
        const matchExp = experience === "any" || jobExp === experience;
        if (matchKeyword && matchLocation && matchType && matchExp) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Apply filters
applyBtn.addEventListener("click", filterJobs);

// Auto-filter if user came from index.html
filterJobs();
