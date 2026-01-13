<?php
include "config.php";
$id = (int)$_GET['id'];
$result = $conn->query("SELECT * FROM donors WHERE id=$id");
$donor = $result->fetch_assoc();
?>
<!DOCTYPE html>
<html>
<head><title>Donor QR Card</title></head>
<body>
  <h2>Donor QR Card</h2>
  <p><b>Name:</b> <?= $donor['name'] ?></p>
  <p><b>NIC:</b> <?= $donor['nic'] ?></p>
  <p><b>Blood Group:</b> <?= $donor['blood_group'] ?></p>
  <?php if ($donor['qr_code']): ?>
    <img src="<?= $donor['qr_code'] ?>" alt="QR Code">
  <?php else: ?>
    <p style="color:red;">❌ QR not generated</p>
  <?php endif; ?>
</body>
</html>
