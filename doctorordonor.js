// Get buttons
const doctorBtn = document.getElementById("doctorBtn");
const donorBtn = document.getElementById("donorBtn");

// Add click events
doctorBtn.addEventListener("click", function(e) {
  alert("You selected Doctor. Redirecting to Doctor Login...");
  // Redirect happens automatically via href
});

donorBtn.addEventListener("click", function(e) {
  alert("You selected Donor. Redirecting to Donor Login...");
  // Redirect happens automatically via href
});
