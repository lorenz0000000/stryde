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