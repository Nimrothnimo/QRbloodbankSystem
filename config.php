<?php
$conn = new mysqli("localhost", "root", "", "project"); // check this name
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
