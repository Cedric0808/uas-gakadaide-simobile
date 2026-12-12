<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

require_once "db.php";

$sql = "SELECT * FROM transactions ORDER BY id DESC";
$result = $conn->query($sql);

$data = array();

while ($row = $result->fetch_assoc()) {
    $id = (int) $row['id'];

    $sqlItems = "SELECT product_id AS id, name, category,
                 sellingPrice, quantity
                 FROM transaction_items
                 WHERE transaction_id = $id";

    $resultItems = $conn->query($sqlItems);

    $items = array();

    while ($item = $resultItems->fetch_assoc()) {
        $items[] = $item;
    }

    $row['items'] = $items;

    $data[] = $row;
}

echo json_encode($data);
$conn->close();
?>
