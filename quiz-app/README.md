# Quiz Master Application

A comprehensive quiz application with multiple categories, timed questions, user authentication, and leaderboards.

## Features

- **Multiple Quiz Categories**: Geography, History, Science, Sports, Entertainment, and more
- **Timed Questions**: Each question has a countdown timer to add challenge
- **User Authentication**: Register and login to track your progress
- **Leaderboards**: Compete with other users and see top scores
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **API Integration**: Fetches questions from external APIs when available, with fallback to local database

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: PHP
- **Database**: MySQL
- **APIs**: Open Trivia DB API for fetching questions

## Installation

### Prerequisites

- Web server (Apache/Nginx)
- PHP 7.4 or higher
- MySQL 5.7 or higher

### Setup Instructions

1. **Clone the repository**

   ```
   git clone https://github.com/yourusername/quiz-master.git
   cd quiz-master
   ```

2. **Set up the database**

   - Create a MySQL database named `quiz_master`
   - Import the database schema from `database/setup.sql`

   ```
   mysql -u username -p quiz_master < database/setup.sql
   ```

3. **Configure database connection**

   - Open `php/includes/db_connect.php`
   - Update the database credentials:

   ```php
   $host = "localhost";
   $username = "your_db_username";
   $password = "your_db_password";
   $database = "quiz_master";
   ```

4. **Configure web server**

   - Point your web server to the project directory
   - Ensure PHP is properly configured

5. **Access the application**

   - Open your browser and navigate to `http://localhost/quiz-master` (or your configured URL)

## Usage

### Taking a Quiz

1. Browse to the Categories page
2. Select a quiz category
3. Answer each question within the time limit
4. View your results at the end of the quiz

### User Account

1. Register for an account to track your progress
2. Login to access your profile
3. View your quiz history and statistics

### Leaderboard

1. Check the leaderboard to see top scores
2. Filter by category or time period
3. Compete to get your name on the leaderboard

## Project Structure

```
quiz-master/
├── api/                  # API endpoints
│   ├── get_categories.php
│   ├── get_questions.php
│   └── save_result.php
├── css/                  # Stylesheets
│   └── style.css
├── database/             # Database setup files
│   └── setup.sql
├── includes/             # Shared PHP files
│   └── db_connect.php
├── js/                   # JavaScript files
│   ├── main.js
│   └── quiz.js
├── php/                  # PHP files for authentication
│   ├── login.php
│   └── signup.php
├── index.html            # Home page
├── categories.html       # Categories page
├── quiz.html             # Quiz page
├── leaderboard.html      # Leaderboard page
└── README.md             # This file
```

## Adding New Questions

To add new questions to the database:

1. Access your MySQL database
2. Insert new records into the `questions` table
3. Add corresponding options in the `options` table

Example SQL:

```sql
-- Insert a new question
INSERT INTO questions (category_id, question, difficulty) 
VALUES (2, 'What is the capital of Japan?', 'easy');

-- Get the ID of the inserted question
SET @question_id = LAST_INSERT_ID();

-- Insert options for the question
INSERT INTO options (question_id, option_text, is_correct) VALUES
(@question_id, 'Beijing', FALSE),
(@question_id, 'Seoul', FALSE),
(@question_id, 'Tokyo', TRUE),
(@question_id, 'Bangkok', FALSE);
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Open Trivia Database](https://opentdb.com/) for providing the API for quiz questions
- [Font Awesome](https://fontawesome.com/) for the icons
- [Unsplash](https://unsplash.com/) for the category images 