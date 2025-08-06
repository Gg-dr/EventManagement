<?php
include '../database.php';

$query = $pdo->prepare("SELECT * FROM EventDetails");
$query->execute();
echo json_encode($query->fetchAll(PDO::FETCH_ASSOC));
?>
