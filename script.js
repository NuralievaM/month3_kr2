products = [
    {
        id: 1,
        name: "Блендер",
        image: "https://m.media-amazon.com/images/I/71k1RTjfAhL._SX522_.jpg",
        price: 1000,
        description: "импульсный режим, ножи из нержавеющей стали",
        rating: 5,
    },
    {
        id: 2,
        name: "Чайник",
        image: "https://m.media-amazon.com/images/I/71j5yWQkOBL._AC_UL480_FMwebp_QL65_.jpg",
        price: 1120,
        description: "скрытый нагрев, индикатор воды",
        rating: 5,
    },
    {
        id: 3,
        name: "Пресс гриль",
        image: "https://m.media-amazon.com/images/I/81UsdTZoXLL._AC_UY327_FMwebp_QL65_.jpg",
        price: 1500,
        description: "антипригарные панели, раскрытие 180°",
        rating: 3,
    },
    {
        id: 4,
        name: "Блендер",
        image: "https://m.media-amazon.com/images/I/61XRVcpkxxL._AC_UY327_FMwebp_QL65_.jpg",
        price: 1800,
        description: "эргономичная ручка, защита от брызг",
        rating: 5,
    },
    {
        id: 5,
        name: "Рисоварка",
        image: "https://m.media-amazon.com/images/I/61OHa2nDP6L._AC_UY327_FMwebp_QL65_.jpg",
        price: 2000,
        description: "вместимость 3–6 чашек",
        rating: 4,
    },
    {
        id: 6,
        name: "Миксер",
        image: "https://m.media-amazon.com/images/I/61tEx5iW+oL._AC_UL480_FMwebp_QL65_.jpg",
        price: 1750,
        description: "несколько скоростей, стальные венчики",
        rating: 5,
    },
    {
        id: 7,
        name: "Кухонные весы",
        image: "https://m.media-amazon.com/images/I/71u9uEYFuNL._AC_UL480_FMwebp_QL65_.jpg",
        price: 1500,
        description: "точное взвешивание, цифровой дисплей",
        rating: 5,
    },
    {
        id: 8,
        name: "Тостер",
        image: "https://m.media-amazon.com/images/I/61ni2goquWL._AC_UL480_FMwebp_QL65_.jpg",
        price: 2000,
        description: "регулировка поджаривания, автоотключение",
        rating: 3,
    },
    {
        id: 9,
        name: "Вафельница",
        image: "https://m.media-amazon.com/images/I/71Y57sSnnFL._AC_UL480_FMwebp_QL65_.jpg",
        price: 1650,
        description: "антипригарные панели, 1000 Вт",
        rating: 5,
    },
    {
        id: 10,
        name: "Кофемолка",
        image: "https://m.media-amazon.com/images/I/719RWIc4TzL._AC_UL480_FMwebp_QL65_.jpg",
        price: 2000,
        description: "вместимость 70 г, 200 Вт",
        rating: 14,
    }
]

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const productsList = document.querySelector(".products-list");
const cartList = document.querySelector(".cart-column .products-list");
const totalPriceElement = document.querySelector(".total-price");
const totalQuantityElement = document.querySelector(".total-quantity");
const buyBtn = document.querySelector(".buy");

function renderProducts() {
    productsList.innerHTML = "";

    products.forEach(product => {
        const isInCart = cart.find(item => item.id === product.id);
        const card = document.createElement("div");
        card.className = "product-item";
        card.innerHTML = `
            <image src="${product.image}" alt="">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-meta">
                <span>Цена:${product.price} сом</span>
                <span> Рейтинг:${product.rating}</span>
            </div>
            <button data-id="${product.id}">
                ${isInCart ? "Убрать из корзины" : "В корзину"}
            </button>
        `;
        const btn = card.querySelector("button");
        btn.addEventListener("click", () => {
            toggleCart(product.id);
        });

        productsList.appendChild(card);
    });
}

function toggleCart(id) {
    const exists = cart.find(item => item.id === id);

    if (exists) {
        cart = cart.filter(item => item.id !== id);
    } else {
        const product = products.find(p => p.id === id);
        cart.push(product);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    renderProducts();
    renderCart();
}

function renderCart() {
    if (cart.length === 0) {
        cartList.innerHTML = `
            <p style="padding-left:100px; text-align:center;">
                Корзина пуста 
            </p>
        `;
        updateTotal();
        return;
    }

    cartList.innerHTML = "";
    cart.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-item";
        card.innerHTML = `
            <image src="${product.image}" alt="">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-meta">
                <span>Цена: ${product.price} сом</span>
                <span>Рейтинг: ${product.rating}</span>
            </div>
            <button data-id="${product.id}">
                Убрать из корзины
            </button>
        `;
        const btn = card.querySelector("button");
        btn.addEventListener("click", () => {
            toggleCart(product.id);
        });

        cartList.appendChild(card);
    });
    updateTotal();
}

function updateTotal() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    totalPriceElement.innerHTML = `Сумма: ${total} сом`;
    totalQuantityElement.innerHTML = `Товаров: ${cart.length}`;
    if (buyBtn) {
        buyBtn.disabled = cart.length === 0;
    }
}


if (buyBtn) {
    buyBtn.addEventListener("click", () => {
        if (cart.length === 0) return;
        alert("Успешно куплено");
        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
    });
}
renderProducts();
renderCart();

