// header.js
document.addEventListener("DOMContentLoaded", () => {
  const headerPic = document.getElementById("profile-picture");
  if (headerPic) {
    const savedPic = localStorage.getItem("profilePic");
    if (savedPic) {
      headerPic.src = savedPic;
    } else {
      // fallback placeholder if nothing saved yet
      headerPic.src = "images/default-profile.png";
    }
  }

  // (Optional: show saved name if needed)
  const savedName = localStorage.getItem("fullName");
  const nameDisplay = document.getElementById("header-username");
  if (savedName && nameDisplay) {
    nameDisplay.textContent = savedName;
  }
});
