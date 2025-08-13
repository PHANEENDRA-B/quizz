<?php
/**
 * API Endpoint: Get Categories
 * 
 * This file handles API requests to fetch quiz categories.
 * It returns categories in JSON format.
 */

// Set headers for JSON response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

// Include database connection
require_once '../php/includes/db_connect.php';

// Build SQL query
$sql = "SELECT id, name, description, icon FROM categories ORDER BY name";

// Execute query
$categories = getRows($sql);

if (empty($categories)) {
    echo json_encode([
        'status' => 'error',
        'message' => 'No categories found'
    ]);
    exit;
}

// Return the categories as JSON
echo json_encode([
    'status' => 'success',
    'count' => count($categories),
    'categories' => $categories
]);
?> 