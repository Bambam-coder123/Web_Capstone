// Handle CSV Upload
function handleCSVUpload(event) {
  event.preventDefault();
  const fileInput = document.getElementById("csvFile");
  const status = document.getElementById("uploadStatus");

  if (fileInput.files.length > 0) {
    const fileName = fileInput.files[0].name;
    status.textContent = `✅ File "${fileName}" uploaded successfully (demo).`;
    status.style.color = "green";
  } else {
    status.textContent = "⚠️ Please select a CSV file before uploading.";
    status.style.color = "red";
  }
}

// Simulate Bulk Send
function startBulkSend() {
  const status = document.getElementById("bulkStatus");
  status.textContent = "🚀 Bulk send in progress... (demo)";
  status.style.color = "blue";

  // Simulate completion
  setTimeout(() => {
    status.textContent = "✅ Bulk send completed successfully (demo).";
    status.style.color = "green";
  }, 2000);
}
