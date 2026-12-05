const gearForm = document.getElementById("gearForm");
const activity = document.getElementById("activity");
const experience = document.getElementById("experience");
const budgetRange = document.getElementById("budgetRange");
const budgetValue = document.getElementById("budgetValue");
const finderResults = document.getElementById("finderResults");

budgetRange.addEventListener("input", function () {
    budgetValue.textContent =
        "₱" + Number(budgetRange.value).toLocaleString();
});

const recommendations = {
    strength: {
        beginner: ["sports3", "sports1", "sports2"],
        intermediate: ["sports1", "sports2", "sports15", "sports3"],
        advanced: ["sports13", "sports14", "sports15", "sports1"]
    },

    cardio: {
        beginner: ["sports7", "sports8", "sports20"],
        intermediate: ["sports20", "sports9", "sports8", "sports7"],
        advanced: ["sports19", "sports21", "sports9", "sports20"]
    },

    ball: {
        beginner: ["sports4", "sports5", "sports18", "sports6"],
        intermediate: ["sports17", "sports4", "sports5", "sports6"],
        advanced: ["sports16", "sports17", "sports18", "sports4"]
    },

    yoga: {
        beginner: ["sports10", "sports11", "sports23"],
        intermediate: ["sports12", "sports22", "sports10", "sports23"],
        advanced: ["sports22", "sports12", "sports24", "sports10"]
    }
};

gearForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedActivity = activity.value;
    const selectedExperience = experience.value;
    const budget = Number(budgetRange.value);

    const recommendedIds =
        recommendations[selectedActivity][selectedExperience];

    let matchedProducts = recommendedIds
        .map(id => products.find(product => product.id === id))
        .filter(product => product && product.price <= budget)
        .slice(0, 3);

    if (matchedProducts.length === 0) {
        matchedProducts = products.filter(product =>
            product.category === selectedActivity &&
            product.price <= budget
        ).slice(0, 3);
    }

    if (matchedProducts.length === 0) {
        finderResults.innerHTML = `
            <div class="empty-results">
                <i class="fa-solid fa-wallet"></i>
                <h3>No matching products found.</h3>
                <p>Try increasing your budget or selecting another activity.</p>
            </div>
        `;
        return;
    }

    finderResults.innerHTML = `
        <h3 class="result-heading">Your Recommended Gear</h3>

        <p class="result-description">
            ${matchedProducts.length} recommendations based on your preferences.
            Each product is within your ₱${budget.toLocaleString()} budget.
        </p>

        <div class="result-grid">
            ${matchedProducts.map(product => `
                <article class="result-card">
                    <img src="${product.image}" alt="${product.name}">

                    <div class="result-info">
                        <h3>${product.name}</h3>

                        <p class="result-price">
                            ₱${product.price.toLocaleString()}
                        </p>

                        <a href="sports.html?category=${product.category}">
                            Explore Collection
                        </a>
                    </div>
                </article>
            `).join("")}
        </div>
    `;
});

const cart = JSON.parse(localStorage.getItem("strydeCart")) || [];

document.getElementById("cartCount").textContent =
    cart.reduce((total, item) => total + item.quantity, 0);

const productSearch = document.getElementById("productSearch");
const searchButton = document.getElementById("searchButton");

function searchGear() {
    const search = productSearch.value.trim();

    if (search !== "") {
        window.location.href =
            "index.html?search=" + encodeURIComponent(search);
    }
}

searchButton.addEventListener("click", searchGear);

productSearch.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchGear();
    }
});