// مدیریت سبد خرید
let cart = [];

// افزودن به سبد خرید
function addToCart(accountId, accountName, price) {
    const existingItem = cart.find(item => item.id === accountId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: accountId,
            name: accountName,
            price: price,
            quantity: 1
        });
    }

    updateCartCount();
    alert(`${accountName} به سبد خرید اضافه شد`);
}

// به‌روزرسانی تعداد آیتم‌های سبد خرید
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartElement = document.querySelector('a[href="cart.html"] i');
    if (cartElement) {
        cartElement.setAttribute('data-count', cartCount);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
}

// بارگذاری سبد خرید از localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// نمایش سبد خرید
function displayCart() {
    const cartItemsElement = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');

    if (!cartItemsElement) return;

    cartItemsElement.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsElement.innerHTML = '<tr><td colspan="4">سبد خرید خالی است</td></tr>';
        cartTotalElement.textContent = '0 تومان';
        return;
    }

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.price.toLocaleString()} تومان</td>
            <td>
                <input type="number" min="1" value="${item.quantity}" onchange="updateQuantity(${item.id}, this.value)">
            </td>
            <td>${itemTotal.toLocaleString()} تومان</td>
            <td><button class="btn-remove" onclick="removeFromCart(${item.id})">حذف</button></td>
        `;
        cartItemsElement.appendChild(row);
    });

    cartTotalElement.textContent = total.toLocaleString() + ' تومان';
}

// به‌روزرسانی تعداد آیتم در سبد خرید
function updateQuantity(accountId, quantity) {
    const item = cart.find(item => item.id === accountId);
    if (item) {
        item.quantity = parseInt(quantity);
        updateCartCount();
        displayCart();
    }
}

// حذف از سبد خرید
function removeFromCart(accountId) {
    cart = cart.filter(item => item.id !== accountId);
    updateCartCount();
    displayCart();
}

// مدیریت ورود و ثبت نام
function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === 'admin') {
        window.location.href = 'admin.html';
        return;
    }

    // در اینجا می‌توانید منطق ورود کاربر را پیاده‌سازی کنید
    alert('ورود با موفقیت انجام شد');
    window.location.href = 'index.html';
}

function handleRegister(event) {
    event.preventDefault();
    // در اینجا می‌توانید منطق ثبت نام کاربر را پیاده‌سازی کنید
    alert('ثبت نام با موفقیت انجام شد');
    window.location.href = 'login.html';
}

// مدیریت پنل ادمین
function loadAdminPanel() {
    const accounts = [
        { id: 1, name: 'اکانت CS2 پرمیوم', price: 1200000, stock: 5 },
        { id: 2, name: 'اکانت GTA V کامل', price: 850000, stock: 3 },
        { id: 3, name: 'اکانت Borderlands 3', price: 600000, stock: 7 },
        { id: 4, name: 'اکانت Dota 2 کامل', price: 450000, stock: 10 },
        { id: 5, name: 'اکانت PUBG', price: 300000, stock: 8 }
    ];

    const accountsTable = document.getElementById('accounts-table');
    if (!accountsTable) return;

    accounts.forEach(account => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${account.id}</td>
            <td>${account.name}</td>
            <td>${account.price.toLocaleString()} تومان</td>
            <td>${account.stock}</td>
            <td>
                <button class="btn-edit" onclick="editAccount(${account.id})">ویرایش</button>
                <button class="btn-delete" onclick="deleteAccount(${account.id})">حذف</button>
            </td>
        `;
        accountsTable.appendChild(row);
    });
}

function editAccount(id) {
    alert(`ویرایش اکانت با شناسه ${id}`);
}

function deleteAccount(id) {
    if (confirm('آیا مطمئن هستید که می‌خواهید این اکانت را حذف کنید؟')) {
        alert(`اکانت با شناسه ${id} حذف شد`);
        // در اینجا می‌توانید منطق حذف واقعی را پیاده‌سازی کنید
    }
}

function addAccount(event) {
    event.preventDefault();
    alert('اکانت جدید اضافه شد');
    // در اینجا می‌توانید منطق اضافه کردن اکانت را پیاده‌سازی کنید
}

// بارگذاری توابع هنگام بارگذاری صفحه
document.addEventListener('DOMContentLoaded', function() {
    loadCart();

    // اگر در صفحه سبد خرید هستیم
    if (document.getElementById('cart-items')) {
        displayCart();
    }

    // اگر در صفحه ادمین هستیم
    if (document.getElementById('accounts-table')) {
        loadAdminPanel();
    }

    // مدیریت فرم ورود
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // مدیریت فرم ثبت نام
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // مدیریت فرم اضافه کردن اکانت در پنل ادمین
    const addAccountForm = document.getElementById('add-account-form');
    if (addAccountForm) {
        addAccountForm.addEventListener('submit', addAccount);
    }
});
