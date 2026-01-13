<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Donor Registration</title>
  <link rel="stylesheet" href="donarreg.css">
</head>
<body>
  <div class="form-container">
    <h2>Donor Registration</h2><br>
    <form action="save_donor.php" method="POST">
      <label>Full Name</label>
      <input type="text" name="name" id="name"<br><br>

      <label>NIC No</label>
      <input type="text" id="nic"name="nic" <br><br>

      <label>Date of Birth</label>
      <input type="date" name="date_of_birth"required><br><br>
        
      </div>

      <label>Blood Group</label>
      <select name="blood" id="blood" required>
        <option value="">Select</option>
        <option>A+</option><option>B+</option><option>AB+</option><option>O+</option>
        <option>A-</option><option>B-</option><option>AB-</option><option>O-</option>
      </select><br><br>

      <label>Contact Info</label>
      <input type="text" name="contact"id="contact" required><br><br>

      <label>Password</label>
      <input type="password" name="password" id="password" required><br><br>

      <label>Health Questionnaire</label>
      <input type="text" name="questionnaire" id="questionnaire" required><br><br>

      <button type="submit">Submit & Generate QR</button>
    </form>
  </div>
</body>
</html>
