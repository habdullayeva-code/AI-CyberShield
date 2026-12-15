
const products = [
    {
        id: 1,
        category: "Vafli",
        name: "Giləmeyvəli vafli",
        price: 11,
        image: "./image/waffle.jpg"
    },
    {
        id: 2,
        category: "Krem-brüle",
        name: "Vanilli krem-brüle",
        price: 12,
        image: "./image/krem.jpg"
    },
    {
        id: 3,
        category: "Makaron",
        name: "Makaron şirniyyatları",
        price: 14,
        image: "./image/makron.jpg"
    },
    {
        id: 4,
        category: "Tiramisu",
        name: "Klassik tiramisu",
        price: 10,
        image: "./image/tiramusu.jpg"
    },
    {
        id: 5,
        category: "Paxlava",
        name: "Püstəli paxlava",
        price: 8,
        image: "./image/paxlava.jpg"
    },
    {
        id: 6,
        category: "Piroq",
        name: "Limonlu piroq",
        price: 9,
        image: "./image/piroq.jpg"
    },
    {
        id: 7,
        category: "Tort",
        name: "Napoleon tortu",
        price: 15,
        image: "./image/napelon.jpg"
    },
    {
        id: 8,
        category: "Brauni",
        name: "Şokoladlı brauni",
        price: 8,
        image: "./image/tort.jpg"
    },
    {
        id: 9,
        category: "Panna-kotta",
        name: "Sütlaç",
        price: 11,
        image: "./image/sutlac.jpg"
    }
];

let cart = [];

const productsDiv = document.getElementById("products");
const cartItemsDiv = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const total = document.getElementById("total");
const confirmOrder = document.getElementById("confirm-order");
const modal = document.getElementById("modal");
const orderSummary = document.getElementById("order-summary");
const modalTotal = document.getElementById("modal-total");
const newOrder = document.getElementById("new-order");


function showProducts() {
    productsDiv.innerHTML = "";

    products.forEach(product => {
        const cartProduct = cart.find(p => p.id === product.id);

        productsDiv.innerHTML += `
            <div class="product">
                <div class="image-container">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    ${
                        cartProduct
                        ?
                        `
                        <div class="product-controls">
                            <button
                                type="button"
                                data-action="decrease"
                                data-id="${product.id}"
                                aria-label="${product.name} sayını azalt"
                            >
                                −
                            </button>

                            <span>${cartProduct.quantity}</span>

                            <button
                                type="button"
                                data-action="increase"
                                data-id="${product.id}"
                                aria-label="${product.name} sayını artır"
                            >
                                +
                            </button>
                        </div>
                        `
                        :
                        `
                        <button
                            type="button"
                            class="add-btn"
                            data-id="${product.id}"
                        >
                            🛒 Səbətə əlavə et
                        </button>
                        `
                    }
                </div>

                <div class="product-info">
                    <p class="product-category">
                        ${product.category}
                    </p>

                    <h3>${product.name}</h3>

                    <p class="product-price">
                        ${product.price.toFixed(2)} ₼
                    </p>
                </div>
            </div>
        `;
    });
}


productsDiv.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    const product = cart.find(p => p.id === id);

    if (button.classList.contains("add-btn")) {
        const selectedProduct = products.find(p => p.id === id);

        if (selectedProduct) {
            cart.push({
                ...selectedProduct,
                quantity: 1
            });
        }
    }
    else if (action === "increase" && product) {
        product.quantity++;
    }
    else if (action === "decrease" && product) {
        product.quantity--;

        if (product.quantity === 0) {
            cart = cart.filter(p => p.id !== id);
        }
    }

    updateCart();
});


function showCart() {
    cartItemsDiv.innerHTML = "";

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-cart">
                <p>Səbətiniz hələ boşdur.</p>
            </div>
        `;
        return;
    }

    cart.forEach(product => {
        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="cart-details">
                    <h3>${product.name}</h3>

                    <p class="cart-price">
                        <strong>${product.quantity}x</strong>
                        ${product.price.toFixed(2)} ₼
                    </p>

                    <div class="quantity">
                        <button
                            type="button"
                            data-action="decrease"
                            data-id="${product.id}"
                            aria-label="Miqdarı azalt"
                        >
                            −
                        </button>

                        <span>${product.quantity}</span>

                        <button
                            type="button"
                            data-action="increase"
                            data-id="${product.id}"
                            aria-label="Miqdarı artır"
                        >
                            +
                        </button>
                    </div>
                </div>

                <button
                    type="button"
                    class="remove-btn"
                    data-action="remove"
                    data-id="${product.id}"
                    aria-label="${product.name} məhsulunu sil"
                    title="Məhsulu sil"
                >
                    ×
                </button>
            </div>
        `;
    });
}


cartItemsDiv.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    const product = cart.find(p => p.id === id);

    if (!product) return;

    if (action === "increase") {
        product.quantity++;
    }
    else if (action === "decrease") {
        product.quantity--;

        if (product.quantity === 0) {
            cart = cart.filter(p => p.id !== id);
        }
    }
    else if (action === "remove") {
        cart = cart.filter(p => p.id !== id);
    }

    updateCart();
});


function updateCart() {
    const count = cart.reduce(
        (sum, product) => sum + product.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (sum, product) => sum + product.price * product.quantity,
        0
    );

    cartCount.textContent = count;
    total.textContent = totalPrice.toFixed(2) + " ₼";
    confirmOrder.disabled = count === 0;

    showCart();
    showProducts();
}


confirmOrder.addEventListener("click", function() {
    if (cart.length === 0) {
        return;
    }

    orderSummary.innerHTML = "";

    cart.forEach(product => {
        orderSummary.innerHTML += `
            <div class="summary-item">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="summary-details">
                    <h3>${product.name}</h3>

                    <p>
                        <strong>${product.quantity}x</strong>
                        ${product.price.toFixed(2)} ₼
                    </p>
                </div>

                <span class="summary-price">
                    ${(product.price * product.quantity).toFixed(2)} ₼
                </span>
            </div>
        `;
    });

    const totalPrice = cart.reduce(
        (sum, product) => sum + product.price * product.quantity,
        0
    );

    modalTotal.textContent = totalPrice.toFixed(2) + " ₼";
    modal.classList.remove("hidden");
    newOrder.focus();
});


modal.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        modal.classList.add("hidden");
        confirmOrder.focus();
        return;
    }

    if (event.key === "Tab") {
        const focusableElements = modal.querySelectorAll(
            'button:not(:disabled), [href], input, [tabindex]:not([tabindex="-1"])'
        );

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        }
        else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    }
});


newOrder.addEventListener("click", function() {
    cart = [];
    updateCart();
    modal.classList.add("hidden");
    confirmOrder.focus();
});


showProducts();
updateCart();
