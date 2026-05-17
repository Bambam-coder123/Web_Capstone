// dashboard.js
document.addEventListener("DOMContentLoaded", () => {
  const welcomeMessage = document.getElementById("welcome-message");

  // Get the saved name from localStorage
  const savedName = localStorage.getItem("fullName");

  if (savedName && savedName.trim() !== "") {
    welcomeMessage.textContent = `Welcome, ${savedName}`;
  } else {
    welcomeMessage.textContent = "Welcome, User";
  }
});

