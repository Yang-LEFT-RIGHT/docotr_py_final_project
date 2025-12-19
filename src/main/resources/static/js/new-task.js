// js/new-task.js - 修复弹窗显示问题

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('页面加载完成，开始初始化...');
    
    // 设置截止日期为明天
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    document.getElementById('deadline').value = dateString;
    console.log('设置截止日期为：', dateString);
    
    // 更新摘要信息
    updateSummary();
    
    // 为表单元素添加事件监听器
    document.getElementById('taskType').addEventListener('change', updateSummary);
    document.getElementById('requiredPeople').addEventListener('input', updateSummary);
    document.getElementById('workHours').addEventListener('input', updateSummary);
    document.getElementById('deadline').addEventListener('change', updateSummary);
    
    // 监听表单输入变化
    const formInputs = document.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value) {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
    });
    
    // 初始化任务统计
    updateTaskStats();
    
    console.log('初始化完成');
});

// 更新任务摘要
function updateSummary() {
    console.log('更新任务摘要...');
    
    // 更新任务类型
    const taskType = document.getElementById('taskType').value;
    const typeDisplay = taskType ? document.getElementById('taskType').selectedOptions[0].text : '未选择';
    document.getElementById('summaryType').textContent = typeDisplay;
    console.log('任务类型：', typeDisplay);
    
    // 更新需求人数
    const people = document.getElementById('requiredPeople').value;
    document.getElementById('summaryPeople').textContent = people + '人';
    console.log('需求人数：', people);
    
    // 更新预计工时
    const hours = document.getElementById('workHours').value;
    document.getElementById('summaryHours').textContent = hours + '小时';
    console.log('预计工时：', hours);
    
    // 更新截止日期
    const deadline = document.getElementById('deadline').value;
    if (deadline) {
        const date = new Date(deadline);
        const formattedDate = date.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        document.getElementById('summaryDeadline').textContent = formattedDate;
        console.log('截止日期：', formattedDate);
    } else {
        document.getElementById('summaryDeadline').textContent = '未设置';
    }
}

// 发布新任务
function publishNewTask() {
    console.log('开始发布新任务...');
    
    // 获取表单数据
    const taskTitle = document.getElementById('taskTitle').value.trim();
    const taskType = document.getElementById('taskType').value;
    const requiredPeople = document.getElementById('requiredPeople').value;
    const workHours = document.getElementById('workHours').value;
    const deadline = document.getElementById('deadline').value;
    const taskDescription = document.getElementById('taskDescription').value.trim();
    const requirements = document.getElementById('requirements').value.trim();
    
    console.log('表单数据：', {
        taskTitle,
        taskType,
        requiredPeople,
        workHours,
        deadline,
        taskDescription,
        requirements
    });
    
    // 验证必填字段
    if (!taskTitle) {
        alert('请填写任务标题');
        document.getElementById('taskTitle').focus();
        return;
    }
    
    if (!taskType) {
        alert('请选择任务类型');
        document.getElementById('taskType').focus();
        return;
    }
    
    if (!requiredPeople || requiredPeople < 1) {
        alert('请填写正确的需求人数');
        document.getElementById('requiredPeople').focus();
        return;
    }
    
    if (!workHours || workHours < 1) {
        alert('请填写正确的预计工时');
        document.getElementById('workHours').focus();
        return;
    }
    
    if (!deadline) {
        alert('请选择截止日期');
        document.getElementById('deadline').focus();
        return;
    }
    
    if (!taskDescription) {
        alert('请填写任务描述');
        document.getElementById('taskDescription').focus();
        return;
    }
    
    // 获取复选框状态
    const notifyAll = document.getElementById('notifyAll').checked;
    const autoAssign = document.getElementById('autoAssign').checked;
    const allowMultiple = document.getElementById('allowMultiple').checked;
    
    console.log('复选框状态：', { notifyAll, autoAssign, allowMultiple });
    
    // 创建任务对象
    const newTask = {
        id: 'TASK-' + Date.now(),
        title: taskTitle,
        type: taskType,
        requiredPeople: parseInt(requiredPeople),
        workHours: parseInt(workHours),
        deadline: deadline,
        description: taskDescription,
        requirements: requirements,
        notifyAll: notifyAll,
        autoAssign: autoAssign,
        allowMultiple: allowMultiple,
        status: 'open',
        createdAt: new Date().toISOString(),
        createdBy: '李老师',
        applicants: 0,
        assignedStudents: []
    };
    
    console.log('创建的任务对象：', newTask);
    
    // 显示加载状态
    const publishBtn = document.getElementById('publishBtn');
    const originalText = publishBtn.innerHTML;
    publishBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 发布中...';
    publishBtn.disabled = true;
    publishBtn.classList.add('btn-loading');
    
    console.log('显示加载状态');
    
    // 模拟发布过程（实际项目中应该发送到服务器）
    setTimeout(function() {
        try {
            // 保存到localStorage
            let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            console.log('现有任务数量：', tasks.length);
            
            tasks.push(newTask);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            
            console.log('任务保存成功，总任务数：', tasks.length);
            
            // 清除草稿（如果有）
            localStorage.removeItem('taskDraft');
            
            // 恢复按钮状态
            publishBtn.innerHTML = originalText;
            publishBtn.disabled = false;
            publishBtn.classList.remove('btn-loading');
            
            console.log('按钮状态恢复');
            
            // 显示成功弹窗
            showSuccessModal();
            
            // 更新任务统计
            updateTaskStats();
            
            // 重置表单（可选）
            // resetForm();
            
        } catch (error) {
            console.error('发布失败：', error);
            alert('发布失败：' + error.message);
            
            // 恢复按钮状态
            publishBtn.innerHTML = originalText;
            publishBtn.disabled = false;
            publishBtn.classList.remove('btn-loading');
        }
    }, 1500);
}

// 显示成功弹窗
function showSuccessModal() {
    console.log('显示成功弹窗');
    
    const modal = document.getElementById('successModal');
    modal.classList.add('show');
    
    // 设置成功消息
    const taskTitle = document.getElementById('taskTitle').value;
    const message = `"${taskTitle}" 已成功发布到系统，相关博士生将会收到通知。`;
    document.getElementById('successMessage').textContent = message;
    
    console.log('弹窗显示成功');
}

// 隐藏成功弹窗
function hideSuccessModal() {
    console.log('隐藏成功弹窗');
    
    const modal = document.getElementById('successModal');
    modal.classList.remove('show');
}

// 查看任务详情
function viewTaskDetails() {
    console.log('查看任务详情');
    
    // 这里可以跳转到任务详情页面
    // 暂时先隐藏弹窗
    hideSuccessModal();
    alert('此功能暂未实现，将在后续版本中添加');
    
    // 可选：跳转到任务列表页面
    // window.location.href = 'task-list-admin.html';
}

// 返回工作台
function backToDashboard() {
    console.log('返回工作台');
    
    hideSuccessModal();
    window.location.href = 'admin-dashboard.html';
}

// 取消发布
function cancelPublish() {
    console.log('取消发布');
    
    // 检查是否有未保存的更改
    const hasChanges = checkFormChanges();
    
    if (hasChanges) {
        if (confirm('您有未保存的更改。确定要取消发布吗？未保存的内容将会丢失。')) {
            window.location.href = 'task-list-admin.html';
        }
    } else {
        window.location.href = 'task-list-admin.html';
    }
}

// 检查表单是否有更改
function checkFormChanges() {
    const inputs = document.querySelectorAll('.form-input');
    for (let input of inputs) {
        if (input.value && input.value.trim() !== '') {
            return true;
        }
    }
    return false;
}

// 保存草稿
function saveDraft() {
    console.log('保存草稿');
    
    // 获取表单数据
    const formData = {
        taskTitle: document.getElementById('taskTitle').value,
        taskType: document.getElementById('taskType').value,
        requiredPeople: document.getElementById('requiredPeople').value,
        workHours: document.getElementById('workHours').value,
        deadline: document.getElementById('deadline').value,
        taskDescription: document.getElementById('taskDescription').value,
        requirements: document.getElementById('requirements').value,
        notifyAll: document.getElementById('notifyAll').checked,
        autoAssign: document.getElementById('autoAssign').checked,
        allowMultiple: document.getElementById('allowMultiple').checked,
        savedAt: new Date().toISOString()
    };
    
    console.log('草稿数据：', formData);
    
    try {
        // 保存到localStorage
        localStorage.setItem('taskDraft', JSON.stringify(formData));
        
        // 显示成功提示
        alert('草稿已保存！');
        console.log('草稿保存成功');
        
    } catch (error) {
        console.error('保存草稿失败：', error);
        alert('保存草稿失败：' + error.message);
    }
}

// 加载草稿
function loadDraft() {
    console.log('尝试加载草稿');
    
    try {
        const draft = localStorage.getItem('taskDraft');
        if (draft) {
            const formData = JSON.parse(draft);
            
            console.log('找到草稿：', formData);
            
            document.getElementById('taskTitle').value = formData.taskTitle || '';
            document.getElementById('taskType').value = formData.taskType || '';
            document.getElementById('requiredPeople').value = formData.requiredPeople || '1';
            document.getElementById('workHours').value = formData.workHours || '20';
            document.getElementById('deadline').value = formData.deadline || '';
            document.getElementById('taskDescription').value = formData.taskDescription || '';
            document.getElementById('requirements').value = formData.requirements || '';
            document.getElementById('notifyAll').checked = formData.notifyAll || false;
            document.getElementById('autoAssign').checked = formData.autoAssign || false;
            document.getElementById('allowMultiple').checked = formData.allowMultiple || true;
            
            updateSummary();
            
            console.log('草稿加载成功');
            
            return true;
        }
    } catch (error) {
        console.error('加载草稿失败：', error);
    }
    
    return false;
}

// 更新任务统计
function updateTaskStats() {
    console.log('更新任务统计');
    
    try {
        // 从localStorage获取任务数据
        const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        const activeTasks = tasks.filter(task => task.status === 'open').length;
        
        // 更新活跃任务数
        document.getElementById('activeTasks').textContent = activeTasks;
        
        // 模拟可分配学生数（实际应从服务器获取）
        const availableStudents = 24; // 模拟数据
        document.getElementById('availableStudents').textContent = availableStudents;
        
        console.log('任务统计更新完成：', { activeTasks, availableStudents });
        
    } catch (error) {
        console.error('更新任务统计失败：', error);
    }
}

// 重置表单
function resetForm() {
    console.log('重置表单');
    
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskType').selectedIndex = 0;
    document.getElementById('requiredPeople').value = '1';
    document.getElementById('workHours').value = '20';
    
    // 设置截止日期为明天
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('deadline').value = tomorrow.toISOString().split('T')[0];
    
    document.getElementById('taskDescription').value = '';
    document.getElementById('requirements').value = '';
    document.getElementById('notifyAll').checked = true;
    document.getElementById('autoAssign').checked = false;
    document.getElementById('allowMultiple').checked = true;
    
    updateSummary();
}

// 页面加载时检查是否有草稿
window.onload = function() {
    console.log('页面完全加载');
    
    // 检查URL参数
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('loadDraft')) {
        const hasDraft = loadDraft();
        if (hasDraft) {
            if (confirm('检测到未保存的草稿，是否加载？')) {
                alert('草稿已加载！');
            }
        }
    }
};

// 监听键盘快捷键
document.addEventListener('keydown', function(event) {
    // Ctrl + S 保存草稿
    if ((event.ctrlKey || event.metaKey) && event.key === 's') {
        event.preventDefault();
        saveDraft();
    }
    
    // Esc 键取消
    if (event.key === 'Escape') {
        cancelPublish();
    }
});

// 添加输入验证样式
function addValidationStyles() {
    const inputs = document.querySelectorAll('.form-input[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.style.borderColor = 'var(--accent-color)';
            } else {
                this.style.borderColor = '';
            }
        });
        
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                this.style.borderColor = '';
            }
        });
    });
}

// 初始化验证样式
addValidationStyles();

// 导出函数供全局使用
window.showSuccessModal = showSuccessModal;
window.hideSuccessModal = hideSuccessModal;
window.publishNewTask = publishNewTask;
window.cancelPublish = cancelPublish;
window.saveDraft = saveDraft;
window.viewTaskDetails = viewTaskDetails;
window.backToDashboard = backToDashboard;

console.log('new-task.js 加载完成');