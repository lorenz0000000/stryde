(function () {
    let accountMode = "login";
    let currentUser = sessionStorage.getItem("strydeUser");
    let previousFocus;

    const overlay = document.createElement("div");
    overlay.className = "account-overlay";

    overlay.innerHTML = `
        <div class="account-modal" role="dialog"
            aria-modal="true" aria-label="STRYDE Account">

            <button type="button" class="account-close"
                aria-label="Close account modal">
                <i class="fa-solid fa-xmark"></i>
            </button>

            <div class="account-brand">STRYDE</div>
            <div id="accountContent"></div>
        </div>
    `;

    document.body.appendChild(overlay);

    const accountContent = document.getElementById("accountContent");

    function renderAccount() {
        if (currentUser) {
            accountContent.innerHTML = `
                <div class="account-profile">
                    <div class="account-avatar">
                        <i class="fa-solid fa-user"></i>
                    </div>

                    <h2 id="accountName"></h2>
                    <p>You are logged in to a demo session.</p>

                    <button type="button" class="account-logout">
                        <i class="fa-solid fa-right-from-bracket"></i>
                        Log Out
                    </button>
                </div>
            `;

            document.getElementById("accountName").textContent =
                "Welcome, " + currentUser + "!";

            return;
        }

        const isLogin = accountMode === "login";

        accountContent.innerHTML = `
            <div class="account-tabs">
                <button type="button"
                    class="account-tab ${isLogin ? "active" : ""}"
                    data-mode="login">
                    Log In
                </button>

                <button type="button"
                    class="account-tab ${!isLogin ? "active" : ""}"
                    data-mode="signup">
                    Sign Up
                </button>
            </div>

            <div class="account-heading">
                <h2>
                    ${isLogin
                        ? "WELCOME <span>BACK.</span>"
                        : "JOIN <span>STRYDE.</span>"}
                </h2>

                <p>
                    ${isLogin
                        ? "Continue your STRYDE journey."
                        : "Your journey starts here."}
                </p>
            </div>

            <form class="account-form" id="accountForm"
                autocomplete="off">

                ${!isLogin ? `
                    <div class="account-field">
                        <label for="accountFullName">Full Name</label>
                        <input type="text" id="accountFullName"
                            placeholder="Enter a demo name"
                            maxlength="50" required>
                    </div>
                ` : ""}

                <div class="account-field">
                    <label for="accountEmail">Email Address</label>
                    <input type="email" id="accountEmail"
                        placeholder="demo@example.com" required>
                </div>

                <div class="account-field">
                    <label for="accountPassword">Password</label>

                    <div class="password-wrapper">
                        <input type="password" id="accountPassword"
                            placeholder="Enter a demo password"
                            autocomplete="new-password"
                            minlength="6" required>

                        <button type="button" class="password-toggle"
                            data-target="accountPassword"
                            aria-label="Show password">
                            <i class="fa-regular fa-eye"></i>
                        </button>
                    </div>
                </div>

                ${!isLogin ? `
                    <div class="account-field">
                        <label for="accountConfirm">
                            Confirm Password
                        </label>

                        <div class="password-wrapper">
                            <input type="password" id="accountConfirm"
                                placeholder="Confirm demo password"
                                autocomplete="new-password" required>

                            <button type="button" class="password-toggle"
                                data-target="accountConfirm"
                                aria-label="Show password">
                                <i class="fa-regular fa-eye"></i>
                            </button>
                        </div>
                    </div>
                ` : ""}

                <div class="account-status" id="accountStatus"
                    role="status" aria-live="polite"></div>

                <button type="submit" class="account-submit">
                    ${isLogin ? "Log In" : "Create Account"}
                </button>
            </form>

            <p class="account-switch">
                ${isLogin
                    ? "Don't have an account?"
                    : "Already have an account?"}

                <button type="button"
                    data-mode="${isLogin ? "signup" : "login"}">
                    ${isLogin ? "Sign Up" : "Log In"}
                </button>
            </p>

            <div class="account-note">
                Academic demonstration only.
                Use fictional credentials.
                No real authentication or password storage.
            </div>
        `;
    }

    function openAccount() {
        previousFocus = document.activeElement;
        accountMode = "login";
        renderAccount();
        overlay.classList.add("active");
        overlay.querySelector(".account-close").focus();
    }

    function closeAccount() {
        overlay.classList.remove("active");
        accountContent.innerHTML = "";

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    document.querySelectorAll(".user-icon").forEach(icon => {
        icon.addEventListener("click", function (event) {
            event.preventDefault();
            openAccount();
        });
    });

    overlay.querySelector(".account-close")
        .addEventListener("click", closeAccount);

    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
            closeAccount();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!overlay.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeAccount();
        }

        if (event.key === "Tab") {
            const elements = overlay.querySelectorAll(
                "button, input, select, textarea, a[href]"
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

    accountContent.addEventListener("click", function (event) {
        const modeButton = event.target.closest("[data-mode]");
        const passwordButton = event.target.closest(".password-toggle");
        const logoutButton = event.target.closest(".account-logout");

        if (modeButton) {
            accountMode = modeButton.dataset.mode;
            renderAccount();
            accountContent.querySelector(".account-tab.active").focus();
        }

        if (passwordButton) {
            const input = document.getElementById(
                passwordButton.dataset.target
            );

            const isHidden = input.type === "password";

            input.type = isHidden ? "text" : "password";

            passwordButton.innerHTML = isHidden
                ? '<i class="fa-regular fa-eye-slash"></i>'
                : '<i class="fa-regular fa-eye"></i>';

            passwordButton.setAttribute(
                "aria-label",
                isHidden ? "Hide password" : "Show password"
            );
        }

        if (logoutButton) {
            sessionStorage.removeItem("strydeUser");
            currentUser = null;
            accountMode = "login";
            renderAccount();
            updateAccountIcon();
            accountContent.querySelector(".account-tab.active").focus();
        }
    });

    accountContent.addEventListener("submit", function (event) {
        event.preventDefault();

        const password =
            document.getElementById("accountPassword").value;

        const status = document.getElementById("accountStatus");

        if (password.length < 6) {
            status.className = "account-status error";
            status.textContent =
                "Password must contain at least 6 characters.";
            return;
        }

        if (accountMode === "signup") {
            const name = document.getElementById("accountFullName")
                .value.trim();

            const confirmPassword =
                document.getElementById("accountConfirm").value;

            if (name === "") {
                status.className = "account-status error";
                status.textContent = "Please enter a name.";
                return;
            }

            if (password !== confirmPassword) {
                status.className = "account-status error";
                status.textContent = "Passwords do not match.";
                return;
            }

            currentUser = name;
        } else {
            currentUser = "STRYDE Member";
        }

        sessionStorage.setItem("strydeUser", currentUser);

        renderAccount();
        updateAccountIcon();
        accountContent.querySelector(".account-logout").focus();
    });

    function updateAccountIcon() {
        document.querySelectorAll(".user-icon").forEach(icon => {
            icon.style.color = currentUser ? "#e66b2e" : "";

            icon.title = currentUser
                ? "My Account"
                : "Log In or Sign Up";

            icon.setAttribute("aria-label", icon.title);
        });
    }

    updateAccountIcon();
})();