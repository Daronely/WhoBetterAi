// داده‌های نمونه اکانت‌ها
const accounts = [
    {
        id: 1,
        name: "Counter-Strike 2 Premium",
        price: 250000,
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg",
        description: "اکانت CS2 با رنک بالا و اسکین‌های نایاب"
    },
    {
        id: 2,
        name: "GTA V Online",
        price: 180000,
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
        description: "اکانت GTA Online با میلیون‌ها دلار و تمام آپدیت‌ها"
    },
    {
        id: 3,
        name: "Red Dead Redemption 2",
        price: 220000,
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
        description: "اکانت کامل RDR2 با تمام DLCها"
    },
    {
        id: 4,
        name: "Dota 2 Collector",
        price: 300000,
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg",
        description: "اکانت Dota 2 با آیتم‌های نایاب و Battle Pass"
    },
    {
        id: 5,
        name: "PUBG Ultimate",
        price: 150000,
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
        description: "اکانت PUBG با اسکین‌های لجندری"
    },
    {
        id: 6,
        name: "Cyberpunk 2077",
        price: 200000,
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
        description: "اکانت Cyberpunk 2077 با تمام آپدیت‌ها"
    }
];

// ذخیره در localStorage
if (!localStorage.getItem('gameAccounts')) {
    localStorage.setItem('gameAccounts', JSON.stringify(accounts));
}
