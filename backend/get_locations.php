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

$sql = "SELECT * FROM users";
$result = $conn->query($sql);
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[] = [
            "nama_cabang" => $row['nama_cabang'],
            "lat" => (float) $row['lat'],
            "lng" => (float) $row['lng'],
            "alamat" => $row['alamat'],
            "jam_operasional" => $row['jam_operasional'],
        ];
    }

    echo json_encode([
        "result" => "success",
        "data" => $data
    ]);
} else {
    echo json_encode([
        "result" => "failed",
        "data" => []
    ]);
}

$conn->close();
?>