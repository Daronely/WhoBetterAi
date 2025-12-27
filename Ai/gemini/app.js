// نام فایل: app.js

// 1. دیتابیس محصولات (بازی‌ها)
const gamesDB = [
    {
        id: 1,
        title: "Grand Theft Auto V",
        price: 450000,
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202101/2019/M0iQ62kQjC24x4z7C1.png",
        desc: "پرفروش‌ترین بازی تاریخ، شامل بخش آنلاین و داستانی."
    },
    {
        id: 2,
        title: "Elden Ring",
        price: 980000,
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/phv.png",
        desc: "برنده جایزه بهترین بازی سال. سبک سولز لایک جهان باز."
    },
    {
        id: 3,
        title: "Red Dead Redemption 2",
        price: 520000,
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202010/2011/tu9.png",
        desc: "شاهکار راکستار گیمز. تجربه‌ای بی‌نظیر از غرب وحشی."
    },
    {
        id: 4,
        title: "Call of Duty: MW III",
        price: 1800000,
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202308/0217/584747501a61001556942738221087847c2174c827361421.png",
        desc: "جدیدترین نسخه کالاف دیوتی با مولتی پلیر جذاب."
    },
    {
        id: 5,
        title: "Cyberpunk 2077",
        price: 650000,
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202309/2010/966555193077307963385750873641279261304958565507.png",
        desc: "آینده تاریک نایت سیتی به همراه بسته الحاقی Phantom Liberty."
    },
    {
        id: 6,
        title: "EA Sports FC 24",
        price: 1100000,
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202307/0615/512963162705146522880053916960965306560417646580.png",
        desc: "شبیه‌ساز فوتبال واقعی با لایسنس کامل تیم‌ها."
    },
    {
        id: 7,
        title: "God of War Ragnarök",
        price: 1250000,
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bi888QTLZYdl7Oi0s.png",
        desc: "ادامه حماسه کریتوس و آترئوس در دنیای نورس."
    },
    {
        id: 8,
        title: "Resident Evil 4 Remake",
        price: 790000,
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202210/0712/cxycxvS5J0ZKq8qC9sF14c67.png",
        desc: "بازسازی یکی از بهترین بازی‌های ترسناک تاریخ."
    }
];

// 2. متغیرهای سراسری
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 3. توابع نمایشی (UI)
function renderGames() {
    const container = document.getElementById('games-container');
    if (!container) return; // اگر در صفحه اصلی نیستیم اجرا نشود

    container.innerHTML = gamesDB.map(game => `
        <div class="glass rounded-xl overflow-hidden group hover:scale-[1.02] transition duration-300 flex flex-col fade-in">
            <div class="relative h-48 overflow-hidden">
                <img src="${game.img}" alt="${game.title}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                <div class="absolute top-2 right-2 bg-black/70 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white flex items-center gap-1">
                    <i class="fa-brands fa-steam"></i> Steam
                </div>
            </div>
            <div class="p-5 flex flex-col flex-1">
                <h3 class="text-xl font-bold mb-2 truncate text-white">${game.title}</h3>
                <p class="text-gray-400 text-sm mb-4 h-10 overflow-hidden text-ellipsis">${game.desc}</p>
                <div class="mt-auto flex justify-between items-center border-t border-gray-700 pt-4">
                    <span class="text-neon-pink font-bold text-lg">${game.price.toLocaleString()} ت</span>
                    <button onclick="addToCart(${game.id})" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm transition shadow-lg shadow-blue-500/30">
                        <i class="fa-solid fa-cart-plus"></i> خرید
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// 4. منطق سبد خرید
function addToCart(id) {
    const game = gamesDB.find(g => g.id === id);
    
    // جلوگیری از تکرار
    if (cart.some(item => item.id === id)) {
        alert("این بازی قبلا به سبد خرید اضافه شده است!");
        return;
    }

    cart.push(game);
    updateCart();
    toggleCart(); // باز کردن سبد خرید برای نمایش به کاربر
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    
    const badge = document.getElementById('cart-badge');
    const itemsContainer = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    
    // آپدیت بج (عدد روی آیکون)
    if(badge) {
        badge.innerText = cart.length;
        badge.classList.remove('hidden');
        if(cart.length === 0) badge.classList.add('hidden');
    }

    // آپدیت لیست کشویی
    if(itemsContainer) {
        if(cart.length === 0) {
            itemsContainer.innerHTML = '<div class="text-center text-gray-500 mt-10">سبد خرید خالی است</div>';
            if(totalEl) totalEl.innerText = "0 تومان";
            return;
        }

        let total = 0;
        itemsContainer.innerHTML = cart.map(item => {
            total += item.price;
            return `
                <div class="flex items-center gap-3 bg-gray-800 p-3 rounded-lg border border-gray-700">
                    <img src="${item.img}" class="w-14 h-14 rounded object-cover">
                    <div class="flex-1 min-w-0">
                        <h4 class="text-sm font-bold text-white truncate">${item.title}</h4>
                        <span class="text-xs text-green-400 block mt-1">${item.price.toLocaleString()} تومان</span>
                    </div>
                    <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-300 p-2">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');
        
        if(totalEl) totalEl.innerText = total.toLocaleString() + " تومان";
    }
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    if(sidebar) sidebar.classList.toggle('-translate-x-full');
}

function checkout() {
    if(cart.length === 0) return alert("سبد خرید شما خالی است.");
    
    const userRole = localStorage.getItem('userRole');
    if (!userRole) {
        alert("برای پرداخت لطفا ابتدا وارد حساب کاربری شوید.");
        toggleLoginModal();
    } else {
        alert("درگاه پرداخت در حالت دمو غیرفعال است.\nجمع کل: " + document.getElementById('cart-total').innerText);
    }
}

// 5. منطق لاگین (Auth)
function toggleLoginModal() {
    const modal = document.getElementById('login-modal');
    if(modal) modal.classList.toggle('hidden');
}

function handleLogin(e) {
    e.preventDefault();
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;

    if (u === 'admin' && p === 'admin') {
        localStorage.setItem('userRole', 'admin');
        window.location.href = 'admin.html';
    } else {
        // شبیه‌سازی لاگین کاربر عادی
        localStorage.setItem('userRole', 'user');
        alert("خوش آمدید کاربر گرامی!");
        toggleLoginModal();
        checkAuthStatus();
    }
}

function checkAuthStatus() {
    const role = localStorage.getItem('userRole');
    const btn = document.getElementById('auth-btn');
    
    if (btn && role) {
        if (role === 'admin') {
            btn.innerText = 'پنل مدیریت';
            btn.onclick = () => window.location.href = 'admin.html';
            btn.classList.add('bg-red-600');
        } else {
            btn.innerHTML = '<i class="fa-solid fa-user"></i> پروفایل';
            btn.onclick = () => alert("شما وارد شده‌اید.");
            btn.classList.replace('bg-neon-purple', 'bg-green-600');
        }
    }
}

function logout() {
    localStorage.removeItem('userRole');
    window.location.href = 'index.html';
}

// 6. اجرای اولیه (Initialization)
document.addEventListener('DOMContentLoaded', () => {
    renderGames();
    updateCart();
    checkAuthStatus();
});
