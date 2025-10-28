const API_KEY = "9c0ec0a66f4a21f0d14c676f90f0968c";  
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_PATH = "https://image.tmdb.org/t/p/w500";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieGrid = document.getElementById("movieGrid");
const ratingFilter = document.getElementById("ratingFilter");

// Create "Load More" button
const loadMoreBtn = document.createElement("button");
loadMoreBtn.textContent = "Load More";
loadMoreBtn.className = "load-more";
loadMoreBtn.style.display = "none";
document.body.appendChild(loadMoreBtn);

let currentPage = 1;
let currentQuery = "";

async function getMovies(query = "", page = 1) {
  try {
    const res = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        query
      )}&page=${page}`
    );
    const data = await res.json();
    displayMovies(data.results, page > 1);
    // Show or hide pagination button
    loadMoreBtn.style.display =
      data.page < data.total_pages ? "block" : "none";
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

function displayMovies(movies, append = false) {
  if (!append) movieGrid.innerHTML = "";
  if (!movies || movies.length === 0) {
    movieGrid.innerHTML = `<p>No movies found 😞</p>`;
    return;
  }

  const minRating = parseFloat(ratingFilter.value) || 0;

  movies
    .filter((m) => m.vote_average >= minRating)
    .forEach((m) => {
      const { title, poster_path, overview, vote_average } = m;
      const card = document.createElement("div");
      card.classList.add("movie-card");
      card.innerHTML = `
        <img src="${
          poster_path ? IMG_PATH + poster_path : "https://via.placeholder.com/500x750"
        }" alt="${title}">
        <div class="movie-info">
          <h3>${title}</h3>
          <p>⭐ ${vote_average}</p>
          <p>${overview ? overview.slice(0, 80) + "..." : "No description"}</p>
        </div>`;
      movieGrid.appendChild(card);
    });
}

// Handle search
function startSearch() {
  currentPage = 1;
  currentQuery = searchInput.value.trim();
  if (currentQuery) getMovies(currentQuery, currentPage);
}

searchBtn.addEventListener("click", startSearch);
searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") startSearch();
});

// Handle filter change
ratingFilter.addEventListener("change", () => {
  if (currentQuery) getMovies(currentQuery, 1);
});

// Load more pagination
loadMoreBtn.addEventListener("click", () => {
  currentPage++;
  getMovies(currentQuery, currentPage);
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});

// Initial default
getMovies("Avengers");
