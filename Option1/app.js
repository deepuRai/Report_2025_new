// Executive Dashboard Application
class ExecutiveDashboard {
    constructor() {
        this.currentApp = 'customerExperience';
        this.currentPeriod = 'monthly';
        this.charts = {};
        this.chartColors = ['#00FF88', '#FFD700', '#FF4757', '#00D4FF', '#8B5DFF', '#FF8C42', '#32CD32', '#FF69B4', '#20B2AA', '#DDA0DD'];
        
        // Load application data
        this.appData = {
            "customerExperience": {
                "monthly": {
                    "executiveKPIs": {
                        "overallSuccess": 94.7,
                        "costPerTransaction": 0.023,
                        "slaAdherence": 96.8,
                        "businessImpact": 8.9
                    },
                    "performanceData": [
                        {"month": "January", "success": 92.3, "delayed": 5.8, "failed": 1.9, "avgTime": 14.5, "transactions": 485000, "cost": 11155, "satisfaction": 4.2},
                        {"month": "February", "success": 94.1, "delayed": 4.2, "failed": 1.7, "avgTime": 13.8, "transactions": 512000, "cost": 11776, "satisfaction": 4.4},
                        {"month": "March", "success": 91.8, "delayed": 6.1, "failed": 2.1, "avgTime": 15.2, "transactions": 548000, "cost": 12604, "satisfaction": 4.1},
                        {"month": "April", "success": 95.6, "delayed": 3.4, "failed": 1.0, "avgTime": 13.1, "transactions": 567000, "cost": 13041, "satisfaction": 4.6},
                        {"month": "May", "success": 93.9, "delayed": 4.7, "failed": 1.4, "avgTime": 14.0, "transactions": 589000, "cost": 13547, "satisfaction": 4.3},
                        {"month": "June", "success": 96.2, "delayed": 2.9, "failed": 0.9, "avgTime": 12.6, "transactions": 612000, "cost": 14076, "satisfaction": 4.7}
                    ],
                    "distributionData": [
                        {"category": "On-Time Success", "value": 78.5, "color": "#00FF88"},
                        {"category": "Acceptable Delay", "value": 16.2, "color": "#FFD700"},
                        {"category": "Critical Delay", "value": 3.8, "color": "#FF8C42"},
                        {"category": "Failed Delivery", "value": 1.5, "color": "#FF4757"}
                    ],
                    "timeDistribution": [
                        {"range": "0-5 min", "count": 245000, "percentage": 45.2},
                        {"range": "5-10 min", "count": 162000, "percentage": 29.8},
                        {"range": "10-15 min", "count": 89000, "percentage": 16.4},
                        {"range": "15-20 min", "count": 32000, "percentage": 5.9},
                        {"range": "20+ min", "count": 14500, "percentage": 2.7}
                    ]
                },
                "weekly": {
                    "executiveKPIs": {
                        "weeklySuccess": 95.2,
                        "processingEfficiency": 87.4,
                        "alertResponse": 96.1,
                        "systemAvailability": 99.7
                    },
                    "performanceData": [
                        {"week": "Week 1", "success": 93.8, "delayed": 4.9, "failed": 1.3, "avgTime": 13.2, "volume": 148000, "efficiency": 85.2},
                        {"week": "Week 2", "success": 95.7, "delayed": 3.1, "failed": 1.2, "avgTime": 12.8, "volume": 152000, "efficiency": 88.1},
                        {"week": "Week 3", "success": 94.1, "delayed": 4.6, "failed": 1.3, "avgTime": 13.5, "volume": 145000, "efficiency": 89.8},
                        {"week": "Week 4", "success": 97.1, "delayed": 2.2, "failed": 0.7, "avgTime": 12.1, "volume": 155000, "efficiency": 89.6}
                    ],
                    "distributionData": [
                        {"category": "Peak Performance", "value": 68.4, "color": "#00FF88"},
                        {"category": "Standard Performance", "value": 26.8, "color": "#FFD700"},
                        {"category": "Below Target", "value": 3.5, "color": "#FF8C42"},
                        {"category": "Critical Issues", "value": 1.3, "color": "#FF4757"}
                    ],
                    "timeDistribution": [
                        {"range": "0-10 min", "count": 89000, "percentage": 59.3},
                        {"range": "10-15 min", "count": 45000, "percentage": 30.0},
                        {"range": "15-20 min", "count": 12000, "percentage": 8.0},
                        {"range": "20+ min", "count": 4000, "percentage": 2.7}
                    ]
                },
                "yearly": {
                    "executiveKPIs": {
                        "annualGrowth": 18.7,
                        "costReduction": 23.4,
                        "processOptimization": 34.2,
                        "roiImprovement": 28.9
                    },
                    "performanceTrends": [
                        {"year": "2021", "success": 87.2, "transactions": 4200000, "avgCost": 0.031, "satisfaction": 3.8},
                        {"year": "2022", "success": 90.1, "transactions": 5100000, "avgCost": 0.028, "satisfaction": 4.1},
                        {"year": "2023", "success": 92.8, "transactions": 6300000, "avgCost": 0.025, "satisfaction": 4.3},
                        {"year": "2024", "success": 94.7, "transactions": 7800000, "avgCost": 0.023, "satisfaction": 4.5}
                    ],
                    "distributionData": [
                        {"category": "Excellence", "value": 45.2, "color": "#00FF88"},
                        {"category": "Good Performance", "value": 38.7, "color": "#FFD700"},
                        {"category": "Needs Improvement", "value": 12.8, "color": "#FF8C42"},
                        {"category": "Critical", "value": 3.3, "color": "#FF4757"}
                    ],
                    "timeDistribution": [
                        {"range": "0-5 min", "count": 2850000, "percentage": 48.5},
                        {"range": "5-15 min", "count": 2100000, "percentage": 35.7},
                        {"range": "15-30 min", "count": 684000, "percentage": 11.6},
                        {"range": "30+ min", "count": 246000, "percentage": 4.2}
                    ]
                }
            },
            "financialIntelligence": {
                "monthly": {
                    "executiveKPIs": {
                        "overallSuccess": 97.8,
                        "costPerReport": 0.045,
                        "complianceScore": 99.2,
                        "auditReadiness": 98.6
                    },
                    "performanceData": [
                        {"month": "January", "success": 96.5, "delayed": 2.8, "failed": 0.7, "avgTime": 8.2, "reports": 2450, "compliance": 98.9, "auditScore": 97.8},
                        {"month": "February", "success": 97.1, "delayed": 2.3, "failed": 0.6, "avgTime": 7.9, "reports": 2380, "compliance": 99.1, "auditScore": 98.2},
                        {"month": "March", "success": 95.8, "delayed": 3.4, "failed": 0.8, "avgTime": 8.6, "reports": 2680, "compliance": 98.7, "auditScore": 97.5},
                        {"month": "April", "success": 98.3, "delayed": 1.5, "failed": 0.2, "avgTime": 7.5, "reports": 2520, "compliance": 99.4, "auditScore": 98.9},
                        {"month": "May", "success": 97.9, "delayed": 1.8, "failed": 0.3, "avgTime": 7.7, "reports": 2590, "compliance": 99.2, "auditScore": 98.7},
                        {"month": "June", "success": 98.7, "delayed": 1.1, "failed": 0.2, "avgTime": 7.1, "reports": 2720, "compliance": 99.6, "auditScore": 99.1}
                    ],
                    "distributionData": [
                        {"category": "Regulatory Reports", "value": 45.2, "color": "#00FF88"},
                        {"category": "Executive Dashboards", "value": 28.7, "color": "#00D4FF"},
                        {"category": "Risk Analytics", "value": 16.8, "color": "#8B5DFF"},
                        {"category": "Compliance Tracking", "value": 9.3, "color": "#FFD700"}
                    ],
                    "processingTimeDistribution": [
                        {"range": "0-5 min", "count": 1580, "percentage": 62.1},
                        {"range": "5-10 min", "count": 680, "percentage": 26.7},
                        {"range": "10-15 min", "count": 205, "percentage": 8.1},
                        {"range": "15-20 min", "count": 58, "percentage": 2.3},
                        {"range": "20+ min", "count": 22, "percentage": 0.8}
                    ]
                },
                "weekly": {
                    "executiveKPIs": {
                        "weeklySuccess": 98.1,
                        "reportingAccuracy": 99.4,
                        "complianceRate": 100.0,
                        "systemUptime": 99.9
                    },
                    "performanceData": [
                        {"week": "Week 1", "success": 97.8, "delayed": 1.9, "failed": 0.3, "avgTime": 7.5, "volume": 620, "accuracy": 99.2},
                        {"week": "Week 2", "success": 98.4, "delayed": 1.4, "failed": 0.2, "avgTime": 7.2, "volume": 640, "accuracy": 99.5},
                        {"week": "Week 3", "success": 97.6, "delayed": 2.1, "failed": 0.3, "avgTime": 7.8, "volume": 595, "accuracy": 99.1},
                        {"week": "Week 4", "success": 98.9, "delayed": 1.0, "failed": 0.1, "avgTime": 6.9, "volume": 665, "accuracy": 99.7}
                    ],
                    "distributionData": [
                        {"category": "Critical Reports", "value": 52.8, "color": "#00FF88"},
                        {"category": "Standard Reports", "value": 31.4, "color": "#FFD700"},
                        {"category": "Monitoring", "value": 12.3, "color": "#00D4FF"},
                        {"category": "Ad-hoc", "value": 3.5, "color": "#8B5DFF"}
                    ],
                    "processingTimeDistribution": [
                        {"range": "0-5 min", "count": 1420, "percentage": 56.8},
                        {"range": "5-10 min", "count": 880, "percentage": 35.2},
                        {"range": "10-15 min", "count": 150, "percentage": 6.0},
                        {"range": "15+ min", "count": 50, "percentage": 2.0}
                    ]
                },
                "yearly": {
                    "executiveKPIs": {
                        "annualGrowth": 15.2,
                        "costReduction": 31.7,
                        "automationGains": 42.8,
                        "complianceImprovement": 8.9
                    },
                    "performanceTrends": [
                        {"year": "2021", "success": 94.2, "reports": 28900, "avgCost": 0.062, "compliance": 96.8},
                        {"year": "2022", "success": 95.8, "reports": 29800, "avgCost": 0.055, "compliance": 97.9},
                        {"year": "2023", "success": 97.1, "reports": 30200, "avgCost": 0.049, "compliance": 98.7},
                        {"year": "2024", "success": 97.8, "reports": 31400, "avgCost": 0.045, "compliance": 99.2}
                    ],
                    "distributionData": [
                        {"category": "Automated Processing", "value": 68.5, "color": "#00FF88"},
                        {"category": "Semi-Automated", "value": 23.2, "color": "#FFD700"},
                        {"category": "Manual Review", "value": 6.8, "color": "#FF8C42"},
                        {"category": "Exception Handling", "value": 1.5, "color": "#FF4757"}
                    ],
                    "processingTimeDistribution": [
                        {"range": "0-3 min", "count": 18500, "percentage": 59.0},
                        {"range": "3-10 min", "count": 9800, "percentage": 31.2},
                        {"range": "10-30 min", "count": 2450, "percentage": 7.8},
                        {"range": "30+ min", "count": 650, "percentage": 2.0}
                    ]
                }
            },
            "supplyChainOps": {
                "monthly": {
                    "executiveKPIs": {
                        "overallSuccess": 91.4,
                        "costPerUpdate": 0.018,
                        "inventoryAccuracy": 94.7,
                        "supplierPerformance": 88.9
                    },
                    "performanceData": [
                        {"month": "January", "success": 89.2, "delayed": 8.1, "failed": 2.7, "avgTime": 22.5, "updates": 15600, "accuracy": 93.2, "supplierScore": 87.1},
                        {"month": "February", "success": 91.8, "delayed": 6.4, "failed": 1.8, "avgTime": 20.8, "updates": 16200, "accuracy": 94.1, "supplierScore": 88.5},
                        {"month": "March", "success": 88.9, "delayed": 8.9, "failed": 2.2, "avgTime": 23.7, "updates": 16800, "accuracy": 92.8, "supplierScore": 86.9},
                        {"month": "April", "success": 93.1, "delayed": 5.2, "failed": 1.7, "avgTime": 19.4, "updates": 17100, "accuracy": 95.3, "supplierScore": 89.7},
                        {"month": "May", "success": 90.7, "delayed": 7.1, "failed": 2.2, "avgTime": 21.6, "updates": 17450, "accuracy": 94.0, "supplierScore": 88.2},
                        {"month": "June", "success": 94.8, "delayed": 4.1, "failed": 1.1, "avgTime": 18.9, "updates": 17890, "accuracy": 96.1, "supplierScore": 91.2}
                    ],
                    "distributionData": [
                        {"category": "Inventory Updates", "value": 42.3, "color": "#00FF88"},
                        {"category": "Supplier Tracking", "value": 28.9, "color": "#00D4FF"},
                        {"category": "Demand Forecasting", "value": 18.7, "color": "#8B5DFF"},
                        {"category": "Logistics Optimization", "value": 10.1, "color": "#FFD700"}
                    ],
                    "processingTimeDistribution": [
                        {"range": "0-15 min", "count": 4850, "percentage": 28.9},
                        {"range": "15-30 min", "count": 6720, "percentage": 40.1},
                        {"range": "30-45 min", "count": 3580, "percentage": 21.4},
                        {"range": "45-60 min", "count": 1240, "percentage": 7.4},
                        {"range": "60+ min", "count": 370, "percentage": 2.2}
                    ]
                },
                "weekly": {
                    "executiveKPIs": {
                        "weeklySuccess": 92.1,
                        "demandAccuracy": 89.7,
                        "supplierResponse": 85.4,
                        "inventoryTurnover": 12.8
                    },
                    "performanceData": [
                        {"week": "Week 1", "success": 90.8, "delayed": 7.2, "failed": 2.0, "avgTime": 21.5, "volume": 4250, "accuracy": 88.9},
                        {"week": "Week 2", "success": 92.7, "delayed": 5.8, "failed": 1.5, "avgTime": 19.8, "volume": 4420, "accuracy": 90.1},
                        {"week": "Week 3", "success": 91.2, "delayed": 6.9, "failed": 1.9, "avgTime": 20.9, "volume": 4180, "accuracy": 89.2},
                        {"week": "Week 4", "success": 93.8, "delayed": 4.9, "failed": 1.3, "avgTime": 18.7, "volume": 4580, "accuracy": 91.5}
                    ],
                    "distributionData": [
                        {"category": "Real-time Updates", "value": 58.7, "color": "#00FF88"},
                        {"category": "Batch Processing", "value": 26.4, "color": "#FFD700"},
                        {"category": "Manual Intervention", "value": 11.2, "color": "#FF8C42"},
                        {"category": "Exception Cases", "value": 3.7, "color": "#FF4757"}
                    ],
                    "processingTimeDistribution": [
                        {"range": "0-20 min", "count": 2850, "percentage": 33.4},
                        {"range": "20-40 min", "count": 3420, "percentage": 40.1},
                        {"range": "40-60 min", "count": 1680, "percentage": 19.7},
                        {"range": "60+ min", "count": 580, "percentage": 6.8}
                    ]
                },
                "yearly": {
                    "executiveKPIs": {
                        "annualGrowth": 12.8,
                        "costOptimization": 19.3,
                        "supplierImprovement": 15.7,
                        "inventoryEfficiency": 22.4
                    },
                    "performanceTrends": [
                        {"year": "2021", "success": 82.5, "updates": 180000, "avgCost": 0.025, "accuracy": 87.2},
                        {"year": "2022", "success": 86.8, "updates": 195000, "avgCost": 0.022, "accuracy": 90.1},
                        {"year": "2023", "success": 89.2, "updates": 208000, "avgCost": 0.020, "accuracy": 92.8},
                        {"year": "2024", "success": 91.4, "updates": 223000, "avgCost": 0.018, "accuracy": 94.7}
                    ],
                    "distributionData": [
                        {"category": "Automated Systems", "value": 61.8, "color": "#00FF88"},
                        {"category": "Hybrid Processing", "value": 24.7, "color": "#FFD700"},
                        {"category": "Legacy Systems", "value": 10.2, "color": "#FF8C42"},
                        {"category": "Emergency Processing", "value": 3.3, "color": "#FF4757"}
                    ],
                    "processingTimeDistribution": [
                        {"range": "0-30 min", "count": 125000, "percentage": 56.1},
                        {"range": "30-60 min", "count": 67000, "percentage": 30.0},
                        {"range": "1-2 hours", "count": 22500, "percentage": 10.1},
                        {"range": "2+ hours", "count": 8500, "percentage": 3.8}
                    ]
                }
            }
        };
        
        this.init();
    }

    init() {
        this.startLoadingSequence();
        this.setupEventListeners();
        
        setTimeout(() => {
            this.hideLoadingOverlay();
            this.loadDashboard();
            this.updateLastUpdated();
        }, 3500);
    }

    startLoadingSequence() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        loadingOverlay.classList.remove('hidden');
    }

    hideLoadingOverlay() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        loadingOverlay.classList.add('hidden');
    }

    setupEventListeners() {
        // Application selection listeners
        document.querySelectorAll('.app-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const appName = card.getAttribute('data-app');
                this.switchApplication(appName);
            });
        });

        // Period navigation listeners
        document.querySelectorAll('.period-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const period = tab.getAttribute('data-period');
                this.switchPeriod(period);
            });
        });

        // Refresh button listener
        document.querySelector('[data-action="refresh"]')?.addEventListener('click', () => {
            this.refreshData();
        });

        // Export buttons listeners
        document.querySelectorAll('[data-action="export"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.exportData(e.target.closest('.chart-card, .executive-card'));
            });
        });

        // Window resize listener for responsive charts
        window.addEventListener('resize', this.debounce(() => {
            this.resizeCharts();
        }, 300));
    }

    switchApplication(appName) {
        if (this.currentApp === appName) return;
        
        this.currentApp = appName;
        
        // Update active app card
        document.querySelectorAll('.app-card').forEach(card => {
            card.classList.remove('active');
        });
        document.querySelector(`[data-app="${appName}"]`).classList.add('active');
        
        // Update dashboard with animation
        this.animateTransition(() => {
            this.loadDashboard();
        });
    }

    switchPeriod(period) {
        if (this.currentPeriod === period) return;
        
        this.currentPeriod = period;
        
        // Update active period tab
        document.querySelectorAll('.period-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-period="${period}"]`).classList.add('active');
        
        // Update dashboard with animation
        this.animateTransition(() => {
            this.loadDashboard();
        });
    }

    animateTransition(callback) {
        const sections = ['.kpi-section', '.charts-section', '.data-grid-section'];
        
        sections.forEach((selector, index) => {
            const section = document.querySelector(selector);
            if (section) {
                section.style.opacity = '0';
                section.style.transform = 'translateY(30px)';
                section.style.transition = 'all 0.4s ease-out';
                
                setTimeout(() => {
                    if (index === 0) callback(); // Execute callback on first section
                    section.style.opacity = '1';
                    section.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }

    loadDashboard() {
        this.updateKPIs();
        this.updateCharts();
        this.updateDataGrid();
        this.updateChartTitles();
    }

    updateKPIs() {
        const data = this.appData[this.currentApp][this.currentPeriod];
        const kpiContainer = document.getElementById('kpiCards');
        
        if (!data.executiveKPIs || !kpiContainer) return;
        
        const kpiData = this.getKPIData(data.executiveKPIs);
        
        kpiContainer.innerHTML = '';
        
        kpiData.forEach((kpi, index) => {
            const kpiCard = this.createKPICard(kpi);
            kpiContainer.appendChild(kpiCard);
            
            // Animate KPI cards
            setTimeout(() => {
                kpiCard.classList.add('slideInUp');
            }, index * 150);
        });
    }

    getKPIData(kpis) {
        const kpiConfigs = {
            monthly: [
                { key: 'overallSuccess', title: 'Overall Success Rate', suffix: '%', icon: 'trending_up' },
                { key: 'costPerTransaction', title: 'Cost Per Transaction', prefix: '$', suffix: '', icon: 'attach_money' },
                { key: 'slaAdherence', title: 'SLA Adherence', suffix: '%', icon: 'schedule' },
                { key: 'businessImpact', title: 'Business Impact Score', suffix: '/10', icon: 'star' }
            ],
            weekly: [
                { key: 'weeklySuccess', title: 'Weekly Success Rate', suffix: '%', icon: 'trending_up' },
                { key: 'processingEfficiency', title: 'Processing Efficiency', suffix: '%', icon: 'speed' },
                { key: 'alertResponse', title: 'Alert Response', suffix: '%', icon: 'notifications' },
                { key: 'systemAvailability', title: 'System Availability', suffix: '%', icon: 'cloud_done' }
            ],
            yearly: [
                { key: 'annualGrowth', title: 'Annual Growth', suffix: '%', icon: 'show_chart' },
                { key: 'costReduction', title: 'Cost Reduction', suffix: '%', icon: 'savings' },
                { key: 'processOptimization', title: 'Process Optimization', suffix: '%', icon: 'tune' },
                { key: 'roiImprovement', title: 'ROI Improvement', suffix: '%', icon: 'trending_up' }
            ]
        };
        
        const configs = kpiConfigs[this.currentPeriod] || kpiConfigs.monthly;
        
        return configs.map(config => ({
            title: config.title,
            value: kpis[config.key] || 0,
            prefix: config.prefix || '',
            suffix: config.suffix,
            icon: config.icon,
            change: this.calculateChange(kpis[config.key])
        }));
    }

    calculateChange(value) {
        // Simulate percentage change
        const change = (Math.random() - 0.5) * 10;
        return {
            value: change.toFixed(1),
            positive: change > 0
        };
    }

    createKPICard(kpi) {
        const card = document.createElement('div');
        card.className = 'kpi-card';
        
        card.innerHTML = `
            <div class="kpi-header">
                <div class="kpi-title">${kpi.title}</div>
                <div class="kpi-icon">
                    <span class="material-icons">${kpi.icon}</span>
                </div>
            </div>
            <div class="kpi-value">${kpi.prefix}${kpi.value}${kpi.suffix}</div>
            <div class="kpi-change ${kpi.change.positive ? 'positive' : 'negative'}">
                ${kpi.change.positive ? '+' : ''}${kpi.change.value}% vs last period
            </div>
        `;
        
        return card;
    }

    updateCharts() {
        this.destroyExistingCharts();
        
        setTimeout(() => {
            this.createPerformancePieChart();
            this.createPerformanceLineChart();
            this.createPerformanceBarChart();
            this.createTimeHistogram();
        }, 200);
    }

    destroyExistingCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        this.charts = {};
    }

    createPerformancePieChart() {
        const ctx = document.getElementById('performancePieChart');
        if (!ctx) return;
        
        const data = this.appData[this.currentApp][this.currentPeriod];
        const chartData = data.distributionData || this.getDefaultDistributionData();
        
        this.charts.pieChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: chartData.map(item => item.category),
                datasets: [{
                    data: chartData.map(item => item.value),
                    backgroundColor: chartData.map(item => item.color),
                    borderWidth: 3,
                    borderColor: '#1F2937',
                    hoverBorderWidth: 5,
                    hoverBorderColor: '#00D4FF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#E5E7EB',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            padding: 20,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(31, 41, 55, 0.95)',
                        titleColor: '#E5E7EB',
                        bodyColor: '#E5E7EB',
                        borderColor: '#00D4FF',
                        borderWidth: 1,
                        cornerRadius: 8,
                        displayColors: true
                    }
                },
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 1500,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    createPerformanceLineChart() {
        const ctx = document.getElementById('performanceLineChart');
        if (!ctx) return;
        
        const data = this.appData[this.currentApp][this.currentPeriod];
        let performanceData = data.performanceData || data.performanceTrends || [];
        
        if (performanceData.length === 0) {
            performanceData = this.getDefaultPerformanceData();
        }
        
        const labels = performanceData.map(item => item.month || item.week || item.year || 'N/A');
        const successData = performanceData.map(item => item.success || 0);
        const delayedData = performanceData.map(item => item.delayed || 0);
        
        this.charts.lineChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Success Rate (%)',
                    data: successData,
                    borderColor: '#00FF88',
                    backgroundColor: 'rgba(0, 255, 136, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#00FF88',
                    pointBorderColor: '#1F2937',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }, {
                    label: 'Delayed (%)',
                    data: delayedData,
                    borderColor: '#FFD700',
                    backgroundColor: 'rgba(255, 215, 0, 0.1)',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4,
                    pointBackgroundColor: '#FFD700',
                    pointBorderColor: '#1F2937',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#E5E7EB',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(31, 41, 55, 0.95)',
                        titleColor: '#E5E7EB',
                        bodyColor: '#E5E7EB',
                        borderColor: '#00D4FF',
                        borderWidth: 1,
                        cornerRadius: 8
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)',
                            borderColor: 'rgba(255, 255, 255, 0.2)'
                        },
                        ticks: {
                            color: '#9CA3AF',
                            font: {
                                family: 'Inter',
                                size: 11
                            }
                        }
                    },
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)',
                            borderColor: 'rgba(255, 255, 255, 0.2)'
                        },
                        ticks: {
                            color: '#9CA3AF',
                            font: {
                                family: 'Inter',
                                size: 11
                            },
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    createPerformanceBarChart() {
        const ctx = document.getElementById('performanceBarChart');
        if (!ctx) return;
        
        const data = this.appData[this.currentApp][this.currentPeriod];
        let performanceData = data.performanceData || data.performanceTrends || [];
        
        if (performanceData.length === 0) {
            performanceData = this.getDefaultPerformanceData();
        }
        
        const labels = performanceData.map(item => item.month || item.week || item.year || 'N/A');
        const values = performanceData.map(item => {
            return item.transactions || item.reports || item.updates || item.volume || 0;
        });
        
        this.charts.barChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: this.getVolumeLabel(),
                    data: values,
                    backgroundColor: this.chartColors.slice(0, values.length).map(color => color + '80'),
                    borderColor: this.chartColors.slice(0, values.length),
                    borderWidth: 2,
                    borderRadius: 6,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#E5E7EB',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(31, 41, 55, 0.95)',
                        titleColor: '#E5E7EB',
                        bodyColor: '#E5E7EB',
                        borderColor: '#00D4FF',
                        borderWidth: 1,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.parsed.y.toLocaleString();
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#9CA3AF',
                            font: {
                                family: 'Inter',
                                size: 11
                            }
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)',
                            borderColor: 'rgba(255, 255, 255, 0.2)'
                        },
                        ticks: {
                            color: '#9CA3AF',
                            font: {
                                family: 'Inter',
                                size: 11
                            },
                            callback: function(value) {
                                if (value >= 1000000) {
                                    return (value / 1000000).toFixed(1) + 'M';
                                } else if (value >= 1000) {
                                    return (value / 1000).toFixed(0) + 'K';
                                }
                                return value.toLocaleString();
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeInOutBounce'
                }
            }
        });
    }

    createTimeHistogram() {
        const ctx = document.getElementById('timeHistogram');
        if (!ctx) return;
        
        const data = this.appData[this.currentApp][this.currentPeriod];
        const timeData = data.timeDistribution || data.processingTimeDistribution || this.getDefaultTimeDistribution();
        
        this.charts.histogram = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: timeData.map(item => item.range),
                datasets: [{
                    label: 'Count',
                    data: timeData.map(item => item.count),
                    backgroundColor: 'rgba(139, 93, 255, 0.6)',
                    borderColor: '#8B5DFF',
                    borderWidth: 2,
                    borderRadius: 4,
                }, {
                    label: 'Percentage',
                    data: timeData.map(item => item.percentage),
                    type: 'line',
                    borderColor: '#00D4FF',
                    backgroundColor: 'rgba(0, 212, 255, 0.1)',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4,
                    yAxisID: 'y1',
                    pointBackgroundColor: '#00D4FF',
                    pointBorderColor: '#1F2937',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#E5E7EB',
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(31, 41, 55, 0.95)',
                        titleColor: '#E5E7EB',
                        bodyColor: '#E5E7EB',
                        borderColor: '#00D4FF',
                        borderWidth: 1,
                        cornerRadius: 8
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#9CA3AF',
                            font: {
                                family: 'Inter',
                                size: 11
                            }
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)',
                            borderColor: 'rgba(255, 255, 255, 0.2)'
                        },
                        ticks: {
                            color: '#9CA3AF',
                            font: {
                                family: 'Inter',
                                size: 11
                            },
                            callback: function(value) {
                                if (value >= 1000000) {
                                    return (value / 1000000).toFixed(1) + 'M';
                                } else if (value >= 1000) {
                                    return (value / 1000).toFixed(0) + 'K';
                                }
                                return value.toLocaleString();
                            }
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            drawOnChartArea: false,
                        },
                        ticks: {
                            color: '#9CA3AF',
                            font: {
                                family: 'Inter',
                                size: 11
                            },
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    updateDataGrid() {
        const data = this.appData[this.currentApp][this.currentPeriod];
        const performanceData = data.performanceData || data.performanceTrends || [];
        
        this.populateDataTable(performanceData);
    }

    populateDataTable(data) {
        const tableHeader = document.getElementById('tableHeader');
        const tableBody = document.getElementById('tableBody');
        
        if (!tableHeader || !tableBody || data.length === 0) return;
        
        // Generate headers based on data structure
        const headers = this.generateTableHeaders(data[0]);
        tableHeader.innerHTML = `<tr>${headers.map(header => `<th>${header}</th>`).join('')}</tr>`;
        
        // Generate rows
        tableBody.innerHTML = '';
        data.forEach((row, index) => {
            const tr = document.createElement('tr');
            tr.innerHTML = headers.map(header => {
                const value = row[this.getRowKey(header)];
                return `<td>${this.formatTableValue(value, header)}</td>`;
            }).join('');
            
            // Animate row appearance
            setTimeout(() => {
                tableBody.appendChild(tr);
                tr.classList.add('slideInUp');
            }, index * 100);
        });
    }

    generateTableHeaders(sampleRow) {
        const keyMappings = {
            month: 'Period',
            week: 'Period',
            year: 'Period',
            success: 'Success Rate (%)',
            delayed: 'Delayed (%)',
            failed: 'Failed (%)',
            avgTime: 'Avg Time (min)',
            transactions: 'Transactions',
            reports: 'Reports',
            updates: 'Updates',
            volume: 'Volume',
            cost: 'Cost ($)',
            satisfaction: 'Satisfaction',
            compliance: 'Compliance (%)',
            accuracy: 'Accuracy (%)',
            efficiency: 'Efficiency (%)',
            avgCost: 'Avg Cost ($)',
            supplierScore: 'Supplier Score',
            auditScore: 'Audit Score'
        };
        
        return Object.keys(sampleRow).map(key => keyMappings[key] || key);
    }

    getRowKey(header) {
        const reverseMapping = {
            'Period': this.currentPeriod === 'monthly' ? 'month' : this.currentPeriod === 'weekly' ? 'week' : 'year',
            'Success Rate (%)': 'success',
            'Delayed (%)': 'delayed',
            'Failed (%)': 'failed',
            'Avg Time (min)': 'avgTime',
            'Transactions': 'transactions',
            'Reports': 'reports',
            'Updates': 'updates',
            'Volume': 'volume',
            'Cost ($)': 'cost',
            'Satisfaction': 'satisfaction',
            'Compliance (%)': 'compliance',
            'Accuracy (%)': 'accuracy',
            'Efficiency (%)': 'efficiency',
            'Avg Cost ($)': 'avgCost',
            'Supplier Score': 'supplierScore',
            'Audit Score': 'auditScore'
        };
        
        return reverseMapping[header] || header.toLowerCase();
    }

    formatTableValue(value, header) {
        if (typeof value === 'number') {
            if (header.includes('%')) {
                return value.toFixed(1) + '%';
            } else if (header.includes('$')) {
                return '$' + value.toLocaleString();
            } else if (header.includes('min')) {
                return value.toFixed(1);
            } else if (value > 1000) {
                return value.toLocaleString();
            } else {
                return value.toFixed(1);
            }
        }
        return value || 'N/A';
    }

    updateChartTitles() {
        const titles = this.getChartTitles();
        
        document.getElementById('pieChartTitle').textContent = titles.pie.title;
        document.getElementById('pieChartSubtitle').textContent = titles.pie.subtitle;
        document.getElementById('lineChartTitle').textContent = titles.line.title;
        document.getElementById('lineChartSubtitle').textContent = titles.line.subtitle;
        document.getElementById('barChartTitle').textContent = titles.bar.title;
        document.getElementById('barChartSubtitle').textContent = titles.bar.subtitle;
        document.getElementById('histogramTitle').textContent = titles.histogram.title;
        document.getElementById('histogramSubtitle').textContent = titles.histogram.subtitle;
        document.getElementById('gridTitle').textContent = titles.grid.title;
        document.getElementById('gridSubtitle').textContent = titles.grid.subtitle;
    }

    getChartTitles() {
        const appNames = {
            customerExperience: 'Customer Experience',
            financialIntelligence: 'Financial Intelligence',
            supplyChainOps: 'Supply Chain Operations'
        };
        
        const periodNames = {
            monthly: 'Monthly',
            weekly: 'Weekly',
            yearly: 'Yearly'
        };
        
        const appName = appNames[this.currentApp];
        const periodName = periodNames[this.currentPeriod];
        
        return {
            pie: {
                title: `${appName} Distribution`,
                subtitle: `${periodName} Performance Breakdown`
            },
            line: {
                title: `${appName} Trends`,
                subtitle: `${periodName} Performance Analysis`
            },
            bar: {
                title: `${appName} Volume`,
                subtitle: `${periodName} Comparative Analysis`
            },
            histogram: {
                title: `Processing Time Distribution`,
                subtitle: `${periodName} Performance Histogram`
            },
            grid: {
                title: `${appName} Details`,
                subtitle: `${periodName} Executive Metrics`
            }
        };
    }

    getVolumeLabel() {
        const labels = {
            customerExperience: 'Transactions',
            financialIntelligence: 'Reports',
            supplyChainOps: 'Updates'
        };
        
        return labels[this.currentApp] || 'Volume';
    }

    getDefaultDistributionData() {
        return [
            { category: 'Success', value: 85, color: '#00FF88' },
            { category: 'Warning', value: 10, color: '#FFD700' },
            { category: 'Error', value: 5, color: '#FF4757' }
        ];
    }

    getDefaultPerformanceData() {
        return [
            { month: 'Jan', success: 85, delayed: 10 },
            { month: 'Feb', success: 90, delayed: 7 },
            { month: 'Mar', success: 88, delayed: 9 },
            { month: 'Apr', success: 92, delayed: 5 }
        ];
    }

    getDefaultTimeDistribution() {
        return [
            { range: '0-10min', count: 1000, percentage: 40 },
            { range: '10-30min', count: 800, percentage: 32 },
            { range: '30-60min', count: 500, percentage: 20 },
            { range: '60min+', count: 200, percentage: 8 }
        ];
    }

    refreshData() {
        this.animateTransition(() => {
            this.loadDashboard();
        });
        
        // Show loading state briefly
        const refreshBtn = document.querySelector('[data-action="refresh"]');
        const originalText = refreshBtn.innerHTML;
        refreshBtn.innerHTML = '<span class="material-icons">hourglass_empty</span><span>Refreshing...</span>';
        refreshBtn.disabled = true;
        
        setTimeout(() => {
            refreshBtn.innerHTML = originalText;
            refreshBtn.disabled = false;
        }, 2000);
    }

    exportData(element) {
        // Simulate export functionality
        const exportBtn = element.querySelector('[data-action="export"]');
        const originalIcon = exportBtn.innerHTML;
        
        exportBtn.innerHTML = '<span class="material-icons">cloud_download</span>';
        exportBtn.style.color = '#00FF88';
        
        setTimeout(() => {
            exportBtn.innerHTML = originalIcon;
            exportBtn.style.color = '';
        }, 1500);
    }

    resizeCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart) {
                chart.resize();
            }
        });
    }

    updateLastUpdated() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const dateString = now.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        document.getElementById('lastUpdated').textContent = `${dateString} ${timeString}`;
    }

    debounce(func, wait) {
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
}

// Initialize the Executive Dashboard
document.addEventListener('DOMContentLoaded', () => {
    new ExecutiveDashboard();
});