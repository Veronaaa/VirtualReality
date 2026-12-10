
/* MOVIE INFORMATION */

let movies = {

    "ready-player-one": {
        title: "Ready Player One",
        video: "../videos/ready-player-one-360.mp4"
    },

    "avatar": {
        title: "Avatar",
        video: "../videos/avatar-360.mp4"
    },

    "starwars": {
        title: "Star Wars",
        video: "../videos/starwars-360.mp4"
    },

    "avengers": {
        title: "Avengers: Infinity War",
        video: "../videos/avengers-360.mp4"
    }

};


/* GET HTML ELEMENTS */

let movieCards = document.querySelectorAll(".experience-card");

let video = document.getElementById("vrVideo");

let videoSphere = document.getElementById("videoSphere");

let viewerTitle = document.getElementById("viewerTitle");

let viewerInstruction = document.getElementById("viewerInstruction");

let playPauseButton = document.getElementById("playPauseButton");

let soundButton = document.getElementById("soundButton");

let resetViewButton = document.getElementById("resetViewButton");

let fullscreenButton = document.getElementById("fullscreenButton");

let videoViewer = document.querySelector(".video-viewer");

let vrCamera = document.getElementById("vrCamera");


/* CURRENT MOVIE */

let currentMovie = null;


/* LOAD SELECTED MOVIE */

function openMovie(movieName) {

    let selectedMovie = movies[movieName];

    if (!selectedMovie) {
        return;
    }

    // Stop previous video

    video.pause();

    // Save selected movie

    currentMovie = movieName;

    // Load new video

    video.src = selectedMovie.video;

    video.load();

    // Update 360 video sphere

    videoSphere.setAttribute("src", "#vrVideo");

    // Update title and instructions

    viewerTitle.textContent = selectedMovie.title;

    viewerInstruction.textContent =
        "Your 360° video is loading. Please wait.";

    // Reset sound and buttons

    video.muted = true;

    playPauseButton.textContent = "▶ Play";

    soundButton.textContent = "🔇 Sound Off";

    playPauseButton.disabled = true;

    soundButton.disabled = true;

    // Highlight selected movie

    movieCards.forEach(function(card) {

        card.classList.remove("active");

    });

    let selectedCard = document.querySelector(
        '[data-movie="' + movieName + '"]'
    );

    if (selectedCard) {

        selectedCard.classList.add("active");

    }

    // Reset camera

    resetCamera();

    // Scroll to video player

    document.getElementById("viewerSection").scrollIntoView({
        behavior: "smooth"
    });

}


/* CLICK ON MOVIE CARDS */

movieCards.forEach(function(card) {

    card.addEventListener("click", function() {

        let movieName = card.dataset.movie;

        openMovie(movieName);

    });

});


/* VIDEO LOADING */

video.addEventListener("canplay", function() {

    playPauseButton.disabled = false;

    soundButton.disabled = false;

    viewerInstruction.textContent =
        "Your 360° video is ready. Press Play to begin.";

});


/* PLAY AND PAUSE */

playPauseButton.addEventListener("click", function() {

    if (!currentMovie) {
        return;
    }

    if (video.paused) {

        video.play().then(function() {

            playPauseButton.textContent = "❚❚ Pause";

            viewerInstruction.textContent =
                "Drag your mouse to explore the 360° world.";

        }).catch(function() {

            viewerInstruction.textContent =
                "The video could not play. Check the video file.";

        });

    } else {

        video.pause();

        playPauseButton.textContent = "▶ Play";

    }

});


/* UPDATE PLAY BUTTON */

video.addEventListener("play", function() {

    playPauseButton.textContent = "❚❚ Pause";

});

video.addEventListener("pause", function() {

    playPauseButton.textContent = "▶ Play";

});


/* SOUND ON AND OFF */

soundButton.addEventListener("click", function() {

    video.muted = !video.muted;

    if (video.muted) {

        soundButton.textContent = "🔇 Sound Off";

    } else {

        soundButton.textContent = "🔊 Sound On";

    }

});


/* RESET CAMERA VIEW */

function resetCamera() {

    if (vrCamera) {

        vrCamera.setAttribute("rotation", {
            x: 0,
            y: 0,
            z: 0
        });

    }

}

resetViewButton.addEventListener("click", function() {

    resetCamera();

});


/* FULLSCREEN */

fullscreenButton.addEventListener("click", function() {

    if (!document.fullscreenElement) {

        videoViewer.requestFullscreen().catch(function() {

            viewerInstruction.textContent =
                "Fullscreen is not available in this browser.";

        });

    } else {

        document.exitFullscreen();

    }

});


/* LOAD MOVIE FROM URL */

let urlParameters = new URLSearchParams(window.location.search);

let selectedMovie = urlParameters.get("movie");

if (selectedMovie && movies[selectedMovie]) {

    openMovie(selectedMovie);

}


/* VIDEO ERROR */

video.addEventListener("error", function() {

    playPauseButton.disabled = true;

    soundButton.disabled = true;

    viewerInstruction.textContent =
        "Video could not be loaded. Check the video filename and location.";

});
