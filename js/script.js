const form = document.getElementById("profileFrom");
const displayName = document.getElementById("displayName");
const displayEmail = document.getElementById("displayEmail");
const displayBio = document.getElementById("displayBio");
const displaySkills = document.getElementById("displaySkills");
const hidden = document.getElementById("hidden");
const editBtn = document.getElementById("editBtn");

window.addEventListener("DOMContentLoaded", () => {
    const profile = JSON.parse(localStorage.getItem('profile'));
    if (profile) {
        showProfile(profile);
    }
});


form.addEventListener("submit", () => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const skills = document.getElementById("skills").value.trim();

    const profile = {name, email, bio, skills};
    saveProfile(profile);
});

function saveProfile(profile) {
    localStorage.setItem('profile', JSON.stringify(profile));
    showProfile(profile);
};

function showProfile(profile) {
    displayName.textContent =  profile.name;
    displayEmail.textContent = profile.email;
    displayBio.textContent = profile.bio;
    displaySkills.textContent = profile.skills;
}

const viewBtn = document.getElementById("view");
const hideBtn = document.getElementById("hideBtn");


viewBtn.addEventListener("click", () => {
    hidden.classList.add("active");
    viewBtn.classList.add("hidden");
});

hideBtn.addEventListener("click", () => {
    hidden.classList.remove("active");
    viewBtn.classList.remove("hidden");
});
