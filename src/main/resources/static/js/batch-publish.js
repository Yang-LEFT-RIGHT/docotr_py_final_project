// js/batch-publish.js - 批量发布功能

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('批量发布页面加载完成，开始初始化...');
    
    // 初始化事件监听器
    initEventListeners();
    
    // 加载历史记录
    loadBatchHistory();
    
    // 初始化拖放功能
    initDragAndDrop();
    
    console.log('初始化完成');
});

// 初始化事件监听器
function initEventListeners() {
    // 文件选择监听
    const excelFileInput = document.getElementById('excelFile');
    if (excelFileInput) {
        excelFileInput.addEventListener('change', handleFileSelect);
    }
    
    // 上传区域点击监听
    const uploadArea = document.getElementById('uploadArea');
    if (uploadArea) {
        uploadArea.addEventListener('click', function(e) {
            if (e.target !== this && !e.target.classList.contains('btn')) {
                return;
            }
            excelFileInput.click();
        });
    }
}

// 初始化拖放功能
function initDragAndDrop() {
    const uploadArea = document.getElementById('uploadArea');
    
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        this.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            if (this.isExcelFile(file)) {
                processExcelFile(file);
            } else {
                alert('请上传Excel文件 (.xlsx, .xls)');
            }
        }
    });
}

// 检查是否是Excel文件
function isExcelFile(file) {
    const allowedExtensions = ['.xlsx', '.xls'];
    const fileName = file.name.toLowerCase();
    return allowedExtensions.some(ext => fileName.endsWith(ext));
}

// 处理文件选择
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file && isExcelFile(file)) {
        processExcelFile(file);
    } else {
        alert('请选择Excel文件 (.xlsx, .xls)');
        event.target.value = '';
    }
}

// 处理Excel文件
function processExcelFile(file) {
    console.log('处理Excel文件:', file.name);
    
    // 显示加载状态
    const uploadArea = document.getElementById('uploadArea');
    const originalHTML = uploadArea.innerHTML;
    uploadArea.innerHTML = `
        <div class="upload-loading">
            <i class="fas fa-spinner fa-spin"></i>
            <h3>正在处理文件...</h3>
            <p>${file.name}</p>
        </div>
    `;
    
    // 模拟文件处理过程
    setTimeout(() => {
        // 恢复上传区域
        uploadArea.innerHTML = originalHTML;
        
        // 模拟解析出的数据
        const mockData = generateMockData();
        
        // 显示预览
        showDataPreview(mockData);
        
        // 更新统计信息
        updateStatistics(mockData);
        
        // 启用发布按钮
        document.getElementById('publishBtn').disabled = false;
        
    }, 1500);
}

// 生成模拟数据
function generateMockData() {
    const taskTypes = ['课程助教', '论文指导', '实验室工作', '行政协助', '科研助理'];
    const statuses = ['有效', '无效', '有效', '有效', '无效', '有效'];
    
    const data = [];
    const count = Math.floor(Math.random() * 10) + 5; // 5-15条数据
    
    for (let i = 1; i <= count; i++) {
        const isInvalid = Math.random() > 0.7; // 30%的概率为无效
        const status = isInvalid ? '无效' : '有效';
        
        data.push({
            id: i,
            title: `批量任务测试 ${i} - ${taskTypes[Math.floor(Math.random() * taskTypes.length)]}`,
            type: taskTypes[Math.floor(Math.random() * taskTypes.length)],
            requiredPeople: Math.floor(Math.random() * 5) + 1,
            workHours: Math.floor(Math.random() * 40) + 10,
            deadline: getRandomDate(),
            status: status,
            isValid: !isInvalid
        });
    }
    
    return data;
}

// 获取随机日期
function getRandomDate() {
    const today = new Date();
    const futureDate = new Date(today);
    futureDate.setDate(today.getDate() + Math.floor(Math.random() * 60) + 7); // 7-67天后
    return futureDate.toISOString().split('T')[0];
}

// 显示数据预览
function showDataPreview(data) {
    console.log('显示数据预览，共', data.length, '条数据');
    
    const previewSection = document.getElementById('previewSection');
    const tableBody = document.getElementById('previewTableBody');
    
    // 显示预览区域
    previewSection.style.display = 'block';
    
    // 清空表格
    tableBody.innerHTML = '';
    
    // 填充数据
    data.forEach((item, index) => {
        const row = document.createElement('tr');
        if (!item.isValid) {
            row.classList.add('invalid-row');
        }
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.title}</td>
            <td><span class="type-badge">${item.type}</span></td>
            <td>${item.requiredPeople}人</td>
            <td>${item.workHours}小时</td>
            <td>${formatDate(item.deadline)}</td>
            <td>
                <span class="status-badge ${item.isValid ? 'status-valid' : 'status-invalid'}">
                    ${item.status}
                </span>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
    
    // 滚动到预览区域
    previewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// 更新统计信息
function updateStatistics(data) {
    console.log('更新统计信息');
    
    const totalTasks = data.length;
    const validTasks = data.filter(item => item.isValid).length;
    const invalidTasks = totalTasks - validTasks;
    const successRate = totalTasks > 0 ? Math.round((validTasks / totalTasks) * 100) : 0;
    
    // 更新预览统计
    document.getElementById('totalTasks').textContent = totalTasks;
    document.getElementById('validTasks').textContent = validTasks;
    document.getElementById('invalidTasks').textContent = invalidTasks;
    
    // 更新头部统计
    document.getElementById('totalBatchTasks').textContent = totalTasks;
    document.getElementById('batchSuccessRate').textContent = successRate + '%';
    
    // 更新错误报告按钮状态
    const exportErrorBtn = document.getElementById('exportErrorBtn');
    if (invalidTasks > 0) {
        exportErrorBtn.disabled = false;
    } else {
        exportErrorBtn.disabled = true;
    }
}

// 下载模板
function downloadTemplate() {
    console.log('下载Excel模板');
    
    // 创建模拟的Excel模板下载
    const templateContent = `
        任务标题*,任务类型*,需求人数*,预计工时*,截止日期*,任务描述*,具体要求
        示例: 数据结构助教,课程助教,2,40,2024-12-31,负责实验课指导...,熟悉C++编程
    `;
    
    const blob = new Blob([templateContent], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '任务批量导入模板.xlsx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('模板下载开始，请检查下载文件');
}

// 导出错误报告
function exportErrorReport() {
    console.log('导出错误报告');
    
    // 这里应该导出实际的错误数据
    const errorReport = `错误报告
生成时间: ${new Date().toLocaleString()}
错误任务数: 2

错误详情:
1. 任务标题: 测试任务1
   错误原因: 截止日期格式不正确
   建议: 请使用YYYY-MM-DD格式

2. 任务标题: 测试任务2
   错误原因: 需求人数必须大于0
   建议: 请填写正确的需求人数`;
    
    const blob = new Blob([errorReport], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '错误报告.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('错误报告已导出');
}

// 批量发布
function batchPublish() {
    console.log('开始批量发布');
    
    // 获取发布设置
    const validateData = document.getElementById('validateData').checked;
    const sendNotifications = document.getElementById('sendNotifications').checked;
    const skipInvalid = document.getElementById('skipInvalid').checked;
    const generateReports = document.getElementById('generateReports').checked;
    
    console.log('发布设置:', {
        validateData,
        sendNotifications,
        skipInvalid,
        generateReports
    });
    
    // 显示加载状态
    const publishBtn = document.getElementById('publishBtn');
    const originalText = publishBtn.innerHTML;
    publishBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 发布中...';
    publishBtn.disabled = true;
    publishBtn.classList.add('btn-loading');
    
    // 模拟发布过程
    setTimeout(() => {
        try {
            // 模拟成功发布
            const mockData = generateMockData();
            const validTasks = mockData.filter(item => item.isValid).length;
            const totalTasks = mockData.length;
            
            // 恢复按钮状态
            publishBtn.innerHTML = originalText;
            publishBtn.disabled = false;
            publishBtn.classList.remove('btn-loading');
            
            // 显示成功弹窗
            showSuccessModal(validTasks, totalTasks);
            
            // 更新最后操作时间
            updateLastBatchTime();
            
            // 保存发布历史
            saveBatchHistory(validTasks, totalTasks);
            
        } catch (error) {
            console.error('批量发布失败:', error);
            alert('批量发布失败: ' + error.message);
            
            // 恢复按钮状态
            publishBtn.innerHTML = originalText;
            publishBtn.disabled = false;
            publishBtn.classList.remove('btn-loading');
        }
    }, 3000);
}

// 显示成功弹窗
function showSuccessModal(successCount, totalCount) {
    console.log('显示成功弹窗');
    
    const modal = document.getElementById('successModal');
    const successMessage = document.getElementById('successMessage');
    
    // 设置成功消息
    const message = `成功发布 ${successCount} 个任务（共 ${totalCount} 个），失败 ${totalCount - successCount} 个任务。`;
    successMessage.textContent = message;
    
    // 显示弹窗
    modal.classList.add('show');
    
    console.log('批量发布结果:', { successCount, totalCount });
}

// 关闭弹窗并返回
function closeModalAndBack() {
    console.log('关闭弹窗并返回');
    
    const modal = document.getElementById('successModal');
    modal.classList.remove('show');
    
    // 返回工作台
    setTimeout(() => {
        window.location.href = 'admin-dashboard.html';
    }, 300);
}

// 查看批量结果
function viewBatchResults() {
    console.log('查看批量结果');
    
    const modal = document.getElementById('successModal');
    modal.classList.remove('show');
    
    // 这里可以跳转到结果页面
    alert('批量发布结果页面正在开发中...');
}

// 清空上传
function clearUpload() {
    console.log('清空上传');
    
    if (confirm('确定要清空已上传的数据吗？')) {
        // 隐藏预览区域
        document.getElementById('previewSection').style.display = 'none';
        
        // 清空文件输入
        document.getElementById('excelFile').value = '';
        
        // 重置统计信息
        document.getElementById('totalBatchTasks').textContent = '0';
        document.getElementById('batchSuccessRate').textContent = '0%';
        document.getElementById('totalTasks').textContent = '0';
        document.getElementById('validTasks').textContent = '0';
        document.getElementById('invalidTasks').textContent = '0';
        
        // 禁用按钮
        document.getElementById('publishBtn').disabled = true;
        document.getElementById('exportErrorBtn').disabled = true;
        
        // 重置复选框
        document.getElementById('validateData').checked = true;
        document.getElementById('sendNotifications').checked = true;
        document.getElementById('skipInvalid').checked = true;
        document.getElementById('generateReports').checked = false;
        
        alert('已清空上传数据');
    }
}

// 更新最后操作时间
function updateLastBatchTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('lastBatchTime').textContent = timeString;
}

// 保存发布历史
function saveBatchHistory(successCount, totalCount) {
    const history = {
        timestamp: new Date().toISOString(),
        successCount,
        totalCount,
        successRate: Math.round((successCount / totalCount) * 100)
    };
    
    // 保存到localStorage
    let batchHistory = JSON.parse(localStorage.getItem('batchHistory') || '[]');
    batchHistory.push(history);
    
    // 只保留最近10条记录
    if (batchHistory.length > 10) {
        batchHistory = batchHistory.slice(-10);
    }
    
    localStorage.setItem('batchHistory', JSON.stringify(batchHistory));
}

// 加载发布历史
function loadBatchHistory() {
    try {
        const batchHistory = JSON.parse(localStorage.getItem('batchHistory') || '[]');
        if (batchHistory.length > 0) {
            const lastRecord = batchHistory[batchHistory.length - 1];
            const lastTime = new Date(lastRecord.timestamp);
            const timeString = lastTime.toLocaleTimeString('zh-CN', {
                hour: '2-digit',
                minute: '2-digit'
            });
            document.getElementById('lastBatchTime').textContent = timeString;
        }
    } catch (error) {
        console.error('加载发布历史失败:', error);
    }
}

// 全局导出函数
window.downloadTemplate = downloadTemplate;
window.exportErrorReport = exportErrorReport;
window.batchPublish = batchPublish;
window.clearUpload = clearUpload;
window.viewBatchResults = viewBatchResults;
window.closeModalAndBack = closeModalAndBack;

console.log('batch-publish.js 加载完成');