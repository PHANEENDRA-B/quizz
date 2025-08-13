// Quiz functionality JavaScript

// Global variables
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 30; // Default time per question in seconds
let questions = [];
let selectedCategory = '';
let quizStarted = false;

// DOM Elements
const quizContainer = document.querySelector('.quiz-container');
const categorySelect = document.getElementById('category-select');
const startQuizBtn = document.getElementById('start-quiz-btn');
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-btn');
const timerElement = document.getElementById('timer');
const progressElement = document.getElementById('progress');
const resultContainer = document.querySelector('.results-container');
const finalScoreElement = document.getElementById('final-score');
const correctAnswersElement = document.getElementById('correct-answers');
const incorrectAnswersElement = document.getElementById('incorrect-answers');
const timeSpentElement = document.getElementById('time-spent');
const playAgainBtn = document.getElementById('play-again-btn');
const homeBtn = document.getElementById('home-btn');

// Initialize the quiz
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the quiz page
    if (!quizContainer) return;
    
    // Get category from URL if present
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('category')) {
        selectedCategory = urlParams.get('category');
        
        // Auto-select the category in the dropdown if it exists
        if (categorySelect) {
            const option = Array.from(categorySelect.options).find(opt => opt.value === selectedCategory);
            if (option) {
                categorySelect.value = selectedCategory;
            }
        }
        
        // If category is specified in URL, auto-start the quiz
        if (startQuizBtn) {
            startQuiz();
        }
    }
    
    // Add event listeners
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', startQuiz);
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', handleNextButton);
    }
    
    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', restartQuiz);
    }
    
    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }
    
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            selectedCategory = this.value;
        });
    }
});

/**
 * Start the quiz
 */
function startQuiz() {
    if (quizStarted) return;
    
    // If no category is selected, use a default
    if (!selectedCategory && categorySelect) {
        selectedCategory = categorySelect.value;
    }
    
    // Hide category selection if it exists
    const categorySelection = document.querySelector('.category-selection');
    if (categorySelection) {
        categorySelection.style.display = 'none';
    }
    
    // Show quiz content
    const quizContent = document.querySelector('.quiz-content');
    if (quizContent) {
        quizContent.style.display = 'block';
    }
    
    // Fetch questions based on selected category
    fetchQuestions(selectedCategory);
    
    quizStarted = true;
}

/**
 * Fetch questions from API based on category
 * @param {string} category - The selected quiz category
 */
function fetchQuestions(category) {
    // Show loading state
    questionElement.textContent = 'Loading questions...';
    optionsContainer.innerHTML = '';
    
    // Determine which API to use based on category
    let apiUrl;
    
    switch(category) {
        case 'general':
            apiUrl = 'https://opentdb.com/api.php?amount=10&type=multiple';
            break;
        case 'science':
            apiUrl = 'https://opentdb.com/api.php?amount=10&category=17&type=multiple';
            break;
        case 'history':
            apiUrl = 'https://opentdb.com/api.php?amount=10&category=23&type=multiple';
            break;
        case 'geography':
            apiUrl = 'https://opentdb.com/api.php?amount=10&category=22&type=multiple';
            break;
        case 'sports':
            apiUrl = 'https://opentdb.com/api.php?amount=10&category=21&type=multiple';
            break;
        case 'entertainment':
            apiUrl = 'https://opentdb.com/api.php?amount=10&category=11&type=multiple';
            break;
        default:
            // If category doesn't match any API category, use general knowledge
            apiUrl = 'https://opentdb.com/api.php?amount=10&type=multiple';
    }
    
    // Fetch questions from API
    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            if (data.response_code === 0 && data.results.length > 0) {
                // Format questions from Open Trivia DB
                questions = data.results.map(q => {
                    // Combine correct and incorrect answers and shuffle them
                    const options = [...q.incorrect_answers, q.correct_answer];
                    shuffleArray(options);
                    
                    return {
                        question: decodeHTML(q.question),
                        options: options.map(option => decodeHTML(option)),
                        correctAnswer: decodeHTML(q.correct_answer),
                        category: decodeHTML(q.category)
                    };
                });
                
                // Start the quiz with the fetched questions
                displayQuestion();
            } else {
                // If API fails or returns no questions, use fallback questions
                useFallbackQuestions(category);
            }
        })
        .catch(error => {
            console.error('Error fetching questions:', error);
            useFallbackQuestions(category);
        });
}

/**
 * Use fallback questions if API fails
 * @param {string} category - The selected quiz category
 */
function useFallbackQuestions(category) {
    // Fallback questions by category
    const fallbackQuestions = {
        geography: [
            {
                question: "What is the capital of France?",
                options: ["Berlin", "Madrid", "Paris", "Rome"],
                correctAnswer: "Paris"
            },
            {
                question: "Which is the largest ocean on Earth?",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                correctAnswer: "Pacific Ocean"
            },
            {
                question: "Which desert is the largest in the world?",
                options: ["Gobi Desert", "Sahara Desert", "Antarctic Desert", "Arabian Desert"],
                correctAnswer: "Antarctic Desert"
            },
            {
                question: "Which country has the most natural lakes?",
                options: ["Canada", "United States", "Russia", "Finland"],
                correctAnswer: "Canada"
            },
            {
                question: "Which mountain range separates Europe from Asia?",
                options: ["Alps", "Andes", "Himalayas", "Ural Mountains"],
                correctAnswer: "Ural Mountains"
            }
        ],
        history: [
            {
                question: "In which year did World War II end?",
                options: ["1943", "1945", "1947", "1950"],
                correctAnswer: "1945"
            },
            {
                question: "Who was the first President of the United States?",
                options: ["Thomas Jefferson", "John Adams", "George Washington", "Abraham Lincoln"],
                correctAnswer: "George Washington"
            },
            {
                question: "The ancient city of Rome was built on how many hills?",
                options: ["Five", "Six", "Seven", "Eight"],
                correctAnswer: "Seven"
            },
            {
                question: "Which empire was ruled by Genghis Khan?",
                options: ["Ottoman Empire", "Mongol Empire", "Roman Empire", "Byzantine Empire"],
                correctAnswer: "Mongol Empire"
            },
            {
                question: "In which year did the Titanic sink?",
                options: ["1910", "1912", "1915", "1918"],
                correctAnswer: "1912"
            }
        ],
        science: [
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correctAnswer: "Au"
            },
            {
                question: "What is the hardest natural substance on Earth?",
                options: ["Diamond", "Platinum", "Quartz", "Titanium"],
                correctAnswer: "Diamond"
            },
            {
                question: "Which planet has the most moons?",
                options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                correctAnswer: "Saturn"
            },
            {
                question: "What is the smallest unit of matter?",
                options: ["Atom", "Electron", "Quark", "Molecule"],
                correctAnswer: "Quark"
            },
            {
                question: "What is the main component of the Sun?",
                options: ["Helium", "Hydrogen", "Oxygen", "Carbon"],
                correctAnswer: "Hydrogen"
            }
        ],
        sports: [
            {
                question: "In which sport would you perform a slam dunk?",
                options: ["Volleyball", "Basketball", "Tennis", "Football"],
                correctAnswer: "Basketball"
            },
            {
                question: "How many players are there in a standard soccer team?",
                options: ["9", "10", "11", "12"],
                correctAnswer: "11"
            },
            {
                question: "Which country won the FIFA World Cup in 2018?",
                options: ["Brazil", "Germany", "France", "Argentina"],
                correctAnswer: "France"
            },
            {
                question: "In which sport would you use a 'shuttlecock'?",
                options: ["Table Tennis", "Badminton", "Tennis", "Squash"],
                correctAnswer: "Badminton"
            },
            {
                question: "How many Olympic rings are there?",
                options: ["4", "5", "6", "7"],
                correctAnswer: "5"
            }
        ],
        general: [
            {
                question: "What is the largest mammal in the world?",
                options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
                correctAnswer: "Blue Whale"
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Jupiter", "Mars", "Saturn"],
                correctAnswer: "Mars"
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correctAnswer: "Leonardo da Vinci"
            },
            {
                question: "What is the capital of Japan?",
                options: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
                correctAnswer: "Tokyo"
            },
            {
                question: "Which element has the chemical symbol 'O'?",
                options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
                correctAnswer: "Oxygen"
            }
        ]
    };
    
    // Use the appropriate category or default to general
    questions = fallbackQuestions[category] || fallbackQuestions.general;
    
    // Display the first question
    displayQuestion();
}

/**
 * Display the current question and options
 */
function displayQuestion() {
    // Reset timer for each question
    resetTimer();
    
    // Get the current question
    const currentQuestion = questions[currentQuestionIndex];
    
    // Update progress
    progressElement.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    
    // Display question
    questionElement.textContent = currentQuestion.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Add options
    currentQuestion.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.classList.add('option');
        
        const letter = String.fromCharCode(65 + index); // A, B, C, D
        
        optionDiv.innerHTML = `
            <span class="option-letter">${letter}</span>
            ${option}
        `;
        
        optionDiv.addEventListener('click', () => selectOption(optionDiv, option, currentQuestion.correctAnswer));
        
        optionsContainer.appendChild(optionDiv);
    });
    
    // Hide next button initially
    nextButton.style.display = 'none';
}

/**
 * Handle option selection
 * @param {HTMLElement} selectedOption - The selected option element
 * @param {string} selectedAnswer - The text of the selected answer
 * @param {string} correctAnswer - The correct answer text
 */
function selectOption(selectedOption, selectedAnswer, correctAnswer) {
    // Stop the timer
    clearInterval(timer);
    
    // Disable all options
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.style.pointerEvents = 'none';
        
        // Check if this option contains the correct answer
        if (option.textContent.trim().endsWith(correctAnswer)) {
            option.classList.add('correct');
        }
    });
    
    // Check if the selected answer is correct
    if (selectedAnswer === correctAnswer) {
        selectedOption.classList.add('correct');
        score++;
    } else {
        selectedOption.classList.add('incorrect');
    }
    
    // Show next button
    nextButton.style.display = 'block';
}

/**
 * Handle next button click
 */
function handleNextButton() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

/**
 * Show quiz results
 */
function showResults() {
    // Hide quiz content
    document.querySelector('.quiz-content').style.display = 'none';
    
    // Show results
    resultContainer.style.display = 'block';
    
    // Calculate percentage score
    const percentage = Math.round((score / questions.length) * 100);
    
    // Update results
    finalScoreElement.textContent = `${percentage}%`;
    correctAnswersElement.textContent = score;
    incorrectAnswersElement.textContent = questions.length - score;
    
    // Save results to localStorage if user is logged in
    saveQuizResults(selectedCategory, score, questions.length);
}

/**
 * Save quiz results to localStorage
 * @param {string} category - The quiz category
 * @param {number} score - The user's score
 * @param {number} total - The total number of questions
 */
function saveQuizResults(category, score, total) {
    const user = localStorage.getItem('quizMasterUser');
    
    if (user) {
        const userData = JSON.parse(user);
        
        // Initialize quiz history if it doesn't exist
        if (!userData.quizHistory) {
            userData.quizHistory = [];
        }
        
        // Add new quiz result
        userData.quizHistory.push({
            category: category,
            score: score,
            total: total,
            percentage: Math.round((score / total) * 100),
            date: new Date().toISOString()
        });
        
        // Save updated user data
        localStorage.setItem('quizMasterUser', JSON.stringify(userData));
    }
}

/**
 * Restart the quiz
 */
function restartQuiz() {
    // Reset quiz state
    currentQuestionIndex = 0;
    score = 0;
    
    // Hide results
    resultContainer.style.display = 'none';
    
    // Show category selection
    document.querySelector('.category-selection').style.display = 'block';
    
    quizStarted = false;
}

/**
 * Set up and start the timer
 */
function resetTimer() {
    // Reset time left
    timeLeft = 30;
    
    // Update timer display
    timerElement.textContent = timeLeft;
    
    // Clear any existing timer
    clearInterval(timer);
    
    // Start new timer
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        
        // If time runs out
        if (timeLeft <= 0) {
            clearInterval(timer);
            
            // Auto-select incorrect (timeout)
            const options = document.querySelectorAll('.option');
            const currentQuestion = questions[currentQuestionIndex];
            
            options.forEach(option => {
                option.style.pointerEvents = 'none';
                
                // Highlight the correct answer
                if (option.textContent.trim().endsWith(currentQuestion.correctAnswer)) {
                    option.classList.add('correct');
                }
            });
            
            // Show next button
            nextButton.style.display = 'block';
        }
        
        // Change color when time is running low
        if (timeLeft <= 10) {
            timerElement.style.color = '#dc3545';
        } else {
            timerElement.style.color = '';
        }
    }, 1000);
}

/**
 * Shuffle array elements (Fisher-Yates algorithm)
 * @param {Array} array - The array to shuffle
 */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

/**
 * Decode HTML entities in a string
 * @param {string} html - The HTML string to decode
 * @returns {string} - The decoded string
 */
function decodeHTML(html) {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
} 