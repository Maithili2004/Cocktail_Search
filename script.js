const searchInput = document.getElementById("searchInput");
const cocktailGrid = document.getElementById("cocktailGrid");
const favoritesGrid = document.getElementById("favoritesGrid");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeButton = document.querySelector(".close-button");
const backBtnContainer = document.getElementById("backBtnContainer");
const backBtn = document.getElementById("backBtn");
const pageTitle = document.getElementById("page-title");
const searchBar = document.getElementById("searchBar");

const favoritesBtn = document.getElementById("favoritesBtn");
favoritesBtn.addEventListener("click", showFavorites);

searchInput.addEventListener("input", function () {
  const letter = this.value.toLowerCase();
  if (letter.length === 1) {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${letter}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.drinks) {
          showCocktails(data.drinks);
        } else {
          cocktailGrid.innerHTML = '<p>No drinks found.</p>';
        }
      });
  } else {
    cocktailGrid.innerHTML = "";
  }
});

function showCocktails(drinks) {
  pageTitle.innerText = "Cocktail Search";
  searchBar.style.display = "";
  backBtnContainer.style.display = "none";
  favoritesGrid.style.display = "none";
  cocktailGrid.style.display = "";
  cocktailGrid.innerHTML = "";
  drinks.forEach((drink) => {
    const card = document.createElement("div");
    card.className = "cocktail-card";
    card.innerHTML = `
      <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}" />
      <h4>${drink.strDrink}</h4>
    `;
    card.addEventListener("click", () => showModal(drink));
    cocktailGrid.appendChild(card);
  });
}

function showModal(drink) {
  modal.style.display = "flex";
  const ingredients = getIngredients(drink)
    .map((i) => `<li>${i}</li>`)
    .join("");
  document.getElementById("modal-image").src = drink.strDrinkThumb;
  document.getElementById("modal-title").innerText = drink.strDrink;
  document.getElementById("modal-ingredients").innerHTML = ingredients;
  document.getElementById("modal-instructions").innerText = drink.strInstructions;

  const favs = JSON.parse(localStorage.getItem("favorites")) || [];
  const isFavorite = favs.includes(drink.idDrink);
  const favBtn = document.getElementById("add-to-favorites");

  if (isFavorite) {
    favBtn.innerText = "Remove from Favorites";
    favBtn.onclick = function () {
      removeFromFavorites(drink.idDrink);
      modal.style.display = "none";
      if (pageTitle.innerText === "Favourite Cocktails") showFavorites();
    };
  } else {
    favBtn.innerText = "Add to Favorites";
    favBtn.onclick = function () {
      addToFavorites(drink.idDrink);
      modal.style.display = "none";
    };
  }
}

closeButton.addEventListener("click", () => {
  modal.style.display = "none";
});
window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

function getIngredients(drink) {
  const ingredients = [];
  for (let i = 1; i <= 15; i++) {
    const ing = drink[`strIngredient${i}`];
    const measure = drink[`strMeasure${i}`] || "";
    if (ing) ingredients.push(`${measure} ${ing}`.trim());
  }
  return ingredients;
}

function addToFavorites(id) {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];
  if (!favs.includes(id)) {
    favs.push(id);
    localStorage.setItem("favorites", JSON.stringify(favs));
    alert("Added to favorites!");
  } else {
    alert("Already in favorites");
  }
}

function removeFromFavorites(id) {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];
  favs = favs.filter(favId => favId !== id);
  localStorage.setItem("favorites", JSON.stringify(favs));
  alert("Removed from favorites!");
  if (pageTitle.innerText === "Favourite Cocktails") showFavorites();
}

window.showFavorites = showFavorites; // For button onclick in HTML

function showFavorites() {
  pageTitle.innerText = "Favourite Cocktails";
  searchBar.style.display = "none";
  backBtnContainer.style.display = "";
  cocktailGrid.style.display = "none";
  favoritesGrid.style.display = "";
  favoritesGrid.innerHTML = "";

  const favs = JSON.parse(localStorage.getItem("favorites")) || [];
  if (favs.length === 0) {
    favoritesGrid.innerHTML = "<p>No favorites added yet.</p>";
    return;
  }

  favs.forEach((id) => {
    if (!id || typeof id !== "string" || id.trim() === "") return;
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.drinks) {
          data.drinks.forEach((drink) => {
            const card = document.createElement("div");
            card.className = "cocktail-card";
            card.innerHTML = `
              <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}" />
              <h4>${drink.strDrink}</h4>
            `;
            card.addEventListener("click", () => showModal(drink));
            favoritesGrid.appendChild(card);
          });
        }
      })
      .catch((err) => {
        console.error(`Failed to load cocktail with ID ${id}: ${err.message}`);
      });
  });
}

backBtn.onclick = function () {
  pageTitle.innerText = "Cocktail Search";
  searchBar.style.display = "";
  backBtnContainer.style.display = "none";
  favoritesGrid.style.display = "none";
  cocktailGrid.style.display = "";
  cocktailGrid.innerHTML = "";
};