<?php
include '../database.php';

$query = $pdo->prepare("SELECT * FROM PaymentDetails");
$query->execute();
echo json_encode($query->fetchAll(PDO::FETCH_ASSOC));
?>
