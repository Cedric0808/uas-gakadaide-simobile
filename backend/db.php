<?php
$servername = "localhost";
$username = "hybrid_160424023";
$password = "ubaya";
$dbname = "hybrid_160424023";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
