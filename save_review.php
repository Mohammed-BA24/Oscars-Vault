<?php
// save_review.php
header('Content-Type: application/json');

// Database config (XAMPP defaults)
$host = "localhost";
$user = "root";
$pass = "";
$db   = "oscars_vault";

// Connect
$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    echo json_encode(["success" => false, "error" => "DB connection failed"]);
    exit;
}

// Get POST data
$category    = isset($_POST['category']) ? $_POST['category'] : '';
$year        = isset($_POST['year']) ? intval($_POST['year']) : 0;
$username    = isset($_POST['username']) ? $_POST['username'] : 'Anonymous';
$review_text = isset($_POST['review_text']) ? $_POST['review_text'] : '';

if (!$category || !$year || !$review_text) {
    echo json_encode(["success" => false, "error" => "Missing fields"]);
    exit;
}

// Prepare & insert
$stmt = $conn->prepare("INSERT INTO reviews (category, year, username, review_text) VALUES (?, ?, ?, ?)");
$stmt->bind_param("siss", $category, $year, $username, $review_text);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => "Insert failed"]);
}

$stmt->close();
$conn->close();
