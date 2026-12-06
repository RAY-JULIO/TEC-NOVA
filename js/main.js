const grid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const productCount = document.getElementById("product-count");
const searchInput = document.getElementById("search");
const categoryFilters = document.getElementById("category-filters");
const yearEl = document.getElementById("year");

let activeCategory = "Todas";

function getCategories() {
  return ["Todas", ...new Set(PRODUCTS.map((p) => p.category))];
}

function renderFilters() {
  categoryFilters.innerHTML = "";
  getCategories().forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "filter" + (category === activeCategory ? " filter--active" : "");
    button.textContent = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderProducts();
    });
    categoryFilters.appendChild(button);
  });
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = PRODUCTS.filter((p) => {
    const matchesCategory =
      activeCategory === "Todas" || p.category === activeCategory;
    const matchesQuery =
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  grid.innerHTML = "";
  visible.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card" + (product.stock === 0 ? " product-card--soldout" : "");

    const media = document.createElement("div");
    media.className = "product-card__media";
    if (product.image) {
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.loading = "lazy";
      media.classList.add("product-card__media--photo");
      media.appendChild(img);
    } else {
      media.textContent = product.emoji || "📦";
    }
    card.appendChild(media);

    const badge = document.createElement("span");
    badge.className =
      "product-card__badge " +
      (product.stock === 0
        ? "product-card__badge--out"
        : "product-card__badge--in");
    badge.textContent = product.stock === 0 ? "Agotado" : `Stock: ${product.stock}`;
    card.appendChild(badge);

    const title = document.createElement("h3");
    title.className = "product-card__name";
    title.textContent = product.name;
    card.appendChild(title);

    const category = document.createElement("p");
    category.className = "product-card__category";
    category.textContent = product.category;
    card.appendChild(category);

    const description = document.createElement("p");
    description.className = "product-card__description";
    description.textContent = product.description;
    card.appendChild(description);

    const price = document.createElement("p");
    price.className = "product-card__price";
    price.textContent = formatPrice.format(product.price);
    card.appendChild(price);

    const add = document.createElement("button");
    add.type = "button";
    add.className = "product-card__add";
    add.textContent = "Añadir al carrito";
    add.disabled = product.stock === 0;
    add.setAttribute("aria-label", `Añadir ${product.name} al carrito`);
    add.addEventListener("click", () => {
      const inCart = getCart().find((i) => i.id === product.id)?.qty ?? 0;
      if (inCart < product.stock) addToCart(product.id);
    });
    card.appendChild(add);

    grid.appendChild(card);
  });

  emptyState.hidden = visible.length > 0;
  productCount.textContent = `${visible.length} producto${visible.length === 1 ? "" : "s"}`;
}

searchInput.addEventListener("input", renderProducts);

yearEl.textContent = new Date().getFullYear();
renderFilters();
renderProducts();
