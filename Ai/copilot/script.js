// داده‌ی نمونه برای اکانت‌ها (استیم)
const accountsData = [
    {
        id: 1,
        name: "CS2 Prime Account",
        genre: "FPS",
        type: "fps",
        tagline: "Prime, 2500h, Legendary Eagle",
        price: 890000,
        desc: "اکانت کانتر استرایک 2 با Prime، مناسب رانک بازی و رقابتی."
    },
    {
        id: 2,
        name: "GTA V + Online",
        genre: "Story / Online",
        type: "story",
        tagline: "Social Club Linked, Clean",
        price: 750000,
        desc: "اکانت استیم با بازی GTA V، آماده برای بخش داستانی و آنلاین."
    },
    {
        id: 3,
        name: "Elden Ring Deluxe",
        genre: "RPG",
        type: "rpg",
        tagline: "Endgame Ready Build",
        price: 990000,
        desc: "اکانت الدن رینگ با کاراکتر لول بالا و آیتم‌های قدرتمند."
    },
    {
        id: 4,
        name: "FIFA 24 Standard",
        genre: "Sports",
        type: "sports",
        tagline: "Online Seasons Ready",
        price: 640000,
        desc: "اکانت استیم با فیفا 24، مناسب بازی‌های آنلاین و آلتیمیت تیم (در صورت فعال بودن)."
    },
    {
        id: 5,
        name: "Rust Survival Pack",
        genre: "FPS / Survival",
        type: "fps",
        tagline: "2k Hours, Good Reputation",
        price: 830000,
        desc: "اکانت راست با ساعت بازی بالا، مناسب سرورهای جدی و کلن‌ها."
    },
    {
        id: 6,
        name: "The Witcher 3 GOTY",
        genre: "RPG / Story",
        type: "rpg",
        tagline: "Full DLC, 100% Save",
        price: 520000,
        desc: "اکانت دارای ویچر 3 نسخه کامل با تمام DLC ها."
    }
];

let filteredAccounts = [...accountsData];
let cart = [];
let loggedInUser = null;
let isAdminLoggedIn = false;

// ابزارهای فرمت پول
function formatPrice(num) {
    return num.toLocaleString("fa-IR") + " تومان";
}

// نمایش اکانت‌ها
const accountsGrid = document.getElementById("accounts-grid");

function renderAccounts() {
    accountsGrid.innerHTML = "";
    filteredAccounts.forEach(acc => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="card-title">${acc.name}</div>
                    <div class="card-tagline">${acc.tagline}</div>
                </div>
                <span class="badge-small">${acc.genre}</span>
            </div>
            <div class="card-body">
                ${acc.desc}
            </div>
            <div class="card-footer">
                <span class="price">${formatPrice(acc.price)}</span>
                <button class="btn primary small" data-id="${acc.id}">
                    افزودن به سبد
                </button>
            </div>
        `;
        card.querySelector("button").addEventListener("click", () => addToCart(acc.id));
        accountsGrid.appendChild(card);
    });
}

renderAccounts();

// سرچ و فیلتر
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");

searchInput.addEventListener("input", () => applyFilters());
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        applyFilters();
    });
});

function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const activeFilter = document.querySelector(".filter-btn.active").dataset.filter;

    filteredAccounts = accountsData.filter(acc => {
        const matchesFilter = activeFilter === "all" || acc.type === activeFilter;
        const matchesSearch =
            acc.name.toLowerCase().includes(query) ||
            acc.genre.toLowerCase().includes(query) ||
            acc.tagline.toLowerCase().includes(query);
        return matchesFilter && matchesSearch;
    });
    renderAccounts();
    renderAdminAccountsList();
}

// سبد خرید
const cartBtn = document.getElementById("btn-cart");
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("btn-checkout");

cartBtn.addEventListener("click", () => openModal("cart-modal"));

function addToCart(id) {
    const acc = accountsData.find(a => a.id === id);
    if (!acc) return;
    cart.push(acc);
    updateCartUI();
}

function updateCartUI() {
    cartItemsContainer.innerHTML = "";
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="font-size:0.85rem;color:#9ca3af;">سبد خرید خالی است.</p>`;
        cartTotal.textContent = "0 تومان";
        cartCount.textContent = "0";
        return;
    }
    let sum = 0;
    cart.forEach((item, index) => {
        sum += item.price;
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <div>
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-meta">${item.tagline}</div>
            </div>
            <div style="text-align:right;">
                <div style="font-size:0.8rem;">${formatPrice(item.price)}</div>
                <button class="btn ghost small" data-index="${index}">حذف</button>
            </div>
        `;
        row.querySelector("button").addEventListener("click", () => {
            cart.splice(index, 1);
            updateCartUI();
        });
        cartItemsContainer.appendChild(row);
    });
    cartTotal.textContent = formatPrice(sum);
    cartCount.textContent = String(cart.length);
}

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("سبد خرید خالی است.");
        return;
    }
    alert("در نسخه واقعی، درگاه پرداخت و تحویل اکانت اینجا انجام می‌شود.\nاین نسخه صرفاً نمایشی است.");
});

// مدیریت مودال‌ها
const loginBtn = document.getElementById("btn-login");
const authModal = document.getElementById("auth-modal");
const adminLoginModal = document.getElementById("admin-login-modal");

loginBtn.addEventListener("click", () => openModal("auth-modal"));

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("open");
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("open");
}

document.querySelectorAll(".modal-close").forEach(el => {
    el.addEventListener("click", () => {
        const id = el.dataset.close;
        closeModal(id);
    });
});

window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
        e.target.classList.remove("open");
    }
});

// تب‌های لاگین/ثبت نام
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        tabButtons.forEach(b => b.classList.remove("active"));
        tabPanels.forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(target).classList.add("active");
    });
});

// لاگین / ساین آپ (نمایشی)
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("signup-username").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    if (!username || !email) return;
    loggedInUser = { username, email };
    alert("حساب شما به صورت نمایشی ایجاد شد و وارد شدید.");
    updateAuthUI();
    closeModal("auth-modal");
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    if (!email) return;
    loggedInUser = { username: email.split("@")[0] || "کاربر", email };
    alert("ورود نمایشی انجام شد.");
    updateAuthUI();
    closeModal("auth-modal");
});

function updateAuthUI() {
    if (loggedInUser) {
        loginBtn.textContent = `خروج (${loggedInUser.username})`;
    } else {
        loginBtn.textContent = "ورود / ثبت‌نام";
    }
}

loginBtn.addEventListener("click", (e) => {
    // اگر لاگین بود، این کلیک رو به "خروج" تبدیل می‌کنیم
    if (loggedInUser) {
        e.stopPropagation();
        if (confirm("می‌خواهید خارج شوید؟")) {
            loggedInUser = null;
            updateAuthUI();
        }
        return;
    }
});

// پنل ادمین
const adminPanelBtn = document.getElementById("btn-admin-panel");
const adminPanel = document.getElementById("admin-panel");
const adminLoginForm = document.getElementById("admin-login-form");
const adminCloseBtn = document.getElementById("btn-admin-close");
const adminAccountsList = document.getElementById("admin-accounts-list");

adminPanelBtn.addEventListener("click", () => {
    if (!isAdminLoggedIn) {
        openModal("admin-login-modal");
    } else {
        toggleAdminPanel(true);
    }
});

adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("admin-username").value.trim();
    const pass = document.getElementById("admin-password").value.trim();
    if (user === "admin" && pass === "admin") {
        isAdminLoggedIn = true;
        closeModal("admin-login-modal");
        toggleAdminPanel(true);
        alert("ورود ادمین موفقیت‌آمیز بود. (توجه: این فقط نسخه فرانت‌اند است)");
    } else {
        alert("نام کاربری یا رمز اشتباه است. برای تست از admin / admin استفاده کن.");
    }
});

adminCloseBtn.addEventListener("click", () => {
    toggleAdminPanel(false);
});

function toggleAdminPanel(show) {
    if (show) {
        adminPanel.classList.remove("hidden");
        renderAdminAccountsList();
    } else {
        adminPanel.classList.add("hidden");
    }
}

function renderAdminAccountsList() {
    adminAccountsList.innerHTML = "";
    accountsData.forEach(acc => {
        const row = document.createElement("div");
        row.className = "admin-account-row";
        row.innerHTML = `
            <div>${acc.name}</div>
            <div>${formatPrice(acc.price)}</div>
        `;
        adminAccountsList.appendChild(row);
    });
}

// فرم افزودن اکانت جدید در پنل ادمین
const adminAddForm = document.getElementById("admin-add-account-form");

adminAddForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("admin-game-name").value.trim();
    const genre = document.getElementById("admin-game-genre").value.trim() || "Steam Game";
    const price = Number(document.getElementById("admin-game-price").value);
    const tagline = document.getElementById("admin-game-tagline").value.trim() || "Custom Account";
    const desc = document.getElementById("admin-game-description").value.trim() || "اکانت اضافه شده توسط ادمین.";

    if (!name || !price) return;

    const newAccount = {
        id: Date.now(),
        name,
        genre,
        type: "story",
        tagline,
        price,
        desc
    };

    accountsData.push(newAccount);
    applyFilters();
    adminAddForm.reset();
    alert("اکانت جدید به صورت نمایشی اضافه شد.");
});
