document.addEventListener("DOMContentLoaded", () => {
    const defaultProfile = {
        name: "ABCXYZ",
        role: "ROLE",
        email: "user@example.com",
        location: "India",
        experience: "0",
        photo: "",
        resume: "",
        skills: [],
        career: [],
        education: [],
        experienceList: []
    };
    const profile = JSON.parse(localStorage.getItem("profile")) || defaultProfile;
    const save = () => localStorage.setItem("profile", JSON.stringify(profile));

    // BASIC INFO
    userName.innerText = profile.name;
    userRole.innerText = profile.role;
    userEmail.innerText = profile.email;
    userLocation.innerText = profile.location;
    userExp.innerText = profile.experience;
    profileImage.src = profile.photo || "user.jpg";

    // PHOTO
    uploadPhotoBtn.onclick = () => photoInput.click();
    photoInput.onchange = e => {
        const r = new FileReader();
        r.onload = () => {
            profile.photo = r.result;
            save();
            profileImage.src = r.result;
        };
        r.readAsDataURL(e.target.files[0]);
    };

    // CHIP HANDLER
    function render(container, list) {
        container.innerHTML = "";
        list.forEach((item, i) => {
            const chip = document.createElement("div");
            chip.className = "chip";
            chip.innerHTML = `${item} <span>×</span>`;
            chip.querySelector("span").onclick = () => {
                list.splice(i, 1);
                save();
                render(container, list);
            };
            container.appendChild(chip);
        });
    }

    // SKILLS
    addSkillBtn.onclick = () => {
        if (profile.skills.length < 25 && skillInput.value) {
            profile.skills.push(skillInput.value);
            skillInput.value = "";
            save();
            render(skillsContainer, profile.skills);
        }
    };

    // CAREER
    addCareerBtn.onclick = () => {
        if (profile.career.length < 5 && careerInput.value) {
            profile.career.push(careerInput.value);
            careerInput.value = "";
            save();
            render(careerContainer, profile.career);
        }
    };

    // EDUCATION
    addEduBtn.onclick = () => {
        if (profile.education.length < 5 && eduInput.value) {
            profile.education.push(eduInput.value);
            eduInput.value = "";
            save();
            render(eduContainer, profile.education);
        }
    };

    // EXPERIENCE
    addExpBtn.onclick = () => {
        if (expCompany.value && expYears.value) {
            profile.experienceList.push(
                `${expCompany.value} – ${expRole.value}– ${expLocation.value} (${expYears.value})`
            );
            profile.experience = profile.experienceList.length;
            save();
            userExp.innerText = profile.experience;
            expCompany.value = expRole.value = expLocation.value = expYears.value = "";
            render(expContainer, profile.experienceList);
        }
    };

    // RESUME
    uploadResumeBtn.onclick = () => resumeInput.click();
    resumeInput.onchange = () => {
        profile.resume = resumeInput.files[0].name;
        resumeName.innerText = profile.resume;
        save();
    };
    removeResumeBtn.onclick = () => {
        profile.resume = "";
        resumeName.innerText = "No resume uploaded";
        save();
    };

    // INITIAL RENDER
    render(skillsContainer, profile.skills);
    render(careerContainer, profile.career);
    render(eduContainer, profile.education);
    render(expContainer, profile.experienceList);
});
