const main = document.querySelector(".main");

// Fetch genres from your server
fetch("/api/genres")
  .then(res => res.json())
  .then(data => {
    data.genres.forEach(item => {
      fetchMoviesListByGenres(item.id, item.name);
    });
  })
  .catch(err => console.error("Error fetching genres:", err));

// Fetch movies by genre from your server
const fetchMoviesListByGenres = (id, genres) => {
  fetch(`/api/movies?with_genres=${id}&page=${Math.floor(Math.random() * 3) + 1}`)
    .then(res => res.json())
    .then(data => {
      makeCategoryElement(`${genres}_movies`, data.results);
    })
    .catch(err => console.error("Error fetching movies:", err));
};


const makeCategoryElement = (category, data) => {
  main.innerHTML += `
    <div class="movie-list">
        <button class="pre-btn"><img src="./img/pre.png" alt=""></button>
        <h1 class="movie-category">${category.split("_").join(" ")}</h1>
        <div class="movie-container" id="${category}">
        </div>
        <button class="nxt-btn"><img src="./img/nxt.png" alt=""></button>
    </div>
    `;
  makeCards(category, data);
};

const makeCards = (id, data) => {
  const movieContainer = document.getElementById(id);
  data.forEach((item, i) => {
    if (item.backdrop_path == null) {
      item.backdrop_path = item.poster_path;
      if (item.backdrop_path == null) {
        return;
      }
    }

    movieContainer.innerHTML += `
        <div class="movie" onclick="location.href = '/${item.id}'">
            <img src="${img_url}${item.backdrop_path}" alt="">
            <p class="movie-title">${item.title}</p>
        </div>
        `;

    if (i == data.length - 1) {
      setTimeout(() => {
        setupScrolling();
      }, 100);
    }
  });
};
