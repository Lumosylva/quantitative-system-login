// 国际化文本
const i18n = {
    'zh-CN': {
        'login': '登录',
        'register': '注册',
        'accountLabel': '账号名/邮箱/手机号',
        'accountPlaceholder': '账号名/邮箱/手机号',
        'passwordLabel': '登录密码',
        'passwordPlaceholder': '请输入登录密码',
        'emailLabel': '邮箱地址',
        'emailPlaceholder': '请输入邮箱地址',
        'confirmPasswordLabel': '确认密码',
        'confirmPasswordPlaceholder': '请再次输入密码',
        'rememberAccount': '记住账号',
        'forgotPassword': '忘记密码？',
        'loginButton': '登录',
        'registerButton': '注册',
        'currentLang': '简体中文'
    },
    'en': {
        'login': 'Login',
        'register': 'Register',
        'accountLabel': 'Username/Email/Phone',
        'accountPlaceholder': 'Enter username, email or phone',
        'passwordLabel': 'Password',
        'passwordPlaceholder': 'Enter your password',
        'emailLabel': 'Email Address',
        'emailPlaceholder': 'Enter email address',
        'confirmPasswordLabel': 'Confirm Password',
        'confirmPasswordPlaceholder': 'Re-enter your password',
        'rememberAccount': 'Remember Account',
        'forgotPassword': 'Forgot Password?',
        'loginButton': 'Login',
        'registerButton': 'Register',
        'currentLang': 'English'
    }
};

// 当前语言
let currentLang = 'zh-CN';

// DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 应用初始化
function initializeApp() {
    initializeTabs();
    initializeLanguageSwitch();
    initializeFormValidation();
    initializePasswordToggle();
    initializeRememberAccount();
    initializeAnimations();
    updateLanguage(currentLang);
    
    // 添加页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
}

// Tab 切换功能
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabIndicator = document.querySelector('.tab-indicator');

    tabButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            // 移除所有活动状态
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // 添加当前按钮的活动状态
            this.classList.add('active');
            
            // 移动指示器
            if (index === 0) {
                tabIndicator.style.transform = 'translateX(0)';
                loginForm.classList.remove('hidden');
                registerForm.classList.add('hidden');
            } else {
                tabIndicator.style.transform = 'translateX(100%)';
                registerForm.classList.remove('hidden');
                loginForm.classList.add('hidden');
            }

            // 添加切换动画
            addFormSwitchAnimation(index === 0 ? 'login' : 'register');
        });
    });
}

// 表单切换动画
function addFormSwitchAnimation(type) {
    const forms = document.querySelectorAll('.login-form');
    forms.forEach(form => {
        form.style.transform = 'translateX(10px)';
        form.style.opacity = '0.8';
        
        setTimeout(() => {
            form.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
            form.style.transform = 'translateX(0)';
            form.style.opacity = '1';
        }, 50);
    });
}

// 语言切换功能
function initializeLanguageSwitch() {
    const langToggle = document.getElementById('langToggle');
    const langMenu = document.getElementById('langMenu');
    const langOptions = document.querySelectorAll('.lang-option');

    // 显示/隐藏语言菜单
    langToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        langMenu.classList.toggle('show');
    });

    // 点击外部关闭菜单
    document.addEventListener('click', function() {
        langMenu.classList.remove('show');
    });

    // 语言选项点击
    langOptions.forEach(option => {
        option.addEventListener('click', function() {
            const selectedLang = this.dataset.lang;
            updateLanguage(selectedLang);
            langMenu.classList.remove('show');
        });
    });
}

// 更新语言
function updateLanguage(lang) {
    currentLang = lang;
    
    // 更新当前语言显示
    const currentLangSpan = document.getElementById('currentLang');
    if (currentLangSpan) {
        currentLangSpan.textContent = i18n[lang].currentLang;
    }

    // 更新所有可翻译元素
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.dataset.i18n;
        if (i18n[lang][key]) {
            element.textContent = i18n[lang][key];
        }
    });

    // 更新占位符
    const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
    placeholderElements.forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        if (i18n[lang][key]) {
            element.placeholder = i18n[lang][key];
        }
    });

    // 更新HTML lang属性
    document.documentElement.lang = lang;
}

// 表单验证
function initializeFormValidation() {
    const forms = document.querySelectorAll('.login-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this);
        });

        // 实时验证
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    });
}

// 字段验证
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // 清除之前的错误状态
    clearFieldError(field);

    // 验证逻辑
    if (field.hasAttribute('required') && !value) {
        errorMessage = currentLang === 'zh-CN' ? '此字段为必填项' : 'This field is required';
        isValid = false;
    } else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorMessage = currentLang === 'zh-CN' ? '请输入有效的邮箱地址' : 'Please enter a valid email';
            isValid = false;
        }
    } else if (field.name === 'confirmPassword') {
        const passwordField = field.form.querySelector('input[name="password"]');
        if (value !== passwordField.value) {
            errorMessage = currentLang === 'zh-CN' ? '密码不匹配' : 'Passwords do not match';
            isValid = false;
        }
    } else if (field.type === 'password' && value) {
        if (value.length < 6) {
            errorMessage = currentLang === 'zh-CN' ? '密码至少6位字符' : 'Password must be at least 6 characters';
            isValid = false;
        }
    }

    // 显示验证结果
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        showFieldSuccess(field);
    }

    return isValid;
}

// 显示字段错误
function showFieldError(field, message) {
    field.classList.add('input-error');
    field.classList.remove('input-success');
    
    // 创建或更新错误消息
    let errorElement = field.parentNode.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        field.parentNode.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

// 显示字段成功
function showFieldSuccess(field) {
    field.classList.add('input-success');
    field.classList.remove('input-error');
    clearFieldError(field);
}

// 清除字段错误
function clearFieldError(field) {
    field.classList.remove('input-error');
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

// 表单提交处理
function handleFormSubmit(form) {
    const inputs = form.querySelectorAll('input[required]');
    let isFormValid = true;

    // 验证所有字段
    inputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });

    if (!isFormValid) {
        showFormMessage('error', getMessage('validationError'));
        return;
    }

    // 模拟登录/注册过程
    const submitButton = form.querySelector('.login-btn');
    const originalText = submitButton.textContent;
    
    // 显示加载状态
    submitButton.textContent = currentLang === 'zh-CN' ? '处理中...' : 'Processing...';
    submitButton.disabled = true;
    submitButton.classList.add('loading');

    // 模拟API调用
    setTimeout(() => {
        const formType = form.id.includes('login') ? 'login' : 'register';
        handleAuthSuccess(formType, originalText);
    }, 2000);
}

// 处理认证成功
function handleAuthSuccess(formType, originalButtonText) {
    const form = document.getElementById(`${formType}Form`);
    const submitButton = form.querySelector('.login-btn');
    
    // 恢复按钮状态
    submitButton.textContent = originalButtonText;
    submitButton.disabled = false;
    submitButton.classList.remove('loading');
    
    // 显示成功消息
    const successMessage = formType === 'login' 
        ? getMessage('loginSuccess') 
        : getMessage('registerSuccess');
    
    showFormMessage('success', successMessage);
    
    // 3秒后重定向（模拟）
    setTimeout(() => {
        showFormMessage('info', getMessage('redirecting'));
        // 在实际应用中，这里应该是真实的重定向
        // window.location.href = '/dashboard';
    }, 3000);
}

// 获取多语言消息
function getMessage(key) {
    const messages = {
        'zh-CN': {
            'validationError': '请检查输入信息',
            'loginSuccess': '登录成功！',
            'registerSuccess': '注册成功！',
            'redirecting': '正在跳转到主页...',
            'remembered': '账号已记住',
            'forgotPasswordTitle': '找回密码',
            'forgotPasswordMessage': '请联系系统管理员重置密码'
        },
        'en': {
            'validationError': 'Please check your input',
            'loginSuccess': 'Login successful!',
            'registerSuccess': 'Registration successful!',
            'redirecting': 'Redirecting to dashboard...',
            'remembered': 'Account remembered',
            'forgotPasswordTitle': 'Password Recovery',
            'forgotPasswordMessage': 'Please contact system administrator to reset password'
        }
    };
    
    return messages[currentLang][key] || messages['zh-CN'][key];
}

// 显示表单消息
function showFormMessage(type, message) {
    // 移除现有消息
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // 创建新消息
    const messageElement = document.createElement('div');
    messageElement.className = `form-message ${type}`;
    messageElement.innerHTML = `
        <div class="message-content">
            <span class="message-text">${message}</span>
            <button class="message-close">&times;</button>
        </div>
    `;

    // 添加消息样式
    const style = document.createElement('style');
    style.textContent = `
        .form-message {
            margin: 16px 0;
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 14px;
            animation: slideDown 0.3s ease;
        }
        .form-message.success {
            background: rgba(40, 167, 69, 0.1);
            border: 1px solid var(--success);
            color: var(--success);
        }
        .form-message.error {
            background: rgba(220, 53, 69, 0.1);
            border: 1px solid var(--error);
            color: var(--error);
        }
        .form-message.info {
            background: rgba(0, 123, 255, 0.1);
            border: 1px solid var(--primary-500);
            color: var(--primary-500);
        }
        .message-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
        }
        .message-close {
            background: none;
            border: none;
            color: inherit;
            font-size: 18px;
            cursor: pointer;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        @keyframes slideDown {
            from { transform: translateY(-10px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    
    if (!document.querySelector('style[data-form-messages]')) {
        style.setAttribute('data-form-messages', 'true');
        document.head.appendChild(style);
    }

    // 添加到表单
    const activeForm = document.querySelector('.login-form:not(.hidden)');
    activeForm.insertBefore(messageElement, activeForm.firstChild);

    // 关闭按钮事件
    const closeButton = messageElement.querySelector('.message-close');
    closeButton.addEventListener('click', () => {
        messageElement.style.animation = 'slideDown 0.3s ease reverse';
        setTimeout(() => messageElement.remove(), 300);
    });

    // 自动关闭
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.style.animation = 'slideDown 0.3s ease reverse';
            setTimeout(() => messageElement.remove(), 300);
        }
    }, 5000);
}

// 密码显示/隐藏切换
function initializePasswordToggle() {
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const input = this.parentNode.querySelector('input');
            const type = input.type === 'password' ? 'text' : 'password';
            input.type = type;
            
            // 更新图标
            this.innerHTML = type === 'password' 
                ? `<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                     <path d="M10 12C11.1046 12 12 11.1046 12 10C12 8.89543 11.1046 8 10 8C8.89543 8 8 8.89543 8 10C8 11.1046 8.89543 12 10 12Z"/>
                     <path d="M18.5 10.5C18.5 15.194 14.4183 19 10 19C5.58172 19 1.5 15.194 1.5 10.5C1.5 5.806 5.58172 2 10 2C14.4183 2 18.5 5.806 18.5 10.5Z"/>
                   </svg>`
                : `<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                     <path d="M3.28 2.22L4.22 3.16C2.78 4.27 1.76 5.89 1.76 7.8C1.76 11.35 4.7 14.3 8.25 14.3C10.16 14.3 11.78 13.28 12.89 11.84L13.83 12.78C12.19 14.32 9.83 15.3 7.5 15.3C2.82 15.3 -1 11.54 -1 7.8C-1 4.06 2.82 0.3 7.5 0.3C9.83 0.3 12.19 1.28 13.83 2.82L3.28 2.22Z"/>
                     <path d="M10 12C11.1046 12 12 11.1046 12 10C12 8.89543 11.1046 8 10 8C8.89543 8 8 8.89543 8 10C8 11.1046 8.89543 12 10 12Z"/>
                   </svg>`;
        });
    });
}

// 记住账号功能
function initializeRememberAccount() {
    const rememberCheckbox = document.getElementById('remember');
    const accountInput = document.getElementById('account');
    
    // 从本地存储加载保存的账号
    const savedAccount = localStorage.getItem('rememberedAccount');
    if (savedAccount) {
        accountInput.value = savedAccount;
        rememberCheckbox.checked = true;
        showFormMessage('success', getMessage('remembered'));
    }
    
    // 记住/取消记住账号
    rememberCheckbox.addEventListener('change', function() {
        if (this.checked) {
            if (accountInput.value.trim()) {
                localStorage.setItem('rememberedAccount', accountInput.value.trim());
            }
        } else {
            localStorage.removeItem('rememberedAccount');
        }
    });
    
    // 账号输入时更新记住状态
    accountInput.addEventListener('input', function() {
        if (rememberCheckbox.checked) {
            localStorage.setItem('rememberedAccount', this.value.trim());
        }
    });
}

// 忘记密码功能
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('forgot-link') || e.target.closest('.forgot-link')) {
        e.preventDefault();
        showForgotPasswordDialog();
    }
});

function showForgotPasswordDialog() {
    const dialog = document.createElement('div');
    dialog.className = 'forgot-password-dialog';
    dialog.innerHTML = `
        <div class="dialog-overlay">
            <div class="dialog-content">
                <div class="dialog-header">
                    <h3>${getMessage('forgotPasswordTitle')}</h3>
                    <button class="dialog-close">&times;</button>
                </div>
                <div class="dialog-body">
                    <p>${getMessage('forgotPasswordMessage')}</p>
                </div>
                <div class="dialog-footer">
                    <button class="dialog-btn primary" id="contactAdmin">${currentLang === 'zh-CN' ? '联系管理员' : 'Contact Admin'}</button>
                    <button class="dialog-btn secondary" id="closeDialog">${currentLang === 'zh-CN' ? '关闭' : 'Close'}</button>
                </div>
            </div>
        </div>
    `;
    
    // 添加对话框样式
    const style = document.createElement('style');
    style.textContent = `
        .forgot-password-dialog {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        }
        .dialog-overlay {
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
        }
        .dialog-content {
            background: var(--surface-glass);
            backdrop-filter: blur(20px);
            border: 1px solid var(--border-default);
            border-radius: 12px;
            max-width: 400px;
            width: 100%;
            animation: slideUp 0.3s ease;
        }
        .dialog-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 24px 16px;
            border-bottom: 1px solid var(--border-default);
        }
        .dialog-header h3 {
            color: var(--text-primary);
            font-size: 18px;
            font-weight: 600;
            margin: 0;
        }
        .dialog-close {
            background: none;
            border: none;
            color: var(--text-secondary);
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .dialog-body {
            padding: 20px 24px;
        }
        .dialog-body p {
            color: var(--text-secondary);
            margin: 0;
            line-height: 1.5;
        }
        .dialog-footer {
            display: flex;
            gap: 12px;
            padding: 16px 24px 20px;
            justify-content: flex-end;
        }
        .dialog-btn {
            padding: 10px 20px;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .dialog-btn.primary {
            background: var(--primary-500);
            color: white;
            border: none;
        }
        .dialog-btn.primary:hover {
            background: var(--primary-700);
        }
        .dialog-btn.secondary {
            background: transparent;
            color: var(--text-secondary);
            border: 1px solid var(--border-default);
        }
        .dialog-btn.secondary:hover {
            background: rgba(255, 255, 255, 0.05);
            color: var(--text-primary);
        }
        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    
    if (!document.querySelector('style[data-dialog]')) {
        style.setAttribute('data-dialog', 'true');
        document.head.appendChild(style);
    }
    
    document.body.appendChild(dialog);
    
    // 关闭对话框
    function closeDialog() {
        dialog.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => dialog.remove(), 300);
    }
    
    dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
    dialog.querySelector('#closeDialog').addEventListener('click', closeDialog);
    dialog.querySelector('#contactAdmin').addEventListener('click', () => {
        // 模拟联系管理员
        showFormMessage('info', currentLang === 'zh-CN' ? '正在联系管理员...' : 'Contacting admin...');
        closeDialog();
    });
    
    dialog.addEventListener('click', function(e) {
        if (e.target === this.querySelector('.dialog-overlay')) {
            closeDialog();
        }
    });
}

// 初始化动画
function initializeAnimations() {
    // 添加输入框聚焦动画
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentNode.style.transform = 'scale(1)';
        });
    });
    
    // 添加页面可见性API支持
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // 页面隐藏时暂停动画
            document.body.classList.add('page-hidden');
        } else {
            // 页面显示时恢复动画
            document.body.classList.remove('page-hidden');
        }
    });
    
    // 添加键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // ESC键关闭语言菜单
            const langMenu = document.getElementById('langMenu');
            if (langMenu.classList.contains('show')) {
                langMenu.classList.remove('show');
            }
        }
        
        if (e.key === 'Enter' && e.ctrlKey) {
            // Ctrl+Enter 提交表单
            const activeForm = document.querySelector('.login-form:not(.hidden)');
            if (activeForm) {
                activeForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
            }
        }
    });
}

// 性能优化：防抖函数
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

// 节流函数
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// 添加全局错误处理
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // 在生产环境中，这里应该发送错误报告到日志服务
});

// 添加Promise错误处理
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
    e.preventDefault();
});

console.log('量化交易系统登录界面已初始化完成 ✅');