// متغیرهای سراسری
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = localStorage.getItem('currentUser') || null;

// به‌روزرسانی تعداد سبد خرید
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

// نمایش اکانت‌ها در صفحه اصلی
function displayAccounts() {
    const grid = document.getElementById('games-grid');
    if (!grid) return;
    
    const accounts = JSON.parse(localStorage.getItem('gameAccounts')) || [];
    grid.innerHTML = '';
    
    accounts.forEach(account => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <img src="${account.image}" alt="${account.name}" class="game-image">
            <div class="game-info">
                <h3>${account.name}</h3>
                <p>${account.description}</p>
                <div class="game-footer">
                    <span class="price">${account.price.toLocaleString()} تومان</span>
                    <button class="btn-add" onclick="addToCart(${account.id})">افزودن به سبد</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// افزودن به سبد خرید
function addToCart(accountId) {
    const accounts = JSON.parse(localStorage.getItem('gameAccounts')) || [];
    const account = accounts.find(acc => acc.id === accountId);
    
    if (!account) return;
    
    const existingItem = cart.find(item => item.id === accountId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...account, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('اکانت به سبد خرید اضافه شد!');
}

// نمایش آیتم‌های سبد خرید
function displayCartItems() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const emptyCart = document.getElementById('empty-cart');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartTotal) cartTotal.style.display = 'none';
        cartItems.innerHTML = '';
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartTotal) cartTotal.style.display = 'block';
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>قیمت واحد: ${item.price.toLocaleString()} تومان</p>
            </div>
            <div class="cart-item-controls">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})" class="btn-remove">حذف</button>
            </div>
            <div class="cart-item-total">
                ${itemTotal.toLocaleString()} تومان
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    document.getElementById('total-price').textContent = total.toLocaleString();
}

// به‌روزرسانی تعداد آیتم
function updateQuantity(accountId, change) {
    const item = cart.find(item => item.id === accountId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(accountId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            displayCartItems();
            updateCartCount();
        }
    }
}

// حذف از سبد
function removeFromCart(accountId) {
    cart = cart.filter(item => item.id !== accountId);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateCartCount();
}

// تسویه حساب
function checkout() {
    if (!currentUser) {
        alert('لطفاً ابتدا وارد حساب خود شوید.');
        window.location.href = 'login.html';
        return;
    }
    alert('سفارش شما ثبت شد! (این یک نمایش است)');
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateCartCount();
}

// مدیریت فرم ورود
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    // برای نمایش - همیشه موفق است
    localStorage.setItem('currentUser', username);
    alert('با موفقیت وارد شدید!');
    window.location.href = 'index.html';
}

// مدیریت فرم ثبت‌نام
function handleSignup(e) {
    e.preventDefault();
    const username = document.getElementById('signup-username').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    localStorage.setItem('currentUser', username);
    alert('ثبت‌نام با موفقیت انجام شد!');
    window.location.href = 'index.html';
}

// مدیریت ورود ادمین
function handleAdminLogin(e) {
    e.preventDefault();
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;
    
    if (username === 'admin' && password === 'admin') {
        document.getElementById('admin-login').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        updateAdminStats();
    } else {
        alert('نام کاربری یا رمز عبور اشتباه است!');
    }
}

// به‌روزرسانی آمار ادمین
function updateAdminStats() {
    const accounts = JSON.parse(localStorage.getItem('gameAccounts')) || [];
    document.getElementById('total-accounts').textContent = accounts.length;
    document.getElementById('online-users').textContent = Math.floor(Math.random() * 50) + 10;
    document.getElementById('new-orders').textContent = Math.floor(Math.random() * 20) + 1;
}

// افزودن اکانت جدید توسط ادمین
function handleAddAccount(e) {
    e.preventDefault();
    const accounts = JSON.parse(localStorage.getItem('gameAccounts')) || [];
    const newAccount = {
        id: Date.now(),
        name: document.getElementById('game-name').value,
        price: parseInt(document.getElementById('game-price').value),
        image: document.getElementById('game-image').value,
        description: document.getElementById('game-description').value
    };
    
    accounts.push(newAccount);
    localStorage.setItem('gameAccounts', JSON.stringify(accounts));
    alert('اکانت جدید اضافه شد!');
    e.target.reset();
}

// رویدادهای صفحه
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // نمایش اکانت‌ها در صفحه اصلی
    if (document.getElementById('games-grid')) {
        displayAccounts();
    }
    
    // نمایش سبد خرید
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }
    
    // فرم ورود
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // فرم ثبت‌نام
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // ورود ادمین
    const adminAuthForm = document.getElementById('admin-auth-form');
    if (adminAuthForm) {
        adminAuthForm.addEventListener('submit', handleAdminLogin);
    }
    
    // افزودن اکانت توسط ادمین
    const addAccountForm = document.getElementById('add-account-form');
    if (addAccountForm) {
        addAccountForm.addEventListener('submit', handleAddAccount);
    }
});
