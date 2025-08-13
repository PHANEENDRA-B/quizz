<?php
/**
 * API Endpoint: Save Quiz Result
 * 
 * This file handles API requests to save quiz results.
 * It accepts POST requests with JSON data.
 * 
 * Request Parameters (JSON):
 * - user_id: The ID of the user who took the quiz
 * - category_id: The ID of the quiz category
 * - score: The number of correct answers
 * - total_questions: The total number of questions
 * - time_taken: The time taken to complete the quiz in seconds
 * - answers: Array of answer objects with question_id, selected_option_id, and is_correct
 */

// Set headers for JSON response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Include database connection
require_once '../php/includes/db_connect.php';

// Check if request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'status' => 'error',
        'message' => 'Only POST requests are allowed'
    ]);
    exit;
}

// Get JSON data from request body
$json_data = file_get_contents('php://input');
$data = json_decode($json_data, true);

// Validate required fields
if (!isset($data['user_id']) || !isset($data['category_id']) || 
    !isset($data['score']) || !isset($data['total_questions'])) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Missing required fields'
    ]);
    exit;
}

// Extract data
$user_id = intval($data['user_id']);
$category_id = intval($data['category_id']);
$score = intval($data['score']);
$total_questions = intval($data['total_questions']);
$time_taken = isset($data['time_taken']) ? intval($data['time_taken']) : null;
$answers = isset($data['answers']) ? $data['answers'] : [];

// Validate data
if ($user_id <= 0 || $category_id <= 0 || $score < 0 || $total_questions <= 0) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Invalid data provided'
    ]);
    exit;
}

// Start transaction
$conn->begin_transaction();

try {
    // Insert quiz attempt
    $sql = "INSERT INTO quiz_attempts (user_id, category_id, score, total_questions, time_taken) 
            VALUES (?, ?, ?, ?, ?)";
    $params = [$user_id, $category_id, $score, $total_questions, $time_taken];
    $types = "iiiii";
    
    $quiz_attempt_id = insertData($sql, $types, $params);
    
    if (!$quiz_attempt_id) {
        throw new Exception("Failed to save quiz attempt");
    }
    
    // Insert user answers if provided
    if (!empty($answers)) {
        foreach ($answers as $answer) {
            if (!isset($answer['question_id']) || !isset($answer['is_correct'])) {
                continue; // Skip invalid answers
            }
            
            $question_id = intval($answer['question_id']);
            $selected_option_id = isset($answer['selected_option_id']) ? intval($answer['selected_option_id']) : null;
            $is_correct = $answer['is_correct'] ? 1 : 0;
            $answer_time = isset($answer['time_taken']) ? intval($answer['time_taken']) : null;
            
            $sql = "INSERT INTO user_answers (quiz_attempt_id, question_id, selected_option_id, is_correct, time_taken) 
                    VALUES (?, ?, ?, ?, ?)";
            $params = [$quiz_attempt_id, $question_id, $selected_option_id, $is_correct, $answer_time];
            $types = "iiiii";
            
            $result = insertData($sql, $types, $params);
            
            if (!$result) {
                throw new Exception("Failed to save user answer");
            }
        }
    }
    
    // Commit transaction
    $conn->commit();
    
    // Return success response
    echo json_encode([
        'status' => 'success',
        'message' => 'Quiz result saved successfully',
        'quiz_attempt_id' => $quiz_attempt_id
    ]);
    
} catch (Exception $e) {
    // Rollback transaction on error
    $conn->rollback();
    
    echo json_encode([
        'status' => 'error',
        'message' => $e->getMessage()
    ]);
}

// Close database connection
$conn->close();
?> 