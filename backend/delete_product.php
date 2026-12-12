<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

require_once "db.php";

$id = $_POST['id'] ?? '';

if ($id !== (string)(int)$id || $id <= 0) {
    echo json_encode([
        "result" => "error",
        "message" => "ID produk tidak valid"
    ]);

    $conn->close();
    exit;
}

$stmt = $conn->prepare(
    "DELETE FROM products WHERE id = ?"
);

$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        $arr = ["result" => "success"];
    } else {
        $arr = [
            "result" => "error",
            "message" => "Produk tidak ditemukan"
        ];
    }
} else {
    $arr = [
        "result" => "error",
        "message" => "Gagal menghapus data"
    ];
}

echo json_encode($arr);

$stmt->close();
$conn->close();
?>
