const CART_KEY = "mi-tienda-cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
  if (typeof renderCart === "function") renderCart();
  if (typeof onCartChanged === "function") onCartChanged();
}

function addToCart(productId) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (item) {
    item.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart(cart);
}

function changeQty(productId, delta) {
  let cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  saveCart(getCart().filter((i) => i.id !== productId));
}

function clearCart() {
  saveCart([]);
}

function getCartDetails() {
  const cart = getCart();
  return cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      return product ? { ...product, qty: item.qty } : null;
    })
    .filter(Boolean);
}

function getCartTotal() {
  return getCartDetails().reduce((sum, p) => sum + p.price * p.qty, 0);
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = getCartCount();
}

const cartOverlay = document.getElementById("cart-overlay");
const cartDrawer = document.getElementById("cart-drawer");
const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartTotal = document.getElementById("cart-total");

function renderCart() {
  const details = getCartDetails();
  cartItems.innerHTML = "";
  details.forEach((product) => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const thumb = document.createElement("span");
    thumb.className = "cart-item__thumb";
    thumb.textContent = product.emoji || "📦";
    row.appendChild(thumb);

    const info = document.createElement("div");
    info.className = "cart-item__info";

    const name = document.createElement("p");
    name.className = "cart-item__name";
    name.textContent = product.name;
    info.appendChild(name);

    const line = document.createElement("p");
    line.className = "cart-item__line";
    line.textContent = `${formatPrice.format(product.price)} × ${product.qty} = ${formatPrice.format(
      product.price * product.qty
    )}`;
    info.appendChild(line);

    row.appendChild(info);

    const qty = document.createElement("div");
    qty.className = "cart-item__qty";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.className = "qty-button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Quitar una unidad de ${product.name}`);
    minus.addEventListener("click", () => changeQty(product.id, -1));

    const count = document.createElement("span");
    count.textContent = product.qty;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.className = "qty-button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Añadir una unidad de ${product.name}`);
    plus.addEventListener("click", () => {
      if (product.qty < product.stock) {
        addToCart(product.id);
      }
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "qty-button qty-button--remove";
    remove.textContent = "🗑";
    remove.setAttribute("aria-label", `Eliminar ${product.name} del carrito`);
    remove.addEventListener("click", () => removeFromCart(product.id));

    qty.append(minus, count, plus, remove);
    row.appendChild(qty);
    cartItems.appendChild(row);
  });

  cartEmpty.hidden = details.length > 0;
  cartTotal.textContent = formatPrice.format(getCartTotal());
}

function toggleCart(open) {
  const willOpen = open ?? cartDrawer.hidden;
  cartDrawer.hidden = !willOpen;
  cartOverlay.hidden = !willOpen;
}

cartOverlay.addEventListener("click", () => toggleCart(false));
document.getElementById("cart-close").addEventListener("click", () => toggleCart(false));
document.getElementById("cart-button").addEventListener("click", () => toggleCart(true));

updateCartBadge();
renderCart();
