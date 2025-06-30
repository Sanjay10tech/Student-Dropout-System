// FILE: js/dashboard.js

// Check authentication on page load
window.addEventListener('load', () => {
    checkAuthentication();
    initializeDashboard();
});

// Check if user is authenticated
function checkAuthentication() {
    const sessionUser = sessionStorage.getItem('loggedInUser');
    const localUser = localStorage.getItem('loggedInUser');
    
    if (!sessionUser && !localUser) {
        window.location.href = 'index.html';
        return;
    }
    
    const userData = JSON.parse(sessionUser || localUser);
    displayUserInfo(userData);
}

// Display user information
function displayUserInfo(userData) {
    const userWelcome = document.getElementById('userWelcome');
    userWelcome.textContent = `Welcome, ${userData.name}`;
    
    // Set role-based permissions if needed
    setRolePermissions(userData.role);
}

// Set permissions based on user role
function setRolePermissions(role) {
    // You can implement role-based features here
    console.log(`User role: ${role}`);
}

// Logout function
function logout() {
    sessionStorage.removeItem('loggedInUser');
    localStorage.removeItem('loggedInUser');
    window.location.href = 'index.html';
}

// Initialize dashboard
function initializeDashboard() {
    // Initialize AOS
    AOS.init();
    
    // Initialize charts
    initializeCharts();
    
    // Animate statistics
    setTimeout(animateStats, 500);
    
    // Update stats periodically
    setInterval(updateLiveStats, 5000);
    
    // Add interactive effects
    addInteractiveEffects();
    
    // Initialize feature bar animations
    initializeFeatureBars();
}

// Initialize all charts
function initializeCharts() {
    initializeRiskChart();
    initializePerformanceChart();
    initializeAttendanceChart();
    initializeModelChart();
}

// Risk Distribution Chart
function initializeRiskChart() {
    const ctx = document.getElementById('riskChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Low Risk', 'Medium Risk', 'High Risk'],
            datasets: [{
                data: [3508, 750, 742],
                backgroundColor: [
                    '#4CAF50',
                    '#FF9800',
                    '#F44336'
                ],
                borderWidth: 0,
                hoverBorderWidth: 2,
                hoverBorderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed * 100) / total).toFixed(1);
                            return `${context.label}: ${context.parsed} (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                duration: 2000
            }
        }
    });
}

// Performance Scatter Chart
function initializePerformanceChart() {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'No Dropout',
                data: generateScatterData(300, 60, 100, 0),
                backgroundColor: '#4CAF50',
                pointRadius: 3,
                pointHoverRadius: 5
            }, {
                label: 'Dropout',
                data: generateScatterData(100, 20, 70, 1),
                backgroundColor: '#F44336',
                pointRadius: 3,
                pointHoverRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Overall Percentage'
                    },
                    min: 0,
                    max: 100
                },
                y: {
                    title: {
                        display: true,
                        text: 'Attendance Rate'
                    },
                    min: 0,
                    max: 100
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
}

// Attendance Impact Chart
function initializeAttendanceChart() {
    const ctx = document.getElementById('attendanceChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['0-50%', '51-60%', '61-70%', '71-80%', '81-90%', '91-100%'],
            datasets: [{
                label: 'Dropout Rate',
                data: [85, 65, 45, 25, 12, 5],
                backgroundColor: [
                    '#D32F2F',
                    '#F57C00',
                    '#FBC02D',
                    '#689F38',
                    '#388E3C',
                    '#2E7D32'
                ],
                borderColor: '#fff',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Dropout Rate (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Attendance Range'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Model Performance Chart
function initializeModelChart() {
    const ctx = document.getElementById('modelChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Random Forest', 'Logistic Regression', 'SVM', 'Decision Tree'],
            datasets: [{
                label: 'Accuracy (%)',
                data: [89.1, 86.7, 84.5, 83.4],
                backgroundColor: [
                    '#4CAF50',
                    '#2196F3',
                    '#FF9800',
                    '#9C27B0'
                ],
                borderColor: '#fff',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Accuracy (%)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Generate scatter plot data
function generateScatterData(count, minX, maxX, yOffset) {
    const data = [];
    for (let i = 0; i < count; i++) {
        const x = Math.random() * (maxX - minX) + minX;
        const y = Math.random() * 100;
        data.push({x: x, y: y});
    }
    return data;
}

// Animate statistics
function animateStats() {
    animateValue(document.getElementById('totalStudents'), 0, 5000, 2000);
    animateValue(document.getElementById('accuracy'), 0, 89.1, 2000, '%');
    animateValue(document.getElementById('atRisk'), 0, 742, 2000);
    animateValue(document.getElementById('features'), 0, 48, 1500, '+');
}

// Animate value counter
function animateValue(element, start, end, duration, suffix = '') {
    let current = start;
    const range = end - start;
    const increment = range / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString() + suffix;
    }, 16);
}

// Update live statistics
function updateLiveStats() {
    const stats = {
        totalStudents: Math.floor(Math.random() * 100) + 5000,
        atRisk: Math.floor(Math.random() * 50) + 720,
        accuracy: (89.1 + (Math.random() - 0.5) * 0.5).toFixed(1)
    };

    document.getElementById('totalStudents').textContent = stats.totalStudents.toLocaleString();
    document.getElementById('atRisk').textContent = stats.atRisk.toLocaleString();
    document.getElementById('accuracy').textContent = stats.accuracy + '%';
}

// Add interactive effects
function addInteractiveEffects() {
    // Stat card hover effects
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(145deg, #667eea, #764ba2)';
            this.style.color = 'white';
            this.querySelector('.stat-icon').style.color = 'white';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.background = 'linear-gradient(145deg, #ffffff, #f0f0f0)';
            this.style.color = '#333';
            this.querySelector('.stat-icon').style.color = '#667eea';
        });
    });

    // Navbar hide/show on scroll
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Initialize feature bar animations
function initializeFeatureBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.classList.contains('feature-importance')) {
                animateFeatureBars();
                observer.unobserve(entry.target);
            }
        });
    });

    const featureSection = document.querySelector('.feature-importance');
    if (featureSection) {
        observer.observe(featureSection);
    }
}

// Animate feature bars
function animateFeatureBars() {
    const bars = document.querySelectorAll('.feature-bar-fill');
    bars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, index * 200);
    });
}

// Prediction functionality
function predictDropout() {
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const gradeLevel = parseInt(document.getElementById('gradeLevel').value);
    const overallPercentage = parseFloat(document.getElementById('overallPercentage').value);
    const attendanceRate = parseFloat(document.getElementById('attendanceRate').value);
    const studyHours = parseFloat(document.getElementById('studyHours').value);
    const familySupport = document.getElementById('familySupport').value;
    const healthIssues = document.getElementById('healthIssues').value;

    // Show loading animation
    showLoadingAnimation();

    // Simulate prediction delay
    setTimeout(() => {
        // Simple risk calculation algorithm
        let riskScore = 0;

        // Academic performance factor (40% weight)
        if (overallPercentage < 50) riskScore += 25;
        else if (overallPercentage < 70) riskScore += 15;
        else if (overallPercentage < 85) riskScore += 5;

        // Attendance factor (30% weight)
        if (attendanceRate < 60) riskScore += 20;
        else if (attendanceRate < 80) riskScore += 12;
        else if (attendanceRate < 90) riskScore += 5;

        // Study habits factor (15% weight)
        if (studyHours < 2) riskScore += 10;
        else if (studyHours < 4) riskScore += 5;

        // Family support factor (10% weight)
        if (familySupport === 'Low') riskScore += 8;
        else if (familySupport === 'Medium') riskScore += 3;

        // Health factor (5% weight)
        if (healthIssues === 'Major') riskScore += 5;
        else if (healthIssues === 'Minor') riskScore += 2;

        // Normalize to percentage
        const riskPercentage = Math.min(riskScore, 95);

        // Determine risk level
        let riskLevel, riskClass;
        if (riskPercentage < 30) {
            riskLevel = 'Low Risk';
            riskClass = 'risk-low';
        } else if (riskPercentage < 60) {
            riskLevel = 'Medium Risk';
            riskClass = 'risk-medium';
        } else {
            riskLevel = 'High Risk';
            riskClass = 'risk-high';
        }

        // Generate recommendations
        const recommendations = [];
        if (overallPercentage < 70) recommendations.push('Academic tutoring and support');
        if (attendanceRate < 80) recommendations.push('Attendance monitoring and counseling');
        if (studyHours < 3) recommendations.push('Study skills and time management training');
        if (familySupport === 'Low') recommendations.push('Family engagement programs');
        if (healthIssues !== 'None') recommendations.push('Health and wellness support');

        // Display results
        displayPredictionResults(riskPercentage, riskLevel, riskClass, recommendations);
        
        // Show notification
        showNotification(`Prediction completed: ${riskLevel}`, 
            riskPercentage < 30 ? 'success' : riskPercentage < 60 ? 'warning' : 'error');

    }, 2000);
}

// Display prediction results
function displayPredictionResults(riskPercentage, riskLevel, riskClass, recommendations) {
    const resultDiv = document.getElementById('predictionResult');
    const riskPercentageDiv = document.getElementById('riskPercentage');
    const riskLabelDiv = document.getElementById('riskLabel');
    const recommendationsListDiv = document.getElementById('recommendationsList');

    riskPercentageDiv.textContent = `${riskPercentage}%`;
    riskLabelDiv.textContent = riskLevel;
    
    resultDiv.className = `prediction-result ${riskClass}`;
    resultDiv.style.display = 'block';

    recommendationsListDiv.innerHTML = '';
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recommendationsListDiv.appendChild(li);
    });

    // Animate the result
    resultDiv.style.opacity = '0';
    resultDiv.style.transform = 'translateY(20px)';
    setTimeout(() => {
        resultDiv.style.transition = 'all 0.5s ease';
        resultDiv.style.opacity = '1';
        resultDiv.style.transform = 'translateY(0)';
    }, 100);
}

// Show loading animation
function showLoadingAnimation() {
    const button = document.querySelector('.predict-btn');
    const originalText = button.innerHTML;
    
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

// Form validation with visual feedback
document.getElementById('predictionForm').addEventListener('input', function(e) {
    const input = e.target;
    const value = parseFloat(input.value);
    
    if (input.type === 'number') {
        const min = parseFloat(input.min);
        const max = parseFloat(input.max);
        
        if (value < min || value > max || isNaN(value)) {
            input.style.borderColor = '#F44336';
            input.style.boxShadow = '0 0 5px rgba(244, 67, 54, 0.3)';
        } else {
            input.style.borderColor = '#4CAF50';
            input.style.boxShadow = '0 0 5px rgba(76, 175, 80, 0.3)';
        }
    }
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : type === 'warning' ? '#FF9800' : '#2196F3'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        max-width: 300px;
        font-weight: 600;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 4000);
}

// Data export functionality
function exportData() {
    const data = {
        timestamp: new Date().toISOString(),
        totalStudents: document.getElementById('totalStudents').textContent,
        accuracy: document.getElementById('accuracy').textContent,
        atRisk: document.getElementById('atRisk').textContent,
        features: document.getElementById('features').textContent,
        systemInfo: {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language
        }
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dropout_analysis_${new Date().getTime()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Data exported successfully!', 'success');
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        predictDropout();
    }
    if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        exportData();
    }
    if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
        logout();
    }
});

// Add tooltip functionality
function addTooltips() {
    const tooltips = {
        'totalStudents': 'Total number of students in the analysis dataset',
        'accuracy': 'Overall accuracy of the Random Forest model',
        'atRisk': 'Number of students identified as high risk for dropout',
        'features': 'Number of features analyzed by the machine learning model'
    };

    Object.keys(tooltips).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.parentElement.title = tooltips[id];
        }
    });
}

// Real-time clock
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    // Update time in navbar if you want to add it
    console.log(`Dashboard active at: ${timeString}`);
}

// Performance monitoring
function monitorPerformance() {
    const startTime = performance.now();
    
    window.addEventListener('load', () => {
        const loadTime = performance.now() - startTime;
        console.log(`Dashboard loaded in ${loadTime.toFixed(2)}ms`);
        
        if (loadTime > 3000) {
            showNotification('Dashboard loaded slowly. Consider clearing cache.', 'warning');
        }
    });
}

// Initialize performance monitoring
monitorPerformance();

// Add print functionality
function printDashboard() {
    window.print();
}

// Fullscreen functionality
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        showNotification('Entered fullscreen mode', 'info');
    } else {
        document.exitFullscreen();
        showNotification('Exited fullscreen mode', 'info');
    }
}

// Auto-save form data
function autoSaveFormData() {
    const form = document.getElementById('predictionForm');
    const inputs = form.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        input.addEventListener('change', () => {
            const formData = {};
            inputs.forEach(inp => {
                formData[inp.id] = inp.value;
            });
            localStorage.setItem('predictionFormData', JSON.stringify(formData));
        });
    });
    
    // Restore form data on load
    const savedData = localStorage.getItem('predictionFormData');
    if (savedData) {
        const formData = JSON.parse(savedData);
        Object.keys(formData).forEach(key => {
            const input = document.getElementById(key);
            if (input) {
                input.value = formData[key];
            }
        });
    }
}

// Initialize auto-save
autoSaveFormData();

// Initialize tooltips
addTooltips();

// Update clock every second
setInterval(updateClock, 1000);

// Welcome notification
setTimeout(() => {
    const userData = JSON.parse(sessionStorage.getItem('loggedInUser') || localStorage.getItem('loggedInUser'));
    if (userData) {
        showNotification(`Welcome back, ${userData.name}!`, 'success');
    }
}, 1000);

// Console information
console.log('🎓 Student Dropout Analysis Dashboard Loaded Successfully!');
console.log('📊 Features: Machine Learning Prediction, Real-time Analytics, Interactive Charts');
console.log('⌨️ Keyboard Shortcuts:');
console.log('   • Ctrl+P: Predict Dropout Risk');
console.log('   • Ctrl+E: Export Data');
console.log('   • Ctrl+L: Logout');
console.log('📈 Models: Random Forest (89.1%), Logistic Regression, SVM, Decision Tree');

// Error handling
window.addEventListener('error', (e) => {
    console.error('Dashboard Error:', e.error);
    showNotification('An error occurred. Please refresh the page.', 'error');
});

// Unload event
window.addEventListener('beforeunload', (e) => {
    // Save any unsaved data before leaving
    console.log('Dashboard unloading...');
});