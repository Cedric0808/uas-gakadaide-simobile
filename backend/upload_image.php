<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

// Get base64 string and name
$base64Image = $_POST['base64'] ?? '';
$name = $_POST['name'] ?? '';

if ($base64Image == '' || $name == '') {
    echo json_encode([
        "result" => "fail",
        "error" => "Data gambar belum lengkap"
    ]);
    exit;
}

// Validate filename
if (!preg_match('/^[a-zA-Z0-9_-]{1,80}$/', $name)) {
    echo json_encode([
        "result" => "fail",
        "error" => "Nama file tidak valid"
    ]);
    exit;
}

// Remove the data URI prefix
$parts = explode(',', $base64Image, 2);

if (count($parts) != 2 || strlen($parts[1]) > 7000000) {
    echo json_encode([
        "result" => "fail",
        "error" => "Data gambar tidak valid atau terlalu besar"
    ]);
    exit;
}

// Decode the base64 string
$imageData = base64_decode($parts[1], true);

if ($imageData === false || strlen($imageData) > 5242880) {
    echo json_encode([
        "result" => "fail",
        "error" => "Data gambar tidak valid atau terlalu besar"
    ]);
    exit;
}

// Determine actual image format
$imageInfo = @getimagesizefromstring($imageData);

if (
    $imageInfo !== false &&
    $imageInfo['mime'] == 'image/png' &&
    $parts[0] == 'data:image/png;base64'
) {
    $extension = '.png';
} else if (
    $imageInfo !== false &&
    $imageInfo['mime'] == 'image/jpeg' &&
    $parts[0] == 'data:image/jpeg;base64'
) {
    $extension = '.jpg';
} else {
    echo json_encode([
        "result" => "fail",
        "error" => "Format gambar tidak didukung"
    ]);
    exit;
}

// Set filename and directory
$filename = $name . $extension;
$savePath = 'images/';

// Save image to file
if (file_exists($savePath . $filename)) {
    echo json_encode([
        "result" => "fail",
        "error" => "Nama file sudah digunakan"
    ]);
    exit;
}

if (@file_put_contents($savePath . $filename, $imageData) !== false) {
    echo json_encode([
        "result" => "success",
        "url" => "https://ubaya.fun/hybrid/160424023/simobile/images/" . $filename
    ]);
} else {
    echo json_encode([
        "result" => "fail",
        "error" => "Gagal menyimpan gambar"
    ]);
}
?>