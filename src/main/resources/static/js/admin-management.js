// js/admin-management.js - 管理员管理页面JavaScript

// 模拟的管理员数据 - 根据数据库结构
let mockAdmins = [
    {
        admin_id: 1,
        username: "admin",
        password_hash: "$2a$10$N9qo8uLOickgx2ZMRZoMye3Z7Jg.FQ3Jz7Jg.FQ3Jz7Jg.FQ3Jz7J",
        role: "最高管理员",
        email: "admin@docim.edu.cn",
        created_at: "2024-01-15 10:30:00",
        updated_at: "2024-03-15 14:20:00"
    },
    {
        admin_id: 2,
        username: "manager1",
        password_hash: "$2a$10$N9qo8uLOickgx2ZMRZoMye3Z7Jg.FQ3Jz7Jg.FQ3Jz7Jg.FQ3Jz7J",
        role: "行政管理员",
        email: "manager1@docim.edu.cn",
        created_at: "2024-02-10 09:15:00",
        updated_at: "2024-03-14 11:45:00"
    },
    {
        admin_id: 3,
        username: "manager2",
        password_hash: "$2a$10$N9qo8uLOickgx2ZMRZoMye3Z7Jg.FQ3Jz7Jg.FQ3Jz7Jg.FQ3Jz7J",
        role: "行政管理员",
        email: "manager2@docim.edu.cn",
        created_at: "2024-02-20 14:30:00",
        updated_at: "2024-03-13 16:30:00"
    },
    {
        admin_id: 4,
        username: "viewer1",
        password_hash: "$2a$10$N9qo8uLOickgx2ZMRZoMye3Z7Jg.FQ3Jz7Jg.FQ3Jz7Jg.FQ3Jz7J",
        role: "行政管理员",
        email: "viewer1@docim.edu.cn",
        created_at: "2024-03-01 08:45:00",
        updated_at: "2024-03-12 09:20:00"
    }
];

// 页面状态
let currentPage = 1;
const itemsPerPage = 10;
let filteredAdmins = [...mockAdmins];
let adminToDelete = null;

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('管理员管理页面加载完成');
    
    // 初始化通知系统
    if (!window.notificationSystem) {
        window.notificationSystem = new NotificationSystem();
    }
    
    // 加载管理员数据
    loadAdminData();
    
    // 更新通知计数
    updateNotificationCount();
    
    // 绑定事件
    bindEvents();
});

function updateNotificationCount() {
    if (window.notificationSystem) {
        const unreadCount = window.notificationSystem.notifications.filter(n => !n.read).length;
        document.getElementById('notificationCount').textContent = unreadCount;
        document.getElementById('sidebarNotificationCount').textContent = unreadCount;
    }
}

function bindEvents() {
    // 搜索输入防抖
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(filterAdmins, 300);
        });
    }
    
    // 点击模态框外部关闭
    document.addEventListener('click', function(event) {
        const modals = ['addAdminModal', 'editAdminModal', 'deleteModal'];
        modals.forEach(modalId => {
            const modal = document.getElementById(modalId);
            if (modal && event.target === modal) {
                closeModal(modalId);
            }
        });
    });
}

function loadAdminData() {
    console.log('加载管理员数据');
    
    // 渲染表格
    renderAdminTable();
    
    // 更新分页信息
    updatePagination();
    
    // 更新总记录数
    updateTotalCount();
}

function renderAdminTable() {
    const tableBody = document.getElementById('adminTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    // 计算当前页的数据
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageAdmins = filteredAdmins.slice(startIndex, endIndex);
    
    if (pageAdmins.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-secondary);">
                <i class="fas fa-user-slash" style="font-size: 32px; margin-bottom: 10px; display: block;"></i>
                没有找到匹配的管理员
            </td>
        `;
        tableBody.appendChild(emptyRow);
        return;
    }
    
    pageAdmins.forEach(admin => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${admin.admin_id}</td>
            <td><strong>${admin.username}</strong></td>
            <td>${admin.email || '-'}</td>
            <td>
                <span class="role-badge ${admin.role === '最高管理员' ? 'super' : 'admin'}">
                    ${admin.role}
                </span>
            </td>
            <td>${formatDateTime(admin.created_at)}</td>
            <td>${formatDateTime(admin.updated_at)}</td>
            <td>
                <div class="table-actions-cell">
                    <button class="btn-icon" onclick="editAdmin(${admin.admin_id})" title="编辑管理员">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon delete" onclick="deleteAdmin(${admin.admin_id})" title="删除管理员">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

function formatDateTime(dateTimeStr) {
    if (!dateTimeStr) return '-';
    try {
        const date = new Date(dateTimeStr);
        return date.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch (e) {
        return dateTimeStr;
    }
}

function updateTotalCount() {
    const count = filteredAdmins.length;
    document.getElementById('totalCount').textContent = count;
    document.getElementById('selectedInfo').textContent = `共 ${count} 条记录`;
}

function filterAdmins() {
    const roleFilter = document.getElementById('roleFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredAdmins = mockAdmins.filter(admin => {
        // 角色筛选
        if (roleFilter !== 'all' && admin.role !== roleFilter) {
            return false;
        }
        
        // 搜索筛选
        if (searchTerm) {
            const searchFields = [
                admin.username,
                admin.email
            ].filter(field => field);
            
            if (!searchFields.some(field => field.toLowerCase().includes(searchTerm))) {
                return false;
            }
        }
        
        return true;
    });
    
    // 重置到第一页
    currentPage = 1;
    
    // 重新渲染表格
    renderAdminTable();
    updatePagination();
    updateTotalCount();
}

function updatePagination() {
    const totalPages = Math.ceil(filteredAdmins.length / itemsPerPage);
    
    document.getElementById('currentPage').textContent = currentPage;
    document.getElementById('totalPages').textContent = totalPages;
    
    // 更新分页按钮状态
    const paginationDiv = document.querySelector('.pagination');
    if (paginationDiv) {
        const buttons = paginationDiv.querySelectorAll('.pagination-btn');
        if (buttons.length >= 2) {
            buttons[0].disabled = currentPage === 1;
            buttons[1].disabled = currentPage === totalPages || totalPages === 0;
        }
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderAdminTable();
        updatePagination();
    }
}

function nextPage() {
    const totalPages = Math.ceil(filteredAdmins.length / itemsPerPage);
    
    if (currentPage < totalPages) {
        currentPage++;
        renderAdminTable();
        updatePagination();
    }
}

// ============ 模态框相关函数 ============
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    // 重置表单错误信息
    const form = document.querySelector(`#${modalId} form`);
    if (form) {
        form.reset();
        clearFormErrors(form);
    }
}

function clearFormErrors(form) {
    const errorElements = form.querySelectorAll('.form-error');
    errorElements.forEach(el => el.textContent = '');
}

// ============ 添加管理员功能 ============
function openAddAdminModal() {
    openModal('addAdminModal');
}

function validateAddAdminForm() {
    let isValid = true;
    clearFormErrors(document.getElementById('addAdminForm'));
    
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const email = document.getElementById('adminEmail').value.trim();
    const role = document.getElementById('adminRole').value;
    
    // 验证用户名
    if (!username) {
        document.getElementById('usernameError').textContent = '用户名不能为空';
        isValid = false;
    } else if (username.length < 3) {
        document.getElementById('usernameError').textContent = '用户名至少3个字符';
        isValid = false;
    } else if (mockAdmins.some(admin => admin.username === username)) {
        document.getElementById('usernameError').textContent = '用户名已存在';
        isValid = false;
    }
    
    // 验证密码
    if (!password) {
        document.getElementById('passwordError').textContent = '密码不能为空';
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById('passwordError').textContent = '密码至少6个字符';
        isValid = false;
    }
    
    // 验证确认密码
    if (!confirmPassword) {
        document.getElementById('confirmPasswordError').textContent = '请确认密码';
        isValid = false;
    } else if (password !== confirmPassword) {
        document.getElementById('confirmPasswordError').textContent = '两次输入的密码不一致';
        isValid = false;
    }
    
    // 验证邮箱
    if (email && !validateEmail(email)) {
        document.getElementById('emailError').textContent = '邮箱格式不正确';
        isValid = false;
    }
    
    // 验证角色
    if (!role) {
        document.getElementById('roleError').textContent = '请选择角色';
        isValid = false;
    }
    
    return isValid;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function handleAddAdmin() {
    if (!validateAddAdminForm()) {
        return;
    }
    
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value;
    const email = document.getElementById('adminEmail').value.trim();
    const role = document.getElementById('adminRole').value;
    
    // 创建新管理员
    const newAdmin = {
        admin_id: mockAdmins.length > 0 ? Math.max(...mockAdmins.map(a => a.admin_id)) + 1 : 1,
        username: username,
        password_hash: hashPassword(password),
        role: role,
        email: email || null,
        created_at: getCurrentDateTime(),
        updated_at: getCurrentDateTime()
    };
    
    mockAdmins.push(newAdmin);
    
    // 关闭模态框
    closeModal('addAdminModal');
    
    // 重新加载数据
    filterAdmins();
    
    // 显示成功消息
    showToast(`管理员 ${username} 已成功添加`, 'success');
}

// ============ 编辑管理员功能 ============
function editAdmin(adminId) {
    const admin = mockAdmins.find(a => a.admin_id === adminId);
    if (!admin) {
        showToast('未找到管理员', 'error');
        return;
    }
    
    // 填充表单
    document.getElementById('editAdminId').value = admin.admin_id;
    document.getElementById('editAdminUsername').value = admin.username;
    document.getElementById('editAdminEmail').value = admin.email || '';
    document.getElementById('editAdminRole').value = admin.role;
    
    // 显示模态框
    openModal('editAdminModal');
}

function validateEditAdminForm() {
    let isValid = true;
    clearFormErrors(document.getElementById('editAdminForm'));
    
    const email = document.getElementById('editAdminEmail').value.trim();
    const password = document.getElementById('editAdminPassword').value;
    const confirmPassword = document.getElementById('editConfirmPassword').value;
    const role = document.getElementById('editAdminRole').value;
    
    // 验证邮箱
    if (email && !validateEmail(email)) {
        document.getElementById('editEmailError').textContent = '邮箱格式不正确';
        isValid = false;
    }
    
    // 验证密码（如果输入了）
    if (password && password.length < 6) {
        document.getElementById('editPasswordError').textContent = '密码至少6个字符';
        isValid = false;
    }
    
    // 验证确认密码
    if (password && !confirmPassword) {
        document.getElementById('editConfirmPasswordError').textContent = '请确认新密码';
        isValid = false;
    } else if (password && password !== confirmPassword) {
        document.getElementById('editConfirmPasswordError').textContent = '两次输入的密码不一致';
        isValid = false;
    }
    
    // 验证角色
    if (!role) {
        document.getElementById('editRoleError').textContent = '请选择角色';
        isValid = false;
    }
    
    return isValid;
}

function handleEditAdmin() {
    if (!validateEditAdminForm()) {
        return;
    }
    
    const adminId = parseInt(document.getElementById('editAdminId').value);
    const admin = mockAdmins.find(a => a.admin_id === adminId);
    
    if (!admin) {
        showToast('未找到管理员', 'error');
        return;
    }
    
    const email = document.getElementById('editAdminEmail').value.trim();
    const password = document.getElementById('editAdminPassword').value;
    const role = document.getElementById('editAdminRole').value;
    
    // 更新管理员信息
    admin.email = email || null;
    admin.role = role;
    
    // 如果输入了新密码，则更新密码
    if (password) {
        admin.password_hash = hashPassword(password);
    }
    
    // 更新更新时间
    admin.updated_at = getCurrentDateTime();
    
    // 关闭模态框
    closeModal('editAdminModal');
    
    // 重新加载数据
    renderAdminTable();
    
    // 显示成功消息
    showToast(`管理员 ${admin.username} 的信息已更新`, 'success');
}

// ============ 删除管理员功能 ============
function deleteAdmin(adminId) {
    const admin = mockAdmins.find(a => a.admin_id === adminId);
    if (!admin) {
        showToast('未找到管理员', 'error');
        return;
    }
    
    // 不能删除最后一个最高管理员
    if (admin.role === '最高管理员') {
        const superAdmins = mockAdmins.filter(a => a.role === '最高管理员');
        if (superAdmins.length <= 1) {
            showToast('不能删除最后一个最高管理员', 'error');
            return;
        }
    }
    
    adminToDelete = adminId;
    document.getElementById('deleteMessage').textContent = 
        `确定要删除管理员 "${admin.username}" 吗？此操作不可撤销。`;
    
    openModal('deleteModal');
}

function confirmDelete() {
    if (!adminToDelete) return;
    
    const index = mockAdmins.findIndex(a => a.admin_id === adminToDelete);
    if (index !== -1) {
        const deletedAdmin = mockAdmins[index];
        mockAdmins.splice(index, 1);
        
        // 关闭模态框
        closeModal('deleteModal');
        
        // 重新加载数据
        filterAdmins();
        
        // 显示成功消息
        showToast(`管理员 ${deletedAdmin.username} 已删除`, 'success');
    }
    
    adminToDelete = null;
}

// ============ 工具函数 ============
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggleBtn = input.nextElementSibling;
    
    if (input.type === 'password') {
        input.type = 'text';
        toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        input.type = 'password';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

function hashPassword(password) {
    // 在实际应用中，这里应该使用安全的哈希算法
    return 'hashed_' + password;
}

function getCurrentDateTime() {
    return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

function showToast(message, type = 'success') {
    if (window.notificationSystem) {
        window.notificationSystem.showToast(message, type);
    } else {
        // 简单的后备通知
        alert(message);
    }
}

// ============ 导出功能 ============
function exportAdminData() {
    showToast('正在导出管理员数据...', 'info');
    
    // 模拟导出过程
    setTimeout(() => {
        const exportData = {
            exportTime: new Date().toISOString(),
            totalCount: mockAdmins.length,
            admins: mockAdmins.map(admin => ({
                admin_id: admin.admin_id,
                username: admin.username,
                email: admin.email || '',
                role: admin.role,
                created_at: admin.created_at,
                updated_at: admin.updated_at
            }))
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `admins-export-${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        showToast('管理员数据已导出', 'success');
    }, 1500);
}

function logout() {
    if (confirm('确定要退出登录吗？')) {
        localStorage.removeItem('docim_user');
        window.location.href = 'index.html';
    }
}

// 全局导出函数
window.openAddAdminModal = openAddAdminModal;
window.editAdmin = editAdmin;
window.deleteAdmin = deleteAdmin;
window.prevPage = prevPage;
window.nextPage = nextPage;
window.closeModal = closeModal;
window.togglePassword = togglePassword;
window.handleAddAdmin = handleAddAdmin;
window.handleEditAdmin = handleEditAdmin;
window.confirmDelete = confirmDelete;
window.exportAdminData = exportAdminData;
window.logout = logout;