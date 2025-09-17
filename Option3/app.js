// OLA Executive Dashboard - Premium JavaScript Application
// Advanced Data Delivery Reports with Comprehensive Analytics

// Static JSON Data - Executive OLA Reports
const executiveOLAData = {
  "application1": {
    "name": "OLA Rides - Primary Service",
    "monthly": {
      "kpis": {
        "successRate": 94.7,
        "avgDeliveryTime": 15.3,
        "totalVolume": 3250000,
        "costEfficiency": 0.023
      },
      "performanceData": [
        {"month": "January", "success": 92.3, "delayed": 5.8, "failed": 1.5, "cancelled": 0.4, "avgTime": 16.2, "volume": 485000, "cost": 11155, "satisfaction": 4.2},
        {"month": "February", "success": 94.1, "delayed": 4.2, "failed": 1.4, "cancelled": 0.3, "avgTime": 15.8, "volume": 512000, "cost": 11776, "satisfaction": 4.4},
        {"month": "March", "success": 91.8, "delayed": 6.1, "failed": 1.8, "cancelled": 0.3, "avgTime": 16.8, "volume": 548000, "cost": 12604, "satisfaction": 4.1},
        {"month": "April", "success": 95.6, "delayed": 3.4, "failed": 0.8, "cancelled": 0.2, "avgTime": 14.9, "volume": 567000, "cost": 13041, "satisfaction": 4.6},
        {"month": "May", "success": 93.9, "delayed": 4.7, "failed": 1.2, "cancelled": 0.2, "avgTime": 15.4, "volume": 589000, "cost": 13547, "satisfaction": 4.3},
        {"month": "June", "success": 96.2, "delayed": 2.9, "failed": 0.7, "cancelled": 0.2, "avgTime": 14.1, "volume": 612000, "cost": 14076, "satisfaction": 4.7}
      ],
      "distributionData": [
        {"category": "On-Time Success", "value": 78.5, "color": "#00FF9F"},
        {"category": "Acceptable Delay", "value": 16.2, "color": "#FFD60A"},
        {"category": "Critical Delay", "value": 3.8, "color": "#FF8C42"},
        {"category": "Service Failure", "value": 1.5, "color": "#FF2D55"}
      ],
      "timeDistribution": [
        {"range": "0-10 min", "count": 1580000, "percentage": 48.6},
        {"range": "10-20 min", "count": 975000, "percentage": 30.0},
        {"range": "20-30 min", "count": 520000, "percentage": 16.0},
        {"range": "30-40 min", "count": 130000, "percentage": 4.0},
        {"range": "40+ min", "count": 45000, "percentage": 1.4}
      ]
    },
    "weekly": {
      "kpis": {
        "successRate": 95.2,
        "avgDeliveryTime": 14.8,
        "totalVolume": 800000,
        "driverEfficiency": 87.4
      },
      "performanceData": [
        {"week": "Week 1", "success": 93.8, "delayed": 4.9, "failed": 1.0, "cancelled": 0.3, "avgTime": 15.2, "volume": 190000, "efficiency": 85.2},
        {"week": "Week 2", "success": 95.7, "delayed": 3.1, "failed": 0.9, "cancelled": 0.3, "avgTime": 14.8, "volume": 205000, "efficiency": 88.1},
        {"week": "Week 3", "success": 94.1, "delayed": 4.6, "failed": 1.0, "cancelled": 0.3, "avgTime": 15.1, "volume": 195000, "efficiency": 86.8},
        {"week": "Week 4", "success": 97.1, "delayed": 2.2, "failed": 0.5, "cancelled": 0.2, "avgTime": 14.1, "volume": 210000, "efficiency": 89.6}
      ]
    },
    "yearly": {
      "kpis": {
        "annualGrowth": 18.7,
        "costReduction": 23.4,
        "serviceImprovement": 34.2,
        "marketExpansion": 28.9
      },
      "performanceTrends": [
        {"year": "2021", "success": 87.2, "totalVolume": 28500000, "avgCost": 0.031, "satisfaction": 3.8, "cities": 45},
        {"year": "2022", "success": 90.1, "totalVolume": 34200000, "avgCost": 0.028, "satisfaction": 4.1, "cities": 58},
        {"year": "2023", "success": 92.8, "totalVolume": 41800000, "avgCost": 0.025, "satisfaction": 4.3, "cities": 72},
        {"year": "2024", "success": 94.7, "totalVolume": 49600000, "avgCost": 0.023, "satisfaction": 4.5, "cities": 89}
      ]
    }
  },
  "application2": {
    "name": "OLA Foods - Delivery Service",
    "monthly": {
      "kpis": {
        "successRate": 91.8,
        "avgDeliveryTime": 28.5,
        "totalVolume": 1850000,
        "customerSatisfaction": 4.3
      },
      "performanceData": [
        {"month": "January", "success": 89.2, "delayed": 8.1, "failed": 2.4, "cancelled": 0.3, "avgTime": 31.2, "volume": 285000, "cost": 6555, "satisfaction": 4.1},
        {"month": "February", "success": 91.8, "delayed": 6.4, "failed": 1.6, "cancelled": 0.2, "avgTime": 29.8, "volume": 298000, "cost": 6856, "satisfaction": 4.3},
        {"month": "March", "success": 88.9, "delayed": 8.9, "failed": 2.0, "cancelled": 0.2, "avgTime": 32.7, "volume": 312000, "cost": 7176, "satisfaction": 4.0},
        {"month": "April", "success": 93.1, "delayed": 5.2, "failed": 1.5, "cancelled": 0.2, "avgTime": 27.4, "volume": 325000, "cost": 7475, "satisfaction": 4.5},
        {"month": "May", "success": 90.7, "delayed": 7.1, "failed": 2.0, "cancelled": 0.2, "avgTime": 29.6, "volume": 338000, "cost": 7774, "satisfaction": 4.2},
        {"month": "June", "success": 94.8, "delayed": 4.1, "failed": 1.0, "cancelled": 0.1, "avgTime": 25.9, "volume": 352000, "cost": 8096, "satisfaction": 4.6}
      ],
      "distributionData": [
        {"category": "Express Delivery", "value": 42.3, "color": "#00FF9F"},
        {"category": "Standard Delivery", "value": 38.9, "color": "#007AFF"},
        {"category": "Delayed Delivery", "value": 15.7, "color": "#FFD60A"},
        {"category": "Failed Delivery", "value": 3.1, "color": "#FF2D55"}
      ],
      "timeDistribution": [
        {"range": "0-20 min", "count": 555000, "percentage": 30.0},
        {"range": "20-30 min", "count": 740000, "percentage": 40.0},
        {"range": "30-45 min", "count": 407000, "percentage": 22.0},
        {"range": "45-60 min", "count": 111000, "percentage": 6.0},
        {"range": "60+ min", "count": 37000, "percentage": 2.0}
      ]
    },
    "weekly": {
      "kpis": {
        "successRate": 92.4,
        "avgDeliveryTime": 27.8,
        "totalVolume": 460000,
        "restaurantPartners": 15200
      },
      "performanceData": [
        {"week": "Week 1", "success": 90.8, "delayed": 7.2, "failed": 1.8, "cancelled": 0.2, "avgTime": 29.5, "volume": 110000, "partners": 14800},
        {"week": "Week 2", "success": 92.7, "delayed": 5.8, "failed": 1.3, "cancelled": 0.2, "avgTime": 27.8, "volume": 118000, "partners": 15100},
        {"week": "Week 3", "success": 91.2, "delayed": 6.9, "failed": 1.7, "cancelled": 0.2, "avgTime": 28.9, "volume": 115000, "partners": 15000},
        {"week": "Week 4", "success": 94.8, "delayed": 4.1, "failed": 1.0, "cancelled": 0.1, "avgTime": 25.9, "volume": 122000, "partners": 15400}
      ]
    },
    "yearly": {
      "kpis": {
        "annualGrowth": 25.8,
        "partnerGrowth": 42.1,
        "qualityImprovement": 19.3,
        "marketPenetration": 31.7
      },
      "performanceTrends": [
        {"year": "2021", "success": 82.5, "totalVolume": 12800000, "avgTime": 38.2, "satisfaction": 3.6, "partners": 8500},
        {"year": "2022", "success": 86.8, "totalVolume": 16200000, "avgTime": 34.7, "satisfaction": 3.9, "partners": 11200},
        {"year": "2023", "success": 89.2, "totalVolume": 20500000, "avgTime": 31.5, "satisfaction": 4.1, "partners": 13800},
        {"year": "2024", "success": 91.8, "totalVolume": 25800000, "avgTime": 28.5, "satisfaction": 4.3, "partners": 16900}
      ]
    }
  },
  "application3": {
    "name": "OLA Corporate - Enterprise Solutions",
    "monthly": {
      "kpis": {
        "successRate": 97.2,
        "avgResponseTime": 8.5,
        "totalRequests": 850000,
        "enterpriseClients": 1250
      },
      "performanceData": [
        {"month": "January", "success": 96.5, "delayed": 2.8, "failed": 0.6, "cancelled": 0.1, "avgTime": 9.2, "requests": 125000, "cost": 2875, "clients": 1180},
        {"month": "February", "success": 97.1, "delayed": 2.3, "failed": 0.5, "cancelled": 0.1, "avgTime": 8.9, "requests": 132000, "cost": 3036, "clients": 1195},
        {"month": "March", "success": 95.8, "delayed": 3.4, "failed": 0.7, "cancelled": 0.1, "avgTime": 9.6, "requests": 138000, "cost": 3174, "clients": 1210},
        {"month": "April", "success": 98.3, "delayed": 1.5, "failed": 0.2, "cancelled": 0.0, "avgTime": 7.8, "requests": 145000, "cost": 3335, "clients": 1228},
        {"month": "May", "success": 97.9, "delayed": 1.8, "failed": 0.3, "cancelled": 0.0, "avgTime": 8.1, "requests": 152000, "cost": 3496, "clients": 1242},
        {"month": "June", "success": 98.7, "delayed": 1.1, "failed": 0.2, "cancelled": 0.0, "avgTime": 7.5, "requests": 158000, "cost": 3634, "clients": 1255}
      ],
      "distributionData": [
        {"category": "Real-time Processing", "value": 65.2, "color": "#00FF9F"},
        {"category": "Batch Processing", "value": 24.8, "color": "#007AFF"},
        {"category": "Scheduled Reports", "value": 8.5, "color": "#AF52DE"},
        {"category": "Ad-hoc Requests", "value": 1.5, "color": "#FFD60A"}
      ],
      "processingTimeDistribution": [
        {"range": "0-5 sec", "count": 510000, "percentage": 60.0},
        {"range": "5-10 sec", "count": 255000, "percentage": 30.0},
        {"range": "10-30 sec", "count": 68000, "percentage": 8.0},
        {"range": "30-60 sec", "count": 13600, "percentage": 1.6},
        {"range": "60+ sec", "count": 3400, "percentage": 0.4}
      ]
    },
    "weekly": {
      "kpis": {
        "successRate": 97.8,
        "avgResponseTime": 8.1,
        "totalRequests": 210000,
        "systemUptime": 99.7
      },
      "performanceData": [
        {"week": "Week 1", "success": 97.2, "delayed": 2.3, "failed": 0.4, "cancelled": 0.1, "avgTime": 8.5, "requests": 50000, "uptime": 99.5},
        {"week": "Week 2", "success": 98.1, "delayed": 1.6, "failed": 0.3, "cancelled": 0.0, "avgTime": 7.9, "requests": 53000, "uptime": 99.8},
        {"week": "Week 3", "success": 97.5, "delayed": 2.1, "failed": 0.4, "cancelled": 0.0, "avgTime": 8.3, "requests": 51500, "uptime": 99.6},
        {"week": "Week 4", "success": 98.4, "delayed": 1.4, "failed": 0.2, "cancelled": 0.0, "avgTime": 7.6, "requests": 55500, "uptime": 99.9}
      ]
    },
    "yearly": {
      "kpis": {
        "annualGrowth": 32.4,
        "clientRetention": 94.8,
        "systemReliability": 99.2,
        "costOptimization": 18.7
      },
      "performanceTrends": [
        {"year": "2021", "success": 92.8, "totalRequests": 6200000, "avgTime": 12.5, "clients": 850, "uptime": 98.2},
        {"year": "2022", "success": 94.9, "totalRequests": 7800000, "avgTime": 11.2, "clients": 950, "uptime": 98.7},
        {"year": "2023", "success": 96.1, "totalRequests": 9500000, "avgTime": 9.8, "clients": 1080, "uptime": 99.0},
        {"year": "2024", "success": 97.2, "totalRequests": 11200000, "avgTime": 8.5, "clients": 1250, "uptime": 99.2}
      ]
    }
  }
};

// Executive Dashboard Controller
class OLAExecutiveDashboard {
  constructor() {
    this.data = executiveOLAData;
    this.currentApp = 'application1';
    this.currentPeriod = 'monthly';
    this.charts = {};
    this.animationObserver = null;
    this.searchTimeout = null;
    this.isInitialized = false;
    
    console.log('🚀 OLA Executive Dashboard Starting...');
    this.init();
  }

  async init() {
    try {
      // Show loading immediately
      this.showPremiumLoading();
      
      // Wait for DOM to be fully ready
      if (document.readyState === 'loading') {
        await new Promise(resolve => {
          document.addEventListener('DOMContentLoaded', resolve);
        });
      }
      
      // Initialize all systems
      await this.initializeNavigation();
      await this.setupChartDefaults();
      await this.initializeContent();
      await this.initializeExportFunctions();
      await this.initializeSearch();
      
      // Mark as initialized
      this.isInitialized = true;
      
      // Hide loading after a reasonable time
      setTimeout(() => {
        this.hidePremiumLoading();
        this.triggerExecutiveEntrance();
        console.log('✅ Executive Dashboard Ready');
      }, 2000);
      
    } catch (error) {
      console.error('❌ Dashboard initialization error:', error);
      this.hidePremiumLoading();
    }
  }

  showPremiumLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
      loadingOverlay.classList.remove('hidden');
      loadingOverlay.style.display = 'flex';
    }
  }

  hidePremiumLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
      loadingOverlay.classList.add('hidden');
      setTimeout(() => {
        loadingOverlay.style.display = 'none';
      }, 800);
    }
  }

  // Navigation System
  async initializeNavigation() {
    console.log('📋 Setting up navigation...');
    
    // Primary navigation (Applications)
    const primaryTabs = document.querySelectorAll('.primary-tab');
    primaryTabs.forEach((tab, index) => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        const appId = tab.getAttribute('data-app');
        this.switchApplication(appId, tab, index);
      });
    });

    // Secondary navigation (Time periods)
    const secondaryTabs = document.querySelectorAll('.secondary-tab');
    secondaryTabs.forEach((tab, index) => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        const period = tab.getAttribute('data-period');
        this.switchTimePeriod(period, tab, index);
      });
    });

    // Set initial indicator positions
    this.updatePrimaryIndicator(0);
    this.updateSecondaryIndicator(0);
  }

  switchApplication(appId, activeTab, index) {
    if (!this.isInitialized) return;
    
    console.log(`🔄 Switching to ${appId}...`);
    
    this.currentApp = appId;
    
    // Update navigation state
    document.querySelectorAll('.primary-tab').forEach(tab => tab.classList.remove('active'));
    activeTab.classList.add('active');
    this.updatePrimaryIndicator(index);
    
    // Update all content
    this.updateAllContent();
  }

  switchTimePeriod(period, activeTab, index) {
    if (!this.isInitialized) return;
    
    console.log(`📊 Switching to ${period} reports...`);
    
    this.currentPeriod = period;
    
    // Update navigation state
    document.querySelectorAll('.secondary-tab').forEach(tab => tab.classList.remove('active'));
    activeTab.classList.add('active');
    this.updateSecondaryIndicator(index);
    
    // Update all content
    this.updateAllContent();
  }

  updatePrimaryIndicator(index) {
    const indicator = document.querySelector('.primary-indicator');
    if (indicator) {
      const tabWidth = 220;
      indicator.style.transform = `translateX(${index * tabWidth}px)`;
    }
  }

  updateSecondaryIndicator(index) {
    const indicator = document.querySelector('.secondary-indicator');
    if (indicator) {
      const tabWidth = 200;
      indicator.style.transform = `translateX(${index * tabWidth}px)`;
    }
  }

  // Content Management
  async initializeContent() {
    this.updateAllContent();
  }

  updateAllContent() {
    this.updateSectionTitle();
    this.updateKPIs();
    this.updateCharts();
    this.updateDataGrid();
  }

  updateSectionTitle() {
    const titleElement = document.getElementById('sectionTitle');
    if (titleElement) {
      const appName = this.data[this.currentApp].name;
      const periodName = this.currentPeriod.charAt(0).toUpperCase() + this.currentPeriod.slice(1);
      titleElement.textContent = `${appName} - ${periodName} Performance`;
    }
  }

  // KPI Management
  updateKPIs() {
    const kpiGrid = document.getElementById('kpiGrid');
    if (!kpiGrid) return;

    const currentData = this.data[this.currentApp][this.currentPeriod];
    const kpis = currentData.kpis;
    
    const kpiConfigs = this.getKPIConfigs(kpis);
    
    kpiGrid.innerHTML = '';
    
    kpiConfigs.forEach((config, index) => {
      setTimeout(() => {
        const kpiCard = this.createKPICard(config);
        kpiGrid.appendChild(kpiCard);
        
        setTimeout(() => {
          this.animateCounter(kpiCard.querySelector('.kpi-value'), config.value, config.isDecimal);
        }, 200);
      }, index * 100);
    });
  }

  getKPIConfigs(kpis) {
    const configs = [];
    
    Object.entries(kpis).forEach(([key, value]) => {
      let config = {
        icon: 'analytics',
        label: key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
        value: value,
        isDecimal: false,
        prefix: '',
        suffix: ''
      };
      
      switch(key) {
        case 'successRate':
          config.icon = 'check_circle';
          config.label = 'Success Rate';
          config.suffix = '%';
          config.isDecimal = true;
          break;
        case 'avgDeliveryTime':
        case 'avgResponseTime':
          config.icon = 'schedule';
          config.label = 'Avg Response Time';
          config.suffix = ' min';
          config.isDecimal = true;
          break;
        case 'totalVolume':
        case 'totalRequests':
          config.icon = 'trending_up';
          config.label = 'Total Volume';
          break;
        case 'costEfficiency':
          config.icon = 'savings';
          config.label = 'Cost Efficiency';
          config.prefix = '₹';
          config.isDecimal = true;
          break;
        case 'customerSatisfaction':
          config.icon = 'star';
          config.label = 'Satisfaction';
          config.suffix = '/5';
          config.isDecimal = true;
          break;
        case 'enterpriseClients':
          config.icon = 'business';
          config.label = 'Enterprise Clients';
          break;
        case 'driverEfficiency':
          config.icon = 'speed';
          config.label = 'Driver Efficiency';
          config.suffix = '%';
          config.isDecimal = true;
          break;
      }
      
      configs.push(config);
    });
    
    return configs;
  }

  createKPICard(config) {
    const card = document.createElement('div');
    card.className = 'kpi-card';
    
    card.innerHTML = `
      <div class="kpi-icon">
        <span class="material-icons">${config.icon}</span>
      </div>
      <div class="kpi-value" data-target="${config.value}" data-prefix="${config.prefix}" data-suffix="${config.suffix}">
        ${config.prefix}0${config.suffix}
      </div>
      <div class="kpi-label">${config.label}</div>
    `;
    
    return card;
  }

  // Chart System
  async setupChartDefaults() {
    Chart.defaults.color = '#E1E3E1';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';
    Chart.defaults.backgroundColor = 'rgba(255, 255, 255, 0.05)';
    Chart.defaults.font.family = 'Inter, -apple-system, BlinkMacSystemFont, sans-serif';
    Chart.defaults.font.weight = '500';
  }

  updateCharts() {
    // Destroy existing charts
    Object.values(this.charts).forEach(chart => {
      if (chart && chart.destroy) {
        chart.destroy();
      }
    });
    this.charts = {};
    
    const currentData = this.data[this.currentApp][this.currentPeriod];
    
    // Create new charts
    setTimeout(() => this.createPieChart(currentData), 100);
    setTimeout(() => this.createLineChart(currentData), 200);
    setTimeout(() => this.createBarChart(currentData), 300);
    setTimeout(() => this.createHistogramChart(currentData), 400);
  }

  createPieChart(data) {
    const ctx = document.getElementById('executivePieChart');
    if (!ctx) return;

    const pieData = data.distributionData || [];
    
    this.charts.pie = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: pieData.map(item => item.category),
        datasets: [{
          data: pieData.map(item => item.value),
          backgroundColor: pieData.map(item => item.color),
          borderWidth: 4,
          borderColor: '#0B0E14',
          hoverBorderWidth: 6,
          hoverBorderColor: '#1FB8CD',
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 25,
              usePointStyle: true,
              pointStyle: 'rectRounded',
              font: { size: 14, weight: '600' },
              color: '#E1E3E1'
            }
          },
          tooltip: {
            backgroundColor: 'rgba(11, 14, 20, 0.95)',
            titleColor: '#1FB8CD',
            bodyColor: '#E1E3E1',
            borderColor: '#1FB8CD',
            borderWidth: 2,
            cornerRadius: 12
          }
        },
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 1500
        },
        cutout: '65%'
      }
    });
  }

  createLineChart(data) {
    const ctx = document.getElementById('executiveLineChart');
    if (!ctx) return;

    let chartData = data.performanceData || data.performanceTrends || [];
    let datasets = [{
      label: 'Success Rate (%)',
      data: chartData.map(item => item.success),
      borderColor: '#00FF9F',
      backgroundColor: 'rgba(0, 255, 159, 0.1)',
      borderWidth: 4,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#00FF9F',
      pointBorderColor: '#0B0E14',
      pointBorderWidth: 3,
      pointRadius: 8,
      pointHoverRadius: 12
    }];

    this.charts.line = new Chart(ctx, {
      type: 'line',
      data: {
        labels: chartData.map(item => item.month || item.year || item.week),
        datasets: datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: 'index'
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              font: { size: 14, weight: '600' },
              color: '#E1E3E1',
              padding: 25
            }
          },
          tooltip: {
            backgroundColor: 'rgba(11, 14, 20, 0.95)',
            titleColor: '#1FB8CD',
            bodyColor: '#E1E3E1',
            borderColor: '#1FB8CD',
            borderWidth: 2,
            cornerRadius: 12
          }
        },
        scales: {
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            ticks: { color: '#E1E3E1', font: { weight: '500' } }
          },
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            ticks: { color: '#E1E3E1', font: { weight: '500' } }
          }
        },
        animation: { duration: 1500 }
      }
    });
  }

  createBarChart(data) {
    const ctx = document.getElementById('executiveBarChart');
    if (!ctx) return;

    let chartData = data.performanceData || data.performanceTrends || [];
    let datasets = [{
      label: 'Success Rate',
      data: chartData.map(item => item.success),
      backgroundColor: '#00FF9F',
      borderColor: '#00FF9F',
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
    }];

    if (data.performanceData && data.performanceData[0].delayed !== undefined) {
      datasets.push({
        label: 'Delayed',
        data: chartData.map(item => item.delayed),
        backgroundColor: '#FFD60A',
        borderColor: '#FFD60A',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      });
    }

    this.charts.bar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: chartData.map(item => item.month || item.year || item.week),
        datasets: datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              usePointStyle: true,
              font: { size: 14, weight: '600' },
              color: '#E1E3E1',
              padding: 25
            }
          },
          tooltip: {
            backgroundColor: 'rgba(11, 14, 20, 0.95)',
            titleColor: '#1FB8CD',
            bodyColor: '#E1E3E1',
            borderColor: '#1FB8CD',
            borderWidth: 2,
            cornerRadius: 12
          }
        },
        scales: {
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            ticks: { color: '#E1E3E1', font: { weight: '500' } }
          },
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            ticks: { color: '#E1E3E1', font: { weight: '500' } }
          }
        },
        animation: { duration: 1500 }
      }
    });
  }

  createHistogramChart(data) {
    const ctx = document.getElementById('executiveHistogramChart');
    if (!ctx) return;

    const histogramData = data.timeDistribution || data.processingTimeDistribution || [];

    this.charts.histogram = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: histogramData.map(item => item.range),
        datasets: [{
          label: 'Distribution',
          data: histogramData.map(item => item.percentage),
          backgroundColor: ['#1FB8CD', '#00FF9F', '#FFD60A', '#AF52DE', '#FF2D55'],
          borderColor: ['#1FB8CD', '#00FF9F', '#FFD60A', '#AF52DE', '#FF2D55'],
          borderWidth: 3,
          borderRadius: 12,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(11, 14, 20, 0.95)',
            titleColor: '#1FB8CD',
            bodyColor: '#E1E3E1',
            borderColor: '#1FB8CD',
            borderWidth: 2,
            cornerRadius: 12
          }
        },
        scales: {
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            ticks: {
              color: '#E1E3E1',
              font: { weight: '500' },
              callback: value => value + '%'
            }
          },
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            ticks: { color: '#E1E3E1', font: { weight: '500' } }
          }
        },
        animation: { duration: 1500 }
      }
    });
  }

  // Data Grid Management
  updateDataGrid() {
    const currentData = this.data[this.currentApp][this.currentPeriod];
    const dataArray = currentData.performanceData || currentData.performanceTrends || [];
    
    this.populateGridHeaders(dataArray[0]);
    this.populateGridData(dataArray);
  }

  populateGridHeaders(sampleRow) {
    const gridHeader = document.getElementById('gridHeader');
    if (!gridHeader || !sampleRow) return;

    const headers = Object.keys(sampleRow);
    gridHeader.style.gridTemplateColumns = `repeat(${headers.length}, 1fr)`;
    
    gridHeader.innerHTML = headers.map(header => 
      `<div class="grid-cell">${header.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</div>`
    ).join('');
  }

  populateGridData(dataArray) {
    const gridBody = document.getElementById('gridBody');
    if (!gridBody) return;

    gridBody.innerHTML = '';
    
    dataArray.forEach((row, index) => {
      setTimeout(() => {
        const gridRow = document.createElement('div');
        gridRow.className = 'grid-row';
        
        const headers = Object.keys(row);
        gridRow.style.gridTemplateColumns = `repeat(${headers.length}, 1fr)`;
        
        gridRow.innerHTML = headers.map(key => {
          let value = row[key];
          if (typeof value === 'number' && value > 1000) {
            value = this.formatNumber(value);
          }
          return `<div class="grid-cell">${value}</div>`;
        }).join('');
        
        gridBody.appendChild(gridRow);
      }, index * 50);
    });
  }

  // Animation and Interaction
  triggerExecutiveEntrance() {
    const elements = document.querySelectorAll('.kpi-card, .chart-card');
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0) rotateX(0deg) scale(1)';
      }, index * 100);
    });
  }

  animateCounter(element, target, isDecimal = false) {
    const duration = 2000;
    const startTime = performance.now();
    const prefix = element.getAttribute('data-prefix') || '';
    const suffix = element.getAttribute('data-suffix') || '';
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = target * easeOut;
      
      let displayValue;
      if (isDecimal) {
        displayValue = current.toFixed(1);
      } else {
        displayValue = this.formatNumber(Math.floor(current));
      }
      
      element.textContent = `${prefix}${displayValue}${suffix}`;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }

  // Export and Utility Functions
  async initializeExportFunctions() {
    const exportBtn = document.getElementById('exportBtn');
    const printBtn = document.getElementById('printBtn');
    const exportGrid = document.getElementById('exportGrid');
    
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportDashboard());
    }
    
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
    
    if (exportGrid) {
      exportGrid.addEventListener('click', () => this.exportGridData());
    }
  }

  exportDashboard() {
    const dashboardData = {
      application: this.currentApp,
      period: this.currentPeriod,
      data: this.data[this.currentApp][this.currentPeriod],
      exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(dashboardData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ola-${this.currentApp}-${this.currentPeriod}-report.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  exportGridData() {
    const currentData = this.data[this.currentApp][this.currentPeriod];
    const dataArray = currentData.performanceData || currentData.performanceTrends || [];
    
    const csv = this.convertToCSV(dataArray);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ola-${this.currentApp}-${this.currentPeriod}-data.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  convertToCSV(data) {
    if (!data.length) return '';
    
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => row[header]).join(','))
    ].join('\n');
    
    return csvContent;
  }

  async initializeSearch() {
    const searchInput = document.getElementById('gridSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
          this.filterGridData(e.target.value);
        }, 300);
      });
    }
  }

  filterGridData(searchTerm) {
    const gridRows = document.querySelectorAll('.grid-row');
    const term = searchTerm.toLowerCase();
    
    gridRows.forEach(row => {
      const text = row.textContent.toLowerCase();
      if (text.includes(term)) {
        row.style.display = 'grid';
      } else {
        row.style.display = 'none';
      }
    });
  }

  formatNumber(num) {
    if (num >= 10000000) {
      return (num / 10000000).toFixed(1) + 'Cr';
    } else if (num >= 100000) {
      return (num / 100000).toFixed(1) + 'L';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString('en-IN');
  }
}

// Initialize Dashboard
let dashboard;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    dashboard = new OLAExecutiveDashboard();
  });
} else {
  dashboard = new OLAExecutiveDashboard();
}

// Handle window events
window.addEventListener('load', () => {
  console.log('⚡ Window fully loaded');
});

window.addEventListener('error', (event) => {
  console.error('❌ Application Error:', event.error);
});

// Export for debugging
window.dashboard = dashboard;