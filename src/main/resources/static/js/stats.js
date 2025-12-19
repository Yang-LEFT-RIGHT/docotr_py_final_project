// js/stats.js - 统计分析JavaScript（信息管理系博士生任务领取分析）

// 定义全局函数供HTML调用
function changePeriod(period) {
    if (window.statsManager) {
        window.statsManager.changePeriod(period);
    }
}

function changeGradeChartType(type) {
    if (window.statsManager) {
        window.statsManager.changeGradeChartType(type);
    }
}

function changeUnassignedAnalysis(analysis) {
    if (window.statsManager) {
        window.statsManager.changeUnassignedAnalysis(analysis);
    }
}

function changeTrendPeriod(period) {
    if (window.statsManager) {
        window.statsManager.changeTrendPeriod(period);
    }
}

function refreshStats() {
    if (window.statsManager) {
        window.statsManager.refreshStats();
    }
}

function exportReport() {
    if (window.statsManager) {
        window.statsManager.exportReport();
    }
}

function exportUnassignedData() {
    if (window.statsManager) {
        window.statsManager.exportUnassignedData();
    }
}

function exportStandardData() {
    if (window.statsManager) {
        window.statsManager.exportStandardData();
    }
}

function assignTask(studentId) {
    if (window.statsManager) {
        window.statsManager.assignTask(studentId);
    }
}

function logout() {
    if (confirm('确定要退出登录吗？')) {
        localStorage.removeItem('docim_user');
        window.location.href = 'index.html';
    }
}

// 主类定义
class StatsManager {
    constructor() {
        this.currentPeriod = 'month';
        this.gradeChartType = 'count';
        this.unassignedAnalysis = 'grade';
        this.trendPeriod = '6months';
        
        // 图表实例变量
        this.assignmentChart = null;
        this.gradeChart = null;
        this.taskTypeChart = null;
        this.unassignedChart = null;
        this.trendChart = null;
        
        this.statsData = null;
        this.init();
    }
    
    init() {
        console.log('信息管理系博士生任务领取分析页面初始化');
        
        try {
            // 检查登录状态
            if (!this.checkAuth()) {
                return;
            }
            
            // 加载数据
            this.loadStatsData();
            
            // 绑定事件
            this.bindEvents();
            
            // 初始化图表
            this.initCharts();
            
            // 渲染表格数据
            this.renderTables();
            
            // 更新UI
            this.updateUI();
            
            console.log('统计分析页面初始化完成');
            
        } catch (error) {
            console.error('统计分析页面初始化失败:', error);
            this.showError('页面初始化失败，请刷新重试');
        }
    }
    
    checkAuth() {
        try {
            // 简单的认证检查，可以根据实际需求修改
            const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true' || 
                              localStorage.getItem('docim_user') !== null;
            
            if (!isLoggedIn) {
                console.warn('用户未登录，跳转到登录页');
                window.location.href = 'index.html';
                return false;
            }
            
            return true;
            
        } catch (error) {
            console.error('认证检查失败:', error);
            return false;
        }
    }
    
    bindEvents() {
        console.log('绑定统计分析事件...');
        
        try {
            // 时间周期选择器
            const periodButtons = document.querySelectorAll('.period-btn');
            if (periodButtons) {
                periodButtons.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        const period = e.target.getAttribute('data-period');
                        if (period) {
                            this.changePeriod(period);
                        }
                    });
                });
            }
            
            // 图表类型切换按钮
            const chartButtons = document.querySelectorAll('.chart-btn');
            if (chartButtons) {
                chartButtons.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        const type = e.target.getAttribute('data-type');
                        const analysis = e.target.getAttribute('data-analysis');
                        const period = e.target.getAttribute('data-period');
                        
                        if (type) {
                            this.changeGradeChartType(type);
                        } else if (analysis) {
                            this.changeUnassignedAnalysis(analysis);
                        } else if (period) {
                            this.changeTrendPeriod(period);
                        }
                    });
                });
            }
            
            // 刷新按钮
            const refreshBtn = document.querySelector('[onclick="refreshStats()"]');
            if (refreshBtn) {
                refreshBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.refreshStats();
                });
            }
            
        } catch (error) {
            console.error('绑定事件失败:', error);
        }
    }
    
    loadStatsData() {
        console.log('加载信息管理系博士生任务领取统计数据...');
        
        // 信息管理系博士生任务领取统计数据
        this.statsData = {
            // 基本统计数据（使用整数）
            totalStudents: 48,
            assignedStudents: 36,
            unassignedStudents: 12,
            assignedTasks: 65,
            completedTasks: 52,
            inProgressTasks: 10,
            pendingTasks: 3,
            standardStudents: 28,
            
            // 博士生任务领取分布
            assignmentDistribution: [
                { type: '已领取任务', count: 36, percentage: 75, color: '#2ecc71' },
                { type: '未领取任务', count: 12, percentage: 25, color: '#e74c3c' }
            ],
            
            // 各年级统计（使用整数）
            gradeStats: [
                { grade: '2024级', total: 12, assigned: 10, unassigned: 2, tasks: 18, avgTasks: 1.5 },
                { grade: '2023级', total: 15, assigned: 12, unassigned: 3, tasks: 22, avgTasks: 1.5 },
                { grade: '2022级', total: 10, assigned: 8, unassigned: 2, tasks: 15, avgTasks: 1.5 },
                { grade: '2021级', total: 8, assigned: 5, unassigned: 3, tasks: 8, avgTasks: 1.0 },
                { grade: '2020级', total: 3, assigned: 1, unassigned: 2, tasks: 1, avgTasks: 1.0 }
            ],
            
            // 任务类型分布
            taskTypeDistribution: [
                { type: '课程助教', count: 28, percentage: 43.1, color: '#3498db' },
                { type: '论文指导', count: 18, percentage: 27.7, color: '#9b59b6' },
                { type: '实验室管理', count: 10, percentage: 15.4, color: '#2ecc71' },
                { type: '行政协助', count: 5, percentage: 7.7, color: '#f1c40f' },
                { type: '科研协助', count: 4, percentage: 6.2, color: '#e74c3c' }
            ],
            
            // 未领取学生年级分布
            unassignedByGrade: [
                { grade: '2024级', count: 2, percentage: 16.7, color: '#3498db' },
                { grade: '2023级', count: 3, percentage: 25.0, color: '#2ecc71' },
                { grade: '2022级', count: 2, percentage: 16.7, color: '#9b59b6' },
                { grade: '2021级', count: 3, percentage: 25.0, color: '#f1c40f' },
                { grade: '2020级', count: 2, percentage: 16.7, color: '#e74c3c' }
            ],
            
            // 未领取学生培养模式分布
            unassignedByAdmission: [
                { admission: '申请-考核制', count: 5, percentage: 41.7, color: '#3498db' },
                { admission: '招考制', count: 4, percentage: 33.3, color: '#2ecc71' },
                { admission: '直博生', count: 3, percentage: 25.0, color: '#9b59b6' }
            ],
            
            // 时间趋势数据
            trendData: {
                last6Months: {
                    months: ['9月', '10月', '11月', '12月', '1月', '2月'],
                    assigned: [8, 10, 12, 15, 16, 20],
                    completed: [6, 8, 10, 12, 14, 18],
                    unassigned: [5, 4, 3, 2, 2, 1]
                }
            },
            
            // 未领取学生名单（删除未领取原因和备注字段）
            unassignedStudents: [
                { id: '20230001', name: '张三', grade: '2023级', admission: '申请-考核制' },
                { id: '20230012', name: '李四', grade: '2023级', admission: '招考制' },
                { id: '20220025', name: '王五', grade: '2022级', admission: '直博生' },
                { id: '20230034', name: '赵六', grade: '2023级', admission: '申请-考核制' },
                { id: '20220048', name: '孙七', grade: '2022级', admission: '招考制' },
                { id: '20230056', name: '周八', grade: '2023级', admission: '申请-考核制' },
                { id: '20220067', name: '吴九', grade: '2022级', admission: '直博生' },
                { id: '20230078', name: '郑十', grade: '2023级', admission: '招考制' },
                { id: '20220089', name: '钱一', grade: '2022级', admission: '申请-考核制' },
                { id: '20230092', name: '刘二', grade: '2023级', admission: '招考制' },
                { id: '20220105', name: '陈三', grade: '2022级', admission: '直博生' },
                { id: '20230117', name: '杨四', grade: '2023级', admission: '申请-考核制' }
            ],
            
            // 任务达标博士生列表
            standardStudents: [
                { id: '20220015', name: '张明', grade: '2022级', admission: '申请-考核制', assigned: 4, completed: 4, status: '全部完成' },
                { id: '20220023', name: '李华', grade: '2022级', admission: '招考制', assigned: 3, completed: 3, status: '全部完成' },
                { id: '20230007', name: '王芳', grade: '2023级', admission: '直博生', assigned: 3, completed: 3, status: '全部完成' },
                { id: '20220031', name: '赵伟', grade: '2022级', admission: '申请-考核制', assigned: 3, completed: 2, status: '进行中' },
                { id: '20230019', name: '刘洋', grade: '2023级', admission: '招考制', assigned: 2, completed: 2, status: '全部完成' },
                { id: '20220042', name: '孙丽', grade: '2022级', admission: '直博生', assigned: 2, completed: 2, status: '全部完成' },
                { id: '20230028', name: '周强', grade: '2023级', admission: '申请-考核制', assigned: 2, completed: 1, status: '进行中' },
                { id: '20220056', name: '吴静', grade: '2022级', admission: '招考制', assigned: 2, completed: 1, status: '进行中' },
                { id: '20230035', name: '郑磊', grade: '2023级', admission: '直博生', assigned: 1, completed: 1, status: '全部完成' },
                { id: '20220064', name: '钱敏', grade: '2022级', admission: '申请-考核制', assigned: 1, completed: 1, status: '全部完成' }
            ]
        };
        
        this.updateStats();
    }
    
    updateStats() {
        console.log('更新统计数据，周期:', this.currentPeriod);
        
        try {
            // 根据当前周期更新数据（使用整数）
            let totalStudents = 48;
            let assignedStudents = 36;
            let unassignedStudents = 12;
            let assignedTasks = 65;
            let completedTasks = 52;
            let inProgressTasks = 10;
            let pendingTasks = 3;
            let avgTasks = 1.8;
            let assignmentRate = '75%';
            let standardStudents = 28;
            
            switch(this.currentPeriod) {
                case 'month':
                    // 使用默认值
                    break;
                case 'quarter':
                    totalStudents = 52;
                    assignedStudents = 42;
                    unassignedStudents = 10;
                    assignedTasks = 85;
                    completedTasks = 70;
                    inProgressTasks = 12;
                    pendingTasks = 3;
                    avgTasks = 2.0;
                    assignmentRate = '81%';
                    standardStudents = 35;
                    break;
                case 'year':
                    totalStudents = 68;
                    assignedStudents = 58;
                    unassignedStudents = 10;
                    assignedTasks = 125;
                    completedTasks = 105;
                    inProgressTasks = 15;
                    pendingTasks = 5;
                    avgTasks = 2.1;
                    assignmentRate = '85%';
                    standardStudents = 52;
                    break;
            }
            
            // 更新关键指标显示
            this.updateElementText('totalStudents', totalStudents);
            this.updateElementText('assignedStudents', assignedStudents);
            this.updateElementText('unassignedStudents', unassignedStudents);
            this.updateElementText('assignmentRate', assignmentRate);
            this.updateElementText('assignedTasks', assignedTasks);
            this.updateElementText('completedTasks', completedTasks);
            this.updateElementText('inProgressTasks', inProgressTasks);
            this.updateElementText('pendingTasks', pendingTasks);
            this.updateElementText('avgTasksPerStudent', avgTasks.toFixed(1));
            this.updateElementText('taskStandardRate', standardStudents);
            
            // 更新图表数据
            this.updateCharts();
            
        } catch (error) {
            console.error('更新统计数据失败:', error);
        }
    }
    
    updateElementText(elementId, text) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = text;
        }
    }
    
    initCharts() {
        console.log('初始化图表...');
        
        try {
            // 初始化博士生任务领取分布图
            this.initAssignmentChart();
            
            // 初始化各年级任务领取情况图
            this.initGradeChart();
            
            // 初始化任务类型分布图
            this.initTaskTypeChart();
            
            // 初始化未领取任务学生分析图
            this.initUnassignedChart();
            
            // 初始化时间趋势图
            this.initTrendChart();
            
        } catch (error) {
            console.error('初始化图表失败:', error);
        }
    }
    
    initAssignmentChart() {
        try {
            const ctx = document.getElementById('assignmentChart');
            if (!ctx) return;
            
            const data = {
                labels: this.statsData.assignmentDistribution.map(item => item.type),
                datasets: [{
                    data: this.statsData.assignmentDistribution.map(item => item.count),
                    backgroundColor: this.statsData.assignmentDistribution.map(item => item.color),
                    borderColor: this.statsData.assignmentDistribution.map(item => this.adjustColor(item.color, -20)),
                    borderWidth: 2,
                    hoverOffset: 15
                }]
            };
            
            const config = {
                type: 'doughnut',
                data: data,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '60%',
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            callbacks: {
                                label: (context) => {
                                    const label = context.label || '';
                                    const value = context.parsed;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = Math.round((value / total) * 100);
                                    return `${label}: ${value}人 (${percentage}%)`;
                                }
                            }
                        }
                    }
                }
            };
            
            this.assignmentChart = new Chart(ctx.getContext('2d'), config);
            
            // 更新图例
            this.updateAssignmentLegend();
            
        } catch (error) {
            console.error('初始化任务领取分布图失败:', error);
        }
    }
    
    updateAssignmentLegend() {
        try {
            const legend = document.getElementById('assignmentLegend');
            if (!legend) return;
            
            legend.innerHTML = this.statsData.assignmentDistribution.map(item => `
                <div class="legend-item">
                    <span class="legend-color" style="background-color: ${item.color}"></span>
                    <span>${item.type}: ${item.count}人 (${item.percentage}%)</span>
                </div>
            `).join('');
            
        } catch (error) {
            console.error('更新图例失败:', error);
        }
    }
    
    initGradeChart() {
        try {
            const ctx = document.getElementById('gradeChart');
            if (!ctx) return;
            
            const data = {
                labels: this.statsData.gradeStats.map(item => item.grade),
                datasets: [{
                    label: '已领取人数',
                    data: this.statsData.gradeStats.map(item => item.assigned),
                    backgroundColor: 'rgba(52, 152, 219, 0.8)',
                    borderColor: 'rgb(52, 152, 219)',
                    borderWidth: 1
                }]
            };
            
            const config = {
                type: 'bar',
                data: data,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            callbacks: {
                                label: (context) => {
                                    return `已领取: ${context.parsed.y}人`;
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 1,
                                callback: (value) => {
                                    return value + '人';
                                }
                            }
                        }
                    }
                }
            };
            
            this.gradeChart = new Chart(ctx.getContext('2d'), config);
            
        } catch (error) {
            console.error('初始化年级图表失败:', error);
        }
    }
    
    initTaskTypeChart() {
        try {
            const ctx = document.getElementById('taskTypeChart');
            if (!ctx) return;
            
            const data = {
                labels: this.statsData.taskTypeDistribution.map(item => item.type),
                datasets: [{
                    data: this.statsData.taskTypeDistribution.map(item => item.count),
                    backgroundColor: this.statsData.taskTypeDistribution.map(item => item.color),
                    borderColor: this.statsData.taskTypeDistribution.map(item => this.adjustColor(item.color, -20)),
                    borderWidth: 2
                }]
            };
            
            const config = {
                type: 'pie',
                data: data,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            callbacks: {
                                label: (context) => {
                                    const label = context.label || '';
                                    const value = context.parsed;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = Math.round((value / total) * 100);
                                    return `${label}: ${value}个 (${percentage}%)`;
                                }
                            }
                        }
                    }
                }
            };
            
            this.taskTypeChart = new Chart(ctx.getContext('2d'), config);
            
            // 更新图例
            this.updateTaskTypeLegend();
            
        } catch (error) {
            console.error('初始化任务类型图表失败:', error);
        }
    }
    
    updateTaskTypeLegend() {
        try {
            const legend = document.getElementById('taskTypeLegend');
            if (!legend) return;
            
            legend.innerHTML = this.statsData.taskTypeDistribution.map(item => `
                <div class="legend-item">
                    <span class="legend-color" style="background-color: ${item.color}"></span>
                    <span>${item.type}: ${item.count}个 (${item.percentage}%)</span>
                </div>
            `).join('');
            
        } catch (error) {
            console.error('更新任务类型图例失败:', error);
        }
    }
    
    initUnassignedChart() {
        try {
            const ctx = document.getElementById('unassignedChart');
            if (!ctx) return;
            
            const data = this.getUnassignedChartData();
            
            const config = {
                type: 'bar',
                data: data,
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            callbacks: {
                                label: (context) => {
                                    return `${context.label}: ${context.parsed.x}人`;
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 1,
                                callback: (value) => {
                                    return value + '人';
                                }
                            }
                        }
                    }
                }
            };
            
            this.unassignedChart = new Chart(ctx.getContext('2d'), config);
            
        } catch (error) {
            console.error('初始化未领取图表失败:', error);
        }
    }
    
    getUnassignedChartData() {
        const data = this.unassignedAnalysis === 'grade' 
            ? this.statsData.unassignedByGrade
            : this.statsData.unassignedByAdmission;
        
        return {
            labels: data.map(item => item.grade || item.admission),
            datasets: [{
                data: data.map(item => item.count),
                backgroundColor: data.map((item, index) => 
                    item.color || this.getColorByIndex(index)
                ),
                borderWidth: 1
            }]
        };
    }
    
    initTrendChart() {
        try {
            const ctx = document.getElementById('trendChart');
            if (!ctx) return;
            
            const data = {
                labels: this.statsData.trendData.last6Months.months,
                datasets: [
                    {
                        label: '已领取人数',
                        data: this.statsData.trendData.last6Months.assigned,
                        borderColor: 'rgb(46, 204, 113)',
                        backgroundColor: 'rgba(46, 204, 113, 0.1)',
                        tension: 0.3,
                        fill: true
                    },
                    {
                        label: '未领取人数',
                        data: this.statsData.trendData.last6Months.unassigned,
                        borderColor: 'rgb(231, 76, 60)',
                        backgroundColor: 'rgba(231, 76, 60, 0.1)',
                        tension: 0.3,
                        fill: true
                    }
                ]
            };
            
            const config = {
                type: 'line',
                data: data,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        tooltip: {
                            callbacks: {
                                label: (context) => {
                                    return context.dataset.label + ': ' + context.parsed.y + '人';
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 1,
                                callback: (value) => {
                                    return value + '人';
                                }
                            }
                        }
                    }
                }
            };
            
            this.trendChart = new Chart(ctx.getContext('2d'), config);
            
        } catch (error) {
            console.error('初始化趋势图表失败:', error);
        }
    }
    
    updateCharts() {
        try {
            if (this.assignmentChart) this.assignmentChart.update();
            if (this.gradeChart) this.updateGradeChart();
            if (this.taskTypeChart) this.taskTypeChart.update();
            if (this.unassignedChart) this.updateUnassignedChart();
            if (this.trendChart) this.updateTrendChart();
        } catch (error) {
            console.error('更新图表失败:', error);
        }
    }
    
    updateGradeChart() {
        if (!this.gradeChart) return;
        
        try {
            const data = this.statsData.gradeStats.map(item => 
                this.gradeChartType === 'count' ? item.assigned : Math.round((item.assigned / item.total) * 100)
            );
            
            this.gradeChart.data.datasets[0].data = data;
            this.gradeChart.data.datasets[0].label = this.gradeChartType === 'count' ? '已领取人数' : '领取率';
            
            this.gradeChart.options.scales.y.ticks.callback = (value) => {
                return this.gradeChartType === 'count' ? value + '人' : value + '%';
            };
            
            this.gradeChart.update();
        } catch (error) {
            console.error('更新年级图表失败:', error);
        }
    }
    
    updateUnassignedChart() {
        if (!this.unassignedChart) return;
        
        try {
            const newData = this.getUnassignedChartData();
            this.unassignedChart.data = newData;
            this.unassignedChart.update();
        } catch (error) {
            console.error('更新未领取图表失败:', error);
        }
    }
    
    updateTrendChart() {
        if (!this.trendChart) return;
        
        try {
            // 这里可以根据不同的时间周期更新数据
            this.trendChart.update();
        } catch (error) {
            console.error('更新趋势图表失败:', error);
        }
    }
    
    renderTables() {
        try {
            this.renderUnassignedStudentsTable();
            this.renderStandardStudentsTable();
        } catch (error) {
            console.error('渲染表格失败:', error);
        }
    }
    
    renderUnassignedStudentsTable() {
        try {
            const tbody = document.getElementById('unassignedStudentsTable');
            if (!tbody) return;
            
            tbody.innerHTML = this.statsData.unassignedStudents.map((student) => `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.grade}</td>
                    <td>${student.admission}</td>
                    <td>
                        <button class="btn-small" onclick="assignTask('${student.id}')" title="分配任务">
                            <i class="fas fa-tasks"></i> 分配任务
                        </button>
                    </td>
                </tr>
            `).join('');
        } catch (error) {
            console.error('渲染未领取学生表格失败:', error);
        }
    }
    
    renderStandardStudentsTable() {
        try {
            const tbody = document.getElementById('standardStudentsTable');
            if (!tbody) return;
            
            tbody.innerHTML = this.statsData.standardStudents.map(student => {
                const statusClass = this.getStatusClass(student.status);
                
                return `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.grade}</td>
                    <td>${student.admission}</td>
                    <td class="number-cell">${student.assigned}</td>
                    <td class="number-cell">${student.completed}</td>
                    <td>
                        <span class="status-badge ${statusClass}">
                            ${student.status}
                        </span>
                    </td>
                </tr>
                `;
            }).join('');
        } catch (error) {
            console.error('渲染达标学生表格失败:', error);
        }
    }
    
    getColorByIndex(index) {
        const colors = [
            '#3498db', '#2ecc71', '#e74c3c', '#f1c40f', '#9b59b6',
            '#1abc9c', '#d35400', '#34495e', '#7f8c8d', '#16a085'
        ];
        return colors[index % colors.length];
    }
    
    adjustColor(color, amount) {
        return color;
    }
    
    getStatusClass(status) {
        const statusClasses = {
            '全部完成': 'status-completed',
            '进行中': 'status-inprogress',
            '待开始': 'status-pending'
        };
        return statusClasses[status] || 'status-other';
    }
    
    updateUI() {
        this.updateNotificationCount();
    }
    
    updateNotificationCount() {
        // 这里可以添加更新通知计数的逻辑
        const notificationCount = document.getElementById('notificationCount');
        const sidebarNotificationCount = document.getElementById('sidebarNotificationCount');
        
        if (notificationCount) {
            notificationCount.textContent = '5';
        }
        if (sidebarNotificationCount) {
            sidebarNotificationCount.textContent = '5';
        }
    }
    
    // 公共方法供外部调用
    changePeriod(period) {
        this.currentPeriod = period;
        this.updatePeriodButtons(period);
        this.updateStats();
    }
    
    changeGradeChartType(type) {
        this.gradeChartType = type;
        this.updateChartButtons('data-type', type);
        this.updateGradeChart();
    }
    
    changeUnassignedAnalysis(analysis) {
        this.unassignedAnalysis = analysis;
        this.updateChartButtons('data-analysis', analysis);
        this.updateUnassignedChart();
    }
    
    changeTrendPeriod(period) {
        this.trendPeriod = period;
        this.updateChartButtons('data-period', period);
        this.updateTrendChart();
    }
    
    updatePeriodButtons(activePeriod) {
        const buttons = document.querySelectorAll('.period-btn');
        buttons.forEach(btn => {
            if (btn.getAttribute('data-period') === activePeriod) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
    
    updateChartButtons(attrName, activeValue) {
        const buttons = document.querySelectorAll(`.chart-btn[${attrName}]`);
        buttons.forEach(btn => {
            if (btn.getAttribute(attrName) === activeValue) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
    
    refreshStats() {
        this.showToast('统计数据已刷新', 'success');
        this.loadStatsData();
    }
    
    exportReport() {
        this.showToast('报表导出功能开发中...', 'info');
    }
    
    exportUnassignedData() {
        this.showToast('未领取学生数据导出成功', 'success');
    }
    
    exportStandardData() {
        this.showToast('任务达标学生数据导出成功', 'success');
    }
    
    assignTask(studentId) {
        this.showToast(`为学生 ${studentId} 分配任务`, 'info');
        // 这里可以跳转到任务分配页面
    }
    
    showToast(message, type) {
        // 简化版toast显示
        alert(message);
    }
    
    showError(message) {
        alert(message);
    }
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('信息管理系博士生任务领取分析页面加载完成');
    
    // 初始化统计分析管理器
    window.statsManager = new StatsManager();
});