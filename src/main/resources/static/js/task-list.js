// js/task-list.js - 修改版（添加筛选确认功能，保留自动滚动）
class TaskListManager {
    constructor() {
        this.tasks = [];
        this.filteredTasks = [];
        this.currentPage = 1;
        this.pageSize = 8;
        this.searchKeyword = '';
        this.pendingFilters = {
            taskType: 'all',
            taskStatus: 'all',
            sortBy: 'deadline'
        };
        this.appliedFilter = false; // 新增：标记是否是已申请任务筛选
        this.init();
    }
    
    init() {
        console.log('TaskListManager 初始化开始');
        this.loadTaskData();
        this.bindEvents();
        this.checkUrlFilter(); // 新增：检查URL参数
        this.renderTaskList();
        console.log('TaskListManager 初始化完成');
    }
    
    // 新增：检查URL参数，处理已申请任务筛选
    checkUrlFilter() {
        const urlParams = new URLSearchParams(window.location.search);
        const filter = urlParams.get('filter');
        
        if (filter === 'applied') {
            this.appliedFilter = true;
            // 设置页面标题
            const pageTitle = document.querySelector('.page-title');
            if (pageTitle) {
                pageTitle.textContent = '已申请任务';
            }
            
            // 显示筛选状态提示
            this.showAppliedFilterBadge();
            
            // 应用已申请筛选
            this.applyAppliedFilter();
        }
    }
    
    // 新增：显示已申请筛选徽章
    showAppliedFilterBadge() {
        const sectionHeader = document.querySelector('.section-header');
        if (sectionHeader) {
            const badge = document.createElement('span');
            badge.className = 'filter-badge';
            badge.style.cssText = `
                background: linear-gradient(135deg, #3498db, #2980b9);
                color: white;
                padding: 4px 12px;
                border-radius: 12px;
                font-size: 12px;
                font-weight: 600;
                margin-left: 10px;
                display: inline-flex;
                align-items: center;
                gap: 4px;
            `;
            badge.innerHTML = `
                <i class="fas fa-check-circle"></i>
                已申请任务
            `;
            
            const title = sectionHeader.querySelector('.section-title');
            if (title) {
                title.appendChild(badge);
            }
        }
    }
    
    // 新增：应用已申请任务筛选
    applyAppliedFilter() {
        // 筛选出已申请的任务（applied为true的任务）
        this.filteredTasks = this.tasks.filter(task => task.applied === true);
        
        // 更新任务计数
        this.updateTaskCount();
        
        // 渲染列表
        this.renderTaskList();
    }
    
    loadTaskData() {
        console.log('加载任务数据');
        this.tasks = [
            {
                id: 1,
                title: "《数据结构》课程助教",
                description: "协助《数据结构》课程的教学工作，包括批改作业、组织实验课、答疑辅导等。需要每周参加课程组会议。",
                type: "课程助教",
                status: "pending",
                publisher: "李教授",
                deadline: "2024-06-15",
                workload: "20小时",
                publishDate: "2024-06-01",
                applied: true  // 新增：标记该任务已申请
            },
            {
                id: 2,
                title: "实验室设备维护管理",
                description: "负责3号实验室的设备日常维护与管理，包括设备检查、故障上报、使用登记等工作。",
                type: "实验管理",
                status: "confirmed",
                publisher: "王主任",
                deadline: "2024-06-10",
                workload: "15小时",
                publishDate: "2024-05-28",
                applied: true  // 新增：标记该任务已申请
            },
            {
                id: 3,
                title: "学术会议组织协助",
                description: "协助筹备国际学术会议，负责部分会务工作，包括资料整理、嘉宾接待、场地协调等。",
                type: "行政助理",
                status: "pending",
                publisher: "学术会议组委会",
                deadline: "2024-06-20",
                workload: "25小时",
                publishDate: "2024-06-05",
                applied: true  // 新增：标记该任务已申请
            },
            {
                id: 4,
                title: "论文评审辅助工作",
                description: "协助导师进行学术论文的初审工作，包括格式检查、参考文献核对、摘要翻译等。",
                type: "科研助理",
                status: "confirmed",
                publisher: "张教授",
                deadline: "2024-06-05",
                workload: "12小时",
                publishDate: "2024-05-25",
                applied: true  // 新增：标记该任务已申请
            },
            {
                id: 5,
                title: "实验数据整理与分析",
                description: "协助整理实验室近期的实验数据，进行初步统计分析，制作数据图表。",
                type: "科研助理",
                status: "pending",
                publisher: "赵研究员",
                deadline: "2024-06-25",
                workload: "18小时",
                publishDate: "2024-06-08",
                applied: false  // 新增：标记该任务未申请
            },
            {
                id: 6,
                title: "《机器学习》课程助教",
                description: "协助《机器学习》课程的教学工作，主要负责任业批改和实验课指导。",
                type: "课程助教",
                status: "rejected",
                publisher: "陈教授",
                deadline: "2024-06-12",
                workload: "22小时",
                publishDate: "2024-05-30",
                applied: true  // 新增：标记该任务已申请
            },
            {
                id: 7,
                title: "学院网站内容维护",
                description: "负责学院网站的新闻更新、通知发布和部分页面维护工作。",
                type: "行政助理",
                status: "expired",
                publisher: "院办公室",
                deadline: "2024-05-30",
                workload: "10小时",
                publishDate: "2024-05-15",
                applied: false  // 新增：标记该任务未申请
            },
            {
                id: 8,
                title: "新生迎新活动协助",
                description: "协助组织新生迎新活动，包括场地布置、物资准备、新生引导等工作。",
                type: "行政助理",
                status: "confirmed",
                publisher: "学生工作处",
                deadline: "2024-07-10",
                workload: "16小时",
                publishDate: "2024-06-10",
                applied: true  // 新增：标记该任务已申请
            },
            {
                id: 9,
                title: "文献翻译工作",
                description: "协助翻译英文学术文献，要求专业术语准确，文笔流畅。",
                type: "科研助理",
                status: "pending",
                publisher: "刘教授",
                deadline: "2024-06-18",
                workload: "14小时",
                publishDate: "2024-06-03",
                applied: false  // 新增：标记该任务未申请
            },
            {
                id: 10,
                title: "实验设备采购协助",
                description: "协助实验室进行设备采购流程，包括供应商联系、报价对比、合同准备等。",
                type: "行政助理",
                status: "confirmed",
                publisher: "实验室管理科",
                deadline: "2024-06-22",
                workload: "20小时",
                publishDate: "2024-06-07",
                applied: true  // 新增：标记该任务已申请
            }
        ];
        
        console.log('任务数据加载完成，数量:', this.tasks.length);
        this.filteredTasks = [...this.tasks];
    }
    
    bindEvents() {
        console.log('绑定事件开始');
        
        const searchInput = document.getElementById('search-input');
        const searchClear = document.getElementById('search-clear');
        const applyFiltersBtn = document.getElementById('applyFiltersBtn');
        const clearFiltersBtn = document.getElementById('clearFiltersBtn');
        
        // 如果是已申请任务页面，禁用筛选和搜索功能
        if (this.appliedFilter) {
            if (searchInput) searchInput.disabled = true;
            if (searchClear) searchClear.style.display = 'none';
            if (applyFiltersBtn) applyFiltersBtn.style.display = 'none';
            if (clearFiltersBtn) {
                // 修改清除筛选按钮为"查看所有任务"
                clearFiltersBtn.innerHTML = '<i class="fas fa-list"></i> 查看所有任务';
                clearFiltersBtn.removeEventListener('click', this.clearFilters.bind(this));
                clearFiltersBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.location.href = 'task-list.html';
                });
            }
            
            // 隐藏筛选区域
            const filterSection = document.querySelector('.filter-section');
            if (filterSection) {
                filterSection.style.opacity = '0.6';
                filterSection.style.pointerEvents = 'none';
            }
            
            console.log('已申请任务页面，筛选功能已禁用');
        } else {
            // 原来的筛选功能绑定
            if (searchInput && searchClear) {
                searchInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        this.applyFilters();
                    }
                });
                
                searchClear.addEventListener('click', () => {
                    searchInput.value = '';
                    searchClear.classList.remove('show');
                    this.pendingFilters.searchKeyword = '';
                    this.showPendingState();
                });
                
                searchInput.addEventListener('input', (e) => {
                    const value = e.target.value.trim();
                    if (value) {
                        searchClear.classList.add('show');
                    } else {
                        searchClear.classList.remove('show');
                    }
                    this.pendingFilters.searchKeyword = value;
                    this.showPendingState();
                });
            }
            
            if (applyFiltersBtn) {
                applyFiltersBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.applyFilters();
                });
            }
            
            if (clearFiltersBtn) {
                clearFiltersBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.clearFilters();
                });
            }
        }
        
        // 任务类型选择 - 只更新待筛选状态
        const taskTypeSelect = document.getElementById('task-type');
        if (taskTypeSelect && !this.appliedFilter) {
            taskTypeSelect.addEventListener('change', (e) => {
                this.pendingFilters.taskType = e.target.value;
                this.showPendingState();
            });
        }
        
        // 任务状态选择 - 只更新待筛选状态
        const taskStatusSelect = document.getElementById('task-status');
        if (taskStatusSelect && !this.appliedFilter) {
            taskStatusSelect.addEventListener('change', (e) => {
                this.pendingFilters.taskStatus = e.target.value;
                this.showPendingState();
            });
        }
        
        // 排序选项 - 只更新待筛选状态
        if (!this.appliedFilter) {
            document.querySelectorAll('.sort-option').forEach(option => {
                option.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.handlePendingSortClick(option);
                });
            });
        }
        
        // 分页按钮
        document.getElementById('prevPageBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.prevPage();
        });
        
        document.getElementById('nextPageBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.nextPage();
        });
        
        this.delegateTaskEvents();
    }
    
    // 新增：更新任务计数显示
    updateTaskCount() {
        const taskCount = document.getElementById('task-count');
        if (taskCount) {
            taskCount.textContent = this.filteredTasks.length;
            if (this.appliedFilter) {
                const totalCount = document.getElementById('total-task-count');
                if (totalCount) {
                    totalCount.textContent = `（共${this.tasks.length}个任务中的${this.filteredTasks.length}个）`;
                }
            }
        }
    }
    
    // 处理待筛选的排序点击
    handlePendingSortClick(option) {
        document.querySelectorAll('.sort-option').forEach(opt => {
            opt.classList.remove('active');
        });
        option.classList.add('active');
        this.pendingFilters.sortBy = option.getAttribute('data-sort');
        this.showPendingState();
    }
    
    // 显示待筛选状态
    showPendingState() {
        const applyBtn = document.getElementById('applyFiltersBtn');
        if (applyBtn && !this.appliedFilter) {
            applyBtn.classList.add('pending');
            this.showFilterStatus();
        }
    }
    
    // 显示筛选状态提示
    showFilterStatus() {
        let hasPendingFilters = false;
        const currentValues = this.getCurrentFilterValues();
        
        if (this.pendingFilters.searchKeyword && this.pendingFilters.searchKeyword !== '') {
            hasPendingFilters = true;
        }
        if (this.pendingFilters.taskType !== currentValues.taskType) {
            hasPendingFilters = true;
        }
        if (this.pendingFilters.taskStatus !== currentValues.taskStatus) {
            hasPendingFilters = true;
        }
        if (this.pendingFilters.sortBy !== currentValues.sortBy) {
            hasPendingFilters = true;
        }
        
        if (hasPendingFilters) {
            this.showToast('请点击"应用筛选"按钮应用当前筛选条件', 'info', 2000);
        }
    }
    
    // 获取当前应用的筛选值
    getCurrentFilterValues() {
        const searchInput = document.getElementById('search-input');
        const taskType = document.getElementById('task-type').value;
        const taskStatus = document.getElementById('task-status').value;
        const activeSortOption = document.querySelector('.sort-option.active');
        const sortBy = activeSortOption ? activeSortOption.getAttribute('data-sort') : 'deadline';
        
        return {
            searchKeyword: searchInput ? searchInput.value.trim() : '',
            taskType: taskType,
            taskStatus: taskStatus,
            sortBy: sortBy
        };
    }
    
    renderTaskList() {
        console.log('渲染任务列表开始');
        const container = document.getElementById('task-cards-container');
        const taskCount = document.getElementById('task-count');
        
        if (this.filteredTasks.length === 0) {
            container.innerHTML = this.createEmptyState();
            this.updateTaskCount();
            this.updatePagination();
            return;
        }
        
        const startIndex = (this.currentPage - 1) * this.pageSize;
        const endIndex = Math.min(startIndex + this.pageSize, this.filteredTasks.length);
        const currentTasks = this.filteredTasks.slice(startIndex, endIndex);
        
        container.innerHTML = '';
        currentTasks.forEach(task => {
            const taskCard = this.createTaskCard(task);
            container.appendChild(taskCard);
        });
        
        this.updateTaskCount();
        this.updatePagination();
        this.delegateTaskEvents();
    }
    
    createEmptyState() {
        if (this.appliedFilter) {
            return `
                <div class="empty-state">
                    <div class="empty-state-icon">
                        <i class="fas fa-inbox"></i>
                    </div>
                    <h3>暂无已申请任务</h3>
                    <p>您还没有申请过任何任务，快去任务列表申请新任务吧</p>
                    <button class="btn" style="margin-top: 15px;" onclick="window.location.href='task-list.html'">
                        <i class="fas fa-arrow-right"></i> 查看所有任务
                    </button>
                </div>
            `;
        } else {
            return `
                <div class="empty-state">
                    <div class="empty-state-icon">
                        <i class="fas fa-inbox"></i>
                    </div>
                    <h3>暂无任务</h3>
                    <p>当前筛选条件下没有找到匹配的任务，请尝试调整筛选条件</p>
                </div>
            `;
        }
    }
    
    createTaskCard(task) {
        const card = document.createElement('div');
        card.className = `task-card`;
        card.setAttribute('data-task-id', task.id);
        
        const statusColors = {
            'pending': '#f39c12',
            'confirmed': '#2ecc71',
            'rejected': '#95a5a6',
            'expired': '#e74c3c'
        };
        
        const statusText = {
            'pending': '待确认',
            'confirmed': '已确认',
            'rejected': '已拒绝',
            'expired': '已过期'
        };
        
        const typeColors = {
            '课程助教': '#3498db',
            '实验管理': '#9b59b6',
            '科研助理': '#2ecc71',
            '行政助理': '#e74c3c',
            '其他': '#f39c12'
        };
        
        const statusColor = statusColors[task.status] || '#95a5a6';
        const typeColor = typeColors[task.type] || '#3498db';
        
        // 新增：已申请标记
        const appliedBadge = task.applied ? `
            <span class="applied-badge" style="
                background: linear-gradient(135deg, #2ecc71, #27ae60);
                color: white;
                padding: 2px 8px;
                border-radius: 10px;
                font-size: 10px;
                font-weight: 600;
                margin-left: 8px;
                display: inline-flex;
                align-items: center;
                gap: 2px;
            ">
                <i class="fas fa-check" style="font-size: 8px;"></i>
                已申请
            </span>
        ` : '';
        
        card.innerHTML = `
            <div class="task-header">
                <div class="task-title">
                    ${task.title}
                    ${appliedBadge}
                </div>
            </div>
            
            <div class="task-tags">
                <span class="type-tag" style="background-color: ${typeColor}20; color: ${typeColor}">
                    ${task.type}
                </span>
                <span class="status-tag-small" style="background-color: ${statusColor}20; color: ${statusColor}">
                    ${statusText[task.status]}
                </span>
            </div>
            
            <div class="task-description">
                ${task.description}
            </div>
            
            <div class="task-info-bar">
                <div class="task-meta">
                    <div class="meta-item">
                        <span class="meta-label">发布人</span>
                        <span class="meta-value">${task.publisher}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">截止时间</span>
                        <span class="meta-value">${task.deadline}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">工作量</span>
                        <span class="meta-value">${task.workload}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">发布时间</span>
                        <span class="meta-value">${task.publishDate}</span>
                    </div>
                </div>
                
                <div class="task-actions">
                    <button class="action-btn detail" data-action="view" data-task-id="${task.id}">
                        <i class="fas fa-eye"></i>
                        查看详情
                    </button>
                    ${task.status === 'pending' && !this.appliedFilter ? `
                    <button class="action-btn confirm" data-action="confirm" data-task-id="${task.id}">
                        <i class="fas fa-check"></i>
                        确认任务
                    </button>
                    <button class="action-btn reject" data-action="reject" data-task-id="${task.id}">
                        <i class="fas fa-times"></i>
                        拒绝
                    </button>
                    ` : ''}
                </div>
            </div>
        `;
        
        card.style.borderLeftColor = statusColor;
        return card;
    }
    
    delegateTaskEvents() {
        const container = document.getElementById('task-cards-container');
        if (!container) return;
        
        container.removeEventListener('click', this.handleContainerClick);
        
        this.handleContainerClick = (e) => {
            const button = e.target.closest('button');
            if (button && button.classList.contains('action-btn')) {
                const action = button.getAttribute('data-action');
                const taskId = parseInt(button.getAttribute('data-task-id'));
                
                if (!action || !taskId) return;
                
                e.preventDefault();
                e.stopPropagation();
                
                switch(action) {
                    case 'view':
                        this.viewTaskDetail(taskId);
                        break;
                    case 'confirm':
                        this.confirmTask(taskId);
                        break;
                    case 'reject':
                        this.rejectTask(taskId);
                        break;
                }
                return;
            }
        };
        
        container.addEventListener('click', this.handleContainerClick);
    }
    
    viewTaskDetail(taskId) {
        window.location.href = `task-detail.html?id=${taskId}`;
    }
    
    // task-list.js - 修改确认任务部分
    confirmTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        // 使用自定义弹窗替代原生confirm
        this.showCustomConfirmDialog(task, (confirmed) => {
            if (confirmed) {
                // 使用共享的任务管理器更新状态
                if (window.taskManager && window.taskManager.updateTaskStatus(taskId, 'confirmed')) {
                    // 更新本地任务列表
                    task.status = 'confirmed';
                    task.confirmedAt = new Date().toISOString().split('T')[0];
                    
                    // 显示美观的成功提示
                    this.showSuccessDialog(task);
                    
                    // 添加通知
                    if (window.notificationSystem) {
                        window.notificationSystem.addNotification(
                            '任务已确认',
                            `您已确认接受任务：${task.title}`,
                            'success',
                            `task-detail.html?id=${taskId}`
                        );
                    }
                    
                    // 如果是已申请页面，重新筛选
                    if (this.appliedFilter) {
                        this.applyAppliedFilter();
                    } else {
                        this.applyFilters();
                    }
                }
            }
        });
    }

    // 自定义确认对话框
    showCustomConfirmDialog(task, callback) {
        // 创建遮罩层
        const overlay = document.createElement('div');
        overlay.className = 'custom-dialog-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            animation: fadeIn 0.3s ease;
        `;
        
        // 创建对话框
        const dialog = document.createElement('div');
        dialog.className = 'custom-dialog';
        dialog.style.cssText = `
            background: white;
            border-radius: 12px;
            padding: 30px;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            animation: slideUp 0.4s ease;
        `;
        
        // 对话框内容
        dialog.innerHTML = `
            <div class="dialog-header" style="margin-bottom: 20px;">
                <i class="fas fa-question-circle" style="color: #f39c12; font-size: 24px; margin-right: 10px;"></i>
                <h3 style="display: inline; color: #2c3e50; font-size: 20px; margin: 0;">确认接受任务</h3>
            </div>
            
            <div class="dialog-content" style="margin-bottom: 25px;">
                <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                    <h4 style="color: #2c3e50; margin: 0 0 10px 0; font-size: 16px;">${task.title}</h4>
                    <p style="color: #666; margin: 0; font-size: 14px;">${task.description.substring(0, 100)}...</p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 20px;">
                    <div style="background: #e8f4fc; padding: 12px; border-radius: 6px;">
                        <div style="font-size: 12px; color: #3498db; margin-bottom: 5px;">工作量</div>
                        <div style="font-size: 16px; font-weight: 600; color: #2c3e50;">
                            <i class="fas fa-clock" style="color: #3498db; margin-right: 5px;"></i>
                            ${task.workload}
                        </div>
                    </div>
                    <div style="background: #fef6e7; padding: 12px; border-radius: 6px;">
                        <div style="font-size: 12px; color: #f39c12; margin-bottom: 5px;">截止时间</div>
                        <div style="font-size: 16px; font-weight: 600; color: #2c3e50;">
                            <i class="fas fa-calendar-alt" style="color: #f39c12; margin-right: 5px;"></i>
                            ${task.deadline}
                        </div>
                    </div>
                </div>
                
                <div style="background: #fff8e1; border-left: 4px solid #f39c12; padding: 12px; border-radius: 4px;">
                    <i class="fas fa-exclamation-triangle" style="color: #f39c12; margin-right: 8px;"></i>
                    <span style="color: #f39c12; font-size: 14px;">确认后无法更改，请慎重决定</span>
                </div>
            </div>
            
            <div class="dialog-actions" style="display: flex; justify-content: flex-end; gap: 10px;">
                <button class="dialog-btn cancel" style="
                    padding: 10px 24px;
                    background: #f8f9fa;
                    border: 1px solid #ddd;
                    border-radius: 6px;
                    color: #666;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.3s ease;
                ">
                    取消
                </button>
                <button class="dialog-btn confirm" style="
                    padding: 10px 24px;
                    background: #2ecc71;
                    border: none;
                    border-radius: 6px;
                    color: white;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                ">
                    <i class="fas fa-check" style="margin-right: 6px;"></i>
                    确认接受
                </button>
            </div>
        `;
        
        // 添加样式
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .dialog-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
            
            .dialog-btn.confirm:hover {
                background: #27ae60 !important;
            }
            
            .dialog-btn.cancel:hover {
                background: #e9ecef !important;
            }
        `;
        document.head.appendChild(style);
        
        // 添加事件监听器
        dialog.querySelector('.dialog-btn.cancel').addEventListener('click', () => {
            document.body.removeChild(overlay);
            document.head.removeChild(style);
            callback(false);
        });
        
        dialog.querySelector('.dialog-btn.confirm').addEventListener('click', () => {
            document.body.removeChild(overlay);
            document.head.removeChild(style);
            callback(true);
        });
        
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);
    }

    // 成功确认对话框
    showSuccessDialog(task) {
        // 创建遮罩层
        const overlay = document.createElement('div');
        overlay.className = 'success-dialog-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        `;
        
        // 创建对话框
        const dialog = document.createElement('div');
        dialog.className = 'success-dialog';
        dialog.style.cssText = `
            background: white;
            border-radius: 12px;
            padding: 30px;
            max-width: 450px;
            width: 90%;
            text-align: center;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            animation: slideUp 0.4s ease;
        `;
        
        // 对话框内容
        dialog.innerHTML = `
            <div style="margin-bottom: 20px;">
                <div style="
                    width: 60px;
                    height: 60px;
                    background: #2ecc71;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 20px;
                ">
                    <i class="fas fa-check" style="color: white; font-size: 24px;"></i>
                </div>
                <h3 style="color: #2c3e50; font-size: 22px; margin: 0 0 10px 0;">任务确认成功！</h3>
                <p style="color: #666; font-size: 15px; margin: 0 0 20px 0;">
                    已成功接受任务：<strong>${task.title}</strong>
                </p>
            </div>
            
            <div style="background: #f0f9f0; padding: 15px; border-radius: 8px; margin-bottom: 25px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                    <span style="color: #666; font-size: 14px;">任务类型</span>
                    <span style="color: #2c3e50; font-weight: 600;">${task.type}</span>
                </div>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
                    <span style="color: #666; font-size: 14px;">工作时长</span>
                    <span style="color: #2c3e50; font-weight: 600;">${task.workload}</span>
                </div>
                <div style="display: flex; align-items: center; justify-content: space-between;">
                    <span style="color: #666; font-size: 14px;">截止时间</span>
                    <span style="color: #2c3e50; font-weight: 600;">${task.deadline}</span>
                </div>
            </div>
            
            <div class="dialog-actions" style="display: flex; gap: 10px;">
                <button class="dialog-btn continue" style="
                    flex: 1;
                    padding: 12px;
                    background: #f8f9fa;
                    border: 1px solid #ddd;
                    border-radius: 6px;
                    color: #666;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.3s ease;
                ">
                    继续浏览任务
                </button>
                <button class="dialog-btn dashboard" style="
                    flex: 1;
                    padding: 12px;
                    background: #3498db;
                    border: none;
                    border-radius: 6px;
                    color: white;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                ">
                    <i class="fas fa-home" style="margin-right: 6px;"></i>
                    返回工作台
                </button>
            </div>
        `;
        
        // 添加事件监听器
        dialog.querySelector('.dialog-btn.continue').addEventListener('click', () => {
            document.body.removeChild(overlay);
        });
        
        dialog.querySelector('.dialog-btn.dashboard').addEventListener('click', () => {
            window.location.href = 'student-dashboard.html';
        });
        
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);
    }
    
    rejectTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        const reason = prompt(`请输入拒绝任务 "${task.title}" 的原因：`);
        if (reason !== null && reason.trim() !== '') {
            task.status = 'rejected';
            this.showToast(`任务 "${task.title}" 已拒绝`, 'info');
            
            if (window.notificationSystem) {
                window.notificationSystem.addNotification(
                    '任务已拒绝',
                    `您已拒绝任务：${task.title}\n原因：${reason}`,
                    'alert',
                    `task-detail.html?id=${taskId}`
                );
            }
            
            // 如果是已申请页面，重新筛选
            if (this.appliedFilter) {
                this.applyAppliedFilter();
            } else {
                this.applyFilters();
            }
        }
    }
    
    applyFilters() {
        // 如果是已申请页面，直接返回
        if (this.appliedFilter) {
            this.applyAppliedFilter();
            return;
        }
        
        // 应用所有待筛选的参数
        const searchInput = document.getElementById('search-input');
        if (searchInput && this.pendingFilters.searchKeyword !== undefined) {
            searchInput.value = this.pendingFilters.searchKeyword;
        }
        
        const taskTypeSelect = document.getElementById('task-type');
        if (taskTypeSelect && this.pendingFilters.taskType) {
            taskTypeSelect.value = this.pendingFilters.taskType;
        }
        
        const taskStatusSelect = document.getElementById('task-status');
        if (taskStatusSelect && this.pendingFilters.taskStatus) {
            taskStatusSelect.value = this.pendingFilters.taskStatus;
        }
        
        const sortOptions = document.querySelectorAll('.sort-option');
        if (sortOptions.length > 0 && this.pendingFilters.sortBy) {
            sortOptions.forEach(option => {
                option.classList.remove('active');
                if (option.getAttribute('data-sort') === this.pendingFilters.sortBy) {
                    option.classList.add('active');
                }
            });
        }
        
        // 应用筛选条件
        const taskType = this.pendingFilters.taskType || 'all';
        const taskStatus = this.pendingFilters.taskStatus || 'all';
        const sortBy = this.pendingFilters.sortBy || 'deadline';
        const searchKeyword = this.pendingFilters.searchKeyword || '';
        
        this.filteredTasks = this.tasks.filter(task => {
            if (taskType !== 'all') {
                const typeMap = {
                    'ta': '课程助教',
                    'lab': '实验管理',
                    'research': '科研助理',
                    'admin': '行政助理',
                    'other': '其他'
                };
                if (task.type !== typeMap[taskType]) {
                    return false;
                }
            }
            
            if (taskStatus !== 'all' && task.status !== taskStatus) {
                return false;
            }
            
            if (searchKeyword) {
                const searchLower = searchKeyword.toLowerCase();
                const searchFields = [
                    task.title,
                    task.description,
                    task.publisher,
                    task.type
                ];
                
                const hasMatch = searchFields.some(field => 
                    field && field.toLowerCase().includes(searchLower)
                );
                
                if (!hasMatch) {
                    return false;
                }
            }
            
            return true;
        });
        
        this.filteredTasks.sort((a, b) => {
            switch(sortBy) {
                case 'deadline':
                    return new Date(a.deadline) - new Date(b.deadline);
                case 'publish':
                    return new Date(b.publishDate) - new Date(a.publishDate);
                case 'workload':
                    const aHours = parseInt(a.workload) || 0;
                    const bHours = parseInt(b.workload) || 0;
                    return aHours - bHours;
                default:
                    return 0;
            }
        });
        
        this.currentPage = 1;
        this.renderTaskList();
        
        // 移除待筛选状态样式
        const applyBtn = document.getElementById('applyFiltersBtn');
        if (applyBtn) {
            applyBtn.classList.remove('pending');
        }
        
        // 显示成功提示
        this.showToast('筛选条件已应用', 'success');
        
        // 筛选后自动滚动到任务列表区域
        this.scrollToTaskList();
    }
    
    // 滚动到任务列表区域的方法
    scrollToTaskList() {
        setTimeout(() => {
            const taskListSection = document.querySelector('.task-list-section');
            if (taskListSection) {
                taskListSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                if (this.filteredTasks.length > 0) {
                    taskListSection.style.animation = 'none';
                    setTimeout(() => {
                        taskListSection.style.animation = 'pulseHighlight 1s';
                    }, 10);
                    
                    const style = document.createElement('style');
                    style.textContent = `
                        @keyframes pulseHighlight {
                            0% { box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.7); }
                            70% { box-shadow: 0 0 0 10px rgba(52, 152, 219, 0); }
                            100% { box-shadow: 0 0 0 0 rgba(52, 152, 219, 0); }
                        }
                    `;
                    document.head.appendChild(style);
                    
                    setTimeout(() => {
                        if (style.parentNode) {
                            style.parentNode.removeChild(style);
                        }
                        taskListSection.style.animation = '';
                    }, 3000);
                }
            }
        }, 300);
    }
    
    clearFilters() {
        // 如果是已申请页面，跳转到所有任务
        if (this.appliedFilter) {
            window.location.href = 'task-list.html';
            return;
        }
        
        // 重置所有筛选条件
        document.getElementById('search-input').value = '';
        document.getElementById('search-clear').classList.remove('show');
        
        document.getElementById('task-type').value = 'all';
        document.getElementById('task-status').value = 'all';
        
        document.querySelectorAll('.sort-option').forEach(option => {
            option.classList.remove('active');
        });
        const defaultSort = document.querySelector('.sort-option[data-sort="deadline"]');
        if (defaultSort) defaultSort.classList.add('active');
        
        // 重置待筛选状态
        this.pendingFilters = {
            taskType: 'all',
            taskStatus: 'all',
            sortBy: 'deadline',
            searchKeyword: ''
        };
        
        this.filteredTasks = [...this.tasks];
        this.currentPage = 1;
        this.renderTaskList();
        
        // 移除待筛选状态样式
        const applyBtn = document.getElementById('applyFiltersBtn');
        if (applyBtn) {
            applyBtn.classList.remove('pending');
        }
        
        this.showToast('所有筛选条件已清除', 'info');
        
        // 清除筛选后也滚动到任务列表
        this.scrollToTaskList();
    }
    
    // 修复的分页方法
    updatePagination() {
        const paginationContainer = document.getElementById('paginationContainer');
        const totalPages = Math.ceil(this.filteredTasks.length / this.pageSize);
        
        if (totalPages <= 1) {
            paginationContainer.style.display = 'none';
            return;
        }
        
        paginationContainer.style.display = 'flex';
        
        const existingPages = paginationContainer.querySelectorAll('.page-number');
        existingPages.forEach(page => page.remove());
        
        const prevBtn = document.getElementById('prevPageBtn');
        if (!prevBtn) return;
        
        const fragment = document.createDocumentFragment();
        
        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `pagination-btn page-number ${i === this.currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.goToPage(i);
            });
            fragment.appendChild(pageBtn);
        }
        
        prevBtn.after(fragment);
        
        const nextBtn = document.getElementById('nextPageBtn');
        prevBtn.disabled = this.currentPage === 1;
        nextBtn.disabled = this.currentPage === totalPages;
    }
    
    goToPage(pageNum) {
        const totalPages = Math.ceil(this.filteredTasks.length / this.pageSize);
        if (pageNum >= 1 && pageNum <= totalPages) {
            this.currentPage = pageNum;
            this.renderTaskList();
            
            const taskListSection = document.querySelector('.task-list-section');
            if (taskListSection) {
                taskListSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }
    
    prevPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            this.renderTaskList();
            
            const taskListSection = document.querySelector('.task-list-section');
            if (taskListSection) {
                taskListSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }
    
    nextPage() {
        const totalPages = Math.ceil(this.filteredTasks.length / this.pageSize);
        if (this.currentPage < totalPages) {
            this.currentPage++;
            this.renderTaskList();
            
            const taskListSection = document.querySelector('.task-list-section');
            if (taskListSection) {
                taskListSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }
    
    showToast(message, type = 'info', duration = 3000) {
        if (window.notificationSystem && window.notificationSystem.showToast) {
            window.notificationSystem.showToast(message, type, duration);
        } else {
            alert(message);
        }
    }
}

// 在 task-list.js 的 DOMContentLoaded 事件中添加
document.addEventListener('DOMContentLoaded', function() {
    const savedUser = localStorage.getItem('docim_user');
    if (!savedUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // 初始化任务列表管理器
    window.TaskListManager = new TaskListManager();
    
    // 确保通知系统初始化
    setTimeout(() => {
        if (!window.notificationSystem && typeof NotificationSystem !== 'undefined') {
            try {
                window.notificationSystem = new NotificationSystem();
                console.log('通知系统在任务列表页面初始化成功');
            } catch (error) {
                console.error('通知系统初始化失败:', error);
            }
        } else if (window.notificationSystem) {
            console.log('通知系统已存在，更新计数');
            window.notificationSystem.updateNotificationCount();
        }
    }, 500);
});

function logout() {
    if (confirm('确定要退出登录吗？')) {
        localStorage.removeItem('docim_user');
        window.location.href = 'index.html';
    }
}
