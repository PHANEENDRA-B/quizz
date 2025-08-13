<?php
/**
 * Database Connection
 * 
 * This file handles the connection to the MySQL database.
 */

// Database configuration
$host = "localhost";
$username = "root";
$password = "";
$database = "quiz_master";

// Create connection
$conn = new mysqli($host, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

/**
 * Execute a query with prepared statements
 * 
 * @param string $sql The SQL query to execute
 * @param string $types The types of parameters (i: integer, s: string, d: double, b: blob)
 * @param array $params The parameters to bind to the query
 * @return mysqli_stmt|false The prepared statement object or false on failure
 */
function executeQuery($sql, $types = "", $params = []) {
    global $conn;
    
    $stmt = $conn->prepare($sql);
    
    if ($stmt === false) {
        return false;
    }
    
    if (!empty($types) && !empty($params)) {
        $stmt->bind_param($types, ...$params);
    }
    
    $stmt->execute();
    
    return $stmt;
}

/**
 * Get a single row from the database
 * 
 * @param string $sql The SQL query to execute
 * @param string $types The types of parameters
 * @param array $params The parameters to bind to the query
 * @return array|null The result row as an associative array or null if no result
 */
function getRow($sql, $types = "", $params = []) {
    $stmt = executeQuery($sql, $types, $params);
    
    if ($stmt === false) {
        return null;
    }
    
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    
    $stmt->close();
    
    return $row;
}

/**
 * Get multiple rows from the database
 * 
 * @param string $sql The SQL query to execute
 * @param string $types The types of parameters
 * @param array $params The parameters to bind to the query
 * @return array The result rows as an array of associative arrays
 */
function getRows($sql, $types = "", $params = []) {
    $stmt = executeQuery($sql, $types, $params);
    
    if ($stmt === false) {
        return [];
    }
    
    $result = $stmt->get_result();
    $rows = [];
    
    while ($row = $result->fetch_assoc()) {
        $rows[] = $row;
    }
    
    $stmt->close();
    
    return $rows;
}

/**
 * Insert data into the database
 * 
 * @param string $sql The SQL query to execute
 * @param string $types The types of parameters
 * @param array $params The parameters to bind to the query
 * @return int|false The ID of the inserted row or false on failure
 */
function insertData($sql, $types = "", $params = []) {
    $stmt = executeQuery($sql, $types, $params);
    
    if ($stmt === false) {
        return false;
    }
    
    $insertId = $conn->insert_id;
    
    $stmt->close();
    
    return $insertId;
}

/**
 * Update data in the database
 * 
 * @param string $sql The SQL query to execute
 * @param string $types The types of parameters
 * @param array $params The parameters to bind to the query
 * @return int The number of affected rows
 */
function updateData($sql, $types = "", $params = []) {
    $stmt = executeQuery($sql, $types, $params);
    
    if ($stmt === false) {
        return 0;
    }
    
    $affectedRows = $stmt->affected_rows;
    
    $stmt->close();
    
    return $affectedRows;
}

/**
 * Delete data from the database
 * 
 * @param string $sql The SQL query to execute
 * @param string $types The types of parameters
 * @param array $params The parameters to bind to the query
 * @return int The number of affected rows
 */
function deleteData($sql, $types = "", $params = []) {
    return updateData($sql, $types, $params);
}
?> 