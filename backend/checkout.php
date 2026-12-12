<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

require_once "db.php";

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
date_default_timezone_set("Asia/Jakarta");

$count = (int) ($_POST['count'] ?? 0);
$expectedTotal = (int) ($_POST['total'] ?? 0);

if ($count <= 0 || $expectedTotal <= 0) {
    echo json_encode([
        "result" => "error",
        "message" => "Data keranjang tidak valid"
    ]);

    $conn->close();
    exit;
}

$date = date("Y-m-d");
$total = 0;

$conn->begin_transaction();

try {
    // 1. Membuat transaksi baru
    $stmt = $conn->prepare(
        "INSERT INTO transactions (`date`, total)
         VALUES (?, 0)"
    );

    $stmt->bind_param("s", $date);
    $stmt->execute();

    $transactionId = $conn->insert_id;

    $stmt->close();

    // 2. Memproses setiap produk dalam keranjang
    for ($i = 0; $i < $count; $i++) {
        $rawId = $_POST['id' . $i] ?? '';
        $rawQuantity = $_POST['quantity' . $i] ?? '';

        $id = (int) $rawId;
        $quantity = (int) $rawQuantity;

        if (
            (string) $id !== $rawId ||
            (string) $quantity !== $rawQuantity ||
            $id <= 0 || $quantity <= 0
        ) {
            throw new Exception("Data produk tidak valid");
        }

        // 3. Mengurangi stok jika stok mencukupi
        $stmt = $conn->prepare(
            "UPDATE products
             SET stock = stock - ?
             WHERE id = ? AND stock >= ?"
        );

        $stmt->bind_param("iii", $quantity, $id, $quantity);
        $stmt->execute();

        if ($stmt->affected_rows == 0) {
            $stmt->close();

            throw new Exception(
                "Produk tidak tersedia atau stok tidak mencukupi"
            );
        }

        $stmt->close();

        // 4. Mengambil data produk dari database
        $stmt = $conn->prepare(
            "SELECT * FROM products WHERE id = ?"
        );

        $stmt->bind_param("i", $id);
        $stmt->execute();

        $result = $stmt->get_result();
        $product = $result->fetch_assoc();

        $stmt->close();

        $name = $product['name'];
        $category = $product['category'];
        $sellingPrice = $product['sellingPrice'];

        $total += $sellingPrice * $quantity;

        // 5. Menyimpan item transaksi
        $stmt = $conn->prepare(
            "INSERT INTO transaction_items
             (transaction_id, product_id, name,
              category, sellingPrice, quantity)
             VALUES (?, ?, ?, ?, ?, ?)"
        );

        $stmt->bind_param(
            "iissii",
            $transactionId,
            $id,
            $name,
            $category,
            $sellingPrice,
            $quantity
        );

        $stmt->execute();
        $stmt->close();
    }

    // 6. Memastikan total harga tidak berubah
    if ($total != $expectedTotal) {
        throw new Exception(
            "Harga produk berubah. Periksa kembali keranjang"
        );
    }

    // 7. Menyimpan total akhir transaksi
    $stmt = $conn->prepare(
        "UPDATE transactions SET total = ? WHERE id = ?"
    );

    $stmt->bind_param("ii", $total, $transactionId);
    $stmt->execute();
    $stmt->close();

    // 8. Menyimpan seluruh perubahan
    $conn->commit();

    $arr = [
        "result" => "success",
        "id" => $transactionId,
        "total" => $total
    ];
} catch (Exception $e) {
    $conn->rollback();

    $arr = [
        "result" => "error",
        "message" => $e instanceof mysqli_sql_exception
            ? "Gagal menyimpan transaksi"
            : $e->getMessage()
    ];
}

echo json_encode($arr);

$conn->close();
?>
