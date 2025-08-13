-- Create database
CREATE DATABASE IF NOT EXISTS quiz_master;

-- Use database
USE quiz_master;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(50),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create questions table
CREATE TABLE IF NOT EXISTS questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    question TEXT NOT NULL,
    difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'medium',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Create options table
CREATE TABLE IF NOT EXISTS options (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question_id INT NOT NULL,
    option_text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

-- Create quiz_attempts table
CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    category_id INT NOT NULL,
    score INT NOT NULL,
    total_questions INT NOT NULL,
    time_taken INT, -- in seconds
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Create user_answers table
CREATE TABLE IF NOT EXISTS user_answers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quiz_attempt_id INT NOT NULL,
    question_id INT NOT NULL,
    selected_option_id INT,
    is_correct BOOLEAN DEFAULT FALSE,
    time_taken INT, -- in seconds
    FOREIGN KEY (quiz_attempt_id) REFERENCES quiz_attempts(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
    FOREIGN KEY (selected_option_id) REFERENCES options(id) ON DELETE SET NULL
);

-- Insert default categories
INSERT INTO categories (name, description, icon) VALUES
('General Knowledge', 'Test your knowledge on a variety of topics', 'fa-brain'),
('Geography', 'Test your knowledge of countries, capitals, and landmarks', 'fa-globe-americas'),
('History', 'Journey through time with historical events and figures', 'fa-landmark'),
('Science', 'Explore the wonders of biology, chemistry, and physics', 'fa-flask'),
('Sports', 'Challenge yourself with questions about various sports', 'fa-futbol'),
('Entertainment', 'Test your knowledge of movies, music, and pop culture', 'fa-film'),
('Technology', 'Questions about computers, gadgets, and tech innovations', 'fa-microchip'),
('Food', 'Test your knowledge of global cuisines and cooking', 'fa-utensils'),
('Literature', 'Questions about books, authors, and literary works', 'fa-book');

-- Insert sample questions for Geography
INSERT INTO questions (category_id, question, difficulty) VALUES
(2, 'What is the capital of France?', 'easy'),
(2, 'Which is the largest ocean on Earth?', 'easy'),
(2, 'Which desert is the largest in the world?', 'medium'),
(2, 'Which country has the most natural lakes?', 'medium'),
(2, 'Which mountain range separates Europe from Asia?', 'medium');

-- Insert options for Geography questions
INSERT INTO options (question_id, option_text, is_correct) VALUES
(1, 'Berlin', FALSE),
(1, 'Madrid', FALSE),
(1, 'Paris', TRUE),
(1, 'Rome', FALSE),
(2, 'Atlantic Ocean', FALSE),
(2, 'Indian Ocean', FALSE),
(2, 'Arctic Ocean', FALSE),
(2, 'Pacific Ocean', TRUE),
(3, 'Gobi Desert', FALSE),
(3, 'Sahara Desert', FALSE),
(3, 'Antarctic Desert', TRUE),
(3, 'Arabian Desert', FALSE),
(4, 'Canada', TRUE),
(4, 'United States', FALSE),
(4, 'Russia', FALSE),
(4, 'Finland', FALSE),
(5, 'Alps', FALSE),
(5, 'Andes', FALSE),
(5, 'Himalayas', FALSE),
(5, 'Ural Mountains', TRUE);

-- Insert sample questions for History
INSERT INTO questions (category_id, question, difficulty) VALUES
(3, 'In which year did World War II end?', 'easy'),
(3, 'Who was the first President of the United States?', 'easy'),
(3, 'The ancient city of Rome was built on how many hills?', 'medium'),
(3, 'Which empire was ruled by Genghis Khan?', 'medium'),
(3, 'In which year did the Titanic sink?', 'easy');

-- Insert options for History questions
INSERT INTO options (question_id, option_text, is_correct) VALUES
(6, '1943', FALSE),
(6, '1945', TRUE),
(6, '1947', FALSE),
(6, '1950', FALSE),
(7, 'Thomas Jefferson', FALSE),
(7, 'John Adams', FALSE),
(7, 'George Washington', TRUE),
(7, 'Abraham Lincoln', FALSE),
(8, 'Five', FALSE),
(8, 'Six', FALSE),
(8, 'Seven', TRUE),
(8, 'Eight', FALSE),
(9, 'Ottoman Empire', FALSE),
(9, 'Mongol Empire', TRUE),
(9, 'Roman Empire', FALSE),
(9, 'Byzantine Empire', FALSE),
(10, '1910', FALSE),
(10, '1912', TRUE),
(10, '1915', FALSE),
(10, '1918', FALSE);

-- Insert sample questions for Science
INSERT INTO questions (category_id, question, difficulty) VALUES
(4, 'What is the chemical symbol for gold?', 'easy'),
(4, 'What is the hardest natural substance on Earth?', 'easy'),
(4, 'Which planet has the most moons?', 'medium'),
(4, 'What is the smallest unit of matter?', 'hard'),
(4, 'What is the main component of the Sun?', 'medium');

-- Insert options for Science questions
INSERT INTO options (question_id, option_text, is_correct) VALUES
(11, 'Go', FALSE),
(11, 'Gd', FALSE),
(11, 'Au', TRUE),
(11, 'Ag', FALSE),
(12, 'Diamond', TRUE),
(12, 'Platinum', FALSE),
(12, 'Quartz', FALSE),
(12, 'Titanium', FALSE),
(13, 'Jupiter', FALSE),
(13, 'Saturn', TRUE),
(13, 'Uranus', FALSE),
(13, 'Neptune', FALSE),
(14, 'Atom', FALSE),
(14, 'Electron', FALSE),
(14, 'Quark', TRUE),
(14, 'Molecule', FALSE),
(15, 'Helium', FALSE),
(15, 'Hydrogen', TRUE),
(15, 'Oxygen', FALSE),
(15, 'Carbon', FALSE);

-- Insert sample questions for Sports
INSERT INTO questions (category_id, question, difficulty) VALUES
(5, 'In which sport would you perform a slam dunk?', 'easy'),
(5, 'How many players are there in a standard soccer team?', 'easy'),
(5, 'Which country won the FIFA World Cup in 2018?', 'medium'),
(5, 'In which sport would you use a shuttlecock?', 'easy'),
(5, 'How many Olympic rings are there?', 'easy');

-- Insert options for Sports questions
INSERT INTO options (question_id, option_text, is_correct) VALUES
(16, 'Volleyball', FALSE),
(16, 'Basketball', TRUE),
(16, 'Tennis', FALSE),
(16, 'Football', FALSE),
(17, '9', FALSE),
(17, '10', FALSE),
(17, '11', TRUE),
(17, '12', FALSE),
(18, 'Brazil', FALSE),
(18, 'Germany', FALSE),
(18, 'France', TRUE),
(18, 'Argentina', FALSE),
(19, 'Table Tennis', FALSE),
(19, 'Badminton', TRUE),
(19, 'Tennis', FALSE),
(19, 'Squash', FALSE),
(20, '4', FALSE),
(20, '5', TRUE),
(20, '6', FALSE),
(20, '7', FALSE);

-- Insert sample questions for General Knowledge
INSERT INTO questions (category_id, question, difficulty) VALUES
(1, 'What is the largest mammal in the world?', 'easy'),
(1, 'Which planet is known as the Red Planet?', 'easy'),
(1, 'Who painted the Mona Lisa?', 'easy'),
(1, 'What is the capital of Japan?', 'easy'),
(1, 'Which element has the chemical symbol O?', 'easy');

-- Insert options for General Knowledge questions
INSERT INTO options (question_id, option_text, is_correct) VALUES
(21, 'African Elephant', FALSE),
(21, 'Blue Whale', TRUE),
(21, 'Giraffe', FALSE),
(21, 'Polar Bear', FALSE),
(22, 'Venus', FALSE),
(22, 'Jupiter', FALSE),
(22, 'Mars', TRUE),
(22, 'Saturn', FALSE),
(23, 'Vincent van Gogh', FALSE),
(23, 'Pablo Picasso', FALSE),
(23, 'Leonardo da Vinci', TRUE),
(23, 'Michelangelo', FALSE),
(24, 'Beijing', FALSE),
(24, 'Seoul', FALSE),
(24, 'Tokyo', TRUE),
(24, 'Bangkok', FALSE),
(25, 'Gold', FALSE),
(25, 'Oxygen', TRUE),
(25, 'Osmium', FALSE),
(25, 'Oganesson', FALSE); 