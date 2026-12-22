// Responsive mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

// Inline search panel toggle
const searchToggle = document.getElementById("searchToggle");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");

function closeSearch() {
  if (!searchPanel || !searchToggle) return;
  searchPanel.hidden = true;
  searchToggle.setAttribute("aria-expanded", "false");
}

function closeMenu() {
  if (!mobileMenu || !menuToggle) return;
  mobileMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    closeSearch();
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileMenu.hidden = isOpen;
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

if (searchToggle && searchPanel) {
  searchToggle.addEventListener("click", () => {
    const isOpen = searchToggle.getAttribute("aria-expanded") === "true";
    closeMenu();
    searchToggle.setAttribute("aria-expanded", String(!isOpen));
    searchPanel.hidden = isOpen;
    if (!isOpen && searchInput) {
      searchInput.focus();
    }
  });
}

// Close open panels on Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    closeSearch();
  }
});

// Close mobile drawer when resizing up to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 960) {
    closeMenu();
  }
});

// Search form navigation
const searchForm = document.getElementById("searchForm");
if (searchForm && searchInput) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (!query) return;
    const target = document.getElementById("movies");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      closeSearch();
    } else {
      window.location.href = `index.html#movies`;
    }
  });
}

// Movie carousel prev/next buttons
document.querySelectorAll(".carousel-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const trackId = btn.getAttribute("data-target");
    const track = trackId ? document.getElementById(trackId) : null;
    if (!track) return;
    const direction = btn.classList.contains("carousel-btn--next") ? 1 : -1;
    track.scrollBy({ left: direction * 260, behavior: "smooth" });
  });
});

// FAQ accordion
document.querySelectorAll(".faq-item__trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    const panel = trigger.nextElementSibling;
    trigger.setAttribute("aria-expanded", String(!isOpen));
    if (panel) panel.hidden = isOpen;
  });
});

// Newsletter form feedback
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterFeedback = document.getElementById("newsletterFeedback");

if (newsletterForm && newsletterEmail && newsletterFeedback) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = newsletterEmail.value.trim();
    if (!email) return;
    newsletterFeedback.textContent = `Thanks! We've subscribed ${email} to Ticketor updates.`;
    newsletterForm.reset();
  });
}
