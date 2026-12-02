
/* SEARCH AND FILTER MOVIES */

let movieSearch = document.getElementById("movieSearch");
let genreFilter = document.getElementById("genreFilter");
let movieCards = document.querySelectorAll(".movie-card");
let noMovies = document.getElementById("noMovies");

function filterMovies() {

    let searchValue = movieSearch.value.toLowerCase();
    let selectedGenre = genreFilter.value;

    let visibleMovies = 0;

    movieCards.forEach(function(card) {

        let title = card.dataset.title.toLowerCase();
        let genre = card.dataset.genre;

        let matchesSearch = title.includes(searchValue);
        let matchesGenre = selectedGenre === "all" || genre === selectedGenre;

        if (matchesSearch && matchesGenre) {
            card.style.display = "block";
            visibleMovies++;
        } else {
            card.style.display = "none";
        }

    });

    if (visibleMovies === 0) {
        noMovies.style.display = "block";
    } else {
        noMovies.style.display = "none";
    }
}

movieSearch.addEventListener("input", filterMovies);
genreFilter.addEventListener("change", filterMovies);
