<?php

// Ensure CORS headers for API
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Locate backend directory:
// 1. Check if backend is inside api (__DIR__ . '/backend')
// 2. Check if backend is next to api in htdocs (__DIR__ . '/../backend')
// 3. Check if bootstrap is directly in api (__DIR__ . '/bootstrap')
$backendDir = null;
if (file_exists(__DIR__ . '/backend/bootstrap/app.php')) {
    $backendDir = __DIR__ . '/backend';
} elseif (file_exists(__DIR__ . '/../backend/bootstrap/app.php')) {
    $backendDir = __DIR__ . '/../backend';
} elseif (file_exists(__DIR__ . '/bootstrap/app.php')) {
    $backendDir = __DIR__;
}

if (!$backendDir) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'message' => 'Backend files not found. Please ensure the backend folder is uploaded inside or alongside the api folder.'
    ]);
    exit;
}

// Load autoloader
$composerAutoload = $backendDir . '/vendor/autoload.php';
require_once file_exists($composerAutoload)
    ? $composerAutoload
    : $backendDir . '/bootstrap/autoload.php';

// Dispatch application
require_once $backendDir . '/bootstrap/app.php';
