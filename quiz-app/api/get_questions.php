<?php
/**
 * API Endpoint: Get Questions
 * 
 * This file handles API requests to fetch quiz questions based on category.
 * It returns questions in JSON format.
 * 
 * Request Parameters:
 * - category_id: The ID of the category to fetch questions for
 * - limit: The maximum number of questions to return (default: 10)
 * - difficulty: The difficulty level of questions (easy, medium, hard, or all)
 */

// Set headers for JSON response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

// Include database connection
require_once '../php/includes/db_connect.php';

// Get request parameters
$category_id = isset($_GET['category_id']) ? intval($_GET['category_id']) : 0;
$limit = isset($_GET['limit']) ? intval($_GET['limit']) : 10;
$difficulty = isset($_GET['difficulty']) ? $_GET['difficulty'] : 'all';

// Validate parameters
if ($category_id <= 0) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Invalid category ID'
    ]);
    exit;
}

if ($limit <= 0 || $limit > 50) {
    $limit = 10; // Default to 10 if invalid
}

// Build SQL query
$sql = "SELECT q.id, q.question, q.difficulty, c.name as category_name 
        FROM questions q
        JOIN categories c ON q.category_id = c.id
        WHERE q.category_id = ?";

$params = [$category_id];
$types = "i";

// Add difficulty filter if specified
if ($difficulty !== 'all') {
    $sql .= " AND q.difficulty = ?";
    $params[] = $difficulty;
    $types .= "s";
}

// Add limit and randomize
$sql .= " ORDER BY RAND() LIMIT ?";
$params[] = $limit;
$types .= "i";

// Execute query
$questions = getRows($sql, $types, $params);

if (empty($questions)) {
    echo json_encode([
        'status' => 'error',
        'message' => 'No questions found for the specified category'
    ]);
    exit;
}

// Get options for each question
$result = [];
foreach ($questions as $question) {
    $options_sql = "SELECT id, option_text, is_correct FROM options WHERE question_id = ?";
    $options = getRows($options_sql, "i", [$question['id']]);
    
    // Format the question data
    $result[] = [
        'id' => $question['id'],
        'question' => $question['question'],
        'difficulty' => $question['difficulty'],
        'category' => $question['category_name'],
        'options' => $options
    ];
}

// Return the questions as JSON
echo json_encode([
    'status' => 'success',
    'count' => count($result),
    'questions' => $result
]);
?> 