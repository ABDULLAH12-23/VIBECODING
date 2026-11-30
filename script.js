const products = [
  {
    id: "laptop-air",
    name: "AeroBook Air 14",
    brand: "Nova",
    category: "Laptops",
    group: "Laptops",
    description: "Lightweight performance for work and everything after.",
    price: 899,
    oldPrice: 999,
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80",
    alt: "Slim silver laptop on a desk"
  },
  {
    id: "phone-pro",
    name: "Pixel Pro X",
    brand: "Orbit",
    category: "Smartphones",
    group: "Smartphones",
    description: "Brilliant photos and all-day power, in your pocket.",
    price: 749,
    oldPrice: null,
    tag: "JUST IN",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
    alt: "Modern smartphone with a colorful screen"
  },
  {
    id: "breeze-fan",
    name: "Breeze Stand Fan",
    brand: "Homewise",
    category: "Home tech",
    group: "Home",
    description: "Quiet, adjustable airflow for a more comfortable home.",
    price: 119,
    oldPrice: 149,
    tag: "SAVE $30",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=700&q=80",
    alt: "Minimal white standing fan"
  },
  {
    id: "headphones",
    name: "Studio Wireless",
    brand: "Soundform",
    category: "Accessories",
    group: "Accessories",
    description: "Comfortable wireless sound with rich, clear detail.",
    price: 159,
    oldPrice: null,
    tag: "TOP RATED",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
    alt: "Wireless over-ear headphones"
  },
  {
    id: "everyday-laptop",
    name: "Everyday 15 Laptop",
    brand: "Nova",
    category: "Laptops",
    group: "Laptops",
    description: "A dependable everyday laptop with room to do more.",
    price: 649,
    oldPrice: null,
    tag: "GREAT VALUE",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80",
    alt: "Laptop open on a wooden desk"
  },
  {
    id: "phone-lite",
    name: "Everyday Smartphone",
    brand: "Orbit",
    category: "Smartphones",
    group: "Smartphones",
    description: "The features you need, with a battery that keeps up.",
    price: 429,
    oldPrice: null,
    tag: "CUSTOMER PICK",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80",
    alt: "Smartphone held in one hand"
  },
  {
    id: "smart-speaker",
    name: "RoomSound Mini",
    brand: "Soundform",
    category: "Accessories",
    group: "Accessories",
    description: "Fill your space with warm sound in a compact design.",
    price: 79,
    oldPrice: 99,
    tag: "SAVE $20",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80",
    alt: "Compact smart speaker"
  },
  {
    id: "desk-essentials",
    name: "Wireless Desk Set",
    brand: "Homewise",
    category: "Accessories",
    group: "Accessories",
    description: "A tidy wireless keyboard and mouse for your workspace.",
    price: 89,
    oldPrice: null,
    tag: "WORKSPACE",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
    alt: "Keyboard and mouse on a desk"
  }
];

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector("#empty-state");
const categoryButtons = [...document.querySelectorAll(".category-pill")];
const cartCount = document.querySelector("#cart-count");
const drawerCount = document.querySelector("#drawer-count");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartFooter = document.querySelector("#cart-footer");
const cartTotal = document.querySelector("#cart-total");
const cartDrawer = document.querySelector("#cart-drawer");
const cartBackdrop = document.querySelector("#cart-backdrop");
const toast = document.querySelector("#toast");
let activeCategory = "all";
let cart = loadCart();
let toastTimer;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("tech-city-cart") || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(item =>
      item && products.some(product => product.id === item.id) &&
      Number.isInteger(item.quantity) && item.quantity > 0
    );
  } catch (error) {
    console.warn("Could not load the saved cart.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("tech-city-cart", JSON.stringify(cart));
  } catch (error) {
    console.warn("Could not save the cart.", error);
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(price);
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleProducts = products.filter(product => {
    const matchesCategory = activeCategory === "all" || product.group === activeCategory;
    const matchesSearch = !query || [product.name, product.brand, product.category].some(value => value.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.alt}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-content">
        <p class="product-category">${product.category} · ${product.brand}</p>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-bottom">
          <span class="product-price">${formatPrice(product.price)}${product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del>` : ""}</span>
          <button class="add-button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+</button>
        </div>
      </div>
    </article>
  `).join("");
  emptyState.hidden = visibleProducts.length > 0;
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find(candidate => candidate.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  cartCount.textContent = String(count);
  drawerCount.textContent = `(${count})`;
  cartTotal.textContent = formatPrice(total);
  cartEmpty.classList.toggle("show", count === 0);
  cartFooter.classList.toggle("hidden", count === 0);

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(candidate => candidate.id === item.id);
    if (!product) return "";
    return `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.alt}">
        <div>
          <h3>${product.name}</h3>
          <span class="cart-item-price">${formatPrice(product.price)}</span>
          <div class="quantity-control" aria-label="Quantity for ${product.name}">
            <button data-quantity="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button data-quantity="${product.id}" data-change="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-item" data-remove="${product.id}" aria-label="Remove ${product.name} from cart">×</button>
      </article>
    `;
  }).join("");
}

function updateCart() {
  saveCart();
  renderCart();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function setCartOpen(open) {
  cartDrawer.classList.toggle("open", open);
  cartBackdrop.classList.toggle("open", open);
  cartDrawer.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
  if (open) document.querySelector("#cart-close").focus();
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(item => item.id === button.dataset.add);
  if (!product) return;
  const item = cart.find(entry => entry.id === product.id);
  if (item) item.quantity += 1;
  else cart.push({ id: product.id, quantity: 1 });
  updateCart();
  showToast(`${product.name} added to your cart`);
});

cartItems.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    const item = cart.find(entry => entry.id === quantityButton.dataset.quantity);
    if (!item) return;
    item.quantity += Number(quantityButton.dataset.change);
    cart = cart.filter(entry => entry.quantity > 0);
    updateCart();
    return;
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart = cart.filter(item => item.id !== removeButton.dataset.remove);
    updateCart();
  }
});

searchInput.addEventListener("input", renderProducts);
categoryButtons.forEach(button => button.addEventListener("click", () => {
  activeCategory = button.dataset.category;
  categoryButtons.forEach(category => category.classList.toggle("active", category === button));
  renderProducts();
}));

document.querySelector("#cart-toggle").addEventListener("click", () => setCartOpen(true));
document.querySelector("#cart-close").addEventListener("click", () => setCartOpen(false));
cartBackdrop.addEventListener("click", () => setCartOpen(false));
document.querySelector("#continue-shopping").addEventListener("click", () => {
  setCartOpen(false);
  document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") setCartOpen(false);
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  showToast("Checkout is coming soon. Your cart is saved!");
});

document.querySelector(".menu-toggle").addEventListener("click", event => {
  const nav = document.querySelector(".main-nav");
  const open = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
  event.currentTarget.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}));
document.querySelectorAll("[data-footer-category]").forEach(link => link.addEventListener("click", () => {
  activeCategory = link.dataset.footerCategory;
  categoryButtons.forEach(button => button.classList.toggle("active", button.dataset.category === activeCategory));
  renderProducts();
}));

document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  document.querySelector("#form-status").textContent = "Thanks! This demo form isn’t connected to an inbox yet.";
  form.reset();
});

renderProducts();
renderCart();
