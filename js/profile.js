// Profile Settings JavaScript

document.addEventListener("DOMContentLoaded", () => {
  const profilePicInput = document.getElementById("profilePic");
  const profilePreview = document.getElementById("profilePreview");
  const form = document.querySelector(".profile-form");

  // Show preview when selecting a file
  profilePicInput.addEventListener("change", () => {
    const file = profilePicInput.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        profilePreview.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // Save changes
  form.addEventListener("submit", e => {
    e.preventDefault();

    // Save profile pic
    localStorage.setItem("profilePic", profilePreview.src);

    // Save other details
    localStorage.setItem("fullName", document.getElementById("fullName").value);
    localStorage.setItem("email", document.getElementById("email").value);

    alert("Profile updated!");

    // Update header right away
    const headerPic = document.getElementById("profile-picture");
    if (headerPic) headerPic.src = profilePreview.src;
  });

  // Load existing saved data OR fallback
  const savedPic = localStorage.getItem("profilePic");
  if (savedPic) {
    profilePreview.src = savedPic;
    const headerPic = document.getElementById("profile-picture");
    if (headerPic) headerPic.src = savedPic;
  } else {
    // fallback if nothing saved
    profilePreview.src = "images/default-avatar.png";
    const headerPic = document.getElementById("profile-picture");
    if (headerPic) headerPic.src = "images/default-profile.png";
  }

  // ✅ Load existing saved name into form
  const savedName = localStorage.getItem("fullName");
  if (savedName) {
    const nameInput = document.getElementById("fullName");
    if (nameInput) nameInput.value = savedName;
  }

  // ✅ Load existing saved email into form
  const savedEmail = localStorage.getItem("email");
  if (savedEmail) {
    const emailInput = document.getElementById("email");
    if (emailInput) emailInput.value = savedEmail;
  }
});


