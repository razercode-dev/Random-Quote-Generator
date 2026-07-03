const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuote");
const copyBtn = document.getElementById("copyQuote");
const shareBtn = document.getElementById("shareQuote");
const favoritesBtn = document.getElementById("favoriteQuote");

const favoritesList = document.getElementById("favoritesList");
const viewFavoritesBtn = document.getElementById("viewFavorites");

let currentQuote = {};

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


const API_URL = "https://dummyjson.com/quotes/random";

async function getQuote() {

  quoteText.innerHTML = `<div class="spinner-border text-primary"role="status"></div>`;
  authorText.innerHTML = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch quote.");
    }

    const data = await response.json();

    currentQuote = data;


    quoteText.textContent = `"${data.quote}"`;
    authorText.textContent = `— ${data.author}`;
  } catch (error) {


    quoteText.innerHTML = "Failed to load quote.";
    authorText.innerHTML = "";

    console.error(error);
    
  }
}

newQuoteBtn.addEventListener("click", getQuote);

copyBtn.addEventListener("click", async () => {

  if (!currentQuote.quote) return;

  try {

    await navigator.clipboard.writeText(
      `"${currentQuote.quote}" - ${currentQuote.author}`
    );

    copyBtn.textContent = "Copied!";

  } catch (err) {

    alert("Failed to copy.");

  }

  setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1500);

});

shareBtn.addEventListener("click", async () => {

  if (!currentQuote.quote) return;

  try {

    if (navigator.share) {

      await navigator.share({
        title: "Random Quote",
        text: `"${currentQuote.quote}" - ${currentQuote.author}`
      });

    } else {

      alert("Browser does not support sharing.");

    }

  } catch (err) {
    console.log(err);
  }

});

favoritesBtn.addEventListener("click", () => {

  if (!currentQuote.quote) return;

  const exists = favorites.some(
    item =>
      item.quote === currentQuote.quote &&
      item.author === currentQuote.author
  );

  if (exists) {
    favoritesBtn.textContent = "Already Saved!";
  } else {
    favorites.push(currentQuote);

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );

    favoritesBtn.textContent = "Saved!";
  }

  setTimeout(() => {
    favoritesBtn.textContent = "Favorite";
  }, 1500);

});

function renderFavorites() {

    favoritesList.innerHTML = "";

    if (favorites.length === 0) {

        favoritesList.innerHTML = `
            <p class="text-center">
                No favorite quotes yet.
            </p>
        `;

        return;

    }

    favorites.forEach((item, index) => {

        favoritesList.innerHTML += `

        <div class="card mb-3">

            <div class="card-body">

                <blockquote class="blockquote mb-2">

                    "${item.quote}"

                </blockquote>

                <footer>

                    — ${item.author}

                </footer>

                <button
                    class="btn btn-danger btn-sm mt-3"
                    onclick="deleteFavorite(${index})">

                    Delete

                </button>

            </div>

        </div>

        `;

    });

}

viewFavoritesBtn.addEventListener("click", () => {
    renderFavorites();
});

function deleteFavorite(index) {

    favorites.splice(index, 1);

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    renderFavorites();

}

getQuote();