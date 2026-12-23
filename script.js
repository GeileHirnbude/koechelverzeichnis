const grid = document.getElementById("recipe-grid");
const template = document.getElementById("recipe-card");

function renderRecipes(recipes) {
  const fragment = document.createDocumentFragment();
  recipes.forEach((recipe) => {
    const node = template.content.cloneNode(true);
    const card = node.querySelector(".recipe");

    const title = node.querySelector(".recipe-title");
    title.textContent = recipe.title;
    card.dataset.title = recipe.title;

    const img = node.querySelector(".recipe-img");
    img.src = recipe.image;
    img.alt = recipe.title;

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

    fragment.appendChild(node);
  });
  grid.appendChild(fragment);
}

renderRecipes(RECIPES);