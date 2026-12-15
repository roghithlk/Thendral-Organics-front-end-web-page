// AI-assisted (Gemini), checked by me: load products, search/category filter, and render cards
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");
const resultCount = document.getElementById("result-count");
const statusEl = document.getElementById("status");

let products = [];
let activeCategory = "All";
let searchTerm = "";

function formatPriceINR(value) {
  return Number(value).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });
}

function setActiveButton() {
  const buttons = filterButtons.querySelectorAll("button");
  buttons.forEach((btn) => {
    const isMatch = btn.textContent.trim() === activeCategory;
    btn.setAttribute("aria-pressed", String(isMatch));
  });
}

function getMatchingProducts() {
  const q = searchTerm.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = !q || product.name.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const filtered = getMatchingProducts();
  productGrid.innerHTML = "";
  resultCount.textContent = `Showing ${filtered.length} of ${products.length} products`;

  if (filtered.length === 0) {
    const noMatch = document.createElement("p");
    noMatch.className = "no-match";
    noMatch.textContent = "No products match your search.";
    productGrid.appendChild(noMatch);
    return;
  }

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.src = product.image || `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;
    img.alt = product.name;
    img.width = 300;
    img.height = 200;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const category = document.createElement("p");
    category.textContent = product.category;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPriceINR(product.price);

    card.append(img, title, category, price);

    if (!product.inStock) {
      const outLabel = document.createElement("p");
      outLabel.className = "out";
      outLabel.textContent = "Out of stock";
      card.appendChild(outLabel);
    }

    // AI-assisted (Gemini), checked by me: show Add to cart or - / + quantity controls
    const cartItem = Array.isArray(cart)
      ? cart.find((item) => item.id === product.id)
      : null;

    if (product.inStock && cartItem && cartItem.qty > 0) {
      const qtyBox = document.createElement("div");
      qtyBox.className = "qty-controls";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.setAttribute("aria-label", `Decrease quantity of ${product.name}`);
      minusBtn.textContent = "−";
      minusBtn.addEventListener("click", () => decreaseQty(product.id));

      const qtyText = document.createElement("span");
      qtyText.textContent = `${cartItem.qty} in cart`;

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.setAttribute("aria-label", `Increase quantity of ${product.name}`);
      plusBtn.textContent = "+";
      plusBtn.addEventListener("click", () => addToCart(product));

      qtyBox.append(minusBtn, qtyText, plusBtn);
      card.appendChild(qtyBox);
    } else {
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.textContent = "Add to cart";
      addBtn.disabled = !product.inStock;

      if (product.inStock) {
        addBtn.addEventListener("click", () => {
          if (typeof addToCart === "function") {
            addToCart(product);
          }
        });
      }

      card.appendChild(addBtn);
    }

    productGrid.appendChild(card);
  });
}

async function loadProducts() {
  statusEl.textContent = "Loading products...";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    products = Array.isArray(data) ? data : [];
    statusEl.textContent = "";
    setActiveButton();
    renderProducts();
  } catch (error) {
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
    resultCount.textContent = "";
    productGrid.innerHTML = "";
  }
}

filterButtons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  activeCategory = button.textContent.trim();
  setActiveButton();
  renderProducts();
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderProducts();
});

loadProducts();
