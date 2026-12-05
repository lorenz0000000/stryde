const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

function updatePrice() {
    priceValue.textContent = "₱0 - ₱" +
        Number(priceRange.value).toLocaleString();
}

priceRange.addEventListener("input", updatePrice);

updatePrice();

const productGrid = document.getElementById("productGrid");

function displayProducts(items) {
    productGrid.innerHTML = "";

    items.forEach(product => {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">
                    <p class="product-category">${product.category}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">
                        ₱${product.price.toLocaleString()}
                    </p>

                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fa-solid fa-cart-shopping"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });

    document.getElementById("productCount").textContent =
        items.length + " Products";
}

const categoryFilters = document.querySelectorAll(
    'input[name="category"]'
);

const sortProducts = document.getElementById("sortProducts");
const productSearch = document.getElementById("productSearch");
const resetFilters = document.getElementById("resetFilters");

function filterProducts() {
    const selectedCategory = document.querySelector(
        'input[name="category"]:checked'
    ).value;

    const maxPrice = Number(priceRange.value);
    const searchText = productSearch.value.toLowerCase();

    let filtered = products.filter(product => {
        return (
            (selectedCategory === "all" ||
                product.category === selectedCategory) &&
            product.price <= maxPrice &&
            product.name.toLowerCase().includes(searchText)
        );
    });

    if (sortProducts.value === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortProducts.value === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortProducts.value === "az") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(filtered);

    if (filtered.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
    }
}

categoryFilters.forEach(radio => {
    radio.addEventListener("change", filterProducts);
});

priceRange.addEventListener("input", filterProducts);
sortProducts.addEventListener("change", filterProducts);
productSearch.addEventListener("input", filterProducts);

resetFilters.addEventListener("click", function () {
    document.querySelector(
        'input[name="category"][value="all"]'
    ).checked = true;

    priceRange.value = priceRange.max;
    sortProducts.value = "default";
    productSearch.value = "";

    updatePrice();
    filterProducts();
});

filterProducts();

let cart = JSON.parse(localStorage.getItem("strydeCart")) || [];

function updateCart() {
    localStorage.setItem("strydeCart", JSON.stringify(cart));

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    document.getElementById("cartCount").textContent =
        totalQuantity;
}

productGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".add-to-cart");

    if (!button) return;

    const product = products.find(
        item => item.id === button.dataset.id
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === product.id
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    button.innerHTML =
        '<i class="fa-solid fa-check"></i> Added to Cart';

    button.classList.add("added");

    setTimeout(() => {
        button.innerHTML =
            '<i class="fa-solid fa-cart-shopping"></i> Add to Cart';

        button.classList.remove("added");
    }, 1000);
});

updateCart();

const urlParams = new URLSearchParams(window.location.search);
const requestedCategory = urlParams.get("category");

if (requestedCategory) {
    const matchingFilter = Array.from(categoryFilters).find(
        radio => radio.value === requestedCategory
    );

    if (matchingFilter) {
        matchingFilter.checked = true;
        filterProducts();
    }
}


