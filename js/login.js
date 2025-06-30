// FILE: js/login.js

// Initialize AOS
AOS.init({
    duration: 1000,
    once: true
});

// Demo user credentials
const users = {
    'admin': { password: 'admin123', role: 'admin', name: 'Administrator' },
    'teacher': { password: 'teacher123', role: 'teacher', name: 'Teacher' },
    'counselor': { password: 'counselor123', role: 'counselor', name: 'Counselor' }
};

// DOM elements
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const userRoleSelect = document.getElementById('userRole');
const rememberMeCheckbox = document.getElementById('rememberMe');

// Check if user is already logged in
window.addEventListener('load', () => {
    const savedUser = localStorage.getItem('loggedInUser');
    if (savedUser) {
        const userData = JSON.parse(savedUser);
        if (userData.rememberMe) {
            redirectToDashboard();
        }
    }
});

// Form submission handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleLogin();
});

// Login function
function handleLogin() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    const role = userRoleSelect.value;
    const rememberMe = rememberMeCheckbox.checked;

    // Clear previous error messages
    clearErrorMessages();

    // Validation
    if (!username || !password || !role) {
        showError('Please fill in all fields');
        return;
    }

    // Check credentials
    if (users[username] && users[username].password === password && users[username].role === role) {
        // Successful login
        showSuccess('Login successful! Redirecting...');
        
        // Save user data
        const userData = {
            username: username,
            name: users[username].name,
            role: users[username].role,
            rememberMe: rememberMe,
            loginTime: new Date().toISOString()
        };

        if (rememberMe) {
            localStorage.setItem('loggedInUser', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('loggedInUser', JSON.stringify(userData));
        }

        // Add loading animation
        const loginBtn = document.querySelector('.login-btn');
        loginBtn.classList.add('loading');
        loginBtn.textContent = 'Logging in...';

        // Redirect after delay
        setTimeout(() => {
            redirectToDashboard();
        }, 2000);

    } else {
        // Failed login
        showError('Invalid username, password, or role');
        shakeForm();
    }
}

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.toggle-password');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Show error message
function showError(message) {
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message fade-in';
    errorDiv.textContent = message;
    loginForm.insertBefore(errorDiv, loginForm.firstChild);
}

// Show success message
function showSuccess(message) {
    const existingSuccess = document.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }

    const successDiv = document.createElement('div');
    successDiv.className = 'success-message fade-in';
    successDiv.textContent = message;
    loginForm.insertBefore(successDiv, loginForm.firstChild);
}

// Clear error/success messages
function clearErrorMessages() {
    const messages = document.querySelectorAll('.error-message, .success-message');
    messages.forEach(msg => msg.remove());
}

// Shake form animation for errors
function shakeForm() {
    const container = document.querySelector('.login-form-container');
    container.classList.add('shake');
    setTimeout(() => {
        container.classList.remove('shake');
    }, 500);
}

// Redirect to dashboard
function redirectToDashboard() {
    window.location.href = 'dashboard.html';
}

// Add input validation
function addInputValidation() {
    const inputs = document.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });
    });
}

// Validate individual input
function validateInput(input) {
    const value = input.value.trim();
    
    if (input.hasAttribute('required') && !value) {
        input.style.borderColor = 'rgba(244, 67, 54, 0.5)';
        input.style.background = 'rgba(244, 67, 54, 0.1)';
    } else {
        input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        input.style.background = 'rgba(255, 255, 255, 0.07)';
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Enter key to submit
    if (e.key === 'Enter' && !e.ctrlKey && !e.altKey) {
        if (document.activeElement.tagName !== 'BUTTON') {
            handleLogin();
        }
    }
    
    // Escape key to clear form
    if (e.key === 'Escape') {
        clearForm();
    }
});

// Clear form function
function clearForm() {
    usernameInput.value = '';
    passwordInput.value = '';
    userRoleSelect.value = '';
    rememberMeCheckbox.checked = false;
    clearErrorMessages();
}

// Auto-fill demo credentials
function autoFillDemo(role) {
    if (role === 'admin') {
        usernameInput.value = 'admin';
        passwordInput.value = 'admin123';
        userRoleSelect.value = 'admin';
    } else if (role === 'teacher') {
        usernameInput.value = 'teacher';
        passwordInput.value = 'teacher123';
        userRoleSelect.value = 'teacher';
    } else if (role === 'counselor') {
        usernameInput.value = 'counselor';
        passwordInput.value = 'counselor123';
        userRoleSelect.value = 'counselor';
    }
}

// Add click listeners to demo credentials
document.addEventListener('DOMContentLoaded', () => {
    const demoCredentials = document.querySelectorAll('.demo-credentials p');
    
    demoCredentials.forEach(credential => {
        credential.style.cursor = 'pointer';
        credential.addEventListener('click', () => {
            const text = credential.textContent;
            if (text.includes('Admin:')) {
                autoFillDemo('admin');
            } else if (text.includes('Teacher:')) {
                autoFillDemo('teacher');
            } else if (text.includes('Counselor:')) {
                autoFillDemo('counselor');
            }
        });
    });
});

// Initialize input validation
addInputValidation();

// Console welcome message
console.log('🎓 Student Dropout Analysis System - Login Page');
console.log('📝 Demo Credentials Available:');
console.log('   • Admin: admin / admin123');
console.log('   • Teacher: teacher / teacher123');
console.log('   • Counselor: counselor / counselor123');
console.log('💡 Click on demo credentials to auto-fill form');

// Add form animations
function addFormAnimations() {
    const inputs = document.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'scale(1.02)';
            input.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'scale(1)';
        });
    });
}

// Initialize form animations
addFormAnimations();

// Password strength indicator (bonus feature)
function addPasswordStrengthIndicator() {
    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        const strength = calculatePasswordStrength(password);
        // You can add visual indicator here if needed
    });
}

function calculatePasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
}

// Add loading states
function addLoadingStates() {
    const loginBtn = document.querySelector('.login-btn');
    
    loginBtn.addEventListener('click', () => {
        loginBtn.style.pointerEvents = 'none';
        setTimeout(() => {
            loginBtn.style.pointerEvents = 'auto';
        }, 2000);
    });
}

// Initialize loading states
addLoadingStates();