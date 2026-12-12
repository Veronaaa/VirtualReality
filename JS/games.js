
/* GET HTML ELEMENTS */

let searchInput = document.getElementById("searchInput");

let filterToggle = document.getElementById("filterToggle");

let filterPanel = document.getElementById("filterPanel");

let filterArrow = document.getElementById("filterArrow");

let sortFilter = document.getElementById("sortFilter");

let genreFilter = document.getElementById("genreFilter");

let platformFilter = document.getElementById("platformFilter");

let availabilityFilter = document.getElementById("availabilityFilter");

let saleFilter = document.getElementById("saleFilter");

let maxPrice = document.getElementById("maxPrice");

let applyFilters = document.getElementById("applyFilters");

let clearFilters = document.getElementById("clearFilters");

let gameCards = document.querySelectorAll(".game-card");

let gameGrid = document.getElementById("gameGrid");

let productCount = document.getElementById("productCount");

let noGames = document.getElementById("noGames");


/* FILTER DROPDOWN */

filterToggle.addEventListener("click", function() {

    filterPanel.classList.toggle("show");

    if (filterPanel.classList.contains("show")) {

        filterArrow.textContent = "⌃";

    } else {

        filterArrow.textContent = "⌄";

    }

});


/* SEARCH AND FILTER GAMES */

function filterGames() {

    let searchValue = searchInput.value.toLowerCase();

    let selectedGenre = genreFilter.value;

    let selectedPlatform = platformFilter.value;

    let selectedAvailability = availabilityFilter.value;

    let selectedSale = saleFilter.value;

    let maximumPrice = maxPrice.value;

    let visibleGames = [];


    gameCards.forEach(function(card) {

        let name = card.dataset.name.toLowerCase();

        let genre = card.dataset.genre;

        let platform = card.dataset.platform;

        let price = Number(card.dataset.price);

        let sale = card.dataset.sale;

        let stock = card.dataset.stock;


        let matchesSearch = name.includes(searchValue);

        let matchesGenre =
            selectedGenre === "all" || genre === selectedGenre;

        let matchesPlatform =
            selectedPlatform === "all" || platform === selectedPlatform;

        let matchesAvailability =
            selectedAvailability === "all" || stock === selectedAvailability;

        let matchesSale =
            selectedSale === "all" ||
            (selectedSale === "sale" && sale === "true") ||
            (selectedSale === "regular" && sale === "false");

        let matchesPrice =
            maximumPrice === "" || price <= Number(maximumPrice);


        if (
            matchesSearch &&
            matchesGenre &&
            matchesPlatform &&
            matchesAvailability &&
            matchesSale &&
            matchesPrice
        ) {

            visibleGames.push(card);

        }

    });


    /* SORT GAMES BY PRICE */

    if (sortFilter.value === "low") {

        visibleGames.sort(function(a, b) {

            return Number(a.dataset.price) - Number(b.dataset.price);

        });

    }

    else if (sortFilter.value === "high") {

        visibleGames.sort(function(a, b) {

            return Number(b.dataset.price) - Number(a.dataset.price);

        });

    }


    /* DISPLAY GAMES */

    gameCards.forEach(function(card) {

        card.style.display = "none";

    });


    visibleGames.forEach(function(card) {

        card.style.display = "block";

        gameGrid.appendChild(card);

    });


    /* UPDATE PRODUCT COUNT */

    productCount.textContent =
        "Showing " + visibleGames.length + " of " + gameCards.length + " games";


    /* NO RESULTS */

    if (visibleGames.length === 0) {

        noGames.style.display = "block";

    } else {

        noGames.style.display = "none";

    }

}


/* APPLY FILTERS */

applyFilters.addEventListener("click", function() {

    filterGames();

});


/* SEARCH WHILE TYPING */

searchInput.addEventListener("input", function() {

    filterGames();

});


/* CLEAR FILTERS */

clearFilters.addEventListener("click", function() {

    searchInput.value = "";

    sortFilter.value = "default";

    genreFilter.value = "all";

    platformFilter.value = "all";

    availabilityFilter.value = "all";

    saleFilter.value = "all";

    maxPrice.value = "";

    filterGames();

});


/* INITIAL PRODUCT COUNT */

filterGames();
