<?php
// valida el formulario de contacto y responde en JSON
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["ok" => false, "errores" => ["mensaje" => "Método no permitido."]], JSON_UNESCAPED_UNICODE);
    exit;
}

$nombre = trim($_POST["nombre"] ?? "");
$correo = trim($_POST["correo"] ?? "");
$mensaje = trim($_POST["mensaje"] ?? "");

$errores = [];

if (mb_strlen($nombre) < 3) {
    $errores["nombre"] = "El nombre debe tener al menos 3 caracteres.";
}

if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    $errores["correo"] = "El correo no es válido.";
}

if (mb_strlen($mensaje) < 10) {
    $errores["mensaje"] = "El mensaje debe tener al menos 10 caracteres.";
}

if (count($errores) > 0) {
    http_response_code(400);
    echo json_encode(["ok" => false, "errores" => $errores], JSON_UNESCAPED_UNICODE);
} else {
    echo json_encode(["ok" => true, "mensaje" => "¡Gracias, " . $nombre . "! Tu mensaje fue recibido."], JSON_UNESCAPED_UNICODE);
}
