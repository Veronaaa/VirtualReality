
/* SELECT ENVIRONMENTS */

let environmentCards = document.querySelectorAll(".environment-card");

let viewerScene = document.getElementById("viewerScene");
let viewerTitle = document.getElementById("viewerTitle");
let viewerInstruction = document.getElementById("viewerInstruction");
let viewerWelcome = document.getElementById("viewerWelcome");

let viewerSection = document.getElementById("viewerSection");

let currentPosition = 50;
let isDragging = false;
let startX = 0;
let startPosition = 50;

/* ENVIRONMENT IMAGES */

let scenes = {
    space: {
        title: "Journey Through Space",
        image: "../img/space-360.jpg"
    },

    ocean: {
        title: "Deep Blue World",
        image: "../img/ocean-360.jpg"
    },

    forest: {
        title: "Mystery of the Forest",
        image: "../img/forest-360.jpg"
    },

    mountain: {
        title: "Above the Clouds",
        image: "../img/mountain-360.jpg"
    }
};

/* OPEN SELECTED ENVIRONMENT */

function openScene(sceneName) {

    let selectedScene = scenes[sceneName];

    if (!selectedScene) {
        return;
    }

    viewerScene.style.backgroundImage = "url('" + selectedScene.image + "')";
    viewerTitle.textContent = selectedScene.title;
    viewerInstruction.textContent = "Drag inside the scene to look around.";

    viewerWelcome.style.display = "none";

    currentPosition = 50;
    viewerScene.style.backgroundPosition = currentPosition + "% center";

    environmentCards.forEach(function(card) {
        card.classList.remove("active");
    });

    document.querySelector('[data-scene="' + sceneName + '"]').classList.add("active");

    viewerSection.scrollIntoView({
        behavior: "smooth"
    });
}

/* CLICK ON ENVIRONMENT CARDS */

environmentCards.forEach(function(card) {

    card.addEventListener("click", function() {

        let sceneName = card.dataset.scene;

        openScene(sceneName);

    });

});

/* DRAG TO LOOK AROUND */

viewerScene.addEventListener("mousedown", function(event) {

    if (!viewerScene.style.backgroundImage) {
        return;
    }

    isDragging = true;
    startX = event.clientX;
    startPosition = currentPosition;

    viewerScene.classList.add("dragging");

});

document.addEventListener("mousemove", function(event) {

    if (!isDragging) {
        return;
    }

    let difference = event.clientX - startX;

    currentPosition = startPosition - difference / 5;

    viewerScene.style.backgroundPosition = currentPosition + "% center";

});

document.addEventListener("mouseup", function() {

    isDragging = false;
    viewerScene.classList.remove("dragging");

});

/* TOUCH SUPPORT FOR MOBILE */

viewerScene.addEventListener("touchstart", function(event) {

    if (!viewerScene.style.backgroundImage) {
        return;
    }

    isDragging = true;
    startX = event.touches[0].clientX;
    startPosition = currentPosition;

}, { passive: true });

viewerScene.addEventListener("touchmove", function(event) {

    if (!isDragging) {
        return;
    }

    let difference = event.touches[0].clientX - startX;

    currentPosition = startPosition - difference / 5;

    viewerScene.style.backgroundPosition = currentPosition + "% center";

}, { passive: true });

viewerScene.addEventListener("touchend", function() {
    isDragging = false;
});

/* RESET VIEW */

let resetViewButton = document.getElementById("resetViewButton");

resetViewButton.addEventListener("click", function() {

    currentPosition = 50;
    viewerScene.style.backgroundPosition = "50% center";

});

/* FULLSCREEN */

let fullscreenButton = document.getElementById("fullscreenButton");

fullscreenButton.addEventListener("click", function() {

    if (!document.fullscreenElement) {

        viewerScene.requestFullscreen();

    } else {

        document.exitFullscreen();

    }

});

/* OPEN A SCENE FROM THE MOVIES PAGE LINK */

let urlParameters = new URLSearchParams(window.location.search);
let selectedMovie = urlParameters.get("scene");

if (selectedMovie && scenes[selectedMovie]) {
    openScene(selectedMovie);
}
