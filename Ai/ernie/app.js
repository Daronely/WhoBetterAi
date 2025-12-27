// --- دیتابیس ساختگی (محصولات) ---
const initialProducts = [
    { id: 1, name: "Call of Duty: MW3", price: "1,250,000 تومان", image: "🎮", category: "اکشن" },
    { id: 2, name: "EA Sports FC 24", price: "980,000 تومان", image: "⚽", category: "ورزشی" },
    { id: 3, name: "Cyberpunk 2077", price: "650,000 تومان", image: "🤖", category: "نقش آفرینی" },
    { id: 4, name: "GTA V Premium", price: "450,000 تومان", image: "🚗", category: "جهان باز" },
    { id: 5, name: "Counter Strike 2", price: "150,000 تومان", image: "🔫", category: "شوتر" },
    { id: 6, name: "Witcher 3", price: "320,000 تومان", image: "⚔️", category: "داستانی" },
    { id: 7, name: "RDR 2", price: "550,000 تومان", image: "🤠", category: "جهان باز" },
    { id: 8, name: "Valorant Points", price: "200,000 تومان", image: "💎", category: "شارژ" },
];

// --- وضعیت برنامه (State) ---
let state = {
    products: JSON.parse(localStorage.getItem('products')) || initialProducts,
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    user: JSON.parse(localStorage.getItem('user')) || null, // { username: 'admin', role: 'admin' }
    currentView: 'home'
};

// --- روتر (تغییر صفحات بدون رفرش) ---
function router(view) {
    state.currentView = view;
    const app = document.getElementById('app');
    const authBtn = document.getElementById('auth-btn');
    
    // بررسی دسترسی ادمین
    if (view === 'admin' && (!state.user || state.user.username !== 'admin')) {
        alert("&سترسی غیرمجاز! فقط ادمین.");
        router('home');
        return;
    }

    // رندر کردن صفحات
    switch (view) {
        case 'home': renderHome(app); break;
        case 'games': renderGames(app); break;
        case 'cart': renderCart(app); break;
        case 'login': renderAuth(app); break;
        case 'about': renderAbout(app); break;
        case 'admin': renderAdmin(app); break;
    }
    updateNav();
}

// --- توابع رندر (نمایش) ---

function renderHome(container) {
    container.innerHTML = `
        <div class="hero">
            <h1>به <span style="color:var(--primary)">SteamKing</span> خوش اومدی 👑</h1>
            <p>ارزان ترین اکانت های استیم رو اینجا پیدا کن</p>
        </div>
        <h3 style="margin-top:30px;">🔥 پرفروش ترین ها</h3>
        <div class="products-grid" id="home-grid"></div>
    `;
    renderProductsList(document.getElementById('home-grid'), state.products.slice(0, 4));
}

function renderGames(container) {
    let html = `<h2>🎮 لیست تمام بازی ها</h2><div class="products-grid">`;
    state.products.forEach(p => {
        html += createCard(p);
    });
    html += `</div>`;
    container.innerHTML = html;
}

function renderCart(container) {
    if (state.cart.length === 0) {
        container.innerHTML = `<div style="text-align:center"><h2>سبد خرید خالیه 😢</h2><button class="btn-neon" onclick="router('home')">برو خرید کن</button></div>`;
        return;
    }
    
    let total = 0;
    let html = `<h2>🛒 سبد خرید شما</h2><div class="products-grid">`;
    state.cart.forEach((item, index) => {
        html += `
            <div class="card">
                <div class="card-body">
                    <div style="font-size:40px">${item.image}</div>
                    <h3>${item.name}</h3>
                    <p>${item.price}</p>
                    <button class="btn-delete" onclick="removeFromCart(${index})">حذف</button>
                </div>
            </div>
        `;
    });
    html += `</div><div style="text-align:center; margin-top:30px;">
                <h3>مجموع: <span style="color:var(--primary)">محاسبه نشده</span></h3>
                <button class="card-btn" onclick="alert('درگاه پرداخت شبیه سازی شد!')">پرداخت نهایی</button>
             </div>`;
    container.innerHTML = html;
}

function renderAuth(container) {
    const isLogin = state.currentView === 'login'; // ساده سازی
    container.innerHTML = `
        <div class="auth-container">
            <h2 style="text-align:center; margin-bottom:20px;">${state.user ? 'پروفایل کاربری' : 'ورود به حساب'}</h2>
            ${!state.user ? `
                <input type="text" id="username" placeholder="نام کاربری">
                <input type="password" id="password" placeholder="رمز عبور">
                <button class="card-btn" onclick="handleLogin()">ورود</button>
                <p style="text-align:center; margin-top:10px; font-size:12px; color:#777;">(تست ادمین: admin / admin)</p>
            ` : `
                <div style="text-align:center">
                    <i class="fa-solid fa-user-astronaut" style="font-size:50px; color:var(--primary)"></i>
                    <h3>سلام ${state.user.username}</h3>
                    <button class="btn-delete" onclick="logout()">خروج</button>
                </div>
            `}
        </div>
    `;
}

function renderAdmin(container) {
    container.innerHTML = `
        <div class="admin-panel">
            <div style="display:flex; justify-content:space-between;">
                <h2>⚙️ پنل مدیریت</h2>
                <button class="btn-neon" onclick="router('home')">خروج</button>
            </div>
            <button class="card-btn" style="width:auto; margin-bottom:20px;" onclick="addMockProduct()">+ افزودن محصول تستی</button>
            
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>نام بازی</th>
                        <th>قیمت</th>
                        <th>عملیات</th>
                    </tr>
                </thead>
                <tbody id="admin-list"></tbody>
            </table>
        </div>
    `;
    const tbody = document.getElementById('admin-list');
    state.products.forEach((p, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${p.image} ${p.name}</td>
                <td>${p.price}</td>
                <td><button class="btn-delete" onclick="deleteProduct(${i})">حذف</button></td>
            </tr>
        `;
    });
}

function renderAbout(container) {
    container.innerHTML = `
        <div style="text-align:center; max-width:700px; margin:0 auto;">
            <h1>درباره SteamKing</h1>
            <p style="line-height:2; margin-top:20px; color:#ccc;">
                ما بهترین مرجع خرید اکانت های قانونی استیم در ایران هستیم. 
                با پشتیبانی ۲۴ ساعته و تحویل آنی، تجربه ای متفاوت از گیمینگ را برای شما فراهم میکنیم.
                تمامی اکانت ها دارای گارانتی مادام العمر میباشند.
            </p>
            <div style="display:flex; justify-content:center; gap:20px; margin-top:40px;">
                <div class="card" style="padding:20px"><i class="fa-solid fa-shield-halved" style="font-size:30px;color:var(--primary)"></i><br>گارانتی</div>
                <div class="card" style="padding:20px"><i class="fa-solid fa-bolt" style="font-size:30px;color:var(--accent)"></i><br>تحویل آنی</div>
            </div>
        </div>
    `;
}

// --- منطق و توابع کمکی ---

function createCard(product) {
    return `
        <div class="card">
            <div class="card-img">${product.image}</div>
            <div class="card-body">
                <div class="card-title">${product.name}</div>
                <div class="card-price">${product.price}</div>
                <button class="card-btn" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-plus"></i> افزودن به سبد
                </button>
            </div>
        </div>
    `;
}

function renderProductsList(element, list) {
    let html = '';
    list.forEach(p => html += createCard(p));
    element.innerHTML = html;
}

function addToCart(id) {
    const product = state.products.find(p => p.id === id);
    state.cart.push(product);
    saveState();
    showToast(`${product.name} اضافه شد!`);
    updateNav();
}

function removeFromCart(index) {
    state.cart.splice(index, 1);
    saveState();
    router('cart');
}

function handleLogin() {
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    
    if(u === 'admin' && p === 'admin') {
        state.user = { username: 'admin', role: 'admin' };
        showToast('ورود ادمین موفق!');
    } else if (u && p) {
        state.user = { username: u, role: 'customer' };
        showToast('خوش اومدی کاربر عزیز!');
    } else {
        alert('لطفا اطلاعات رو کامل وارد کنید');
        return;
    }
    
    saveState();
    router('login'); // رفرش کردن دکمه لاگین
}

function logout() {
    state.user = null;
    saveState();
    router('home');
}

function deleteProduct(index) {
    if(confirm('حذف میکنی؟')) {
        state.products.splice(index, 1);
        saveState();
        router('admin');
    }
}

function addMockProduct() {
    const names = ["God of War", "Elden Ring", "Horizon", "SpiderMan"];
    const rand = names[Math.floor(Math.random() * names.length)];
    state.products.unshift({
        id: Date.now(),
        name: rand,
        price: Math.floor(Math.random() * 1000000) + " تومان",
        image: "🎮",
        category: "جدید"
    });
    saveState();
    router('admin');
}

function updateNav() {
    document.getElementById('cart-count').innerText = state.cart.length;
    const btn = document.getElementById('auth-btn');
    if (state.user) {
        btn.innerText = state.user.username;
        btn.onclick = () => router('login');
    } else {
        btn.innerText = "ورود / ثبت نام";
        btn.onclick = () => router('login');
    }
}

function showToast(msg) {
    const t = document.createElement('div');
    t.className = 'toast active';
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(() => {
        t.classList.remove('active');
        setTimeout(()=>t.remove(), 300);
    }, 3000);
}

function saveState() {
    localStorage.setItem('products', JSON.stringify(state.products));
    localStorage.setItem('cart', JSON.stringify(state.cart));
    localStorage.setItem('user', JSON.stringify(state.user));
}

// اجرای اولیه
router('home');
