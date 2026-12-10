
/* BUILD YOUR OWN VR */

let builderHeadset = document.getElementById("builderHeadset");
let builderColor = document.getElementById("builderColor");
let accessories = document.querySelectorAll(".accessory");

let setupName = document.getElementById("setupName");
let setupColor = document.getElementById("setupColor");
let setupPrice = document.getElementById("setupPrice");
let updateSetup = document.getElementById("updateSetup");

updateSetup.addEventListener("click", function() {

    let selectedHeadset = builderHeadset.options[builderHeadset.selectedIndex];

    let name = selectedHeadset.value;
    let price = Number(selectedHeadset.dataset.price);

    accessories.forEach(function(accessory) {
        if (accessory.checked) {
            price = price + Number(accessory.value);
        }
    });

    setupName.textContent = name;
    setupColor.textContent = "Color: " + builderColor.value;
    setupPrice.textContent = "€" + price;

});


/* FIND YOUR PERFECT VR */

let findHeadset = document.getElementById("findHeadset");
let recommendation = document.getElementById("recommendation");

findHeadset.addEventListener("click", function() {

    let budget = document.getElementById("budget").value;
    let device = document.getElementById("device").value;
    let interest = document.getElementById("interest").value;

    if (budget === "" || device === "" || interest === "") {
        recommendation.textContent = "Please answer all three questions first.";
        return;
    }

    let headset = "";

    if (device === "playstation") {

        if (Number(budget) >= 700) {
            headset = "PlayStation VR2";
        } else {
            headset = "Your budget is too low for the PlayStation VR2 in our example collection.";
        }

    } else if (device === "pc") {

        if (Number(budget) >= 700) {
            headset = "HTC Vive Pro 2";
        } else if (Number(budget) >= 550) {
            headset = "Meta Quest 3";
        } else {
            headset = "Your budget is too low for our PC VR recommendations.";
        }

    } else {

        if (Number(budget) <= 350) {
            headset = "Meta Quest 3S";
        } else {
            headset = "Meta Quest 3";
        }

    }

    recommendation.innerHTML =
        "<strong>Your recommended headset: " + headset + "</strong>" +
        "<br>Based on your budget, device and interest: " + interest + ".";

});




/* FILTER DROPDOWN */

let filterToggle = document.getElementById("filterToggle");
let filterPanel = document.getElementById("filterPanel");
let filterArrow = document.getElementById("filterArrow");

if (filterToggle && filterPanel && filterArrow) {

    filterToggle.addEventListener("click", function() {

        filterPanel.classList.toggle("show");

        if (filterPanel.classList.contains("show")) {
            filterArrow.textContent = "⌃";
        } else {
            filterArrow.textContent = "⌄";
        }

    });

}


/* PRODUCT FILTERS */

let searchInput = document.getElementById("searchInput");
let sortFilter = document.getElementById("sortFilter");
let brandFilter = document.getElementById("brandFilter");
let typeFilter = document.getElementById("typeFilter");
let availabilityFilter = document.getElementById("availabilityFilter");
let saleFilter = document.getElementById("saleFilter");
let maxPrice = document.getElementById("maxPrice");

let applyFilters = document.getElementById("applyFilters");
let clearFilters = document.getElementById("clearFilters");

let productGrid = document.getElementById("productGrid");
let productCount = document.getElementById("productCount");
let noProducts = document.getElementById("noProducts");


function filterProducts() {

    let products = Array.from(
        document.querySelectorAll(".product-card")
    );

    let search = searchInput.value.toLowerCase();
    let brand = brandFilter.value;
    let type = typeFilter.value;
    let availability = availabilityFilter.value;
    let sale = saleFilter.value;
    let price = maxPrice.value;

    let visibleProducts = [];

    products.forEach(function(product) {

        let name = product.dataset.name.toLowerCase();

        let productBrand = product.dataset.brand;
        let productType = product.dataset.type;
        let productStock = product.dataset.stock;
        let productSale = product.dataset.sale;
        let productPrice = Number(product.dataset.price);

        let matchesSearch = name.includes(search);

        let matchesBrand =
            brand === "all" || productBrand === brand;

        let matchesType =
            type === "all" || productType === type;

        let matchesAvailability =
            availability === "all" || productStock === availability;

        let matchesSale =
            sale === "all" ||
            (sale === "sale" && productSale === "true") ||
            (sale === "regular" && productSale === "false");

        let matchesPrice =
            price === "" || productPrice <= Number(price);

        if (
            matchesSearch &&
            matchesBrand &&
            matchesType &&
            matchesAvailability &&
            matchesSale &&
            matchesPrice
        ) {

            product.style.display = "block";
            visibleProducts.push(product);

        } else {

            product.style.display = "none";

        }

    });


    /* SORT PRODUCTS */

    if (sortFilter.value === "low") {

        visibleProducts.sort(function(a, b) {
            return Number(a.dataset.price) - Number(b.dataset.price);
        });

    }

    else if (sortFilter.value === "high") {

        visibleProducts.sort(function(a, b) {
            return Number(b.dataset.price) - Number(a.dataset.price);
        });

    }


    visibleProducts.forEach(function(product) {
        productGrid.appendChild(product);
    });


    productCount.textContent =
        visibleProducts.length + " headsets found";

    noProducts.style.display =
        visibleProducts.length === 0 ? "block" : "none";

}


/* APPLY FILTERS */

applyFilters.addEventListener("click", function() {

    filterProducts();

    filterPanel.classList.remove("show");
    filterArrow.textContent = "⌄";

});


/* SEARCH WHILE TYPING */

searchInput.addEventListener("input", filterProducts);


/* CLEAR FILTERS */

clearFilters.addEventListener("click", function() {

    searchInput.value = "";
    sortFilter.value = "default";
    brandFilter.value = "all";
    typeFilter.value = "all";
    availabilityFilter.value = "all";
    saleFilter.value = "all";
    maxPrice.value = "";

    filterProducts();

});


/* SHOW ALL PRODUCTS AT START */

filterProducts();



/* POPULAR PRODUCTS SLIDER */

let slides = document.querySelectorAll(".popular-slide");
let prevSlide = document.getElementById("prevSlide");
let nextSlide = document.getElementById("nextSlide");
let sliderDots = document.getElementById("sliderDots");

let currentSlide = 0;

slides.forEach(function(slide, index) {

    let dot = document.createElement("button");

    dot.classList.add("slider-dot");

    if (index === 0) {
        dot.classList.add("active");
    }

    dot.addEventListener("click", function() {
        currentSlide = index;
        showSlide();
    });

    sliderDots.appendChild(dot);

});

function showSlide() {

    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    let dots = document.querySelectorAll(".slider-dot");

    dots.forEach(function(dot) {
        dot.classList.remove("active");
    });

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");

}

nextSlide.addEventListener("click", function() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide();

});

prevSlide.addEventListener("click", function() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide();

});