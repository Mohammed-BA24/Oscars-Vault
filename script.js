// ======= DATA: PUT YOUR MOVIES & POSTERS HERE =======
// 2000–2009: strings (no poster)
// 2010–2025: objects with title + poster
const winners = {
  animation: {
    2000: "Toy Story 2",
    2001: "Shrek",
    2002: "Spirited Away",
    2003: "Finding Nemo",
    2004: "The Incredibles",
    2005: "Wallace & Gromit: The Curse of the Were-Rabbit",
    2006: "Happy Feet",
    2007: "Ratatouille",
    2008: "WALL·E",
    2009: "Up",
    2010: { title: "Toy Story 3", poster: "toyStory3.png" },
    2011: { title: "Rango", poster: "rango.png" },
    2012: { title: "Brave", poster: "brave.png" },
    2013: { title: "Frozen", poster: "frozen.png" },
    2014: { title: "Big Hero 6", poster: "bigHero6.png" },
    2015: { title: "Inside Out", poster: "insideOut.png" },
    2016: { title: "Zootopia", poster: "zootopia.png" },
    2017: { title: "Coco", poster: "coco.png" },
    2018: { title: "Spider-Man: Into the Spider-Verse", poster: "spiderverse.png" },
    2019: { title: "Toy Story 4", poster: "toyStory4.png" },
    2020: { title: "Soul", poster: "soul.png" },
    2021: { title: "Encanto", poster: "encanto.png" },
    2022: { title: "Guillermo del Toro’s Pinocchio", poster: "pinocchio.png" },
    2023: { title: "The boy and the heron", poster: "elemental.png" },
    2024: { title: "Flow", poster: "movie2024.png" },
    2025: { title: "TBA", poster: "movie2025.png" }
  },

  live: {
    2000: "Gladiator",
    2001: "A Beautiful Mind",
    2002: "Chicago",
    2003: "The Lord of the Rings: Return of the King",
    2004: "Million Dollar Baby",
    2005: "Crash",
    2006: "The Departed",
    2007: "No Country for Old Men",
    2008: "Slumdog Millionaire",
    2009: "The Hurt Locker",
    2010: { title: "The King's Speech", poster: "kingsSpeech.png" },
    2011: { title: "The Artist", poster: "artist.png" },
    2012: { title: "Argo", poster: "argo.png" },
    2013: { title: "12 Years a Slave", poster: "12Years.png" },
    2014: { title: "Birdman", poster: "birdman.png" },
    2015: { title: "Spotlight", poster: "spotlight.png" },
    2016: { title: "Moonlight", poster: "moonlight.png" },
    2017: { title: "The Shape of Water", poster: "shapeOfWater.png" },
    2018: { title: "Green Book", poster: "greenBook.png" },
    2019: { title: "Parasite", poster: "parasite.png" },
    2020: { title: "Nomadland", poster: "nomadland.png" },
    2021: { title: "CODA", poster: "coda.png" },
    2022: { title: "Everything Everywhere All at Once", poster: "eeaao.png" },
    2023: { title: "Oppenheimer", poster: "opp.jpg" },
    2024: { title: "Anora", poster: "movie2024.png" },
    2025: { title: "TBA", poster: "movie2025.png" }
  }
};

let selectedCategory = "";
let selectedYear = "";

// ========= PAGE SWITCHING =========
function showPage(id) {
  document.querySelectorAll(".page").forEach((p) =>
    p.classList.remove("active")
  );
  document.getElementById(id).classList.add("active");
}

// ========= CATEGORY CHOSEN =========
function chooseCategory(cat) {
  selectedCategory = cat;
  const label = document.getElementById("categoryLabel");
  label.textContent = cat === "animation" ? "Animation" : "Live-Action Film";

  const container = document.getElementById("yearButtons");
  container.innerHTML = "";

  // create year buttons 2000–2025
  for (let year = 2000; year <= 2025; year++) {
    const btn = document.createElement("button");
    btn.className = "gold-btn";
    btn.textContent = year;
    btn.onclick = () => chooseYear(year);
    container.appendChild(btn);
  }

  showPage("yearPage");
}

// ========= YEAR CHOSEN =========
function chooseYear(year) {
  selectedYear = year;

  const catText =
    selectedCategory === "animation" ? "Animation" : "Live-Action Film";

  const movieData = winners[selectedCategory][year];

  let title = "";
  let poster = null;

  if (!movieData) {
    title = "Movie not found (add it in script.js).";
  } else if (typeof movieData === "string") {
    title = movieData;
  } else {
    title = movieData.title;
    poster = movieData.poster;
  }

  document.getElementById("resultYear").textContent = `Year: ${year}`;
  document.getElementById("resultCategory").textContent = `Category: ${catText}`;
  document.getElementById("movieTitle").textContent = title;

  // Simple critic review text (Review #1)
  const critic = document.getElementById("criticReview");
  critic.textContent = `"${title}" is an Oscar-winning ${
    selectedCategory === "animation" ? "animated" : "live-action"
  } film that impressed audiences and the Academy in ${year}.`;

  // Extra review description text (still static)
  const criticExtra = document.getElementById("criticExtra");
  criticExtra.textContent =
    "This movie represents the storytelling, performances, and cinematic art that define the Oscars.";

  // Handle poster (2010–2025 when poster exists)
  const posterImg = document.getElementById("moviePoster");
  if (poster) {
    posterImg.src = poster;
    posterImg.alt = `${title} Poster`;
    posterImg.style.display = "block";
  } else {
    posterImg.style.display = "none";
    posterImg.src = "";
  }

  // Load user reviews from PHP/MySQL
  loadReviews();

  showPage("resultPage");
}

// ========= LOAD USER REVIEWS (from PHP) =========
async function loadReviews() {
  const listEl = document.getElementById("userReviewsList");
  listEl.innerHTML = "<p class='no-reviews'>Loading reviews...</p>";

  try {
    const res = await fetch(
      `get_reviews.php?category=${encodeURIComponent(
        selectedCategory
      )}&year=${encodeURIComponent(selectedYear)}`
    );
    const data = await res.json();

    listEl.innerHTML = "";

    if (!data || data.length === 0) {
      listEl.innerHTML =
        "<p class='no-reviews'>No user reviews yet. Be the first!</p>";
      return;
    }

    data.forEach((rv) => {
      const div = document.createElement("div");
      div.className = "review-item";
      const name = rv.username || "Anonymous";
      div.innerHTML = `<strong>${name}</strong><br>${rv.review_text}`;
      listEl.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    listEl.innerHTML =
      "<p class='no-reviews'>Error loading reviews. Please try again later.</p>";
  }
}

// ========= SUBMIT REVIEW (Review #2 — user writes it) =========
async function submitReview(event) {
  event.preventDefault();

  const nameInput = document.getElementById("reviewName");
  const textInput = document.getElementById("reviewText");

  const username = nameInput.value.trim() || "Anonymous";
  const reviewText = textInput.value.trim();

  if (!reviewText) {
    alert("Please write a review before submitting.");
    return;
  }

  const formData = new FormData();
  formData.append("category", selectedCategory);
  formData.append("year", selectedYear);
  formData.append("username", username);
  formData.append("review_text", reviewText);

  try {
    const res = await fetch("save_review.php", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();

    if (result.success) {
      // Clear textarea and reload reviews
      textInput.value = "";
      loadReviews();
    } else {
      alert("Error saving review. Please try again.");
    }
  } catch (err) {
    console.error(err);
    alert("Error connecting to server. Make sure XAMPP is running.");
  }
}
