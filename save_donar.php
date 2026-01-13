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

    <form action="" method="POST">
      <label>Full Name</label>
      <input type="text" name="name" id="name" required><br><br>

      <label>NIC No</label>
      <input type="text" id="nic" name="nic" required><br><br>

      <label>Date of Birth</label>
      <input type="date" name="date_of_birth" id="date_of_birth" required><br><br>

      <label>Blood Group</label>
      <select name="blood" id="blood" required>
        <option value="">Select</option>
        <option>A+</option><option>B+</option><option>AB+</option><option>O+</option>
        <option>A-</option><option>B-</option><option>AB-</option><option>O-</option>
      </select><br><br>

      <label>Contact Info</label>
      <input type="text" name="contact" id="contact" required><br><br>

      <label>Password</label>
      <input type="password" name="password" id="password" required><br><br>

      <label>Health Questionnaire</label>
      <input type="text" name="health" id="health" required><br><br>

      <button type="submit" name="submit">Submit & Generate QR</button>
    </form>
  </div>
</body>
</html>

<?php
include "config.php";
require "phpqrcode/qrlib.php"; // Ensure phpqrcode library is correctly placed in folder

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Collect donor form data
    $name     = $_POST['name'];
    $nic      = $_POST['nic'];
    $dob      = $_POST['date_of_birth'];
    $blood    = $_POST['blood'];
    $contact  = $_POST['contact'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $health   = $_POST['health'];

    // Insert donor into database
    $stmt = $conn->prepare("INSERT INTO donors (name, nic, dob, blood_group, contact, password, health) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssss", $name, $nic, $dob, $blood, $contact, $password, $health);

    if ($stmt->execute()) {
        $donor_id = $conn->insert_id;

        // Ensure QR folder exists
        $qrDir = "qrcodes/";
        if (!is_dir($qrDir)) {
            mkdir($qrDir, 0777, true);
        }

        // Generate QR Code with donor details
        $qrData = "DonorID: $donor_id | Name: $name | NIC: $nic | Blood: $blood";
        $qrFile = $qrDir . "donor_" . $donor_id . ".png";

        // Generate QR image
        QRcode::png($qrData, $qrFile, QR_ECLEVEL_L, 5, 2);

        // Save QR path in DB
        $update = $conn->prepare("UPDATE donors SET qr_code=? WHERE id=?");
        $update->bind_param("si", $qrFile, $donor_id);
        $update->execute();

        // Redirect to QR card display page
        header("Location: qr_card.php?id=" . $donor_id);
        exit;
    } else {
        echo "❌ Error inserting donor: " . $conn->error;
    }
}
?>
