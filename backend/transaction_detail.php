<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

require_once "db.php";

$id = $_GET['id'] ?? 0;

$stmt = $conn->prepare(
    "SELECT * FROM transactions WHERE id = ?"
);

$stmt->bind_param("i", $id);
$stmt->execute();

$result = $stmt->get_result();
$data = $result->fetch_assoc();

$stmt->close();

if ($data != null) {
    $stmt = $conn->prepare(
        "SELECT product_id AS id, name, category,
         sellingPrice, quantity
         FROM transaction_items
         WHERE transaction_id = ?"
    );

    $stmt->bind_param("i", $id);
    $stmt->execute();

    $result = $stmt->get_result();

    $items = array();

    while ($row = $result->fetch_assoc()) {
        $items[] = $row;
    }

    $data['items'] = $items;

    $stmt->close();
}

echo json_encode($data);

$conn->close();
?>
