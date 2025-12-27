// ===== DATA BASE (SAMPLE DATA) =====
const accountsData = [
    {
        id: 1,
        title: "Elden Ring + Baldur's Gate",
        games: ['Elden Ring', 'Baldur\'s Gate 3', 'Cyberpunk'],
        image: '🎮',
        price: 2500000,
        originalPrice: 3500000,
        discount: '28%',
        description: 'اکانت حرفه‌ای با بازی های تاپ',
        rating: 4.8,
        reviews: 145
    },
    {
        id: 2,
        title: "Palworld Pro Edition",
        games: ['Palworld', 'Rust', 'Ark'],
        image: '🔥',
        price: 1500000,
        originalPrice: 2200000,
        discount: '31%',
        description: 'تمام بازی های رایج اینجا هست',
        rating: 4.6,
        reviews: 98
    },
    {
        id: 3,
        title: "VIP Gaming Bundle",
        games: ['Counter-Strike 2', 'Dota 2', 'Valorant'],
        image: '⚡',
        price: 3500000,
        originalPrice: 5000000,
        discount: '30%',
        description: 'بسته ویژه برای گیمرهای حرفه‌ای',
        rating: 4.9,
        reviews: 203
    },
    {
        id: 4,
        title: "Survival Games Pack",
        games: ['Minecraft', 'Grounded', 'Subnautica'],
        image: '🌲',
        price: 1200000,
        originalPrice: 1800000,
        discount: '33%',
        description: 'مناسب برای علاقه‌مندان به بازی‌های ماجراجویی',
        rating: 4.7,
        reviews: 76
    },
    {
        id: 5,
        title: "AAA Gaming Plus",
        games: ['GTA VI', 'Red Dead', 'The Witcher'],
        image: '👑',
        price: 4200000,
        originalPrice: 6000000,
        discount: '30%',
        description: 'بهترین بازی های AAA در یک اکانت',
        rating: 4.95,
        reviews: 312
    },
    {
        id: 6,
        title: "Indie Lover's Choice",
        games: ['Hollow Knight', 'Stardew Valley', 'Celeste'],
        image: '🎨',
        price: 800000,
        originalPrice: 1200000,
        discount: '33%',
        description: 'بازی های Indie برتر تاریخ',
        rating: 4.5,
        reviews: 54
    },
    {
        id: 7,
        title: "Esports Champion Pack",
        games: ['CS2', 'PUBG', 'Fortnite'],
        image: '🏆',
        price: 2800000,
        originalPrice: 4000000,
        discount: '30%',
        description: 'برای بازیکنان حرفه‌ای',
        rating: 4.8,
        reviews: 187
    },
    {
        id: 8,
        title: "Story Lover's Edition",
        games: ['The Last of Us', 'Uncharted', 'God of War'],
        image: '📖',
        price: 3000000,
        originalPrice: 4500000,
        discount: '33%',
        description: 'بازی های داستانی برتر',
        rating: 4.6,
        reviews: 121
    }
];

// ===== CART MANAGEMENT =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.length;
}

function addToCart(id) {
    const account = accountsData.find(a => a.id === id);
    if (account) {
        cart.push(account);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        showNotification('✅ به سبد خرید اضافه شد!');
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 20px;
        background: var(--success);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 300;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// ===== RENDER ACCOUNTS =====
function renderAccounts(data = accountsData) {
    const grid = document.getElementById('accountsGrid');
    if (!grid) return;

    grid.innerHTML = data.map(account => `
        <div class="account-card">
            <div class="account-image">${account.image}</div>
            <div class="account-content">
                <div class="account-title">${account.title}</div>
                <div class="account-games">
                    ${account.games.map(game => `<span class="game-tag">${game}</span>`).join('')}
                </div>
                <div class="account-description">${account.description}</div>
                <div style="display: flex; gap: 5px; margin-bottom: 10px;">
                    <span style="color: var(--warning); font-size: 12px;">⭐ ${account.rating}</span>
                    <span style="color: var(--text); font-size: 12px;">(${account.reviews} نظر)</span>
                </div>
                <div class="account-price">
                    <span class="price">${account.price.toLocaleString('fa-IR')} تومان</span>
                    <span class="discount">${account.discount} تخفیف</span>
                </div>
                <div class="account-actions">
                    <button class="btn btn-primary" onclick="addToCart(${account.id})">🛒 خریدار</button>
                    <button class="btn btn-secondary" onclick="viewDetails(${account.id})">📋 جزئیات</button>
                </div>
            </div>
        </div>
    `).join('');
}

function viewDetails(id) {
    const account = accountsData.find(a => a.id === id);
    alert(`
${account.title}

بازی ها: ${account.games.join(', ')}
قیمت: ${account.price.toLocaleString('fa-IR')} تومان
امتیاز: ${account.rating}/5
تعداد نظرات: ${account.reviews}

${account.description}

برای خریدار کلیک روی دکمه خریدار کنید.
    `);
}

// ===== FILTER & SORT =====
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderAccounts();

    // Price Filter
    const priceFilter = document.getElementById('priceFilter');
    if (priceFilter) {
        priceFilter.addEventListener('input', (e) => {
            const maxPrice = e.target.value;
            document.getElementById('priceDisplay').textContent = 
                maxPrice === '5000000' ? 'همه' : maxPrice.toLocaleString('fa-IR') + ' تومان';
            
            const filtered = accountsData.filter(a => a.price <= maxPrice);
            renderAccounts(filtered);
        });
    }

    // Sort Filter
    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter) {
        sortFilter.addEventListener('change', (e) => {
            let sorted = [...accountsData];
            
            if (e.target.value === 'priceLow') {
                sorted.sort((a, b) => a.price - b.price);
            } else if (e.target.value === 'priceHigh') {
                sorted.sort((a, b) => b.price - a.price);
            } else if (e.target.value === 'popular') {
                sorted.sort((a, b) => b.reviews - a.reviews);
            }
            
            renderAccounts(sorted);
        });
    }

    // Search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = accountsData.filter(a => 
                a.title.toLowerCase().includes(query) ||
                a.games.some(g => g.toLowerCase().includes(query))
            );
            renderAccounts(filtered);
        });
    }
});

// ===== CART PAGE =====
function renderCart() {
    const cartContainer = document.getElementById('cartContainer');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p style="text-align: center; padding: 40px;">سبد خرید شما خالی است</p>';
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    cartContainer.innerHTML = `
        <div style="max-width: 1200px; margin: 0 auto;">
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: var(--light); border-bottom: 2px solid var(--border);">
                        <th style="padding: 15px; text-align: right;">نام اکانت</th>
                        <th style="padding: 15px; text-align: right;">قیمت</th>
                        <th style="padding: 15px; text-align: right;">عملیات</th>
                    </tr>
                </thead>
                <tbody>
                    ${cart.map(item => `
                        <tr style="border-bottom: 1px solid var(--border);">
                            <td style="padding: 15px;">${item.title}</td>
                            <td style="padding: 15px;">${item.price.toLocaleString('fa-IR')} تومان</td>
                            <td style="padding: 15px;">
                                <button class="btn btn-secondary" onclick="removeFromCart(${item.id})" style="width: 100px;">حذف</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div style="margin-top: 30px; padding: 20px; background: var(--light); border-radius: 10px; text-align: left;">
                <h3>جمع کل: <span style="color: var(--primary); font-size: 24px;">${total.toLocaleString('fa-IR')}</span> تومان</h3>
                <button class="cta-btn" style="margin-top: 20px; width: 100%;">ادامه برای پرداخت</button>
            </div>
        </div>
    `;
}

// ===== LOGIN & SIGNUP =====
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) modal.classList.add('show');
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) modal.classList.remove('show');
}

function switchTab(tabName) {
    // Remove active class from all
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    // Add active class to selected
    document.getElementById(tabName)?.classList.add('active');
    event.target.classList.add('active');
}

function handleLogin(event) {
    event.preventDefault();
    showNotification('✅ با موفقیت وارد شدید!');
    closeLoginModal();
    // Save to localStorage
    localStorage.setItem('user', JSON.stringify({ loggedIn: true }));
}

function handleSignup(event) {
    event.preventDefault();
    showNotification('✅ حساب کاربری ایجاد شد!');
    closeLoginModal();
}

// ===== NAVIGATION =====
function goToCart() {
    // Create cart page
    document.body.innerHTML = `
        <!DOCTYPE html>
        <html lang="fa" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>سبد خرید</title>
            <link rel="stylesheet" href="style.css">
        </head>
        <body>
            <header class="header">
                <div class="container">
                    <div class="header-top">
                        <div class="logo">
                            <h1>⚡ EliteAccount</h1>
                        </div>
                        <div class="header-actions">
                            <button class="login-btn" onclick="window.location.reload()">🏠 بازگشت</button>
                        </div>
                    </div>
                </div>
            </header>
            <section style="padding: 40px 20px; min-height: 80vh;">
                <div class="container">
                    <h2>سبد خرید شما</h2>
                    <div id="cartContainer" style="margin-top: 30px;"></div>
                </div>
            </section>
            <footer class="footer">
                <div class="container">
                    <div class="footer-bottom">
                        <p>&copy; ۲۰۲۵ EliteAccount. تمام حقوق محفوظ است.</p>
                    </div>
                </div>
            </footer>
            <script src="script.js"></script>
        </body>
        </html>
    `;
    renderCart();
}

// ===== ADMIN PANEL =====
function loadAdminPanel() {
    const adminHTML = `
        <!DOCTYPE html>
        <html lang="fa" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>پنل ادمین</title>
            <link rel="stylesheet" href="style.css">
            <style>
                .admin-container { max-width: 1200px; margin: 40px auto; }
                .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 30px 0; }
                .stat-card { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
                .stat-card h3 { color: var(--primary); margin-bottom: 10px; }
                .stat-number { font-size: 36px; font-weight: 700; color: var(--dark); }
                .admin-table { width: 100%; background: white; border-collapse: collapse; border-radius: 10px; overflow: hidden; margin: 20px 0; }
                .admin-table th { background: var(--primary); color: white; padding: 15px; text-align: right; }
                .admin-table td { padding: 15px; border-bottom: 1px solid var(--border); }
                .admin-table tr:hover { background: var(--light); }
                .action-btn { padding: 8px 15px; margin: 0 5px; border: none; border-radius: 5px; cursor: pointer; font-size: 12px; }
                .btn-edit { background: var(--warning); color: white; }
                .btn-delete { background: var(--danger); color: white; }
                .btn-add { background: var(--success); color: white; padding: 12px 25px; font-size: 14px; }
                .admin-section { background: white; padding: 30px; border-radius: 10px; margin: 20px 0; }
                .form-group { margin-bottom: 15px; }
                .form-group label { display: block; margin-bottom: 5px; font-weight: 600; }
                .form-group input, .form-group textarea { width: 100%; padding: 10px; border: 1px solid var(--border); border-radius: 5px; }
                .welcome-admin { background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white; padding: 30px; border-radius: 10px; margin-bottom: 30px; }
            </style>
        </head>
        <body>
            <header class="header">
                <div class="container">
                    <div class="header-top">
                        <div class="logo">
                            <h1>⚡ EliteAccount - پنل ادمین</h1>
                        </div>
                        <button class="login-btn" onclick="window.location.href='index.html'">خروج</button>
                    </div>
                </div>
            </header>
            
            <div class="admin-container">
                <div class="welcome-admin">
                    <h2>خوش آمدید به پنل ادمین</h2>
                    <p>مدیریت کامل سایت و اکانت ها</p>
                </div>

                <div class="stats-grid">
                    <div class="stat-card">
                        <h3>📊 کل فروش</h3>
                        <div class="stat-number">۲۴،۵۰۰،۰۰۰</div>
                        <p>تومان</p>
                    </div>
                    <div class="stat-card">
                        <h3>📦 اکانت های فروخته شده</h3>
                        <div class="stat-number">۱۲۵</div>
                        <p>اکانت</p>
                    </div>
                    <div class="stat-card">
                        <h3>👥 کل کاربران</h3>
                        <div class="stat-number">۳۴۵</div>
                        <p>کاربر ثبت شده</p>
                    </div>
                    <div class="stat-card">
                        <h3>⭐ رضایت مشتری</h3>
                        <div class="stat-number">۴.۸</div>
                        <p>از ۵</p>
                    </div>
                </div>

                <div class="admin-section">
                    <h3>مدیریت اکانت ها</h3>
                    <button class="btn-add" onclick="showAddAccountForm()">➕ افزودن اکانت جدید</button>
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>شناسه</th>
                                <th>نام</th>
                                <th>قیمت</th>
                                <th>بازی ها</th>
                                <th>عملیات</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>Elden Ring + Baldur's Gate</td>
                                <td>۲۵۰۰۰۰۰ تومان</td>
                                <td>۳ بازی</td>
                                <td>
                                    <button class="action-btn btn-edit">ویرایش</button>
                                    <button class="action-btn btn-delete">حذف</button>
                                </td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>Palworld Pro Edition</td>
                                <td>۱۵۰۰۰۰۰ تومان</td>
                                <td>۳ بازی</td>
                                <td>
                                    <button class="action-btn btn-edit">ویرایش</button>
                                    <button class="action-btn btn-delete">حذف</button>
                                </td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>VIP Gaming Bundle</td>
                                <td>۳۵۰۰۰۰۰ تومان</td>
                                <td>۳ بازی</td>
                                <td>
                                    <button class="action-btn btn-edit">ویرایش</button>
                                    <button class="action-btn btn-delete">حذف</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="admin-section">
                    <h3>سفارشات اخیر</h3>
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>شماره سفارش</th>
                                <th>مشتری</th>
                                <th>اکانت</th>
                                <th>مبلغ</th>
                                <th>تاریخ</th>
                                <th>وضعیت</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#001</td>
                                <td>علی محمدی</td>
                                <td>VIP Gaming Bundle</td>
                                <td>۳۵۰۰۰۰۰</td>
                                <td>۱۴۰۴/۱۰/۲۰</td>
                                <td><span style="background: var(--success); color: white; padding: 5px 10px; border-radius: 5px;">تحویل شده</span></td>
                            </tr>
                            <tr>
                                <td>#002</td>
                                <td>فاطمه حسنی</td>
                                <td>Palworld Pro Edition</td>
                                <td>۱۵۰۰۰۰۰</td>
                                <td>۱۴۰۴/۱۰/۲۱</td>
                                <td><span style="background: var(--warning); color: white; padding: 5px 10px; border-radius: 5px;">در حال پردازش</span></td>
                            </tr>
                            <tr>
                                <td>#003</td>
                                <td>محمد رضایی</td>
                                <td>Elden Ring + Baldur's Gate</td>
                                <td>۲۵۰۰۰۰۰</td>
                                <td>۱۴۰۴/۱۰/۲۲</td>
                                <td><span style="background: var(--success); color: white; padding: 5px 10px; border-radius: 5px;">تحویل شده</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="admin-section">
                    <h3>تنظیمات سایت</h3>
                    <div class="form-group">
                        <label>نام سایت</label>
                        <input type="text" value="EliteAccount" />
                    </div>
                    <div class="form-group">
                        <label>توضیح سایت</label>
                        <textarea>بهترین فروشگاه اکانت های Steam</textarea>
                    </div>
                    <div class="form-group">
                        <label>شماره تماس</label>
                        <input type="text" value="۰۹۱۲۳۴۵۶۷۸۹" />
                    </div>
                    <button class="btn-add" onclick="alert('تنظیمات ذخیره شد ✅')">💾 ذخیره تغییرات</button>
                </div>
            </div>

            <script src="script.js"></script>
        </body>
        </html>
    `;
    document.open();
    document.write(adminHTML);
    document.close();
}

function showAddAccountForm() {
    alert(`
فرم افزودن اکانت جدید:

نام اکانت: 
بازی ها: 
قیمت: 
قیمت اصلی: 
توضیح: 

برای استفاده از فرم بهتر، می‌توانید یک بخش جداگانه ایجاد کنید.
    `);
}

// ===== PAGE LOADER =====
function loadPage(page) {
    if (page === 'admin.html') {
        const password = prompt('رمز عبور ادمین را وارد کنید:');
        if (password === 'admin') {
            loadAdminPanel();
        } else {
            alert('رمز عبور اشتباه است!');
        }
    }
}

// ===== MODAL CLOSE ON OUTSIDE CLICK =====
window.onclick = function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target == modal) {
        modal.classList.remove('show');
    }
}

// ===== ANIMATION =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(-100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);
