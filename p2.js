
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
  return products.filter((item) => {
    const categoryOk = activeCategory === "All" || item.category === activeCategory;
    const searchOk = !q || item.name.toLowerCase().includes(q);
    return categoryOk && searchOk;
  });
}

function renderCards() {
  const list = getMatchingProducts();
  productGrid.innerHTML = "";
  resultCount.textContent = `Showing ${list.length} of ${products.length} products`;

  if (list.length === 0) {
    const p = document.createElement("p");
    p.className = "no-match";
    p.textContent = "No products match your search.";
    productGrid.appendChild(p);
    return;
  }

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;
    img.alt = product.name;
    img.width = 300;
    img.height = 200;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const cat = document.createElement("p");
    cat.textContent = product.category;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPriceINR(product.price);

    card.append(img, name, cat, price);

    if (!product.inStock) {
      const outLabel = document.createElement("p");
      outLabel.className = "out";
      outLabel.textContent = "Out of stock";
      card.appendChild(outLabel);
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Add to cart";
    btn.disabled = !product.inStock;

    if (product.inStock) {
      btn.addEventListener("click", () => {
        if (typeof addToCart === "function") {
          addToCart(product);
        }
      });
    }

    card.appendChild(btn);
    productGrid.appendChild(card);
  });
}

async function initProducts() {
  statusEl.textContent = "Loading products...";
  try {
    const res = await fetch("data/products.json");
    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.status}`);
    }
    const data = await res.json();
    products = Array.isArray(data) ? data : [];
    statusEl.textContent = "";
    setActiveButton();
    renderCards();
  } catch (err) {
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
    resultCount.textContent = "";
    productGrid.innerHTML = "";
  }
}

filterButtons.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  activeCategory = btn.textContent.trim();
  setActiveButton();
  renderCards();
});

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderCards();
});

initProducts();