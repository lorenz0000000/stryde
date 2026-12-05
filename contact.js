const contactForm = document.getElementById("contactForm");
const message = document.getElementById("message");
const characterCount = document.getElementById("characterCount");
const formStatus = document.getElementById("formStatus");

message.addEventListener("input", function () {
    characterCount.textContent =
        message.value.length + " / 1000 characters";
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const messageText = message.value.trim();

    if (fullName === "" || email === "" ||
        subject === "" || messageText === "") {

        formStatus.className = "error";
        formStatus.textContent = "Please complete all required fields.";
        return;
    }

    formStatus.className = "success";
    formStatus.textContent =
        "Thank you, " + fullName +
        "! Your demo submission was successful. No actual email was sent.";

    contactForm.reset();
    characterCount.textContent = "0 / 1000 characters";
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