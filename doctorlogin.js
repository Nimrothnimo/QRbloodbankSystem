document.getElementById("doctorLoginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMessage = document.getElementById("error-message");

  if (email === "" || password === "") {
    errorMessage.textContent = "⚠️ Please fill in all fields.";
    return;
  }

  // Example static check — later replace with PHP/MySQL verification
  if (email === "doctor@example.com" && password === "12345") {
    alert("✅ Login successful!");
    window.location.href = "doctor-dashboard.html"; // redirect page after login
  } else {
    errorMessage.textContent = "❌ Invalid email or password.";
  }
});
