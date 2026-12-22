const MOVIES = {
  f1: {
    title: "F1 THE MOVIE",
    poster: "assets/movie-f1.png",
    backdrop: "assets/hero-bg.png",
    trailerThumb: "assets/hero-bg.png",
    score: "7.5",
    verdict: "Generally Favorable",
    director: "Joseph Kosinski",
    writers: "Ehren Kruger",
    summary:
      "Follow Sonny Hayes, a legendary former Formula 1 driver pulled out of retirement to mentor a fearless young rookie at APXGP. Pushing an underdog team to its limits across iconic circuits, both drivers must confront past rivalries and high-stakes pressure to earn a final shot at glory.",
    cast: [
      { name: "Brad Pitt", role: "Sonny Hayes", img: "assets/avatar-mathew.png" },
      { name: "Damson Idris", role: "Joshua Pearce", img: "assets/avatar-james.png" },
      { name: "Javier Bardem", role: "Ruben Cervantes", img: "assets/avatar-john.png" },
      { name: "Kerry Condon", role: "Kate McKenna", img: "assets/avatar-jenifer.png" },
      { name: "Tobias Menzies", role: "Peter Banning", img: "assets/avatar-jumi.png" },
    ],
  },
  revoir: {
    title: "REVOIR PARIS",
    poster: "assets/movie-revoir.png",
    backdrop: "assets/movie-revoir.png",
    trailerThumb: "assets/featured-poster.png",
    score: "8.5",
    verdict: "Universal Acclaim",
    director: "Alice Winocour",
    writers: "Alice Winocour",
    summary:
      "After surviving an unexpected night in the heart of Paris, Mia retraces her memories through the city's quiet cafés and hidden streets to find the strangers who saved her — and rebuild her sense of home.",
    cast: [
      { name: "Virginie Efira", role: "Mia", img: "assets/avatar-ada.png" },
      { name: "Benoît Magimel", role: "Thomas", img: "assets/avatar-mathew.png" },
      { name: "Grégoire Colin", role: "Vincent", img: "assets/avatar-james.png" },
      { name: "Maya Sansa", role: "Sara", img: "assets/avatar-jenifer.png" },
      { name: "Amadou Mbow", role: "Assane", img: "assets/avatar-john.png" },
    ],
  },
  limonov: {
    title: "LIMONOV",
    poster: "assets/movie-limonov.png",
    backdrop: "assets/movie-limonov.png",
    trailerThumb: "assets/featured-poster.png",
    score: "7.6",
    verdict: "Generally Favorable",
    director: "Kirill Serebrennikov",
    writers: "Emmanuel Carrère",
    summary:
      "A bold biographical portrait spanning decades and continents, tracing a provocative poet's turbulent journey through underground literature, exile, and modern history.",
    cast: [
      { name: "Ben Whishaw", role: "Eduard Limonov", img: "assets/avatar-mathew.png" },
      { name: "Viktoria Miroshnichenko", role: "Elena", img: "assets/avatar-ada.png" },
      { name: "Tomas Arana", role: "Steven", img: "assets/avatar-john.png" },
      { name: "Corrado Invernizzi", role: "Editor", img: "assets/avatar-james.png" },
      { name: "Evgeniy Mironov", role: "Narrator", img: "assets/avatar-jumi.png" },
    ],
  },
  tuche: {
    title: "TUCHE",
    poster: "assets/movie-tuche.png",
    backdrop: "assets/movie-tuche.png",
    trailerThumb: "assets/featured-poster.png",
    score: "6.0",
    verdict: "Mixed or Average",
    director: "Olivier Baroux",
    writers: "Philippe Mechelen",
    summary:
      "When an eccentric family wins big overnight and decides to take on a brand-new adventure, hilarious culture clashes and unforgettable moments follow at every turn.",
    cast: [
      { name: "Jean-Paul Rouve", role: "Jeff Tuche", img: "assets/avatar-john.png" },
      { name: "Isabelle Nanty", role: "Cathy Tuche", img: "assets/avatar-jenifer.png" },
      { name: "Claire Nadeau", role: "Mamie Suze", img: "assets/avatar-ada.png" },
      { name: "Sarah Stern", role: "Stéphanie", img: "assets/avatar-jumi.png" },
      { name: "Pierre Lottin", role: "Wilfried", img: "assets/avatar-james.png" },
    ],
  },
};

const REVIEWS = [
  {
    name: "Marco B.",
    score: "9.0",
    type: "positive",
    date: "Jul 12, 2025",
    text: "Incredible pacing and thunderous sound design. Watching this on the biggest screen possible feels like sitting right inside the cockpit during qualifying.",
  },
  {
    name: "Lina K.",
    score: "6.0",
    type: "average",
    date: "Jul 10, 2025",
    text: "Visually slick with great camera work, though the second act slows down a little before the big finale. Still very enjoyable with friends.",
  },
  {
    name: "Nima R.",
    score: "6.5",
    type: "average",
    date: "Jul 08, 2025",
    text: "The cinematography is top-notch and the score hits all the right beats. Some story clichés sneak in, yet the chemistry keeps it moving.",
  },
  {
    name: "Sophia W.",
    score: "10",
    type: "positive",
    date: "Jul 05, 2025",
    text: "Hands down my favorite cinema trip of the year. Every lap had the whole auditorium holding its breath — already booked a second viewing.",
  },
  {
    name: "Jared M.",
    score: "8.5",
    type: "positive",
    date: "Jul 02, 2025",
    text: "Smart direction that balances raw speed with real human stakes. The editing during pit stops is seriously impressive.",
  },
  {
    name: "Tanya R.",
    score: "4.0",
    type: "negative",
    date: "Jun 29, 2025",
    text: "Great sound and visuals, but the plot felt overly predictable from the very first scene. Expected a little more depth from the script.",
  },
  {
    name: "Michele H.",
    score: "8.0",
    type: "positive",
    date: "Jun 26, 2025",
    text: "Loved the practical filming style and authentic track atmosphere. Definitely worth seeing in IMAX or Dolby Atmos.",
  },
  {
    name: "Sienna L.",
    score: "5.5",
    type: "average",
    date: "Jun 22, 2025",
    text: "Entertaining popcorn blockbuster with killer race sequences, even if a few supporting characters needed more screen time.",
  },
];

// Populate movie data from query string (?movie=f1 | revoir | limonov | tuche)
const params = new URLSearchParams(window.location.search);
const key = (params.get("movie") || "f1").toLowerCase();
const movie = MOVIES[key] || MOVIES.f1;

document.title = `Ticketor — ${movie.title}`;
document.getElementById("mdTitle").textContent = movie.title;
document.getElementById("mdPosterImg").src = movie.poster;
document.getElementById("mdPosterImg").alt = `${movie.title} poster`;
document.getElementById("mdBackdropImg").src = movie.backdrop;
document.getElementById("mdTrailerThumb").src = movie.trailerThumb;
document.getElementById("mdSummary").textContent = movie.summary;
document.getElementById("mdDirector").textContent = movie.director;
document.getElementById("mdWriters").textContent = movie.writers;
document.getElementById("mdScoreBox").textContent = movie.score;
document.getElementById("mdScoreVerdict").textContent = movie.verdict;
document.getElementById("trailerModalTitle").textContent = `${movie.title} — Official Trailer`;
document.getElementById("trailerModalImg").src = movie.trailerThumb;

// Render 5-column cast row
const castGrid = document.getElementById("castGrid");
if (castGrid) {
  castGrid.innerHTML = movie.cast
    .map(
      (person) => `
      <article class="md-cast-card">
        <img src="${person.img}" alt="${person.name}" class="md-cast-card__photo" loading="lazy" />
        <div>
          <h3 class="md-cast-card__name">${person.name}</h3>
          <p class="md-cast-card__role">${person.role}</p>
        </div>
      </article>
    `
    )
    .join("");
}

// Render reviews with filtering & load-more toggle
const reviewsGrid = document.getElementById("reviewsGrid");
const reviewsWrap = document.getElementById("reviewsWrap");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const loadMoreText = document.getElementById("loadMoreText");
const tabs = document.querySelectorAll(".md-tab");

let activeFilter = "all";

function renderReviews() {
  if (!reviewsGrid) return;
  const list =
    activeFilter === "all"
      ? REVIEWS
      : REVIEWS.filter((r) => r.type === activeFilter);

  reviewsGrid.innerHTML = list
    .map(
      (r) => `
      <article class="md-review-card">
        <div class="md-review-card__head">
          <div class="md-review-card__author">
            <span class="md-review-badge md-review-badge--${r.type}">${r.score}</span>
            <h3 class="md-review-card__name">${r.name}</h3>
          </div>
          <span class="md-review-card__date">${r.date}</span>
        </div>
        <p class="md-review-card__text">${r.text}</p>
        <div class="md-review-card__foot">
          <a href="#reviews" class="md-review-card__link">
            <span>Full Review</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M14 4h6v6M20 4l-9 9M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </article>
    `
    )
    .join("");

  const hasHidden = list.length > 6;
  if (loadMoreBtn) {
    loadMoreBtn.parentElement.style.display = hasHidden ? "flex" : "none";
  }
  if (!hasHidden && reviewsWrap) {
    reviewsWrap.classList.remove("is-collapsed");
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    activeFilter = tab.getAttribute("data-filter") || "all";
    if (reviewsWrap) reviewsWrap.classList.add("is-collapsed");
    if (loadMoreBtn) loadMoreBtn.setAttribute("aria-expanded", "false");
    if (loadMoreText) loadMoreText.textContent = "Load more reviews";
    renderReviews();
  });
});

if (loadMoreBtn && reviewsWrap && loadMoreText) {
  loadMoreBtn.addEventListener("click", () => {
    const collapsed = reviewsWrap.classList.toggle("is-collapsed");
    loadMoreBtn.setAttribute("aria-expanded", String(!collapsed));
    loadMoreText.textContent = collapsed ? "Load more reviews" : "Show fewer reviews";
  });
}

renderReviews();

// Favorites & Get Tickets interactions
const favBtn = document.getElementById("favBtn");
const favBtnLabel = document.getElementById("favBtnLabel");
const getTicketsBtn = document.getElementById("getTicketsBtn");
const mdToast = document.getElementById("mdToast");

if (favBtn && favBtnLabel) {
  favBtn.addEventListener("click", () => {
    const active = favBtn.classList.toggle("is-active");
    favBtn.setAttribute("aria-pressed", String(active));
    favBtnLabel.textContent = active ? "Added to Favorites" : "Add to Favorites";
    if (mdToast) {
      mdToast.textContent = active
        ? `${movie.title} added to your favorites.`
        : `${movie.title} removed from your favorites.`;
    }
  });
}

if (getTicketsBtn && mdToast) {
  getTicketsBtn.addEventListener("click", () => {
    mdToast.textContent = `Opening ticket booking for ${movie.title} — connect your seat selection page here.`;
  });
}

// Trailer modal
const trailerBtn = document.getElementById("trailerBtn");
const trailerModal = document.getElementById("trailerModal");
const trailerClose = document.getElementById("trailerClose");
const trailerCloseBg = document.getElementById("trailerCloseBg");

function closeTrailer() {
  if (trailerModal) trailerModal.hidden = true;
}

if (trailerBtn && trailerModal) {
  trailerBtn.addEventListener("click", () => {
    trailerModal.hidden = false;
  });
}
if (trailerClose) trailerClose.addEventListener("click", closeTrailer);
if (trailerCloseBg) trailerCloseBg.addEventListener("click", closeTrailer);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeTrailer();
});
