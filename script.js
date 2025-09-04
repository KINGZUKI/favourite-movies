const movies = [
  { title: "Inception", year: 2010, poster: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg", description: "A thief enters people’s dreams to steal secrets." },
  { title: "Interstellar", year: 2014, poster: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg", description: "Explorers travel through a wormhole to save humanity." },
  { title: "The Dark Knight", year: 2008, poster: "https://m.media-amazon.com/images/I/71pVz+YJf-L._AC_SY679_.jpg", description: "Batman faces his greatest enemy: The Joker." },
  { title: "The Lion King", year: 1994, poster: "https://m.media-amazon.com/images/I/81Yg2rjKfQL._AC_SY679_.jpg", description: "A young lion prince flees his kingdom." },
  { title: "Avatar", year: 2009, poster: "https://m.media-amazon.com/images/I/41vuM37Ud5L._AC_.jpg", description: "Humans explore Pandora and encounter the Na’vi." },
  { title: "Titanic", year: 1997, poster: "https://m.media-amazon.com/images/I/71nDQZIg3mL._AC_SY679_.jpg", description: "A love story on the doomed Titanic ship." },
  { title: "Gladiator", year: 2000, poster: "https://m.media-amazon.com/images/I/81tCt1YpJCL._AC_SY679_.jpg", description: "A Roman general seeks vengeance as a gladiator." },
  { title: "Avengers: Endgame", year: 2019, poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg", description: "The Avengers assemble for the final battle." },
  { title: "Joker", year: 2019, poster: "https://m.media-amazon.com/images/I/81ezVgQOQXL._AC_SY679_.jpg", description: "Arthur Fleck’s descent into madness." },
  { title: "Spider-Man: No Way Home", year: 2021, poster: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg", description: "Spider-Man faces villains from the multiverse." },
  { title: "Black Panther", year: 2018, poster: "https://m.media-amazon.com/images/I/81RCff1NpnL._AC_SY679_.jpg", description: "T’Challa becomes king and protector of Wakanda." },
  { title: "Frozen", year: 2013, poster: "https://m.media-amazon.com/images/I/81Zt42ioCgL._AC_SY679_.jpg", description: "Two sisters fight to save their kingdom." },
  { title: "Shrek", year: 2001, poster: "https://m.media-amazon.com/images/I/71xBLRBYOiL._AC_SY679_.jpg", description: "An ogre sets out to rescue a princess." },
  { title: "The Matrix", year: 1999, poster: "https://m.media-amazon.com/images/I/51vpnbwFHrL._AC_.jpg", description: "A hacker discovers reality is a simulation." },
  { title: "The Godfather", year: 1972, poster: "https://m.media-amazon.com/images/I/41+eK8zBwQL._AC_.jpg", description: "The saga of a powerful mafia family." }
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let likedMovies = JSON.parse(localStorage.getItem("likedMovies")) || [];

const movieContainer = document.getElementById("movies");
const favoriteContainer = document.getElementById("favorites");
const searchInput = document.getElementById("searchInput");
const sortBtn = document.getElementById("sortBtn");
const darkModeBtn = document.getElementById("darkModeBtn");

// Render Movies
function renderMovies(list) {
  movieContainer.innerHTML = "";
  list.forEach((movie, index) => {
    const card = document.createElement("div");
    card.classList.add("movie-card");
    const liked = likedMovies.includes(movie.title);
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title} (${movie.year})</h3>
        <p>${movie.description}</p>
        <div class="buttons">
          <button class="like-btn ${liked ? "liked" : ""}" data-title="${movie.title}">
            👍 Like (<span id="like-${index}">${liked ? 1 : 0}</span>)
          </button>
          <button class="favorite-btn">⭐ Favorite</button>
        </div>
      </div>
    `;

    // Like button
    const likeBtn = card.querySelector(".like-btn");
    likeBtn.addEventListener("click", () => {
      if (!likedMovies.includes(movie.title)) {
        likedMovies.push(movie.title);
        localStorage.setItem("likedMovies", JSON.stringify(likedMovies));
        document.getElementById(`like-${index}`).textContent = 1;
        likeBtn.classList.add("liked");
        likeBtn.disabled = true;
      }
    });

    // Favorite button
    const favBtn = card.querySelector(".favorite-btn");
    favBtn.addEventListener("click", () => {
      if (!favorites.find(f => f.title === movie.title)) {
        favorites.push(movie);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        renderFavorites();
      }
    });

    movieContainer.appendChild(card);
  });
}

// Render Favorites
function renderFavorites() {
  favoriteContainer.innerHTML = "";
  favorites.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card");
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title} (${movie.year})</h3>
      </div>
    `;
    favoriteContainer.appendChild(card);
  });
}

// Search
searchInput.addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const filtered = movies.filter(m => m.title.toLowerCase().includes(value));
  renderMovies(filtered);
});

// Sort
let sortAsc = true;
sortBtn.addEventListener("click", () => {
  const sorted = [...movies].sort((a, b) =>
    sortAsc ? b.year - a.year : a.year - b.year
  );
  sortAsc = !sortAsc;
  renderMovies(sorted);
});

// Dark Mode
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Init
renderMovies(movies);
renderFavorites();
