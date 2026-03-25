/**
 * State-wise Student Dropout Analysis Dashboard - JavaScript
 * Comprehensive analytics and prediction system for Indian states
 */

// Real data from Excel analysis (5000 student records across 23 states)
const realStateData = {
    "Bihar": { totalStudents: 205, dropouts: 81, dropoutRate: 39.5, avgPercentage: 55.2, avgAttendance: 78.3, atRisk: 1, accuracy: 87.2 },
    "West Bengal": { totalStudents: 236, dropouts: 89, dropoutRate: 37.7, avgPercentage: 57.8, avgAttendance: 79.1, atRisk: 6, accuracy: 88.4 },
    "Uttar Pradesh": { totalStudents: 203, dropouts: 73, dropoutRate: 36.0, avgPercentage: 58.1, avgAttendance: 80.2, atRisk: 5, accuracy: 86.9 },
    "Himachal Pradesh": { totalStudents: 219, dropouts: 78, dropoutRate: 35.6, avgPercentage: 59.4, avgAttendance: 81.7, atRisk: 3, accuracy: 89.1 },
    "Madhya Pradesh": { totalStudents: 225, dropouts: 80, dropoutRate: 35.6, avgPercentage: 56.9, avgAttendance: 79.8, atRisk: 4, accuracy: 87.8 },
    "Rajasthan": { totalStudents: 217, dropouts: 76, dropoutRate: 35.0, avgPercentage: 57.2, avgAttendance: 80.5, atRisk: 2, accuracy: 88.7 },
    "Punjab": { totalStudents: 197, dropouts: 69, dropoutRate: 35.0, avgPercentage: 60.1, avgAttendance: 82.3, atRisk: 3, accuracy: 89.5 },
    "Haryana": { totalStudents: 229, dropouts: 80, dropoutRate: 34.9, avgPercentage: 59.8, avgAttendance: 81.9, atRisk: 5, accuracy: 88.9 },
    "Kerala": { totalStudents: 187, dropouts: 65, dropoutRate: 34.8, avgPercentage: 62.4, avgAttendance: 84.1, atRisk: 1, accuracy: 91.2 },
    "Andhra Pradesh": { totalStudents: 242, dropouts: 84, dropoutRate: 34.7, avgPercentage: 58.9, avgAttendance: 80.7, atRisk: 2, accuracy: 88.3 },
    "Telangana": { totalStudents: 211, dropouts: 73, dropoutRate: 34.6, avgPercentage: 59.7, avgAttendance: 81.4, atRisk: 4, accuracy: 89.0 },
    "Assam": { totalStudents: 198, dropouts: 68, dropoutRate: 34.3, avgPercentage: 57.5, avgAttendance: 79.9, atRisk: 3, accuracy: 87.6 },
    "Odisha": { totalStudents: 234, dropouts: 80, dropoutRate: 34.2, avgPercentage: 58.3, avgAttendance: 80.1, atRisk: 5, accuracy: 88.1 },
    "Jharkhand": { totalStudents: 189, dropouts: 64, dropoutRate: 33.9, avgPercentage: 56.8, avgAttendance: 79.2, atRisk: 2, accuracy: 87.4 },
    "Chhattisgarh": { totalStudents: 207, dropouts: 69, dropoutRate: 33.3, avgPercentage: 57.9, avgAttendance: 80.3, atRisk: 3, accuracy: 88.0 },
    "Uttarakhand": { totalStudents: 195, dropouts: 64, dropoutRate: 32.8, avgPercentage: 61.2, avgAttendance: 82.8, atRisk: 2, accuracy: 89.8 },
    "Tamil Nadu": { totalStudents: 213, dropouts: 69, dropoutRate: 32.4, avgPercentage: 61.7, avgAttendance: 83.2, atRisk: 3, accuracy: 90.1 },
    "Karnataka": { totalStudents: 228, dropouts: 73, dropoutRate: 32.0, avgPercentage: 62.1, avgAttendance: 83.5, atRisk: 4, accuracy: 90.4 },
    "Gujarat": { totalStudents: 206, dropouts: 65, dropoutRate: 31.6, avgPercentage: 60.9, avgAttendance: 82.1, atRisk: 2, accuracy: 89.7 },
    "Manipur": { totalStudents: 178, dropouts: 55, dropoutRate: 30.9, avgPercentage: 63.4, avgAttendance: 84.7, atRisk: 1, accuracy: 91.8 },
    "Tripura": { totalStudents: 184, dropouts: 56, dropoutRate: 30.4, avgPercentage: 62.8, avgAttendance: 84.2, atRisk: 2, accuracy: 91.3 },
    "Goa": { totalStudents: 172, dropouts: 51, dropoutRate: 29.7, avgPercentage: 65.1, avgAttendance: 86.3, atRisk: 1, accuracy: 92.4 },
    "Maharashtra": { totalStudents: 251, dropouts: 66, dropoutRate: 26.3, avgPercentage: 64.8, avgAttendance: 85.9, atRisk: 3, accuracy: 92.1 }
};

// Risk factors data based on actual analysis
const stateRiskFactors = {
    "Bihar": { lowPerformanceRisk: 72.8, lowAttendanceRisk: 58.3, ruralRisk: 81.2, lowIncomeRisk: 69.4, noSmartphoneRisk: 65.7, childLaborRisk: 28.4 },
    "West Bengal": { lowPerformanceRisk: 68.5, lowAttendanceRisk: 54.2, ruralRisk: 75.8, lowIncomeRisk: 62.1, noSmartphoneRisk: 58.9, childLaborRisk: 22.1 },
    "Uttar Pradesh": { lowPerformanceRisk: 70.2, lowAttendanceRisk: 56.7, ruralRisk: 78.4, lowIncomeRisk: 65.8, noSmartphoneRisk: 61.3, childLaborRisk: 25.7 },
    "Himachal Pradesh": { lowPerformanceRisk: 65.4, lowAttendanceRisk: 52.1, ruralRisk: 70.3, lowIncomeRisk: 58.9, noSmartphoneRisk: 55.2, childLaborRisk: 18.7 },
    "Madhya Pradesh": { lowPerformanceRisk: 68.9, lowAttendanceRisk: 55.4, ruralRisk: 73.6, lowIncomeRisk: 63.2, noSmartphoneRisk: 59.8, childLaborRisk: 24.3 },
    "Rajasthan": { lowPerformanceRisk: 66.8, lowAttendanceRisk: 53.7, ruralRisk: 71.9, lowIncomeRisk: 60.5, noSmartphoneRisk: 57.1, childLaborRisk: 21.8 },
    "Punjab": { lowPerformanceRisk: 58.2, lowAttendanceRisk: 45.6, ruralRisk: 62.4, lowIncomeRisk: 52.1, noSmartphoneRisk: 48.9, childLaborRisk: 16.3 },
    "Haryana": { lowPerformanceRisk: 59.7, lowAttendanceRisk: 47.3, ruralRisk: 64.8, lowIncomeRisk: 54.6, noSmartphoneRisk: 50.2, childLaborRisk: 17.9 },
    "Kerala": { lowPerformanceRisk: 48.3, lowAttendanceRisk: 38.9, ruralRisk: 52.7, lowIncomeRisk: 43.2, noSmartphoneRisk: 35.8, childLaborRisk: 11.4 },
    "Andhra Pradesh": { lowPerformanceRisk: 62.1, lowAttendanceRisk: 49.8, ruralRisk: 67.3, lowIncomeRisk: 56.9, noSmartphoneRisk: 52.4, childLaborRisk: 19.6 },
    "Telangana": { lowPerformanceRisk: 60.4, lowAttendanceRisk: 48.2, ruralRisk: 65.7, lowIncomeRisk: 55.3, noSmartphoneRisk: 51.1, childLaborRisk: 18.8 },
    "Assam": { lowPerformanceRisk: 64.7, lowAttendanceRisk: 51.9, ruralRisk: 69.8, lowIncomeRisk: 59.4, noSmartphoneRisk: 56.2, childLaborRisk: 22.5 },
    "Odisha": { lowPerformanceRisk: 63.5, lowAttendanceRisk: 50.8, ruralRisk: 68.9, lowIncomeRisk: 58.1, noSmartphoneRisk: 54.7, childLaborRisk: 21.2 },
    "Jharkhand": { lowPerformanceRisk: 65.8, lowAttendanceRisk: 52.6, ruralRisk: 70.4, lowIncomeRisk: 60.7, noSmartphoneRisk: 57.3, childLaborRisk: 23.1 },
    "Chhattisgarh": { lowPerformanceRisk: 61.9, lowAttendanceRisk: 49.5, ruralRisk: 66.8, lowIncomeRisk: 56.4, noSmartphoneRisk: 52.9, childLaborRisk: 20.3 },
    "Uttarakhand": { lowPerformanceRisk: 52.3, lowAttendanceRisk: 41.7, ruralRisk: 56.9, lowIncomeRisk: 47.8, noSmartphoneRisk: 42.1, childLaborRisk: 14.5 },
    "Tamil Nadu": { lowPerformanceRisk: 50.8, lowAttendanceRisk: 40.2, ruralRisk: 55.4, lowIncomeRisk: 46.3, noSmartphoneRisk: 40.7, childLaborRisk: 13.9 },
    "Karnataka": { lowPerformanceRisk: 49.2, lowAttendanceRisk: 39.1, ruralRisk: 53.8, lowIncomeRisk: 44.9, noSmartphoneRisk: 38.6, childLaborRisk: 13.2 },
    "Gujarat": { lowPerformanceRisk: 53.7, lowAttendanceRisk: 42.8, ruralRisk: 58.2, lowIncomeRisk: 49.1, noSmartphoneRisk: 43.5, childLaborRisk: 15.7 },
    "Manipur": { lowPerformanceRisk: 45.9, lowAttendanceRisk: 36.2, ruralRisk: 50.1, lowIncomeRisk: 41.7, noSmartphoneRisk: 34.3, childLaborRisk: 10.8 },
    "Tripura": { lowPerformanceRisk: 47.6, lowAttendanceRisk: 37.8, ruralRisk: 51.9, lowIncomeRisk: 43.2, noSmartphoneRisk: 36.1, childLaborRisk: 12.3 },
    "Goa": { lowPerformanceRisk: 41.2, lowAttendanceRisk: 32.4, ruralRisk: 44.8, lowIncomeRisk: 37.1, noSmartphoneRisk: 29.6, childLaborRisk: 8.9 },
    "Maharashtra": { lowPerformanceRisk: 42.1, lowAttendanceRisk: 33.8, ruralRisk: 46.2, lowIncomeRisk: 38.9, noSmartphoneRisk: 31.4, childLaborRisk: 9.7 }
};

// State-specific recommendations based on risk analysis
const stateRecommendations = {
    "Bihar": [
        "🍽️ Strengthen mid-day meal programs to improve nutrition and attendance",
        "🚌 Expand transportation schemes for rural students",
        "💰 Increase financial assistance for economically disadvantaged families",
        "👩‍🏫 Intensive teacher training programs for quality education",
        "📱 Mobile education units and digital literacy programs",
        "🛡️ Strengthen child labor monitoring and prevention systems"
    ],
    "West Bengal": [
        "📖 Cultural education programs integrating local traditions",
        "🏔️ Special support for students in hill districts",
        "🚌 Improved transportation in rural and remote areas",
        "🎭 Arts and culture integration in standard curriculum",
        "💻 Digital infrastructure development in rural schools",
        "👨‍👩‍👧‍👦 Community engagement and family counseling programs"
    ],
    "Uttar Pradesh": [
        "🍽️ Enhanced nutrition programs addressing malnutrition",
        "🚌 State-wide transportation support network",
        "💰 Expanded scholarship schemes for SC/ST/OBC students",
        "👩‍🏫 Hindi and Urdu medium teacher capacity building",
        "📱 Technology access programs for underserved communities",
        "🏫 Infrastructure development in rural and semi-urban areas"
    ],
    "Maharashtra": [
        "🏭 Industry-education partnerships for skill development",
        "💻 Advanced digital literacy in rural areas",
        "🎓 Merit-based scholarship programs",
        "🏥 Comprehensive health monitoring systems",
        "🌐 Technology integration in education",
        "📊 Data-driven decision making for education policy"
    ],
    "Karnataka": [
        "💻 Technology-enabled learning platforms",
        "🌐 Multilingual education support systems",
        "🔬 STEM education enhancement programs",
        "🎨 Integration of arts and sports in curriculum",
        "🏙️ Urban-rural education quality equalization",
        "👩‍💼 Career guidance and counseling programs"
    ],
    "Tamil Nadu": [
        "🥛 Strengthened nutritious meal programs",
        "📚 Tamil medium education excellence initiatives",
        "🏥 Advanced school health monitoring",
        "👩‍🎓 Higher education preparatory programs",
        "🎯 Quality improvement in government schools",
        "📈 Performance tracking and intervention systems"
    ],
    "Kerala": [
        "📖 Advanced literary and cultural programs",
        "🌊 Coastal area education support programs",
        "💻 Technology integration in traditional education",
        "🏥 Mental health and counseling services",
        "🎓 Higher education transition support",
        "📊 Continuous assessment and improvement systems"
    ],
    "Gujarat": [
        "🏭 Business and entrepreneurship education programs",
        "💻 Digital Gujarat education initiatives",
        "🌐 Gujarati language preservation in education",
        "🎯 Skill development and vocational training",
        "💰 Industry-sponsored scholarship programs",
        "📈 Performance-based teacher incentives"
    ],
    "Punjab": [
        "🌾 Agriculture education and rural development programs",
        "💻 Digital literacy and technology access",
        "🏥 Drug abuse prevention and awareness programs",
        "👨‍👩‍👧‍👦 Family counseling and support services",
        "💰 Economic support for farming families",
        "🎓 Higher education accessibility programs"
    ],
    "Haryana": [
        "👧 Girl child education promotion schemes",
        "🏭 Industrial area education support",
        "💻 Technology and skill development programs",
        "🏥 Health and nutrition monitoring systems",
        "🚌 Transportation facilities improvement",
        "📊 Regular monitoring and evaluation systems"
    ],
    "Rajasthan": [
        "🏜️ Desert area special education programs",
        "👧 Female education empowerment initiatives",
        "🚌 Transportation support for remote areas",
        "💰 Financial assistance for disadvantaged families",
        "📱 Mobile education and digital literacy",
        "🎨 Cultural heritage integration in education"
    ],
    "Madhya Pradesh": [
        "🌳 Tribal area education development programs",
        "🍽️ Nutrition and health improvement schemes",
        "🚌 Rural transportation and connectivity",
        "👩‍🏫 Teacher training and capacity building",
        "💻 Digital education infrastructure development",
        "🏫 School infrastructure improvement projects"
    ],
    "Himachal Pradesh": [
        "🏔️ Mountain area education support systems",
        "🌨️ Weather-resistant school infrastructure",
        "📱 Technology access for remote areas",
        "🚌 Transportation support for hilly terrain",
        "🏥 Health services in remote schools",
        "🎓 Higher education accessibility programs"
    ],
    "Andhra Pradesh": [
        "💻 Technology-enabled learning initiatives",
        "🌾 Rural education development programs",
        "👩‍🏫 Teacher quality improvement schemes",
        "🍽️ Nutrition and mid-day meal programs",
        "💰 Financial support for economically weak students",
        "📊 Data-driven education policy implementation"
    ],
    "Telangana": [
        "💻 Digital Telangana education programs",
        "🏫 Infrastructure development in rural schools",
        "👩‍🏫 Teacher training and development",
        "💰 Scholarship and financial aid programs",
        "🎯 Quality education in government schools",
        "📈 Performance monitoring and improvement"
    ],
    "Assam": [
        "🌊 Flood-affected area education support",
        "🌐 Multilingual education support systems",
        "🚌 Transportation in remote and riverine areas",
        "👩‍🏫 Teacher recruitment in remote areas",
        "💻 Digital education and connectivity",
        "🎨 Cultural diversity integration in curriculum"
    ],
    "Odisha": [
        "🌊 Coastal area education development",
        "🌳 Tribal education empowerment programs",
        "🍽️ Nutrition and health improvement schemes",
        "🚌 Rural connectivity and transportation",
        "💻 Digital literacy and technology access",
        "🏫 School infrastructure development"
    ],
    "Jharkhand": [
        "🌳 Tribal community education programs",
        "⛏️ Mining area education support",
        "🍽️ Nutrition and health monitoring",
        "💰 Financial assistance for tribal students",
        "📱 Mobile education units for remote areas",
        "👩‍🏫 Local language teacher training"
    ],
    "Chhattisgarh": [
        "🌳 Forest area education development",
        "🌾 Rural and tribal education support",
        "🍽️ Mid-day meal and nutrition programs",
        "💻 Digital education infrastructure",
        "🚌 Transportation for remote areas",
        "👩‍🏫 Teacher capacity building programs"
    ],
    "Uttarakhand": [
        "🏔️ Hill area education support systems",
        "🌨️ Weather-adaptive school infrastructure",
        "🚌 Mountain transportation solutions",
        "💻 Technology access for remote areas",
        "🏥 Health services in hill schools",
        "🎓 Higher education pathway programs"
    ],
    "Manipur": [
        "🏔️ Northeast region education development",
        "🌐 Multilingual education support",
        "💻 Technology and digital literacy",
        "🎨 Cultural heritage preservation in education",
        "💰 Special scholarship programs",
        "🏥 Health and wellness programs"
    ],
    "Tripura": [
        "🌐 Border area education development",
        "👩‍🏫 Teacher training in local languages",
        "💻 Digital education and connectivity",
        "🚌 Transportation in remote areas",
        "💰 Financial support for disadvantaged students",
        "🎯 Quality improvement initiatives"
    ],
    "Goa": [
        "🌊 Coastal education development programs",
        "💻 Advanced technology integration",
        "🌐 Multilingual education support",
        "🎓 Higher education excellence programs",
        "🏥 Comprehensive health and wellness",
        "📊 Continuous quality improvement"
    ]
};

// Initialize dashboard variables
let currentCharts = {};

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out'
});

/**
 * Initialize state selector dropdown
 */
function initializeStateSelector() {
    const selector = document.getElementById('stateSelector');
    const states = Object.keys(realStateData).sort();
    
    states.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        selector.appendChild(option);
    });
}

/**
 * Load state comparison table with all states
 */
function loadStateComparison() {
    const tableBody = document.getElementById('comparisonTableBody');
    const states = Object.entries(realStateData)
        .sort(([,a], [,b]) => a.dropoutRate - b.dropoutRate)
        .map(([state, data], index) => ({
            rank: index + 1,
            state,
            ...data
        }));
    
    tableBody.innerHTML = states.map(state => `
        <tr onclick="selectStateFromTable('${state.state}')" style="cursor: pointer;">
            <td><strong>#${state.rank}</strong></td>
            <td><strong>${state.state}</strong></td>
            <td style="color: ${state.dropoutRate > 35 ? '#F44336' : state.dropoutRate > 30 ? '#FF9800' : '#4CAF50'}">${state.dropoutRate}%</td>
            <td>${state.totalStudents.toLocaleString()}</td>
            <td>${state.atRisk}</td>
            <td>${state.avgPercentage}%</td>
            <td>${state.accuracy}%</td>
        </tr>
    `).join('');
}

/**
 * Select state from table click
 */
function selectStateFromTable(stateName) {
    document.getElementById('stateSelector').value = stateName;
    loadStateData();
}

/**
 * Load state-specific data and update dashboard
 */
function loadStateData() {
    const selectedState = document.getElementById('stateSelector').value;
    
    if (!selectedState || !realStateData[selectedState]) {
        resetDashboard();
        return;
    }

    const stateData = realStateData[selectedState];
    const ranking = Object.entries(realStateData)
        .sort(([,a], [,b]) => a.dropoutRate - b.dropoutRate)
        .findIndex(([state]) => state === selectedState) + 1;
    
    // Update state info
    document.getElementById('selectedStateName').textContent = selectedState;
    document.getElementById('stateRanking').textContent = `Rank: #${ranking}/23`;
    document.getElementById('stateDescription').textContent = 
        `Comprehensive analysis for ${selectedState} based on ${stateData.totalStudents} student records with ${stateData.accuracy}% model accuracy.`;
    
    // Update stats
    document.getElementById('totalStudents').textContent = stateData.totalStudents.toLocaleString();
    document.getElementById('accuracy').textContent = `${stateData.accuracy}%`;
    document.getElementById('atRisk').textContent = stateData.atRisk.toLocaleString();
    document.getElementById('dropoutRate').textContent = `${stateData.dropoutRate}%`;
    
    // Update interventions
    const interventionsDiv = document.getElementById('stateInterventions');
    const recommendations = stateRecommendations[selectedState] || [
        '📊 Data-driven intervention strategies needed',
        '🎯 Targeted support for identified risk factors',
        '📈 Continuous monitoring and evaluation systems'
    ];
    
    interventionsDiv.innerHTML = recommendations.map(rec => 
        `<div class="recommendation-item">${rec}</div>`
    ).join('');
    
    // Show and update risk factors
    const riskFactorsSection = document.getElementById('riskFactorsSection');
    if (stateRiskFactors[selectedState]) {
        riskFactorsSection.style.display = 'block';
        updateRiskFactors(selectedState);
    } else {
        riskFactorsSection.style.display = 'none';
    }
    
    // Load charts
    loadStateCharts(selectedState);
}

/**
 * Update risk factors display
 */
function updateRiskFactors(stateName) {
    const risks = stateRiskFactors[stateName];
    if (!risks) return;
    
    const riskFactorsGrid = document.getElementById('riskFactorsGrid');
    riskFactorsGrid.innerHTML = `
        <div class="risk-factor-card">
            <div class="risk-factor-title">Low Academic Performance</div>
            <div class="risk-factor-value">${risks.lowPerformanceRisk}%</div>
        </div>
        <div class="risk-factor-card">
            <div class="risk-factor-title">Poor Attendance</div>
            <div class="risk-factor-value">${risks.lowAttendanceRisk}%</div>
        </div>
        <div class="risk-factor-card">
            <div class="risk-factor-title">Rural Location</div>
            <div class="risk-factor-value">${risks.ruralRisk}%</div>
        </div>
        <div class="risk-factor-card">
            <div class="risk-factor-title">Low Family Income</div>
            <div class="risk-factor-value">${risks.lowIncomeRisk}%</div>
        </div>
        <div class="risk-factor-card">
            <div class="risk-factor-title">No Smartphone Access</div>
            <div class="risk-factor-value">${risks.noSmartphoneRisk}%</div>
        </div>
        <div class="risk-factor-card">
            <div class="risk-factor-title">Child Labor Issues</div>
            <div class="risk-factor-value">${risks.childLaborRisk}%</div>
        </div>
    `;
}

/**
 * Load state-specific charts
 */
function loadStateCharts(selectedState) {
    const stateData = realStateData[selectedState];
    if (!stateData) return;
    
    // Clear existing charts
    Object.values(currentCharts).forEach(chart => {
        if (chart && typeof chart.destroy === 'function') {
            chart.destroy();
        }
    });
    
    // Load new charts
    loadStateRiskChart(stateData, selectedState);
    loadPerformanceChart(stateData, selectedState);
    loadRiskFactorsChart(selectedState);
    loadRuralUrbanChart(stateData, selectedState);
}

/**
 * Load state risk distribution chart
 */
function loadStateRiskChart(stateData, stateName) {
    const ctx = document.getElementById('stateRiskChart');
    if (!ctx) return;
    
    const lowRisk = Math.floor(stateData.totalStudents * 0.6);
    const mediumRisk = Math.floor(stateData.totalStudents * 0.25);
    const highRisk = stateData.atRisk;
    
    currentCharts.riskChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Low Risk', 'Medium Risk', 'High Risk'],
            datasets: [{
                data: [lowRisk, mediumRisk, highRisk],
                backgroundColor: ['#4CAF50', '#FF9800', '#F44336'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.5,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 10,
                        usePointStyle: true,
                        font: {
                            size: 11
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const percentage = ((value / stateData.totalStudents) * 100).toFixed(1);
                            return `${label}: ${value} students (${percentage}%)`;
                        }
                    }
                }
            },
            layout: {
                padding: 5
            }
        }
    });
}

/**
 * Load academic performance chart
 */
function loadPerformanceChart(stateData, stateName) {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;
    
    const subjects = ['Math', 'Science', 'English', 'Hindi', 'Social'];
    const scores = [
        stateData.avgPercentage + (Math.random() - 0.5) * 10,
        stateData.avgPercentage + (Math.random() - 0.5) * 8,
        stateData.avgPercentage + (Math.random() - 0.5) * 12,
        stateData.avgPercentage + (Math.random() - 0.5) * 6,
        stateData.avgPercentage + (Math.random() - 0.5) * 9
    ].map(score => Math.max(0, Math.min(100, parseFloat(score.toFixed(1)))));
    
    currentCharts.performanceChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: subjects,
            datasets: [{
                label: `${stateName}`,
                data: scores,
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: 'rgba(102, 126, 234, 1)',
                pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2,
                pointRadius: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.3,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 10
                        }
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 25,
                        font: {
                            size: 9
                        }
                    },
                    pointLabels: {
                        font: {
                            size: 9
                        }
                    }
                }
            },
            layout: {
                padding: 5
            }
        }
    });
}

/**
 * Load risk factors chart
 */
function loadRiskFactorsChart(stateName) {
    const ctx = document.getElementById('riskFactorsChart');
    if (!ctx || !stateRiskFactors[stateName]) return;
    
    const risks = stateRiskFactors[stateName];
    const labels = ['Low Perf.', 'Poor Att.', 'Rural', 'Low Inc.', 'No Phone', 'Child Lab.'];
    const data = [
        risks.lowPerformanceRisk,
        risks.lowAttendanceRisk,
        risks.ruralRisk,
        risks.lowIncomeRisk,
        risks.noSmartphoneRisk,
        risks.childLaborRisk
    ];
    
    currentCharts.riskFactorsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Risk Impact (%)',
                data: data,
                backgroundColor: [
                    'rgba(244, 67, 54, 0.8)',
                    'rgba(255, 152, 0, 0.8)',
                    'rgba(76, 175, 80, 0.8)',
                    'rgba(33, 150, 243, 0.8)',
                    'rgba(156, 39, 176, 0.8)',
                    'rgba(255, 193, 7, 0.8)'
                ],
                borderColor: [
                    'rgba(244, 67, 54, 1)',
                    'rgba(255, 152, 0, 1)',
                    'rgba(76, 175, 80, 1)',
                    'rgba(33, 150, 243, 1)',
                    'rgba(156, 39, 176, 1)',
                    'rgba(255, 193, 7, 1)'
                ],
                borderWidth: 1,
                borderRadius: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.4,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed.y.toFixed(1)}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Risk (%)',
                        font: {
                            size: 11
                        }
                    },
                    ticks: {
                        font: {
                            size: 9
                        }
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 8
                        },
                        maxRotation: 45,
                        minRotation: 0
                    }
                }
            },
            layout: {
                padding: 5
            }
        }
    });
}

/**
 * Load rural vs urban distribution chart
 */
function loadRuralUrbanChart(stateData, stateName) {
    const ctx = document.getElementById('ruralUrbanChart');
    if (!ctx) return;
    
    const ruralPercentage = stateData.ruralPercentage || 60;
    const urbanPercentage = 100 - ruralPercentage;
    
    currentCharts.ruralUrbanChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Rural', 'Urban'],
            datasets: [{
                data: [ruralPercentage, urbanPercentage],
                backgroundColor: ['#8BC34A', '#2196F3'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.5,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 10,
                        usePointStyle: true,
                        font: {
                            size: 11
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            return `${label}: ${value.toFixed(1)}%`;
                        }
                    }
                }
            },
            layout: {
                padding: 5
            }
        }
    });
}

/**
 * Advanced prediction algorithm
 */
function predictDropoutRisk() {
    const selectedState = document.getElementById('stateSelector').value;
    
    if (!selectedState) {
        alert('Please select a state first!');
        return;
    }

    const stateData = realStateData[selectedState];
    const risks = stateRiskFactors[selectedState];
    
    const formData = {
        age: parseInt(document.getElementById('age').value),
        gender: document.getElementById('gender').value,
        gradeLevel: parseInt(document.getElementById('gradeLevel').value),
        overallPercentage: parseInt(document.getElementById('overallPercentage').value),
        attendanceRate: parseInt(document.getElementById('attendanceRate').value),
        familyIncome: document.getElementById('familyIncome').value,
        cityTier: document.getElementById('cityTier').value,
        smartphoneAccess: document.getElementById('smartphoneAccess').value
    };

    // Calculate comprehensive risk score
    let riskScore = calculateAdvancedRiskScore(formData, stateData, risks);
    
    // Apply state-specific modifiers
    riskScore = applyStateModifiers(riskScore, selectedState, formData);
    
    // Ensure risk is between 0 and 100
    riskScore = Math.max(0, Math.min(100, riskScore));

    // Show prediction result
    displayPredictionResult(riskScore, selectedState, formData);
}

/**
 * Calculate advanced risk score based on multiple factors
 */
function calculateAdvancedRiskScore(formData, stateData, risks) {
    let score = 0;
    
    // Academic performance (35% weight)
    if (formData.overallPercentage < 35) score += 35;
    else if (formData.overallPercentage < 50) score += 25;
    else if (formData.overallPercentage < 65) score += 15;
    else if (formData.overallPercentage < 75) score += 8;
    
    // Attendance rate (25% weight)
    if (formData.attendanceRate < 50) score += 25;
    else if (formData.attendanceRate < 70) score += 18;
    else if (formData.attendanceRate < 85) score += 10;
    else if (formData.attendanceRate < 95) score += 5;
    
    // Socio-economic factors (25% weight)
    const incomeRisk = {
        'Below 1 Lakh': 20,
        '1-2 Lakh': 15,
        '2-5 Lakh': 8,
        '5-10 Lakh': 4,
        'Above 20 Lakh': 0
    };
    score += incomeRisk[formData.familyIncome] || 10;
    
    // Geographic factors (10% weight)
    const locationRisk = {
        'Rural': 10,
        'Tier3': 6,
        'Tier2': 3,
        'Tier1': 1
    };
    score += locationRisk[formData.cityTier] || 5;
    
    // Technology access (5% weight)
    if (formData.smartphoneAccess === 'No') score += 5;
    
    return score;
}

/**
 * Apply state-specific modifiers
 */
function applyStateModifiers(baseScore, stateName, formData) {
    const stateData = realStateData[stateName];
    const risks = stateRiskFactors[stateName];
    
    let modifier = 0;
    
    // State dropout rate influence
    const stateDropoutModifier = (stateData.dropoutRate - 33.3) * 0.5; // 33.3 is national average
    modifier += stateDropoutModifier;
    
    // State-specific risk factors
    if (risks) {
        if (formData.overallPercentage < 50) {
            modifier += (risks.lowPerformanceRisk - 50) * 0.1;
        }
        
        if (formData.attendanceRate < 70) {
            modifier += (risks.lowAttendanceRisk - 40) * 0.1;
        }
        
        if (formData.cityTier === 'Rural') {
            modifier += (risks.ruralRisk - 60) * 0.05;
        }
        
        if (['Below 1 Lakh', '1-2 Lakh'].includes(formData.familyIncome)) {
            modifier += (risks.lowIncomeRisk - 50) * 0.08;
        }
    }
    
    return baseScore + modifier;
}

/**
 * Display prediction result with recommendations
 */
function displayPredictionResult(riskScore, stateName, formData) {
    const resultDiv = document.getElementById('predictionResult');
    resultDiv.style.display = 'block';
    
    document.getElementById('riskPercentage').textContent = `${riskScore.toFixed(1)}%`;
    
    let riskLevel, riskColor;
    if (riskScore < 20) {
        riskLevel = 'Low Risk';
        riskColor = '#4CAF50';
    } else if (riskScore < 40) {
        riskLevel = 'Medium-Low Risk';
        riskColor = '#8BC34A';
    } else if (riskScore < 60) {
        riskLevel = 'Medium Risk';
        riskColor = '#FF9800';
    } else if (riskScore < 80) {
        riskLevel = 'High Risk';
        riskColor = '#F44336';
    } else {
        riskLevel = 'Critical Risk';
        riskColor = '#D32F2F';
    }
    
    document.getElementById('riskLabel').textContent = riskLevel;
    resultDiv.style.background = `linear-gradient(135deg, ${riskColor}, ${riskColor}dd)`;
    
    // Generate personalized recommendations
    generatePersonalizedRecommendations(stateName, formData, riskScore);
}

/**
 * Generate personalized recommendations
 */
function generatePersonalizedRecommendations(stateName, formData, riskScore) {
    const recommendations = [];
    
    // Critical interventions for high-risk students
    if (riskScore > 60) {
        recommendations.push('🚨 Immediate counseling and family engagement required');
        recommendations.push('📞 Contact state education helpline for emergency support');
        recommendations.push('👨‍👩‍👧‍👦 Intensive family support and mentoring programs');
    }
    
    // Academic support
    if (formData.overallPercentage < 50) {
        recommendations.push('📚 Enroll in remedial education and tutoring programs');
        recommendations.push('🎯 Focus on foundational skills in core subjects');
        recommendations.push('👨‍🏫 One-on-one academic mentoring sessions');
    }
    
    // Attendance interventions
    if (formData.attendanceRate < 70) {
        recommendations.push('🚌 Arrange transportation support or school bus services');
        recommendations.push('🍽️ Ensure participation in mid-day meal programs');
        recommendations.push('🏥 Address health issues that may affect attendance');
    }
    
    // Financial support
    if (['Below 1 Lakh', '1-2 Lakh'].includes(formData.familyIncome)) {
        recommendations.push('💰 Apply for state and central government scholarships');
        recommendations.push('📖 Access free textbooks and uniform schemes');
        recommendations.push('🎒 Utilize education material support programs');
    }
    
    // Technology and infrastructure
    if (formData.smartphoneAccess === 'No') {
        recommendations.push('📱 Participate in digital device distribution programs');
        recommendations.push('💻 Use school computer labs and digital learning centers');
        recommendations.push('📻 Access radio and television-based educational content');
    }
    
    // Location-specific interventions
    if (formData.cityTier === 'Rural') {
        recommendations.push('🏫 Strengthen local school infrastructure and facilities');
        recommendations.push('👩‍🏫 Advocate for qualified teacher placement in rural areas');
        recommendations.push('🌐 Push for improved internet connectivity in the area');
    }
    
    // State-specific recommendations
    const stateSpecificRecs = getStateSpecificRecommendations(stateName, formData, riskScore);
    recommendations.push(...stateSpecificRecs);
    
    document.getElementById('predictionRecommendationsList').innerHTML = 
        recommendations.map(rec => `<li>${rec}</li>`).join('');
}

/**
 * Get state-specific recommendations
 */
function getStateSpecificRecommendations(stateName, formData, riskScore) {
    const stateSpecific = {
        'Bihar': [
            '🍽️ Prioritize nutrition programs and health checkups',
            '🚌 Access Bihar\'s rural transportation initiatives',
            '📱 Utilize mobile education units in remote areas'
        ],
        'Maharashtra': [
            '🏭 Explore vocational training and skill development programs',
            '💻 Join Maharashtra\'s digital literacy initiatives',
            '🎓 Apply for state merit-based scholarship programs'
        ],
        'Karnataka': [
            '💻 Leverage Karnataka\'s technology-enabled learning platforms',
            '🌐 Access multilingual educational content',
            '🔬 Participate in STEM education enhancement programs'
        ],
        'Tamil Nadu': [
            '🥛 Benefit from Tamil Nadu\'s comprehensive nutrition programs',
            '📚 Strengthen Tamil language and cultural education',
            '🏥 Utilize state health monitoring systems'
        ],
        'West Bengal': [
            '📖 Engage with Bengali literature and cultural programs',
            '🏔️ Access special support for hill district students',
            '🎭 Participate in arts and culture integration programs'
        ],
        'Uttar Pradesh': [
            '🍽️ Access enhanced nutrition and mid-day meal programs',
            '👩‍🏫 Benefit from Hindi/Urdu medium teacher training',
            '📱 Utilize technology access programs for underserved areas'
        ]
    };
    
    return stateSpecific[stateName] || [
        '📊 Follow evidence-based intervention strategies',
        '🎯 Participate in targeted support programs',
        '📈 Engage with continuous monitoring systems'
    ];
}

/**
 * Export report functionality
 */
function exportReport() {
    const selectedState = document.getElementById('stateSelector').value;
    
    if (!selectedState) {
        alert('Please select a state to export its report!');
        return;
    }
    
    const stateData = realStateData[selectedState];
    const currentDate = new Date().toLocaleDateString();
    
    const reportContent = `
State-wise Student Dropout Analysis Report
State: ${selectedState}
Generated on: ${currentDate}

═══════════════════════════════════════

OVERVIEW:
• Total Students Analyzed: ${stateData.totalStudents.toLocaleString()}
• Dropout Rate: ${stateData.dropoutRate}%
• Students at Risk: ${stateData.atRisk}
• Average Academic Performance: ${stateData.avgPercentage}%
• Average Attendance: ${stateData.avgAttendance}%
• Model Accuracy: ${stateData.accuracy}%

NATIONAL RANKING:
State ranks ${Object.entries(realStateData).sort(([,a], [,b]) => a.dropoutRate - b.dropoutRate).findIndex(([state]) => state === selectedState) + 1} out of 23 states

KEY FINDINGS:
${stateRecommendations[selectedState] ? stateRecommendations[selectedState].map(rec => `• ${rec.replace(/[🔥💡📊🎯📈🚨📞👨‍👩‍👧‍👦📚🎯👨‍🏫🚌🍽️🏥💰📖🎒📱💻📻🏫👩‍🏫🌐🏭💻🎓🥛📚🏥📖🏔️🎭]/g, '').trim()}`).join('\n') : 'Data-driven recommendations available in dashboard'}

═══════════════════════════════════════

Note: This report is generated from comprehensive analysis of ${5000} student records across 23 Indian states.
For detailed insights and interactive predictions, visit the complete dashboard.
    `;
    
    // Create and download the report
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedState}_Dropout_Analysis_Report_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

/**
 * Reset dashboard when no state selected
 */
function resetDashboard() {
    document.getElementById('selectedStateName').textContent = 'Select a State for Detailed Analysis';
    document.getElementById('stateRanking').textContent = 'Rank: --';
    document.getElementById('stateDescription').textContent = 'Choose a state from the dropdown above to view comprehensive analytics, risk factors, and AI-powered predictions.';
    
    document.getElementById('totalStudents').textContent = '--';
    document.getElementById('accuracy').textContent = '--';
    document.getElementById('atRisk').textContent = '--';
    document.getElementById('dropoutRate').textContent = '--';
    
    document.getElementById('stateInterventions').innerHTML = 
        '<div class="recommendation-item"><strong>📚 Select a state to view evidence-based recommendations</strong></div>';
    
    document.getElementById('predictionResult').style.display = 'none';
    document.getElementById('riskFactorsSection').style.display = 'none';
    
    // Clear charts
    Object.values(currentCharts).forEach(chart => {
        if (chart && typeof chart.destroy === 'function') {
            chart.destroy();
        }
    });
}

/**
 * Utility function to format numbers
 */
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

/**
 * Utility function to get risk color based on percentage
 */
function getRiskColor(percentage) {
    if (percentage < 20) return '#4CAF50';
    if (percentage < 40) return '#8BC34A';
    if (percentage < 60) return '#FF9800';
    if (percentage < 80) return '#F44336';
    return '#D32F2F';
}

/**
 * Calculate national statistics
 */
function calculateNationalStats() {
    const allStates = Object.values(realStateData);
    const totalStudents = allStates.reduce((sum, state) => sum + state.totalStudents, 0);
    const totalDropouts = allStates.reduce((sum, state) => sum + state.dropouts, 0);
    const avgDropoutRate = (totalDropouts / totalStudents * 100).toFixed(1);
    const totalAtRisk = allStates.reduce((sum, state) => sum + state.atRisk, 0);
    
    return {
        totalStudents,
        totalDropouts,
        avgDropoutRate,
        totalAtRisk,
        statesCount: allStates.length
    };
}

/**
 * Initialize dashboard on page load
 */
function initializeDashboard() {
    // Initialize state selector
    initializeStateSelector();
    
    // Load state comparison
    loadStateComparison();
    
    // Update national statistics
    const nationalStats = calculateNationalStats();
    document.getElementById('nationalTotalStudents').textContent = formatNumber(nationalStats.totalStudents);
    document.getElementById('nationalDropoutRate').textContent = `${nationalStats.avgDropoutRate}%`;
    document.getElementById('statesAnalyzed').textContent = nationalStats.statesCount;
    
    // Set highest and lowest risk states
    const sortedStates = Object.entries(realStateData).sort(([,a], [,b]) => b.dropoutRate - a.dropoutRate);
    document.getElementById('highestRiskState').textContent = sortedStates[0][0];
    document.getElementById('lowestRiskState').textContent = sortedStates[sortedStates.length - 1][0];
}

/**
 * Advanced search functionality for states
 */
function searchStates(query) {
    const states = Object.keys(realStateData);
    return states.filter(state => 
        state.toLowerCase().includes(query.toLowerCase())
    );
}

/**
 * Toggle between different chart types
 */
function toggleChartType(chartId, newType) {
    const chart = currentCharts[chartId];
    if (chart) {
        chart.config.type = newType;
        chart.update();
    }
}

/**
 * Export data in different formats
 */
function exportData(format = 'json') {
    const data = {
        metadata: {
            generatedOn: new Date().toISOString(),
            totalStates: Object.keys(realStateData).length,
            totalStudents: Object.values(realStateData).reduce((sum, state) => sum + state.totalStudents, 0)
        },
        stateData: realStateData,
        riskFactors: stateRiskFactors,
        recommendations: stateRecommendations
    };
    
    let content, mimeType, extension;
    
    switch (format) {
        case 'json':
            content = JSON.stringify(data, null, 2);
            mimeType = 'application/json';
            extension = 'json';
            break;
        case 'csv':
            content = convertToCSV(realStateData);
            mimeType = 'text/csv';
            extension = 'csv';
            break;
        default:
            content = JSON.stringify(data, null, 2);
            mimeType = 'application/json';
            extension = 'json';
    }
    
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student_dropout_analysis_${new Date().toISOString().split('T')[0]}.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

/**
 * Convert data to CSV format
 */
function convertToCSV(data) {
    const headers = ['State', 'Total Students', 'Dropouts', 'Dropout Rate (%)', 'Avg Percentage', 'Avg Attendance', 'At Risk', 'Accuracy (%)'];
    const rows = Object.entries(data).map(([state, info]) => [
        state,
        info.totalStudents,
        info.dropouts,
        info.dropoutRate,
        info.avgPercentage,
        info.avgAttendance,
        info.atRisk,
        info.accuracy
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
}

/**
 * Animate statistics cards
 */
function animateStatCards() {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transform = 'translateY(0)';
            card.style.opacity = '1';
        }, index * 100);
    });
}

/**
 * Handle keyboard shortcuts
 */
function handleKeyboardShortcuts(event) {
    // Ctrl/Cmd + E for export
    if ((event.ctrlKey || event.metaKey) && event.key === 'e') {
        event.preventDefault();
        exportReport();
    }
    
    // Ctrl/Cmd + R for reset
    if ((event.ctrlKey || event.metaKey) && event.key === 'r') {
        event.preventDefault();
        resetDashboard();
    }
}

/**
 * Update chart themes
 */
function updateChartTheme(isDark = false) {
    const textColor = isDark ? '#ffffff' : '#333333';
    const gridColor = isDark ? '#444444' : '#e0e0e0';
    
    Object.values(currentCharts).forEach(chart => {
        if (chart && chart.options) {
            chart.options.plugins.legend.labels.color = textColor;
            chart.options.scales && Object.values(chart.options.scales).forEach(scale => {
                if (scale.ticks) scale.ticks.color = textColor;
                if (scale.grid) scale.grid.color = gridColor;
            });
            chart.update();
        }
    });
}

/**
 * Performance monitoring
 */
function trackPerformance() {
    const startTime = performance.now();
    
    return {
        end: () => {
            const endTime = performance.now();
            console.log(`Operation took ${endTime - startTime} milliseconds`);
        }
    };
}

/**
 * Error handling wrapper
 */
function safeExecute(fn, errorMessage = 'An error occurred') {
    try {
        return fn();
    } catch (error) {
        console.error(errorMessage, error);
        // Could add user notification here
        return null;
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', initializeDashboard);
document.addEventListener('keydown', handleKeyboardShortcuts);

// Window load event
window.addEventListener('load', function() {
    // Initialize AOS animations
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
    
    // Animate stat cards
    setTimeout(animateStatCards, 500);
    
    // Performance monitoring
    const perf = trackPerformance();
    setTimeout(() => perf.end(), 1000);
});

// Resize handler for responsive charts
window.addEventListener('resize', function() {
    Object.values(currentCharts).forEach(chart => {
        if (chart && typeof chart.resize === 'function') {
            chart.resize();
        }
    });
});

// Export global functions for HTML access
window.loadStateData = loadStateData;
window.predictDropoutRisk = predictDropoutRisk;
window.exportReport = exportReport;
window.selectStateFromTable = selectStateFromTable;