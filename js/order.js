const ORDERS_KEY = "mi-tienda-orders";

const orderSummary = document.getElementById("order-summary");
const orderEmpty = document.getElementById("order-empty");
const orderForm = document.getElementById("order-form");
const confirmation = document.getElementById("order-confirmation");
const confirmationText = document.getElementById("confirmation-text");

function renderOrderSummary() {
  const details = getCartDetails();
  orderSummary.innerHTML = "";
  orderEmpty.hidden = details.length > 0;
  orderForm.hidden = details.length === 0;

  details.forEach((product) => {
    const row = document.createElement("div");
    row.className = "order-line";

    const label = document.createElement("span");
    label.className = "order-line__label";
    label.textContent = `${product.emoji || "📦"} ${product.name} × ${product.qty}`;
    row.appendChild(label);

    const amount = document.createElement("span");
    amount.className = "order-line__amount";
    amount.textContent = formatPrice.format(product.price * product.qty);
    row.appendChild(amount);

    orderSummary.appendChild(row);
  });

  if (details.length > 0) {
    const totalRow = document.createElement("div");
    totalRow.className = "order-line order-line--total";

    const label = document.createElement("span");
    label.textContent = "Total";
    totalRow.appendChild(label);

    const amount = document.createElement("span");
    amount.textContent = formatPrice.format(getCartTotal());
    totalRow.appendChild(amount);

    orderSummary.appendChild(totalRow);
  }
}

function onCartChanged() {
  renderOrderSummary();
}

function saveOrder(order) {
  try {
    const orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    orders.push(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    localStorage.setItem(ORDERS_KEY, JSON.stringify([order]));
  }
}

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const details = getCartDetails();
  if (details.length === 0) return;

  const order = {
    id: Date.now().toString(36).toUpperCase(),
    date: new Date().toISOString(),
    customer: {
      name: document.getElementById("customer-name").value.trim(),
      phone: document.getElementById("customer-phone").value.trim(),
      address: document.getElementById("customer-address").value.trim(),
      notes: document.getElementById("customer-notes").value.trim(),
    },
    items: details.map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      qty: p.qty,
    })),
    total: getCartTotal(),
    status: "pendiente",
  };

  saveOrder(order);
  confirmationText.textContent =
    `Gracias ${order.customer.name}. Tu pedido ${order.id} por un total de ` +
    `${formatPrice.format(order.total)} se está enviando por WhatsApp. ` +
    `Si no se abrió la conversación, escríbenos al ${STORE_CONFIG.whatsappNumber}.`;

  orderForm.hidden = true;
  orderSummary.hidden = true;
  confirmation.hidden = false;

  sendOrderToWhatsApp(order);
  clearCart();
});

/* Abre WhatsApp con el resumen del pedido para que nos llegue directo. */
function sendOrderToWhatsApp(order) {
  const lines = [
    "¡Hola! Nuevo pedido desde la tienda:",
    `Pedido: ${order.id}`,
    "",
  ];
  order.items.forEach((item) => {
    lines.push(
      `• ${item.qty} × ${item.name} — ${formatPrice.format(item.price * item.qty)}`
    );
  });
  lines.push("", `Total: ${formatPrice.format(order.total)}`);
  lines.push("", `Nombre: ${order.customer.name}`);
  lines.push(`Teléfono: ${order.customer.phone}`);
  lines.push(`Dirección: ${order.customer.address}`);
  if (order.customer.notes) lines.push(`Notas: ${order.customer.notes}`);

  const url =
    "https://wa.me/" + STORE_CONFIG.whatsappNumber +
    "?text=" + encodeURIComponent(lines.join("\n"));
  window.open(url, "_blank", "noopener");
}

const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();
renderOrderSummary();
