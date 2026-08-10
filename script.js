/* ==========================================================================
   CircuitNest - script.js
   All interactivity is done with plain JavaScript DOM manipulation.
   No frameworks or libraries are used (as required by the assignment).
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. PRODUCT DATA
   In a real online shop this data would come from a server/database.
   Because this is a front-end only project, the product data is stored
   here in a simple array of objects and everything is rendered with JS.
   -------------------------------------------------------------------------- */
const products = [
  {
    id: 1,
    name: "Nova X12 Smartphone",
    category: "Smartphones",
    price: 499.99,
    image: "../media/images/products/phone1.jpeg",
    featured: true,
    description:
      "A fast, everyday smartphone with a 6.1 inch display, 128GB storage and a long-lasting battery. Great value for anyone upgrading from an older phone."
  },
  {
    id: 2,
    name: "Pulse Lite Smartphone",
    category: "Smartphones",
    price: 329.99,
    image: "../media/images/products/phone2.jpeg",
    featured: false,
    description:
      "A budget-friendly smartphone that still covers all the basics: a clear screen, a reliable camera and enough storage for your apps and photos."
  },
  {
    id: 3,
    name: "AirBook 14 Laptop",
    category: "Laptops",
    price: 799.99,
    image: "../media/images/products/laptop1.jpeg",
    featured: true,
    description:
      "A lightweight 14 inch laptop built for students and everyday browsing, word processing and video calls. Comes with 8GB RAM and a 256GB SSD."
  },
  {
    id: 4,
    name: "ProBook 15 Laptop",
    category: "Laptops",
    price: 999.99,
    image: "../media/images/products/laptop2.jpeg",
    featured: false,
    description:
      "A powerful 15 inch laptop with 16GB RAM and a 512GB SSD, suited to multitasking, coursework and light photo/video editing."
  },
  {
    id: 5,
    name: "UltraSlim 13 Laptop",
    category: "Laptops",
    price: 649.99,
    image: "../media/images/products/laptop3.jpeg",
    featured: false,
    description:
      "A slim and portable 13 inch laptop that is easy to carry between lectures, with a full day of battery life."
  },
  {
    id: 6,
    name: "BeatWave Wireless Headphones",
    category: "Audio",
    price: 89.99,
    image: "../media/images/products/iheadphones.jpeg",
    featured: true,
    description:
      "Over-ear wireless headphones with up to 30 hours of battery life and soft, comfortable ear cushions for long listening sessions."
  },
  {
    id: 7,
    name: "EchoPod True Wireless Earbuds",
    category: "Audio",
    price: 59.99,
    image: "../media/images/products/earbuds.jpeg",
    featured: false,
    description:
      "Compact true wireless earbuds with a pocket-sized charging case, ideal for commuting, workouts and calls on the go."
  },
  {
    id: 8,
    name: "BoomBox Mini Speaker",
    category: "Audio",
    price: 39.99,
    image: "../media/images/products/speaker.jpeg",
    featured: false,
    description:
      "A small, portable Bluetooth speaker with surprisingly punchy sound, perfect for a desk, kitchen or garden."
  },
  {
    id: 9,
    name: "FitTrack Smartwatch",
    category: "Wearables",
    price: 129.99,
    image: "../media/images/products/smartwatch.jpeg",
    featured: true,
    description:
      "Track steps, heart rate and sleep with this everyday smartwatch, plus receive notifications from your phone on your wrist."
  },
  {
    id: 10,
    name: "PowerBank 20000mAh",
    category: "Accessories",
    price: 24.99,
    image: "../media/images/products/powerbank.jpeg",
    featured: false,
    description:
      "A high-capacity portable charger that can top up a phone several times over, with two USB output ports for charging two devices at once."
  },
  {
    id: 11,
    name: "FastCharge USB-C Wall Charger",
    category: "Accessories",
    price: 14.99,
    image: "../media/images/products/charger.jpeg",
    featured: false,
    description:
      "A compact 30W USB-C wall charger that fast-charges most modern phones and small laptops."
  },
  {
    id: 12,
    name: "ErgoMouse Wireless Mouse",
    category: "Accessories",
    price: 19.99,
    image: "../media/images/products/mouse.jpeg",
    featured: false,
    description:
      "A comfortable wireless mouse with an ergonomic shape, designed to reduce wrist strain during long study or work sessions."
  }
];


// Format a number as GBP currency, e.g. 499.99 -> "£499.99"
function formatPrice(amount) {
  return "£" + amount.toFixed(2);
}

// Find a single product by its id
function getProductById(id) {
  return products.find(function (product) {
    return product.id === id;
  });
}


const CART_KEY = "circuitnestCart";

function getCart() {
  const stored = localStorage.getItem(CART_KEY);
  if (!stored) return [];

  try {
    return JSON.parse(stored);
  } catch (error) {
    localStorage.removeItem(CART_KEY);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount(); // keep the nav badge in sync whenever the cart changes
}

function addToCart(id) {
  const cart = getCart();
  const existingItem = cart.find(function (item) {
    return item.id === id;
  });

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: id, quantity: 1 });
  }

  saveCart(cart);
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(function (item) {
    return item.id !== id;
  });
  saveCart(cart);
}

function updateQuantity(id, newQuantity) {
  const cart = getCart();
  const item = cart.find(function (item) {
    return item.id === id;
  });

  if (!item) return;

  if (newQuantity <= 0) {
    removeFromCart(id);
    return;
  }

  item.quantity = newQuantity;
  saveCart(cart);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce(function (total, item) {
    const product = getProductById(item.id);
    if (!product) return total;
    return total + product.price * item.quantity;
  }, 0);
}

function getCartItemCount() {
  const cart = getCart();
  return cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);
}

// Update the little cart number shown in the nav bar on every page
function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const count = getCartItemCount();
  badge.textContent = count;
  badge.setAttribute("aria-label", count + " items in cart");
}


function createProductCard(product) {
  // Build the product card using DOM methods rather than innerHTML strings,
  // this is a clearer demonstration of DOM manipulation.
  const card = document.createElement("article");
  card.className = "product-card";

  const link = document.createElement("a");
  link.href = "product-detail.html?id=" + product.id;
  link.className = "product-card__link";

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  img.className = "product-card__image";
  img.loading = "lazy";

  const body = document.createElement("div");
  body.className = "product-card__body";

  const category = document.createElement("p");
  category.className = "product-card__category";
  category.textContent = product.category;

  const title = document.createElement("h3");
  title.className = "product-card__title";
  title.textContent = product.name;

  const price = document.createElement("p");
  price.className = "product-card__price";
  price.textContent = formatPrice(product.price);

  body.append(category, title, price);
  link.append(img, body);

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "btn btn--secondary product-card__add";
  addButton.textContent = "Add to Cart";
  // Keep the visible button text inside the accessible name so voice-control
  // users can activate the button by saying the words they can see.
  addButton.setAttribute("aria-label", "Add to Cart: " + product.name);
  addButton.addEventListener("click", function () {
    addToCart(product.id);
    announce(product.name + " added to cart");
  });

  card.append(link, addButton);
  return card;
}

function renderProductGrid(container, productList) {
  container.innerHTML = ""; // clear whatever was there before re-rendering

  if (productList.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No products found in this category.";
    container.append(message);
    return;
  }

  productList.forEach(function (product) {
    container.append(createProductCard(product));
  });
}


function announce(message) {
  const liveRegion = document.getElementById("live-region");
  if (!liveRegion) return;
  liveRegion.textContent = "";
  // brief timeout so the same message can be announced twice in a row
  setTimeout(function () {
    liveRegion.textContent = message;
  }, 50);
}



// Home page: show a handful of featured products
function setupFeaturedProducts() {
  const container = document.getElementById("featured-products");
  if (!container) return;

  const featured = products.filter(function (product) {
    return product.featured;
  });

  renderProductGrid(container, featured);
}

// Products page: full grid + category filter buttons
function setupProductsPage() {
  const container = document.getElementById("product-grid");
  if (!container) return;

  const filterContainer = document.getElementById("category-filters");
  const categories = ["All"].concat(
    Array.from(new Set(products.map(function (p) { return p.category; })))
  );

  renderProductGrid(container, products);

  if (filterContainer) {
    categories.forEach(function (category) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter-btn";
      button.textContent = category;
      button.setAttribute("aria-pressed", category === "All" ? "true" : "false");
      if (category === "All") button.classList.add("filter-btn--active");

      button.addEventListener("click", function () {
        // update which button looks "active"
        filterContainer
          .querySelectorAll(".filter-btn")
          .forEach(function (btn) {
            btn.classList.remove("filter-btn--active");
            btn.setAttribute("aria-pressed", "false");
          });
        button.classList.add("filter-btn--active");
        button.setAttribute("aria-pressed", "true");

        const filtered =
          category === "All"
            ? products
            : products.filter(function (p) { return p.category === category; });

        renderProductGrid(container, filtered);
        announce(filtered.length + " products shown");
      });

      filterContainer.append(button);
    });
  }
}

// Product detail page: read ?id=X from the URL and show that one product
function setupProductDetailPage() {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const product = getProductById(id);

  if (!product) {
    container.innerHTML = "<p>Sorry, that product could not be found.</p>";
    return;
  }

  document.title = product.name + " | CircuitNest";

  const img = document.getElementById("detail-image");
  const category = document.getElementById("detail-category");
  const title = document.getElementById("detail-title");
  const price = document.getElementById("detail-price");
  const description = document.getElementById("detail-description");
  const addButton = document.getElementById("detail-add-btn");
  const qtyInput = document.getElementById("detail-qty");

  img.src = product.image;
  img.alt = product.name;
  category.textContent = product.category;
  title.textContent = product.name;
  price.textContent = formatPrice(product.price);
  description.textContent = product.description;

  addButton.addEventListener("click", function () {
    const quantity = Math.min(10, Math.max(1, Number(qtyInput.value) || 1));
    qtyInput.value = quantity;
    const cart = getCart();
    const existingItem = cart.find(function (item) { return item.id === product.id; });

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ id: product.id, quantity: quantity });
    }

    saveCart(cart);
    announce(quantity + " x " + product.name + " added to cart");
  });
}

// Cart page: list items, allow qty changes/removal, show the total
function setupCartPage() {
  const container = document.getElementById("cart-items");
  if (!container) return;

  const totalDisplay = document.getElementById("cart-total");
  const emptyMessage = document.getElementById("cart-empty-message");
  const checkoutForm = document.getElementById("checkout-form");

  function renderCart() {
    const cart = getCart();
    container.innerHTML = "";

    if (cart.length === 0) {
      if (emptyMessage) emptyMessage.hidden = false;
      if (totalDisplay) totalDisplay.textContent = formatPrice(0);
      return;
    }

    if (emptyMessage) emptyMessage.hidden = true;

    cart.forEach(function (item) {
      const product = getProductById(item.id);
      if (!product) return;

      const row = document.createElement("div");
      row.className = "cart-row";

      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.className = "cart-row__image";

      const name = document.createElement("p");
      name.className = "cart-row__name";
      name.textContent = product.name;

      const price = document.createElement("p");
      price.className = "cart-row__price";
      price.textContent = formatPrice(product.price);

      // quantity controls
      const qtyWrapper = document.createElement("div");
      qtyWrapper.className = "qty-control";

      const decreaseBtn = document.createElement("button");
      decreaseBtn.type = "button";
      decreaseBtn.className = "qty-control__btn";
      decreaseBtn.textContent = "−";
      decreaseBtn.setAttribute("aria-label", "Decrease quantity of " + product.name);
      decreaseBtn.addEventListener("click", function () {
        updateQuantity(product.id, item.quantity - 1);
        renderCart();
      });

      const qtyValue = document.createElement("span");
      qtyValue.className = "qty-control__value";
      qtyValue.textContent = item.quantity;
      qtyValue.setAttribute("aria-live", "polite");

      const increaseBtn = document.createElement("button");
      increaseBtn.type = "button";
      increaseBtn.className = "qty-control__btn";
      increaseBtn.textContent = "+";
      increaseBtn.setAttribute("aria-label", "Increase quantity of " + product.name);
      increaseBtn.addEventListener("click", function () {
        updateQuantity(product.id, item.quantity + 1);
        renderCart();
      });

      qtyWrapper.append(decreaseBtn, qtyValue, increaseBtn);

      const lineTotal = document.createElement("p");
      lineTotal.className = "cart-row__line-total";
      lineTotal.textContent = formatPrice(product.price * item.quantity);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn--text cart-row__remove";
      removeBtn.textContent = "Remove";
      removeBtn.setAttribute("aria-label", "Remove " + product.name + " from cart");
      removeBtn.addEventListener("click", function () {
        removeFromCart(product.id);
        announce(product.name + " removed from cart");
        renderCart();
      });

      row.append(img, name, price, qtyWrapper, lineTotal, removeBtn);
      container.append(row);
    });

    if (totalDisplay) totalDisplay.textContent = formatPrice(getCartTotal());
  }

  renderCart();

  // Very basic checkout form validation (front-end only, no real payment)
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameField = document.getElementById("checkout-name");
      const emailField = document.getElementById("checkout-email");
      const addressField = document.getElementById("checkout-address");
      let isValid = true;

      [nameField, emailField, addressField].forEach(function (field) {
        const errorEl = document.getElementById(field.id + "-error");
        if (!field.value.trim()) {
          isValid = false;
          field.setAttribute("aria-invalid", "true");
          if (errorEl) errorEl.textContent = "This field is required.";
        } else {
          field.removeAttribute("aria-invalid");
          if (errorEl) errorEl.textContent = "";
        }
      });

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
        isValid = false;
        emailField.setAttribute("aria-invalid", "true");
        document.getElementById("checkout-email-error").textContent =
          "Please enter a valid email address.";
      }

      const successMessage = document.getElementById("checkout-success");
      if (isValid) {
        localStorage.removeItem(CART_KEY);
        renderCart();
        updateCartCount();
        checkoutForm.reset();
        if (successMessage) {
          successMessage.hidden = false;
          successMessage.focus();
        }
      } else if (successMessage) {
        successMessage.hidden = true;
      }
    });
  }
}

// Contact page: simple client-side form validation
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isValid = true;

    const fields = ["contact-name", "contact-email", "contact-message"];
    fields.forEach(function (fieldId) {
      const field = document.getElementById(fieldId);
      const errorEl = document.getElementById(fieldId + "-error");
      if (!field.value.trim()) {
        isValid = false;
        field.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = "This field is required.";
      } else if (errorEl) {
        field.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    });

    const emailField = document.getElementById("contact-email");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
      isValid = false;
      emailField.setAttribute("aria-invalid", "true");
      document.getElementById("contact-email-error").textContent =
        "Please enter a valid email address.";
    }

    const successMessage = document.getElementById("contact-success");
    if (isValid) {
      form.reset();
      if (successMessage) {
        successMessage.hidden = false;
        successMessage.focus();
      }
    } else if (successMessage) {
      successMessage.hidden = true;
    }
  });
}

// Every page: mobile navigation toggle (hamburger menu)
function setupNavToggle() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navList = document.getElementById("nav-list");
  if (!toggleBtn || !navList) return;

  function closeMenu() {
    navList.classList.remove("nav__list--open");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Open navigation menu");
  }

  toggleBtn.addEventListener("click", function () {
    const isOpen = navList.classList.toggle("nav__list--open");
    toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  navList.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navList.classList.contains("nav__list--open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (
      navList.classList.contains("nav__list--open") &&
      !navList.contains(event.target) &&
      !toggleBtn.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.matchMedia("(min-width: 768px)").addEventListener("change", closeMenu);
}

/* --------------------------------------------------------------------------
   6. RUN EVERYTHING ONCE THE PAGE HAS LOADED
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  setupNavToggle();
  updateCartCount();
  setupFeaturedProducts();
  setupProductsPage();
  setupProductDetailPage();
  setupCartPage();
  setupContactForm();

  // Show current year in the footer automatically
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
