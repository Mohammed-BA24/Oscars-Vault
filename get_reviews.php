<?php
// get_reviews.php
header('Content-Type: application/json');

// Database config
$host = "localhost";
$user = "root";
$pass = "";
$db   = "oscars_vault";

// Connect
$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    echo json_encode([]);
    exit;
}

$category = isset($_GET['category']) ? $_GET['category'] : '';
$year     = isset($_GET['year']) ? intval($_GET['year']) : 0;

if (!$category || !$year) {
    echo json_encode([]);
    exit;
}

$stmt = $conn->prepare("SELECT username, review_text, created_at FROM reviews WHERE category = ? AND year = ? ORDER BY created_at DESC");
$stmt->bind_param("si", $category, $year);
$stmt->execute();
$result = $stmt->get_result();

$rows = [];
while ($row = $result->fetch_assoc()) {
    $rows[] = $row;
}

$stmt->close();
$conn->close();

echo json_encode($rows);
