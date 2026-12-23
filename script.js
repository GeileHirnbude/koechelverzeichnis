const grid = document.getElementById("recipe-grid");
const template = document.getElementById("recipe-card");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");

let activeCategory = null;

function uniqueCategories(recipes) {
  const set = new Set();
  recipes.forEach((r) => (r.categories || []).forEach((c) => set.add(c)));
  return Array.from(set).sort();
}

function buildFilters(categories) {
  categoryFilter.innerHTML = "";
  [null, ...categories].forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "tag-btn";
    btn.textContent = cat === null ? "Alle" : cat;
    btn.dataset.category = cat === null ? "" : cat;
    if (activeCategory === cat) {
      btn.classList.add("active");
    }
    btn.addEventListener("click", () => {
      activeCategory = cat;
      categoryFilter
        .querySelectorAll(".tag-btn")
        .forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });
    categoryFilter.appendChild(btn);
  });
}

function matchesFilters(recipe) {
  const query = searchInput.value.trim().toLowerCase();
  const haystack = [
    recipe.title,
    recipe.description,
    ...(recipe.ingredients || []),
    ...(recipe.categories || []),
  ]
    .join(" ")
    .toLowerCase();
  if (query && !haystack.includes(query)) {
    return false;
  }
  if (activeCategory && !(recipe.categories || []).includes(activeCategory)) {
    return false;
  }
  return true;
}

function recipeCard(recipe) {
  const node = template.content.cloneNode(true);

  const title = node.querySelector(".recipe-title");
  title.textContent = recipe.title;

  const img = node.querySelector(".recipe-img");
  img.src = recipe.image;
  img.alt = recipe.title;

  const cats = node.querySelector(".recipe-cats");
  (recipe.categories || []).forEach((cat) => {
    const span = document.createElement("span");
    span.className = "cat-tag";
    span.textContent = cat;
    cats.appendChild(span);
  });

  if (recipe.description) {
    node.querySelector(".recipe-desc").textContent = recipe.description;
  } else {
    node.querySelector(".recipe-desc").remove();
  }

  const list = node.querySelector(".recipe-ingredients");
  recipe.ingredients.forEach((ingredient) => {
    const li = document.createElement("li");
    li.textContent = ingredient;
    list.appendChild(li);
  });

  const instagram = node.querySelector(".recipe-instagram");
  if (recipe.instagram) {
    instagram.href = recipe.instagram;
  } else {
    instagram.remove();
  }

  return node;
}

function render() {
  grid.innerHTML = "";
  const fragment = document.createDocumentFragment();
  RECIPES.filter(matchesFilters).forEach((recipe) => {
    fragment.appendChild(recipeCard(recipe));
  });
  grid.appendChild(fragment);
}

searchInput.addEventListener("input", render);

buildFilters(uniqueCategories(RECIPES));
render();