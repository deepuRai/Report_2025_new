// Static Delivery Data - OLA Timeliness Analytics
const deliveryData = {
  "deliveryReports": {
    "monthly": {
      "performance": [
        {"month": "January", "onTimeDeliveries": 85.2, "avgDeliveryTime": 28.5, "totalDeliveries": 45000, "delays": 6630, "customerSatisfaction": 4.2, "peakHour": "7-8 PM"},
        {"month": "February", "onTimeDeliveries": 87.8, "avgDeliveryTime": 26.8, "totalDeliveries": 48000, "delays": 5856, "customerSatisfaction": 4.4, "peakHour": "7-8 PM"},
        {"month": "March", "onTimeDeliveries": 89.3, "avgDeliveryTime": 25.2, "totalDeliveries": 52000, "delays": 5564, "customerSatisfaction": 4.5, "peakHour": "6-7 PM"},
        {"month": "April", "onTimeDeliveries": 91.2, "avgDeliveryTime": 24.1, "totalDeliveries": 55000, "delays": 4840, "customerSatisfaction": 4.6, "peakHour": "6-7 PM"},
        {"month": "May", "onTimeDeliveries": 93.1, "avgDeliveryTime": 22.8, "totalDeliveries": 58000, "delays": 4002, "customerSatisfaction": 4.7, "peakHour": "7-8 PM"},
        {"month": "June", "onTimeDeliveries": 94.5, "avgDeliveryTime": 21.5, "totalDeliveries": 62000, "delays": 3410, "customerSatisfaction": 4.8, "peakHour": "6-7 PM"}
      ],
      "timeliness": [
        {"category": "On-Time (≤30 min)", "value": 71.2, "color": "#10B981"},
        {"category": "Slightly Delayed (31-45 min)", "value": 19.8, "color": "#F59E0B"},
        {"category": "Significantly Delayed (>45 min)", "value": 9.0, "color": "#EF4444"}
      ]
    },
    "weekly": {
      "performance": [
        {"week": "Week 1", "onTimeRate": 89.5, "avgTime": 24.2, "deliveries": 13500, "driverEfficiency": 92.1, "complaints": 45},
        {"week": "Week 2", "onTimeRate": 91.8, "avgTime": 23.1, "deliveries": 14200, "driverEfficiency": 94.3, "complaints": 38},
        {"week": "Week 3", "onTimeRate": 93.2, "avgTime": 22.8, "deliveries": 15100, "driverEfficiency": 95.7, "complaints": 32},
        {"week": "Week 4", "onTimeRate": 94.8, "avgTime": 21.9, "deliveries": 15800, "driverEfficiency": 96.8, "complaints": 28}
      ],
      "distribution": [
        {"category": "Express Delivery (15-20 min)", "value": 35.2, "color": "#10B981"},
        {"category": "Standard Delivery (21-30 min)", "value": 42.8, "color": "#3B82F6"},
        {"category": "Extended Delivery (31-45 min)", "value": 22.0, "color": "#F59E0B"}
      ]
    },
    "yearly": {
      "trends": [
        {"year": "2020", "avgOnTime": 78.5, "avgDeliveryTime": 32.1, "totalDeliveries": 520000, "customerRetention": 82.3},
        {"year": "2021", "avgOnTime": 82.1, "avgDeliveryTime": 29.8, "totalDeliveries": 640000, "customerRetention": 85.7},
        {"year": "2022", "avgOnTime": 86.8, "avgDeliveryTime": 27.2, "totalDeliveries": 780000, "customerRetention": 88.9},
        {"year": "2023", "avgOnTime": 90.4, "avgDeliveryTime": 24.9, "totalDeliveries": 920000, "customerRetention": 91.2},
        {"year": "2024", "avgOnTime": 93.2, "avgDeliveryTime": 22.6, "totalDeliveries": 1080000, "customerRetention": 93.8}
      ],
      "improvement": [
        {"category": "Technology Optimization", "value": 42, "color": "#3B82F6"},
        {"category": "Route Efficiency", "value": 33, "color": "#10B981"},
        {"category": "Driver Training", "value": 25, "color": "#8B5CF6"}
      ]
    }
  }
};

// Chart colors following design system
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

// Global chart instances
let charts = {
  monthlyPie: null,
  monthlyLine: null,
  weeklyPie: null,
  weeklyLine: null,
  yearlyPie: null,
  yearlyLine: null
};

// Application state
let currentComponent = 'monthly';
let isAnimating = false;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  console.log('OLA Dashboard Initializing...');
  initializeApp();
});

async function initializeApp() {
  // Show loading animation
  showLoadingAnimation();
  
  // Initialize components with staggered loading
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Initialize navigation
  initializeNavigation();
  
  // Initialize charts
  await initializeAllCharts();
  
  // Populate data tables
  populateAllTables();
  
  // Initialize 3D effects
  initialize3DEffects();
  
  // Initialize responsive handlers
  initializeResponsiveHandlers();
  
  // Hide loading and show dashboard
  hideLoadingAnimation();
  
  // Trigger entrance animations
  triggerEntranceAnimations();
  
  console.log('OLA Dashboard Ready!');
}

function showLoadingAnimation() {
  const loadingOverlay = document.getElementById('loadingOverlay');
  if (loadingOverlay) {
    loadingOverlay.classList.remove('hidden');
  }
}

function hideLoadingAnimation() {
  const loadingOverlay = document.getElementById('loadingOverlay');
  if (loadingOverlay) {
    setTimeout(() => {
      loadingOverlay.classList.add('hidden');
    }, 500);
  }
}

// Navigation System with Standard Tabs
function initializeNavigation() {
  const navButtons = document.querySelectorAll('.nav-btn');
  
  navButtons.forEach((button) => {
    button.addEventListener('click', async function(e) {
      e.preventDefault();
      
      if (isAnimating) return;
      
      const component = this.getAttribute('data-component');
      
      if (component === currentComponent) return;
      
      isAnimating = true;
      
      // Update active button
      navButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      // Switch component with smooth transition
      await switchComponent(component);
      
      currentComponent = component;
      isAnimating = false;
    });
  });
}

async function switchComponent(componentId) {
  // Hide all sections with fade out
  const allSections = document.querySelectorAll('.dashboard-section');
  allSections.forEach(section => {
    section.classList.remove('active');
  });
  
  // Small delay for smooth transition
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // Show target section with animation
  const targetSection = document.getElementById(componentId);
  if (targetSection) {
    targetSection.classList.add('active');
    
    // Reinitialize charts for the active component
    await new Promise(resolve => setTimeout(resolve, 300));
    await initializeComponentCharts(componentId);
    
    // Trigger section animations
    triggerSectionAnimations(targetSection);
  }
}

function triggerSectionAnimations(section) {
  const animatedElements = section.querySelectorAll('.chart-container-3d, .data-grid-3d');
  
  animatedElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px) rotateX(10deg)';
    
    setTimeout(() => {
      element.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      element.style.opacity = '1';
      element.style.transform = 'translateY(0) rotateX(0deg)';
    }, index * 200);
  });
}

// Charts Initialization
async function initializeAllCharts() {
  // Initialize charts for all components
  await createMonthlyCharts();
  await new Promise(resolve => setTimeout(resolve, 200));
  await createWeeklyCharts();
  await new Promise(resolve => setTimeout(resolve, 200));
  await createYearlyCharts();
}

async function initializeComponentCharts(componentId) {
  switch(componentId) {
    case 'monthly':
      await destroyCharts(['monthlyPie', 'monthlyLine']);
      await createMonthlyCharts();
      break;
    case 'weekly':
      await destroyCharts(['weeklyPie', 'weeklyLine']);
      await createWeeklyCharts();
      break;
    case 'yearly':
      await destroyCharts(['yearlyPie', 'yearlyLine']);
      await createYearlyCharts();
      break;
  }
}

async function destroyCharts(chartNames) {
  chartNames.forEach(name => {
    if (charts[name]) {
      charts[name].destroy();
      charts[name] = null;
    }
  });
}

// Monthly Charts
async function createMonthlyCharts() {
  const pieCtx = document.getElementById('monthlyTimelinessPie');
  const lineCtx = document.getElementById('monthlyTrendsLine');
  
  if (pieCtx && pieCtx.getContext) {
    charts.monthlyPie = new Chart(pieCtx, {
      type: 'doughnut',
      data: {
        labels: deliveryData.deliveryReports.monthly.timeliness.map(item => item.category),
        datasets: [{
          data: deliveryData.deliveryReports.monthly.timeliness.map(item => item.value),
          backgroundColor: deliveryData.deliveryReports.monthly.timeliness.map(item => item.color),
          borderWidth: 3,
          borderColor: '#1E293B',
          hoverBorderWidth: 5,
          hoverBorderColor: '#10B981'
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
              usePointStyle: true,
              color: '#CBD5E1',
              font: {
                size: 12,
                family: 'Inter'
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: '#10B981',
            borderWidth: 1,
            callbacks: {
              label: function(context) {
                return context.label + ': ' + context.parsed + '%';
              }
            }
          }
        },
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 1500,
          easing: 'easeInOutElastic'
        }
      }
    });
  }
  
  if (lineCtx && lineCtx.getContext) {
    charts.monthlyLine = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: deliveryData.deliveryReports.monthly.performance.map(item => item.month),
        datasets: [
          {
            label: 'On-Time Deliveries (%)',
            data: deliveryData.deliveryReports.monthly.performance.map(item => item.onTimeDeliveries),
            borderColor: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#10B981',
            pointBorderColor: '#1E293B',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8
          },
          {
            label: 'Avg Delivery Time (min)',
            data: deliveryData.deliveryReports.monthly.performance.map(item => item.avgDeliveryTime),
            borderColor: '#F59E0B',
            backgroundColor: 'rgba(245, 158, 11, 0.1)',
            borderWidth: 3,
            fill: false,
            tension: 0.4,
            pointBackgroundColor: '#F59E0B',
            pointBorderColor: '#1E293B',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: '#CBD5E1',
              usePointStyle: true,
              font: {
                size: 12,
                family: 'Inter'
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: '#10B981',
            borderWidth: 1
          }
        },
        scales: {
          x: {
            ticks: { color: '#94A3B8' },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          },
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { 
              color: '#94A3B8',
              callback: function(value) { return value + '%'; }
            },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            beginAtZero: true,
            ticks: { 
              color: '#94A3B8',
              callback: function(value) { return value + ' min'; }
            },
            grid: { drawOnChartArea: false }
          }
        },
        animation: {
          duration: 2000,
          easing: 'easeInOutCubic'
        }
      }
    });
  }
}

// Weekly Charts
async function createWeeklyCharts() {
  const pieCtx = document.getElementById('weeklyDistributionPie');
  const lineCtx = document.getElementById('weeklyPerformanceLine');
  
  if (pieCtx && pieCtx.getContext) {
    charts.weeklyPie = new Chart(pieCtx, {
      type: 'pie',
      data: {
        labels: deliveryData.deliveryReports.weekly.distribution.map(item => item.category),
        datasets: [{
          data: deliveryData.deliveryReports.weekly.distribution.map(item => item.value),
          backgroundColor: deliveryData.deliveryReports.weekly.distribution.map(item => item.color),
          borderWidth: 3,
          borderColor: '#1E293B',
          hoverBorderWidth: 5,
          hoverBorderColor: '#10B981'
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
              usePointStyle: true,
              color: '#CBD5E1',
              font: {
                size: 12,
                family: 'Inter'
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: '#10B981',
            borderWidth: 1,
            callbacks: {
              label: function(context) {
                return context.label + ': ' + context.parsed + '%';
              }
            }
          }
        },
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 1800,
          easing: 'easeInOutElastic'
        }
      }
    });
  }
  
  if (lineCtx && lineCtx.getContext) {
    charts.weeklyLine = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: deliveryData.deliveryReports.weekly.performance.map(item => item.week),
        datasets: [
          {
            label: 'On-Time Rate (%)',
            data: deliveryData.deliveryReports.weekly.performance.map(item => item.onTimeRate),
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#3B82F6',
            pointBorderColor: '#1E293B',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8
          },
          {
            label: 'Driver Efficiency (%)',
            data: deliveryData.deliveryReports.weekly.performance.map(item => item.driverEfficiency),
            borderColor: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderWidth: 3,
            fill: false,
            tension: 0.4,
            pointBackgroundColor: '#10B981',
            pointBorderColor: '#1E293B',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: '#CBD5E1',
              usePointStyle: true,
              font: {
                size: 12,
                family: 'Inter'
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: '#10B981',
            borderWidth: 1
          }
        },
        scales: {
          x: {
            ticks: { color: '#94A3B8' },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          },
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { 
              color: '#94A3B8',
              callback: function(value) { return value + '%'; }
            },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          }
        },
        animation: {
          duration: 2000,
          easing: 'easeInOutCubic'
        }
      }
    });
  }
}

// Yearly Charts
async function createYearlyCharts() {
  const pieCtx = document.getElementById('yearlyImprovementPie');
  const lineCtx = document.getElementById('yearlyTrendsLine');
  
  if (pieCtx && pieCtx.getContext) {
    charts.yearlyPie = new Chart(pieCtx, {
      type: 'doughnut',
      data: {
        labels: deliveryData.deliveryReports.yearly.improvement.map(item => item.category),
        datasets: [{
          data: deliveryData.deliveryReports.yearly.improvement.map(item => item.value),
          backgroundColor: deliveryData.deliveryReports.yearly.improvement.map(item => item.color),
          borderWidth: 3,
          borderColor: '#1E293B',
          hoverBorderWidth: 5,
          hoverBorderColor: '#10B981'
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
              usePointStyle: true,
              color: '#CBD5E1',
              font: {
                size: 12,
                family: 'Inter'
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: '#10B981',
            borderWidth: 1,
            callbacks: {
              label: function(context) {
                return context.label + ': ' + context.parsed + '%';
              }
            }
          }
        },
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 2000,
          easing: 'easeInOutElastic'
        }
      }
    });
  }
  
  if (lineCtx && lineCtx.getContext) {
    charts.yearlyLine = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: deliveryData.deliveryReports.yearly.trends.map(item => item.year),
        datasets: [
          {
            label: 'On-Time Deliveries (%)',
            data: deliveryData.deliveryReports.yearly.trends.map(item => item.avgOnTime),
            borderColor: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderWidth: 4,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#10B981',
            pointBorderColor: '#1E293B',
            pointBorderWidth: 3,
            pointRadius: 8,
            pointHoverRadius: 10
          },
          {
            label: 'Customer Retention (%)',
            data: deliveryData.deliveryReports.yearly.trends.map(item => item.customerRetention),
            borderColor: '#8B5CF6',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            borderWidth: 4,
            fill: false,
            tension: 0.4,
            pointBackgroundColor: '#8B5CF6',
            pointBorderColor: '#1E293B',
            pointBorderWidth: 3,
            pointRadius: 8,
            pointHoverRadius: 10
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: '#CBD5E1',
              usePointStyle: true,
              font: {
                size: 12,
                family: 'Inter'
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#F8FAFC',
            bodyColor: '#CBD5E1',
            borderColor: '#10B981',
            borderWidth: 1
          }
        },
        scales: {
          x: {
            ticks: { color: '#94A3B8' },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          },
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { 
              color: '#94A3B8',
              callback: function(value) { return value + '%'; }
            },
            grid: { color: 'rgba(148, 163, 184, 0.1)' }
          }
        },
        animation: {
          duration: 2500,
          easing: 'easeInOutCubic'
        }
      }
    });
  }
}

// Data Tables
function populateAllTables() {
  populateMonthlyTable();
  populateWeeklyTable();
  populateYearlyTable();
}

function populateMonthlyTable() {
  const tbody = document.getElementById('monthlyTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  deliveryData.deliveryReports.monthly.performance.forEach((row, index) => {
    setTimeout(() => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${row.month}</td>
        <td><span class="metric-value success">${row.onTimeDeliveries}%</span></td>
        <td><span class="metric-value info">${row.avgDeliveryTime} min</span></td>
        <td><span class="metric-value">${formatNumber(row.totalDeliveries)}</span></td>
        <td><span class="metric-value warning">${row.customerSatisfaction}/5</span></td>
        <td><span class="metric-badge">${row.peakHour}</span></td>
      `;
      tbody.appendChild(tr);
    }, index * 150);
  });
}

function populateWeeklyTable() {
  const tbody = document.getElementById('weeklyTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  deliveryData.deliveryReports.weekly.performance.forEach((row, index) => {
    setTimeout(() => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${row.week}</td>
        <td><span class="metric-value success">${row.onTimeRate}%</span></td>
        <td><span class="metric-value info">${row.avgTime} min</span></td>
        <td><span class="metric-value">${formatNumber(row.deliveries)}</span></td>
        <td><span class="metric-value success">${row.driverEfficiency}%</span></td>
        <td><span class="metric-value ${row.complaints > 40 ? 'danger' : 'warning'}">${row.complaints}</span></td>
      `;
      tbody.appendChild(tr);
    }, index * 150);
  });
}

function populateYearlyTable() {
  const tbody = document.getElementById('yearlyTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  deliveryData.deliveryReports.yearly.trends.forEach((row, index) => {
    setTimeout(() => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${row.year}</td>
        <td><span class="metric-value success">${row.avgOnTime}%</span></td>
        <td><span class="metric-value info">${row.avgDeliveryTime} min</span></td>
        <td><span class="metric-value">${formatNumber(row.totalDeliveries)}</span></td>
        <td><span class="metric-value success">${row.customerRetention}%</span></td>
      `;
      tbody.appendChild(tr);
    }, index * 150);
  });
}

// 3D Effects and Interactions
function initialize3DEffects() {
  initializeTiltEffect();
  initializeHoverEffects();
  initializeParallaxEffects();
}

function initializeTiltEffect() {
  const tiltElements = document.querySelectorAll('[data-tilt="true"]');
  
  tiltElements.forEach(element => {
    element.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / centerY * -10;
      const rotateY = (x - centerX) / centerX * 10;
      
      const card = this.querySelector('.chart-card');
      if (card) {
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
      }
    });
    
    element.addEventListener('mouseleave', function() {
      const card = this.querySelector('.chart-card');
      if (card) {
        card.style.transform = 'perspective(1000px) rotateX(2deg) rotateY(2deg) translateZ(0px)';
      }
    });
  });
}

function initializeHoverEffects() {
  const cards = document.querySelectorAll('.chart-card, .grid-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const glow = this.querySelector('.card-glow');
      if (glow) {
        glow.style.opacity = '1';
      }
    });
    
    card.addEventListener('mouseleave', function() {
      const glow = this.querySelector('.card-glow');
      if (glow) {
        glow.style.opacity = '0';
      }
    });
  });
}

function initializeParallaxEffects() {
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.section-hero');
    
    parallaxElements.forEach(element => {
      const rate = scrolled * -0.5;
      element.style.transform = `translateY(${rate}px)`;
    });
  });
}

// Responsive Handlers
function initializeResponsiveHandlers() {
  let resizeTimeout;
  
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
      // Resize all charts
      Object.values(charts).forEach(chart => {
        if (chart && typeof chart.resize === 'function') {
          chart.resize();
        }
      });
    }, 250);
  });
}

// Utility Functions
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toLocaleString();
}

function triggerEntranceAnimations() {
  const animatedElements = document.querySelectorAll('.chart-container-3d, .data-grid-3d');
  
  animatedElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(50px) rotateX(15deg)';
    
    setTimeout(() => {
      element.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      element.style.opacity = '1';
      element.style.transform = 'translateY(0) rotateX(0deg)';
    }, index * 200);
  });
}

// Global Functions for UI Interactions
window.exportData = function(type) {
  const data = deliveryData.deliveryReports[type];
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ola-${type}-delivery-data.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  // Show export success animation
  showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} data exported successfully!`);
};

window.toggleDashboardMode = function() {
  const body = document.body;
  body.classList.toggle('high-contrast');
  
  // Show mode change notification
  const isHighContrast = body.classList.contains('high-contrast');
  showNotification(isHighContrast ? 'High contrast mode enabled' : 'High contrast mode disabled');
};

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #10B981, #14B8A6);
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    z-index: 10001;
    opacity: 0;
    transform: translateX(100px);
    transition: all 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100px)';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

console.log('OLA Delivery Analytics Dashboard - All systems initialized ✅');