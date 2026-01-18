// Home page search ,  jobs.html

document.getElementById("homeSearchBtn").addEventListener("click", () => {
    const keyword = document.getElementById("homeKeyword").value.trim();
    const location = document.getElementById("homeLocation").value.trim();

    const url = `jobs.html?keyword=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`;
    window.location.href = url;
});
