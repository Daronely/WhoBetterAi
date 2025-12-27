// فایل script.js

// داده‌های اکانت‌ها
const accountsData = [
    {
        id: 1,
        title: "اکانت استیم با ۲۰ بازی پرفروش",
        description: "شامل بازی‌های محبوبی مانند Cyberpunk 2077, Red Dead Redemption 2, Elden Ring و ۱۷ بازی دیگر",
        image: "https://images.unsplash.com/photo-1616587226154-91eab0a51dc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        games: 20,
        level: 45,
        price: 850000,
        originalPrice: 1200000,
        category: "popular"
    },
    {
        id: 2,
        title: "اکانت استیم ویژه بازی‌های آنلاین",
        description: "شامل بازی‌های آنلاین محبوب مانند CS:GO, Dota 2, Apex Legends, PUBG و ۱۰ بازی دیگر",
        image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        games: 15,
        level: 32,
        price: 650000,
        originalPrice: 900000,
        category: "popular"
    },
    {
        id: 3,
        title: "اکانت استیم با ۵۰ بازی اندی",
        description: "مجموعه‌ای از بهترین بازی‌های اندی از جمله Hades, Stardew Valley, Hollow Knight و ۴۷ بازی دیگر",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        games: 50,
        level: 28,
        price: 750000,
        originalPrice: 1100000,
        category: "new"
    },
    {
        id: 4,
        title: "اکانت استیم با بازی‌های ورزشی",
        description: "شامل FIFA 23, NBA 2K23, F1 22, UFC 4 و ۸ بازی ورزشی دیگر",
        image: "https://images.unsplash.com/photo-1579113800032-c38bd7635818?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        games: 12,
        level: 25,
        price: 550000,
        originalPrice: 800000,
        category: "cheap"
    },
    {
        id: 5,
        title: "اکانت استیم با بازی‌های ترسناک",
        description: "مجموعه‌ای از ترسناک‌ترین بازی‌ها شامل Resident Evil Village, The Evil Within 2, Outlast و ۷ بازی دیگر",
        image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        games: 10,
        level: 20,
        price: 450000,
        originalPrice: 650000,
        category: "cheap"
    },
    {
        id: 6,
        title: "اکانت استیم با بازی‌های نقش‌آفرینی",
        description: "شامل بازی‌های RPG محبوب مانند The Witcher 3, Skyrim, Dark Souls III و ۱۲ بازی دیگر",
        image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        games: 15,
        level: 38,
        price: 700000,
        originalPrice: 950000,
        category: "new"
    }
];

// سبد خرید
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// نمایش اکانت‌ها
function displayAccounts(filter = 'all') {
    const container = document.getElementById('accountsContainer');
    if (!container) return;
    
    let filteredAccounts = accountsData;
    
    if (filter !== 'all') {
        filteredAccounts = accountsData.filter(account => account.category === filter);
    }
    
    container.innerHTML = '';
    
    filteredAccounts.forEach(account => {
        const accountCard = document.createElement('div');
        accountCard.className = 'account-card';
        accountCard.setAttribute('data-category', account.category);
        
        accountCard.innerHTML = `
            <div class="account-image">
                <img src="${account.image}" alt="${account.title}">
            </div>
            <div class="account-info">
                <h3 class="account-title">${account.title}</h3>
                <p class="account-description">${account.description}</p>
                <div class="account-details">
                    <div class="detail-item">
                        <div class="detail-value">${account.games}</div>
                        <div class="detail-label">بازی</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-value">${account.level}</div>
                        <div class="detail-label">سطح</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-value">${account.id === 1 ? 'VIP' : 'عادی'}</div>
                        <div class="detail-label">نوع</div>
                    </div>
                </div>
                <div class="account-price">
                    <div class="price">
                        <span>${account.originalPrice.toLocaleString()}</span>
                        ${account.price.toLocaleString()} تومان
                    </div>
                    <button class="btn-add-to-cart" data-id="${account.id}">
                        <i class="fas fa-cart-plus"></i> افزودن به سبد
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(accountCard);
    });
    
    // اضافه کردن event listener به دکمه‌های افزودن به سبد
    document.querySelectorAll('.btn-add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const accountId = parseInt(this.getAttribute('data-id'));
            addToCart(accountId);
        });
    });
}

// فیلتر کردن اکانت‌ها
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // حذف کلاس active از همه دکمه‌ها
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // اضافه کردن کلاس active به دکمه کلیک شده
            this.classList.add('active');
            
            // اعمال فیلتر
            const filter = this.getAttribute('data-filter');
            displayAccounts(filter);
        });
    });
}

// افزودن به سبد خرید
function addToCart(accountId) {
    const account = accountsData.find(acc => acc.id === accountId);
    if (!account) return;
    
    const existingItem = cart.find(item => item.id === accountId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: account.id,
            title: account.title,
            price: account.price,
            image: account.image,
            quantity: 1
        });
    }
    
    // ذخیره در localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // به‌روزرسانی شماره سبد خرید
    updateCartCount();
    
    // نمایش اعلان
    showNotification(`${account.title} به سبد خرید اضافه شد`);
}

// به‌روزرسانی شماره سبد خرید
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// نمایش اعلان
function showNotification(message) {
    // ایجاد عنصر اعلان
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // استایل اعلان
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.left = '50%';
    notification.style.transform = 'translateX(-50%)';
    notification.style.backgroundColor = 'var(--highlight-color)';
    notification.style.color = 'white';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = 'var(--border-radius)';
    notification.style.boxShadow = 'var(--box-shadow)';
    notification.style.zIndex = '9999';
    notification.style.fontWeight = '500';
    notification.style.transition = 'opacity 0.3s ease';
    
    // اضافه کردن به صفحه
    document.body.appendChild(notification);
    
    // حذف خودکار بعد از 3 ثانیه
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// راه‌اندازی منو در موبایل
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // بستن منو با کلیک روی لینک‌ها
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

// مقداردهی اولیه زمانی که DOM لود شده
document.addEventListener('DOMContentLoaded', function() {
    // نمایش اکانت‌ها
    displayAccounts();
    
    // تنظیم فیلترها
    setupFilters();
    
    // تنظیم منوی موبایل
    setupMobileMenu();
    
    // به‌روزرسانی شماره سبد خرید
    updateCartCount();
    
    // اضافه کردن استایل برای اعلان‌ها
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            animation: slideIn 0.3s ease;
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(-50%) translateY(-20px);
                opacity: 0;
            }
            to {
                transform: translateX(-50%) translateY(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
});
