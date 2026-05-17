// js/app.js

// Simple tracking demo
function trackPackage() {
  const input = document.getElementById("trackingInput");
  const status = document.getElementById("trackingStatus");

  if (!input.value.trim()) {
    status.innerHTML = "<p style='color:red;'>Please enter a tracking number.</p>";
    return;
  }

  // Demo behavior (in a real app, fetch API results here)
  status.innerHTML = `
    <div style="margin-top:10px; padding:12px; background:#e9f7ef; border-radius:6px;">
      <p><strong>Tracking #:</strong> ${input.value}</p>
      <p>Status: In Transit 🚚</p>
      <p>Estimated Delivery: 2 business days</p>
    </div>
  `;
}
