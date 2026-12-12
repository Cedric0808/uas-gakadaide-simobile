<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

require_once "db.php";

$id = $_POST['id'] ?? '';
$name = $_POST['name'] ?? '';
$category = $_POST['category'] ?? '';
$purchasePrice = $_POST['purchasePrice'] ?? '';
$sellingPrice = $_POST['sellingPrice'] ?? '';
$stock = $_POST['stock'] ?? '';
$image = $_POST['image'] ?? '';

if (
    $id !== (string)(int)$id ||
    $id <= 0 ||
    trim($name) == '' ||
    $category == '' ||
    $purchasePrice !== (string)(int)$purchasePrice ||
    $sellingPrice !== (string)(int)$sellingPrice ||
    $stock !== (string)(int)$stock ||
    $purchasePrice <= 0 ||
    $sellingPrice <= 0 ||
    $stock < 0
) {
    echo json_encode([
        "result" => "error",
        "message" => "Data produk tidak valid"
    ]);

    $conn->close();
    exit;
}

$stmt = $conn->prepare(
    "UPDATE products SET
    name = ?,
    category = ?,
    purchasePrice = ?,
    sellingPrice = ?,
    stock = ?,
    image = ?
    WHERE id = ?"
);

$stmt->bind_param(
    "ssiiisi",
    $name,
    $category,
    $purchasePrice,
    $sellingPrice,
    $stock,
    $image,
    $id
);

if ($stmt->execute()) {
    $arr = ["result" => "success"];
} else {
    $arr = [
        "result" => "error",
        "message" => "Gagal update data"
    ];
}

echo json_encode($arr);

$stmt->close();
$conn->close();
?>
