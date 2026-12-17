/* ---------- Slider (drag scroll, buttons are optional) ---------- */
function initSlider(slider, prevBtn, nextBtn) {
  if (!slider) {
    console.warn('Slider skipped, element not found');
    return;
  }

  let isDown = false;
  let startX;
  let scrollLeft;
  let moved = false;

  slider.addEventListener('mousedown', (e) => {
    isDown = true;
    moved = false;
    slider.classList.add('dragging');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
    e.preventDefault();
  });

  slider.addEventListener('mouseleave', () => {
    isDown = false;
    slider.classList.remove('dragging');
  });

  slider.addEventListener('mouseup', () => {
    isDown = false;
    slider.classList.remove('dragging');
  });

  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    if (Math.abs(walk) > 5) moved = true;
    slider.scrollLeft = scrollLeft - walk;
  });

  // Stop clicks right after a drag
  slider.addEventListener('click', (e) => {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  slider.addEventListener('dragstart', (e) => e.preventDefault());

  /* Buttons only work if you pass them in */
  function scrollAmount() {
    const card = slider.querySelector('.card');
    if (!card) return 0;
    const gap = parseInt(getComputedStyle(slider).gap) || 0;
    return card.offsetWidth + gap;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      if (slider.scrollLeft >= maxScroll - 5) {
        slider.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        slider.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      if (slider.scrollLeft <= 5) {
        slider.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        slider.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
      }
    });
  }
}

/* ---------- Render helpers ---------- */
function renderProducts(listId, products) {
    const list = document.getElementById(listId);
    if (!list) return;

    list.innerHTML = products.map(p => `
        <div class="card"
            data-name="${p.name}"
            data-image="${p.image}"
            data-price="${p.price}">

            <button class="favorite-btn" type="button">
                <i class="fa-regular fa-heart"></i>
            </button>

            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>$${p.price.toFixed(2)}</p>

            <button type="button">Add to cart</button>
        </div>
    `).join('');
}

function filterProducts(filterId, listId, products) {

    const filter = document.getElementById(filterId);

    filter.addEventListener("change", () => {

        const selectedCategory = filter.value;

        const filteredProducts = selectedCategory === "all"
            ? products
            : products.filter(product =>
                product.category === selectedCategory
            );

        renderProducts(listId, filteredProducts);
    });
}

function renderCategories(listId, categories) {
  const list = document.getElementById(listId);
  if (!list) return;
  list.innerHTML = categories.map((c) => `
    <div class="card">
      <img src="${c.image}" alt="${c.disr}" draggable="false">
      <h3>${c.disr}</h3>
    </div>
  `).join('');
}

/* ---------- Data ---------- */
const menProducts = [
    /* -----Shirt----- */
  { name: "Linen Shirt",  price: 29.99, image: "images/men.jpg", category: "shirt" },
  { name: "Polo Shirt",   price: 24.99, image: "images/men.jpg", category: "shirt" },
  { name: "Denim Jacket", price: 59.99, image: "images/men.jpg", category: "shirt" },

    /* -----Pant------ */
  { name: "Chino Pants",  price: 39.99, image: "images/men.jpg", category: "pant" },
  { name: "Cargo Shorts", price: 27.99, image: "images/men.jpg", category: "pant" },
  { name: "Pant",         price: 34.99, image: "images/men.jpg", category: "pant" },

    /* -----Shoes------ */
    { name: "Linen Shirt",  price: 29.99, image: "images/men.jpg", category: "shoes" },
    { name: "Linen Shirt",  price: 29.99, image: "images/men.jpg", category: "shoes" },
    { name: "Linen Shirt",  price: 29.99, image: "images/men.jpg", category: "shoes" },
];

const womenProducts = [
    /* -----Shirt----- */
  { name: "Floral Dress",     price: 44.99, image: "images/women.jpg", category: "shirt" },
  { name: "Blouse",           price: 26.99, image: "images/women.jpg", category: "shirt" },
  { name: "Denim Jacket",     price: 59.99, image: "images/women.jpg", category: "shirt" },

    /* -----Pant----- */
  { name: "High-Waist Jeans", price: 39.99, image: "images/women.jpg", category: "pant" },
  { name: "Skirt",            price: 27.99, image: "images/women.jpg", category: "pant" },
  { name: "Cardigan",         price: 34.99, image: "images/women.jpg", category: "pant" },

  /* -----Shoes----- */
  { name: "Floral Dress",     price: 44.99, image: "images/women.jpg", category: "shoes" },
  { name: "Floral Dress",     price: 44.99, image: "images/women.jpg", category: "shoes" },
  { name: "Floral Dress",     price: 44.99, image: "images/women.jpg", category: "shoes" },
];

const kidProducts = [
    /* -----Shirt----- */
  { name: "Kids T-Shirt", price: 14.99, image: "images/kid.jpg", category: "shirt" },
  { name: "Kids Shorts",  price: 12.99, image: "images/kid.jpg", category: "shirt" },
  { name: "Kids Hoodie",  price: 22.99, image: "images/kid.jpg", category: "shirt" },

  /* -----Pant----- */
  { name: "Kids Jeans",   price: 19.99, image: "images/kid.jpg", category: "pant" },
  { name: "Kids Jacket",  price: 29.99, image: "images/kid.jpg", category: "pant" },
  { name: "Kids Pajamas", price: 16.99, image: "images/kid.jpg", category: "pant" },

  /* -----Shoes----- */
  { name: "Linen Shirt",  price: 29.99, image: "images/kid.jpg", category: "shoes" },
  { name: "Linen Shirt",  price: 29.99, image: "images/kid.jpg", category: "shoes" },
  { name: "Linen Shirt",  price: 29.99, image: "images/kid.jpg", category: "shoes" },
];

const menuProducts = [
  { disr: "New Arrival",   image: "images/newArrival.png" },
  { disr: "Student", image: "images/student.png" },
  { disr: "Nek Som Tean",   image: "images/shirt.jpg" },
  { disr: "Fashion",  image: "images/shirt.jpg" },
  { disr: "C.E.O",    image: "images/shirt.jpg" },
  { disr: "Winter",   image: "images/shirt.jpg" },
];

/* ---------- Render ---------- */
renderCategories('menu-products', menuProducts);
// Display all products when the app opens
renderProducts("men-products", menProducts);
renderProducts("women-products", womenProducts);
renderProducts("kid-products", kidProducts);

// Enable filtering
filterProducts("menFilter", "men-products", menProducts);
filterProducts("womenFilter", "women-products", womenProducts);
filterProducts("kidFilter", "kid-products", kidProducts);

/* ---------- Start the sliders ---------- */
// Category slider (keeps its buttons)
initSlider(
  document.getElementById('menu-products'),
  document.getElementById('prev'),
  document.getElementById('next')
);

// Men, women, kid: drag / swipe only, no buttons
initSlider(document.getElementById('men-products'));
initSlider(document.getElementById('women-products'));
initSlider(document.getElementById('kid-products'));

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    links.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

/* -----------dark mode-------------- */
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    themeBtn.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
});

/* ---------banner slider----------- */

const slides = document.querySelector(".banner-slides");
const images = document.querySelectorAll(".banner-slides img");

const prev = document.getElementById("prevBanner");
const next = document.getElementById("nextBanner");

let currentIndex = 0;

function showSlide() {
    slides.style.transform =
        `translateX(-${currentIndex * 100}%)`;
}

next.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showSlide();
});

prev.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showSlide();
});

// Automatic slider
setInterval(() => {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showSlide();
}, 4000);

/* ----------Favorite Icon----------- */
let favorites = [];

const favoriteToggle = document.getElementById("favoriteToggle");
const favoriteDropdown = document.getElementById("favoriteDropdown");
const favoriteList = document.getElementById("favoriteList");

// Favorites toggle
favoriteToggle.addEventListener("click", () => {
    favoriteDropdown.classList.toggle("show");

    // Close cart
    cartDropdown.classList.remove("show");
    cartToggle.classList.remove("active");

    favoriteToggle.classList.toggle(
        "active",
        favoriteDropdown.classList.contains("show")
    );
});

// Add or remove favorite
document.addEventListener("click", (e) => {
    const btn = e.target.closest(".favorite-btn");
    if (!btn) return;

    const card = btn.closest(".card");

    const product = {
        name: card.dataset.name,
        image: card.dataset.image,
        price: Number(card.dataset.price)
    };

    const index = favorites.findIndex(p => p.name === product.name);

    if (index === -1) {
        favorites.push(product);
        btn.classList.add("liked");
        btn.querySelector("i").className = "fa-solid fa-heart";
    } else {
        favorites.splice(index, 1);
        btn.classList.remove("liked");
        btn.querySelector("i").className = "fa-regular fa-heart";
    }

    renderFavorites();
});

// Display favorite products
function renderFavorites() {

    favoriteList.innerHTML = favorites.length
        ? favorites.map((p, index) => `
            <div class="favorite-item">
                <img src="${p.image}" alt="${p.name}">
                <div>
                    <strong>${p.name}</strong>
                    <p>$${p.price.toFixed(2)}</p>
                </div>
                <button class="remove-fav" data-index="${index}">
                    Remove
                </button>
            </div>
        `).join("")
        : "<p>No favorite products yet.</p>";
}

  favoriteList.addEventListener("click", (e) => {
    const btn = e.target.closest(".remove-fav");
    if (!btn) return;

    const index = Number(btn.dataset.index);
    const removedProduct = favorites[index];

    favorites.splice(index, 1);

    // Reset the heart on the product card
    document.querySelectorAll(".card").forEach(card => {
        if (
            card.dataset.name === removedProduct.name &&
            card.dataset.image === removedProduct.image
        ) {
            const heart = card.querySelector(".favorite-btn i");
            heart.className = "fa-regular fa-heart";
            card.querySelector(".favorite-btn").classList.remove("liked");
        }
    });

    renderFavorites();
});

/* -------------Add to Cart--------------*/

let cart = [];

const cartToggle = document.getElementById("cartToggle");
const cartDropdown = document.getElementById("cartDropdown");
const cartList = document.getElementById("cartList");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

// Open cart
cartToggle.addEventListener("click", () => {
    cartDropdown.classList.toggle("show");

    // Close favorites
    favoriteDropdown.classList.remove("show");
    favoriteToggle.classList.remove("active");

    cartToggle.classList.toggle(
        "active",
        cartDropdown.classList.contains("show")
    );
});

// Add product to cart
document.addEventListener("click", (e) => {
    const btn = e.target.closest(".card button:not(.favorite-btn)");

    if (!btn || btn.textContent.trim() !== "Add to cart") return;

    const card = btn.closest(".card");

    const name = card.dataset.name;
    const image = card.dataset.image;
    const price = Number(card.dataset.price);

    const existing = cart.find(p => p.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name,
            image,
            price,
            quantity: 1
        });
    }

    renderCart();
});

// Display cart
function renderCart() {
    const totalItems = cart.reduce(
        (sum, p) => sum + p.quantity, 0
    );

    cartCount.textContent = totalItems;
    cartCount.hidden = totalItems === 0;

    cartList.innerHTML = cart.length
        ? cart.map((p, index) => `
            <div class="cart-item">
                <img src="${p.image}" alt="${p.name}">

                <div class="cart-info">
                    <strong>${p.name}</strong>
                    <p>$${p.price.toFixed(2)}</p>

                    <div class="quantity-control">
                        <button class="quantity-btn"
                            data-action="minus"
                            data-index="${index}">−</button>

                        <span>${p.quantity}</span>

                        <button class="quantity-btn"
                            data-action="plus"
                            data-index="${index}">+</button>
                    </div>
                </div>

                <strong class="item-total">
                    $${(p.price * p.quantity).toFixed(2)}
                </strong>
            </div>
        `).join("")
        : "<p>Your cart is empty.</p>";

    const total = cart.reduce(
        (sum, p) => sum + p.price * p.quantity, 0
    );

    cartTotal.textContent = total.toFixed(2);
}

// Remove product
cartList.addEventListener("click", (e) => {
    const btn = e.target.closest(".quantity-btn");
    if (!btn) return;

    const index = Number(btn.dataset.index);
    const action = btn.dataset.action;

    if (action === "plus") {
        cart[index].quantity++;
    }

    if (action === "minus") {
        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
    }

    renderCart();
});

/* -------------Proflie--------------- */
const profileToggle = document.getElementById("profileToggle");
const profilePanel = document.getElementById("profilePanel");
const profileOverlay = document.getElementById("profileOverlay");
const closeProfile = document.getElementById("closeProfile");

function openProfile() {
    profilePanel.classList.add("show");
    profileOverlay.classList.add("show");
}

function hideProfile() {
    profilePanel.classList.remove("show");
    profileOverlay.classList.remove("show");
}

profileToggle.addEventListener("click", openProfile);
closeProfile.addEventListener("click", hideProfile);
profileOverlay.addEventListener("click", hideProfile);