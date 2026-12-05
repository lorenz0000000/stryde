(function () {
    let previousFocus;

    function getCart() {
        return JSON.parse(localStorage.getItem("strydeCart")) || [];
    }

    function saveCart(items) {
        localStorage.setItem("strydeCart", JSON.stringify(items));

        if (typeof cart !== "undefined") {
            cart = items;
        }

        if (typeof featuredCart !== "undefined") {
            featuredCart = items;
        }

        updateCartCount();
    }

    function updateCartCount() {
        const total = getCart().reduce(
            (sum, item) => sum + item.quantity, 0
        );

        document.getElementById("cartCount").textContent = total;
    }

    const overlay = document.createElement("div");
    overlay.className = "cart-overlay";

    overlay.innerHTML = `
        <div class="cart-panel" role="dialog"
            aria-modal="true" aria-label="Shopping Cart">

            <div class="cart-header">
                <h2>YOUR <span>CART.</span></h2>

                <button type="button" class="cart-close"
                    aria-label="Close cart">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <div class="cart-summary">
                <p id="cartItemCount">0 Items in your cart</p>

                <button type="button" class="cart-clear">
                    Clear Cart
                </button>
            </div>

            <div class="cart-items" id="cartItems"></div>

            <div class="cart-bottom">
                <div class="cart-subtotal">
                    <span>Subtotal</span>
                    <strong id="cartSubtotal">₱0</strong>
                </div>

                <p class="cart-note">
                    Academic demonstration only.
                    No actual payments or purchases.
                </p>

                <button type="button" class="cart-checkout">
                    Proceed to Checkout
                    <i class="fa-solid fa-arrow-right"></i>
                </button>

                <div class="cart-status" id="cartStatus"
                    role="status" aria-live="polite"></div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    const cartItems = document.getElementById("cartItems");
    const cartStatus = document.getElementById("cartStatus");
    const checkoutButton = overlay.querySelector(".cart-checkout");
    const clearButton = overlay.querySelector(".cart-clear");

    function renderCart() {
        const items = getCart();

        cartItems.innerHTML = "";
        cartStatus.textContent = "";

        const totalQuantity = items.reduce(
            (sum, item) => sum + item.quantity, 0
        );

        const subtotal = items.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );

        document.getElementById("cartItemCount").textContent =
            totalQuantity + " Items in your cart";

        document.getElementById("cartSubtotal").textContent =
            "₱" + subtotal.toLocaleString();

        checkoutButton.disabled = items.length === 0;
        clearButton.disabled = items.length === 0;

        if (items.length === 0) {
            cartItems.innerHTML = `
                <div class="cart-empty">
                    <i class="fa-solid fa-cart-shopping"></i>

                    <h3>YOUR CART IS EMPTY.</h3>

                    <p>
                        Discover the right gear and add your
                        favorites to your cart.
                    </p>

                    <button type="button" class="cart-continue">
                        Continue Shopping
                    </button>
                </div>
            `;

            return;
        }

        items.forEach(item => {
            const product = document.createElement("div");
            product.className = "cart-item";

            product.innerHTML = `
                <img>

                <div class="cart-item-info">
                    <h3 class="cart-item-name"></h3>
                    <p class="cart-item-price"></p>

                    <div class="cart-item-controls">
                        <div class="cart-quantity">
                            <button type="button"
                                data-action="decrease"
                                aria-label="Decrease quantity"
                                ${item.quantity <= 1 ? "disabled" : ""}>
                                −
                            </button>

                            <span>${item.quantity}</span>

                            <button type="button"
                                data-action="increase"
                                aria-label="Increase quantity">
                                +
                            </button>
                        </div>

                        <button type="button"
                            class="cart-remove"
                            data-action="remove"
                            aria-label="Remove product">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;

            product.dataset.id = item.id;

            product.querySelector("img").src = item.image;
            product.querySelector("img").alt = item.name;

            product.querySelector(".cart-item-name").textContent =
                item.name;

            product.querySelector(".cart-item-price").textContent =
                "₱" + item.price.toLocaleString();

            cartItems.appendChild(product);
        });
    }

    function openCart() {
        previousFocus = document.activeElement;
        renderCart();
        overlay.classList.add("active");
        overlay.querySelector(".cart-close").focus();
    }

    function closeCart() {
        overlay.classList.remove("active");

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    const cartToggle = document.getElementById("cartToggle");

    cartToggle.setAttribute("role", "button");
    cartToggle.setAttribute("tabindex", "0");
    cartToggle.setAttribute("aria-label", "Open shopping cart");

    cartToggle.addEventListener("click", openCart);

    cartToggle.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openCart();
        }
    });

    overlay.querySelector(".cart-close")
        .addEventListener("click", closeCart);

    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
            closeCart();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!overlay.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeCart();
        }

        if (event.key === "Tab") {
            const elements = overlay.querySelectorAll(
                "button:not(:disabled)"
            );

            const first = elements[0];
            const last = elements[elements.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey &&
                document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    cartItems.addEventListener("click", function (event) {
        if (event.target.closest(".cart-continue")) {
            closeCart();
            return;
        }

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const product = button.closest(".cart-item");
        const productId = product.dataset.id;
        const action = button.dataset.action;

        let items = getCart();

        const item = items.find(product => product.id === productId);

        if (!item) return;

        if (action === "increase") {
            item.quantity++;
        }

        if (action === "decrease" && item.quantity > 1) {
            item.quantity--;
        }

        if (action === "remove") {
            items = items.filter(product => product.id !== productId);
        }

        saveCart(items);
        renderCart();

        const updatedProduct = Array.from(
            cartItems.querySelectorAll(".cart-item")
        ).find(product => product.dataset.id === productId);

        const updatedButton = updatedProduct?.querySelector(
            `[data-action="${action}"]:not(:disabled)`
        );

        if (updatedButton) {
            updatedButton.focus();
        } else {
            overlay.querySelector(".cart-close").focus();
        }
    });

    clearButton.addEventListener("click", function () {
        if (confirm("Are you sure you want to clear your cart?")) {
            saveCart([]);
            renderCart();
            overlay.querySelector(".cart-close").focus();
        }
    });

    checkoutButton.addEventListener("click", function () {
        if (getCart().length === 0) return;

        cartStatus.textContent =
            "Demo checkout successful! No payment was processed " +
            "and no actual order was placed.";
    });

    updateCartCount();
})();