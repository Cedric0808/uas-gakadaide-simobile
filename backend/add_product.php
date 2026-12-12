<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

require_once "db.php";

$name = $_POST['name'] ?? '';
$category = $_POST['category'] ?? '';
$purchasePrice = $_POST['purchasePrice'] ?? '';
$sellingPrice = $_POST['sellingPrice'] ?? '';
$stock = $_POST['stock'] ?? '';
$image = $_POST['image'] ?? '';

if (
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
    "INSERT INTO products
    (name, category, purchasePrice, sellingPrice, stock, image)
    VALUES (?, ?, ?, ?, ?, ?)"
);

$stmt->bind_param(
    "ssiiis",
    $name,
    $category,
    $purchasePrice,
    $sellingPrice,
    $stock,
    $image
);

if ($stmt->execute()) {
    $arr = ["result" => "success"];
} else {
    $arr = [
        "result" => "error",
        "message" => "Gagal simpan data"
    ];
}

echo json_encode($arr);

$stmt->close();
$conn->close();
