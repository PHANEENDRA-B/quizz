// Main JavaScript file for Quiz Master

document.addEventListener('DOMContentLoaded', function() {
    // Initialize any components that need to be set up
    initializeTestimonialSlider();
    
    // Check if user is logged in
    checkUserLoginStatus();
});

/**
 * Initialize the testimonial slider on the home page
 */
function initializeTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial');
    if (testimonials.length <= 1) return;
    
    let currentIndex = 0;
    const totalTestimonials = testimonials.length;
    
    // Show only the first testimonial initially
    testimonials.forEach((testimonial, index) => {
        if (index !== 0) {
            testimonial.style.display = 'none';
        }
    });
    
    // Change testimonial every 5 seconds
    setInterval(() => {
        testimonials[currentIndex].style.display = 'none';
        currentIndex = (currentIndex + 1) % totalTestimonials;
        testimonials[currentIndex].style.display = 'block';
        
        // Add fade-in animation
        testimonials[currentIndex].classList.add('fade-in');
        setTimeout(() => {
            testimonials[currentIndex].classList.remove('fade-in');
        }, 1000);
    }, 5000);
}

/**
 * Check if the user is logged in and update UI accordingly
 */
function checkUserLoginStatus() {
    // This would typically involve checking a session or token
    // For now, we'll just check if there's a user item in localStorage
    const user = localStorage.getItem('quizMasterUser');
    
    if (user) {
        // User is logged in
        const userData = JSON.parse(user);
        updateUIForLoggedInUser(userData);
    }
}

/**
 * Update the UI for a logged-in user
 * @param {Object} userData - The user data object
 */
function updateUIForLoggedInUser(userData) {
    const loginBtn = document.querySelector('a[href="php/login.php"]');
    const signupBtn = document.querySelector('a[href="php/signup.php"]');
    
    if (loginBtn && signupBtn) {
        // Replace login/signup with user info and logout
        const nav = loginBtn.parentElement.parentElement;
        
        // Remove login and signup buttons
        loginBtn.parentElement.remove();
        signupBtn.parentElement.remove();
        
        // Create user menu
        const userMenuItem = document.createElement('li');
        userMenuItem.innerHTML = `
            <div class="user-menu">
                <span class="user-name">Welcome, ${userData.username}</span>
                <div class="user-dropdown">
                    <a href="profile.html">My Profile</a>
                    <a href="my-quizzes.html">My Quizzes</a>
                    <a href="#" id="logout-btn">Logout</a>
                </div>
            </div>
        `;
        
        nav.appendChild(userMenuItem);
        
        // Add event listener for logout
        document.getElementById('logout-btn').addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
}

/**
 * Handle user logout
 */
function logout() {
    // Clear user data from localStorage
    localStorage.removeItem('quizMasterUser');
    
    // Redirect to home page
    window.location.href = 'index.html';
}

/**
 * Add animation when scrolling to elements
 */
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.feature-card, .category-card, .testimonial');
    
    elements.forEach(element => {
        const position = element.getBoundingClientRect();
        
        // If element is in viewport
        if (position.top < window.innerHeight && position.bottom >= 0) {
            element.classList.add('visible');
        }
    });
}); 