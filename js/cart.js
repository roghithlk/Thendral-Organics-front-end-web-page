// cart.js - Thendral Organics shopping cart
const cart = [];

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }
  renderCart();
  if (typeof renderProducts === "function") {
    renderProducts();
  }
}

function decreaseQty(id) {
  const existing = cart.find(item => item.id === id);
  if (!existing) return;
  if (existing.qty > 1) {
    existing.qty -= 1;
    renderCart();
  } else {
    removeFromCart(id);
  }
  if (typeof renderProducts === "function") {
    renderProducts();
  }
}

function removeFromCart(id) {
  const index = cart.findIndex(item => item.id === id);
  if (index !== -1) {
    cart.splice(index, 1);
  }
  renderCart();
  if (typeof renderProducts === "function") {
    renderProducts();
  }
}

function getCartTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
  }
  return total;
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalItems;
  document.getElementById("cart-total").textContent = "₹" + getCartTotal().toFixed(2);
}
