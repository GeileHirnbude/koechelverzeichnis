const grid = document.getElementById("recipe-grid");
const template = document.getElementById("recipe-card");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");
const toggleButtons = document.querySelectorAll("#lang-toggle button");

let lang = localStorage.getItem("lang") || "de";
let activeCategories = new Set();

function t(key) {
  return TRANSLATIONS[lang][key];
}

function applyI18n() {
  document.documentElement.lang = lang;
  document
    .querySelectorAll("[data-i18n]")
    .forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document
    .querySelectorAll("[data-i18n-placeholder]")
    .forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  toggleButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function uniqueCategories(recipes) {
  const set = new Set();
  recipes.forEach((r) => (r.categories[lang] || []).forEach((c) => set.add(c)));
  return Array.from(set).sort();
}

function buildFilters(categories) {
  categoryFilter.innerHTML = "";
  [null, ...categories].forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "tag-btn";
    btn.textContent = cat === null ? t("allTag") : cat;
    btn.dataset.category = cat === null ? "" : cat;
    if (activeCategories.has(cat)) {
      btn.classList.add("active");
    }
    btn.addEventListener("click", () => {
      if (cat === null) {
        activeCategories = activeCategories.size ? new Set() : new Set(categories);
      } else if (activeCategories.has(cat)) {
        activeCategories.delete(cat);
      } else {
        activeCategories.add(cat);
      }
      categoryFilter
        .querySelectorAll(".tag-btn")
        .forEach((b) => {
          const key = b.dataset.category === "" ? null : b.dataset.category;
          b.classList.toggle("active", activeCategories.has(key));
        });
      render();
    });
    categoryFilter.appendChild(btn);
  });
}

function matchesFilters(recipe) {
  const query = searchInput.value.trim().toLowerCase();
  const haystack = [recipe.title[lang], recipe.description[lang]]
    .concat(recipe.ingredients[lang] || [])
    .concat(recipe.categories[lang] || [])
    .join(" ")
    .toLowerCase();
  if (query && !haystack.includes(query)) {
    return false;
  }
  const cats = recipe.categories[lang] || [];
  for (const cat of activeCategories) {
    if (!cats.includes(cat)) {
      return false;
    }
  }
  return true;
}

function recipeCard(recipe) {
  const node = template.content.cloneNode(true);
  node.querySelector(".recipe-img").src = recipe.image;
  node.querySelector(".recipe-img").alt = recipe.title[lang];
  node.querySelector(".recipe-title").textContent = recipe.title[lang];
  node.querySelector(".ingredients-heading").textContent = t("ingredients");

  const cats = node.querySelector(".recipe-cats");
  (recipe.categories[lang] || []).forEach((cat) => {
    const span = document.createElement("span");
    span.className = "cat-tag";
    span.textContent = cat;
    cats.appendChild(span);
  });

  if (recipe.description && recipe.description[lang]) {
    node.querySelector(".recipe-desc").textContent = recipe.description[lang];
  } else {
    node.querySelector(".recipe-desc").remove();
  }

  const list = node.querySelector(".recipe-ingredients");
  (recipe.ingredients?.[lang] || []).forEach((ingredient) => {
    const li = document.createElement("li");
    li.textContent = ingredient;
    list.appendChild(li);
  });

  const instagram = node.querySelector(".recipe-instagram");
  if (recipe.instagram) {
    instagram.href = recipe.instagram;
    instagram.textContent = t("instagramCta");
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

function setLang(next) {
  lang = next;
  localStorage.setItem("lang", lang);
  applyI18n();
  activeCategories = new Set();
  buildFilters(uniqueCategories(RECIPES));
  render();
}

toggleButtons.forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});
searchInput.addEventListener("input", render);

applyI18n();
buildFilters(uniqueCategories(RECIPES));
render();