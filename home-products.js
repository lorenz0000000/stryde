const featuredProducts = [
    {
        id: "men1",
        name: "Performance Tee",
        category: "Men",
        price: 499,
        image: "images/men1.jpg"
    },
    {
        id: "women2",
        name: "Essential Sports Bra",
        category: "Women",
        price: 599,
        image: "images/women2.jpg"
    },
    {
        id: "men3",
        name: "Velocity Running Shoes",
        category: "Men",
        price: 2499,
        image: "images/men3.jpg"
    },
    {
        id: "women9",
        name: "High-Rise Leggings",
        category: "Women",
        price: 899,
        image: "images/women9.jpg"
    },
    {
        id: "men4",
        name: "Training Hoodie",
        category: "Men",
        price: 1299,
        image: "images/men4.jpg"
    },
    {
        id: "women17",
        name: "Velocity Running Shoes",
        category: "Women",
        price: 2499,
        image: "images/women17.jpg"
    },
    { id: "men10", name: "Elevate Basketball Shoes", category: "Men", price: 4299, image: "images/men10.jpg" },

    { id: "women15", name: "Active Tennis Skort", category: "Women", price: 799, image: "images/women15.jpg" },

    { id: "sports1", name: "Hex Dumbbell", category: "Sports", price: 899, image: "images/sports1.jpg" },

    { id: "sports3", name: "Resistance Band Set", category: "Sports", price: 499, image: "images/sports3.jpg" },

    { id: "sports4", name: "Court Basketball", category: "Sports", price: 799, image: "images/sports4.jpg" },

    { id: "sports10", name: "Essential Yoga Mat", category: "Sports", price: 599, image: "images/sports10.jpg" },

    { id: "sports19", name: "Compact Treadmill", category: "Sports", price: 12999, image: "images/sports19.jpg" },

    { id: "accessories1", name: "Training Duffel Bag", category: "Accessories", price: 999, image: "images/accessories1.jpg" },

    { id: "accessories4", name: "Lifting Gloves", category: "Accessories", price: 399, image: "images/accessories4.jpg" },

    { id: "accessories8", name: "Protein Shaker Bottle", category: "Accessories", price: 299, image: "images/accessories8.jpg" },

    { id: "accessories9", name: "Insulated Water Bottle", category: "Accessories", price: 699, image: "images/accessories9.jpg" },

    { id: "accessories22", name: "Performance Sports Cap", category: "Accessories", price: 399, image: "images/accessories22.jpg" }
];

const featuredGrid = document.getElementById("featuredGrid");

function displayFeatured(items) {
    featuredGrid.innerHTML = "";

    items.forEach(product => {
        featuredGrid.innerHTML += `
            <div class="featured-card">
                <img src="${product.image}" alt="${product.name}">

                <div class="featured-info">
                    <p class="featured-category">${product.category}</p>
                    <h3 class="featured-name">${product.name}</h3>
                    <p class="featured-price">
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
}

displayFeatured(featuredProducts);

let featuredCart =
    JSON.parse(localStorage.getItem("strydeCart")) || [];

function updateFeaturedCart() {
    localStorage.setItem(
        "strydeCart",
        JSON.stringify(featuredCart)
    );

    document.getElementById("cartCount").textContent =
        featuredCart.reduce(
            (total, item) => total + item.quantity, 0
        );
}

featuredGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".add-to-cart");

    if (!button) return;

    const product = featuredProducts.find(
        item => item.id === button.dataset.id
    );

    if (!product) return;

    const existingItem = featuredCart.find(
        item => item.id === product.id
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        featuredCart.push({
            ...product,
            quantity: 1
        });
    }

    updateFeaturedCart();

    button.innerHTML =
        '<i class="fa-solid fa-check"></i> Added to Cart';

    button.classList.add("added");

    setTimeout(() => {
        button.innerHTML =
            '<i class="fa-solid fa-cart-shopping"></i> Add to Cart';

        button.classList.remove("added");
    }, 1000);
});

updateFeaturedCart();

const featuredSearch = document.getElementById("productSearch");

featuredSearch.addEventListener("input", function() {
    const search = featuredSearch.value.toLowerCase();

    const filtered = featuredProducts.filter(product =>
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
    );

    displayFeatured(filtered);

    if (filtered.length === 0) {
        featuredGrid.innerHTML = "<p>No products found.</p>";
    }
});

document.querySelectorAll(".category-list button").forEach(button => {
    button.addEventListener("click", function () {
        window.location.href = button.dataset.link;
    });
});

const searchParams = new URLSearchParams(window.location.search);
const requestedSearch = searchParams.get("search");

if (requestedSearch) {
    featuredSearch.value = requestedSearch;
    featuredSearch.dispatchEvent(new Event("input"));
}

document.getElementById("searchButton").addEventListener("click", function () {
    featuredSearch.dispatchEvent(new Event("input"));

    document.getElementById("featuredGrid").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

featuredSearch.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        document.getElementById("searchButton").click();
    }
});