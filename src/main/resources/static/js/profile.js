// js/profile.js - 个人信息页面JavaScript
class ProfileManager {
    constructor() {
        this.userData = {
            id: "S2023001",
            name: "张三",
            gender: "male",
            programType: "recruitment", // 培养模式：招考
            major: "人工智能与机器学习",
            supervisor: "李教授",
            enrollment: "2023-09",
            graduation: "2026-06", // 毕业时间
            phone: "13800138000",
            email: "zhangsan@university.edu.cn",
            wechat: "zhangsan_ai", // 微信号
            stats: {
                totalTasks: 15,
                completedTasks: 12,
                activeTasks: 3,
                totalHours: 320
            }
        };
        
        this.formChanged = {
            basic: false,
            contact: false
        };
        
        this.init();
    }
    
    init() {
        console.log('ProfileManager 开始初始化...');
        
        // 加载用户数据
        this.loadUserData();
        
        // 绑定事件
        this.bindEvents();
        
        // 初始化标签页
        this.initTabs();
        
        // 初始化表单
        this.initForms();
        
        console.log('ProfileManager 初始化完成');
    }
    
    bindEvents() {
        console.log('绑定事件...');
        
        // 标签页切换
        document.querySelectorAll('.edit-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                this.switchTab(tab.dataset.tab);
            });
        });
    }
    
    loadUserData() {
        console.log('加载用户数据...');
        
        try {
            // 尝试从localStorage加载用户数据
            const savedUser = localStorage.getItem('profile_data');
            if (savedUser) {
                const savedData = JSON.parse(savedUser);
                this.userData = { ...this.userData, ...savedData };
            }
            
            // 更新个人信息显示
            this.updateProfileDisplay();
            
            // 更新表单数据
            this.updateFormData();
            
            console.log('用户数据加载完成');
            
        } catch (error) {
            console.error('加载用户数据失败:', error);
            // 使用默认数据
            this.updateProfileDisplay();
            this.updateFormData();
        }
    }
    
    updateProfileDisplay() {
        // 更新头像
        const avatarElement = document.getElementById('user-avatar');
        if (avatarElement) {
            avatarElement.textContent = this.userData.name.charAt(0);
        }
        
        // 更新顶部栏用户名
        const usernameElement = document.getElementById('username');
        if (usernameElement) {
            usernameElement.textContent = this.userData.name + '博士';
        }
        
        // 更新所有显示字段 - 使用HTML中已有的元素
        const displayElements = {
            'user-fullname': this.userData.name,
            'user-program-type': `博士研究生 - ${this.getProgramTypeName(this.userData.programType)}`,
            'user-department': this.getProgramTypeName(this.userData.programType),
            'user-id': this.userData.id,
            'user-major': this.userData.major,
            'user-supervisor': this.userData.supervisor,
            'user-enrollment': this.formatDate(this.userData.enrollment, 'enrollment'),
            'user-graduation': this.formatDate(this.userData.graduation, 'graduation'),
            'user-phone': this.userData.phone,
            'user-email': this.userData.email,
            'user-wechat': this.userData.wechat || '未设置'
        };
        
        for (const [id, value] of Object.entries(displayElements)) {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        }
        
        // 更新统计信息
        const stats = {
            'stat-tasks': this.userData.stats.totalTasks,
            'stat-completed': this.userData.stats.completedTasks,
            'stat-active': this.userData.stats.activeTasks,
            'stat-total-hours': this.userData.stats.totalHours
        };
        
        for (const [id, value] of Object.entries(stats)) {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        }
    }
    
    getProgramTypeName(key) {
        const types = {
            'recruitment': '招考',
            'direct-phd': '直博',
            'application-assessment': '申请-考核制'
        };
        return types[key] || key;
    }
    
    formatDate(dateStr, type = 'enrollment') {
        if (!dateStr) {
            return type === 'graduation' ? '未设置' : '未知';
        }
        
        const [year, month] = dateStr.split('-');
        return `${year}年${parseInt(month)}月`;
    }
    
    updateFormData() {
        // 基础信息表单
        document.getElementById('input-name').value = this.userData.name;
        document.getElementById('input-student-id').value = this.userData.id;
        
        // 设置性别选择
        const genderInputs = document.querySelectorAll('input[name="gender"]');
        genderInputs.forEach(input => {
            input.checked = input.value === this.userData.gender;
        });
        
        document.getElementById('input-program-type').value = this.userData.programType;
        // document.getElementById('input-department').value = this.userData.programType;
        document.getElementById('input-major').value = this.userData.major;
        document.getElementById('input-supervisor').value = this.userData.supervisor;
        document.getElementById('input-enrollment').value = this.userData.enrollment;
        document.getElementById('input-graduation').value = this.userData.graduation || '';
        
        // 联系信息表单
        document.getElementById('input-phone').value = this.userData.phone;
        document.getElementById('input-email').value = this.userData.email;
        document.getElementById('input-wechat').value = this.userData.wechat || '';
        
        // 重置表单变化状态
        this.formChanged.basic = false;
        this.formChanged.contact = false;
        this.updateSaveButtons();
    }
    
    initTabs() {
        // 默认显示第一个标签页
        this.switchTab('basic');
    }
    
    switchTab(tabName) {
        console.log(`切换到标签页: ${tabName}`);
        
        // 更新标签按钮状态
        document.querySelectorAll('.edit-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        const activeTab = document.querySelector(`.edit-tab[data-tab="${tabName}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }
        
        // 更新内容区域
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const activeContent = document.getElementById(`${tabName}-tab`);
        if (activeContent) {
            activeContent.classList.add('active');
        }
    }
    
    initForms() {
        console.log('初始化表单...');
        
        // 基础信息表单
        const basicForm = document.getElementById('basic-form');
        if (basicForm) {
            basicForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveBasicInfo();
            });
            
            // 监听表单变化
            const basicInputs = basicForm.querySelectorAll('input, select');
            basicInputs.forEach(input => {
                input.addEventListener('input', () => {
                    this.formChanged.basic = true;
                    this.updateSaveButtons();
                });
                input.addEventListener('change', () => {
                    this.formChanged.basic = true;
                    this.updateSaveButtons();
                });
            });
        }
        
        // 联系信息表单
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveContactInfo();
            });
            
            // 监听表单变化
            const contactInputs = contactForm.querySelectorAll('input');
            contactInputs.forEach(input => {
                input.addEventListener('input', () => {
                    this.formChanged.contact = true;
                    this.updateSaveButtons();
                });
            });
        }
        
        console.log('表单初始化完成');
    }
    
    updateSaveButtons() {
        const basicSaveBtn = document.getElementById('save-basic-btn');
        const contactSaveBtn = document.getElementById('save-contact-btn');
        
        if (basicSaveBtn) {
            basicSaveBtn.disabled = !this.formChanged.basic;
        }
        
        if (contactSaveBtn) {
            contactSaveBtn.disabled = !this.formChanged.contact;
        }
    }
    
    saveBasicInfo() {
        console.log('保存基础信息...');
        
        const saveBtn = document.getElementById('save-basic-btn');
        if (!saveBtn) return;
        
        // 获取表单数据
        this.userData.name = document.getElementById('input-name').value.trim();
        
        const genderInput = document.querySelector('input[name="gender"]:checked');
        if (genderInput) {
            this.userData.gender = genderInput.value;
        }
        
        this.userData.programType = document.getElementById('input-department').value;
        this.userData.major = document.getElementById('input-major').value.trim();
        this.userData.supervisor = document.getElementById('input-supervisor').value.trim();
        this.userData.enrollment = document.getElementById('input-enrollment').value;
        this.userData.graduation = document.getElementById('input-graduation').value;
        
        // 验证数据
        if (!this.userData.name || !this.userData.major || !this.userData.supervisor) {
            this.showToast('请填写所有必填项', 'error');
            return;
        }
        
        // 显示保存状态
        this.setButtonLoading(saveBtn, true, '保存中...');
        
        // 模拟保存操作
        setTimeout(() => {
            // 保存到localStorage
            this.saveToLocalStorage();
            
            // 更新显示
            this.updateProfileDisplay();
            
            // 更新localStorage中的用户数据
            this.updateUserInLocalStorage();
            
            // 重置表单状态
            this.formChanged.basic = false;
            this.updateSaveButtons();
            
            // 恢复按钮状态
            this.setButtonLoading(saveBtn, false, '保存修改');
            
            this.showToast('基础信息已保存', 'success');
            
        }, 800);
    }
    
    saveContactInfo() {
        console.log('保存联系信息...');
        
        const saveBtn = document.getElementById('save-contact-btn');
        if (!saveBtn) return;
        
        // 获取表单数据
        this.userData.phone = document.getElementById('input-phone').value.trim();
        this.userData.email = document.getElementById('input-email').value.trim();
        this.userData.wechat = document.getElementById('input-wechat').value.trim();
        
        // 验证数据
        if (!this.userData.phone || !this.userData.email) {
            this.showToast('请填写电话和邮箱', 'error');
            return;
        }
        
        // 验证邮箱格式
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(this.userData.email)) {
            this.showToast('请输入有效的邮箱地址', 'error');
            return;
        }
        
        // 验证手机号格式
        const phoneRegex = /^1[3-9]\d{9}$/;
        if (!phoneRegex.test(this.userData.phone)) {
            this.showToast('请输入有效的手机号码', 'error');
            return;
        }
        
        // 显示保存状态
        this.setButtonLoading(saveBtn, true, '保存中...');
        
        // 模拟保存操作
        setTimeout(() => {
            // 保存到localStorage
            this.saveToLocalStorage();
            
            // 更新显示
            this.updateProfileDisplay();
            
            // 重置表单状态
            this.formChanged.contact = false;
            this.updateSaveButtons();
            
            // 恢复按钮状态
            this.setButtonLoading(saveBtn, false, '保存修改');
            
            this.showToast('联系信息已保存', 'success');
            
        }, 800);
    }
    
    saveToLocalStorage() {
        try {
            // 只保存用户数据，不包含统计信息
            const dataToSave = { ...this.userData };
            delete dataToSave.stats; // 不保存统计信息
            
            localStorage.setItem('profile_data', JSON.stringify(dataToSave));
            console.log('用户数据已保存到localStorage');
        } catch (error) {
            console.error('保存到localStorage失败:', error);
        }
    }
    
    updateUserInLocalStorage() {
        try {
            const savedUser = JSON.parse(localStorage.getItem('docim_user') || '{}');
            savedUser.name = this.userData.name;
            savedUser.email = this.userData.email;
            localStorage.setItem('docim_user', JSON.stringify(savedUser));
            
        } catch (error) {
            console.error('更新localStorage失败:', error);
        }
    }
    
    setButtonLoading(button, isLoading, text = '') {
        if (!button) return;
        
        if (isLoading) {
            button.disabled = true;
            button.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${text}`;
        } else {
            button.disabled = false;
            const icon = text.includes('保存') ? 'fa-save' : 'fa-key';
            button.innerHTML = `<i class="fas ${icon}"></i> ${text}`;
        }
    }
    
    showToast(message, type) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background-color: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        const icon = document.createElement('i');
        icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
        toast.appendChild(icon);
        toast.appendChild(document.createTextNode(message));
        
        document.body.appendChild(toast);
        
        // 3秒后移除
        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (toast.parentNode) {
                    document.body.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
    
    resetBasicForm() {
        if (confirm('确定要重置基础信息表单吗？所有未保存的更改将丢失。')) {
            this.updateFormData();
            this.showToast('表单已重置', 'info');
        }
    }
    
    resetContactForm() {
        if (confirm('确定要重置联系信息表单吗？所有未保存的更改将丢失。')) {
            this.updateFormData();
            this.showToast('表单已重置', 'info');
        }
    }
}

// 全局函数
function changeAvatar() {
    alert('更换头像功能（演示）\n\n在实际应用中，这里会打开文件选择器上传头像图片');
}

function logout() {
    if (confirm('确定要退出登录吗？')) {
        localStorage.removeItem('docim_user');
        localStorage.removeItem('profile_data');
        window.location.href = 'index.html';
    }
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('个人信息页面加载完成');
    
    // 初始化个人信息管理器
    window.profileManager = new ProfileManager();
    
    // 初始化通知系统
    if (typeof NotificationManager !== 'undefined') {
        window.notificationManager = new NotificationManager();
    }
});

// 添加必要的动画样式
if (!document.querySelector('#toast-animations')) {
    const style = document.createElement('style');
    style.id = 'toast-animations';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes fadeOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}