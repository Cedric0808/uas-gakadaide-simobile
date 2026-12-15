<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
$servername = "localhost";
$username = "hybrid_160424023";
$password = "ubaya";
$dbname = "hybrid_160424023";

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

extract($_POST);

$sql = "SELECT * FROM users WHERE username = '$username' AND password = '$password'";
$result = $conn->query($sql);
if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    $data =
        [
            "result" => "success",
            "fullname" => $row['fullname'],
            "nama_cabang" => $row['nama_cabang'],
            "lat" => $row['lat'],
            "lng" => $row['lng'],
            "id" => $row['id']
        ];
} else {
    $data = ["result" => "failed"];
}
echo json_encode($data);

$conn->close();
?>