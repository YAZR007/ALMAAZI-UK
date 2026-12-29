const MEDIA_BASE = "https://media.base44.com/images/public/6ac65dc15369b691db036cd0";

const CATEGORIES = [
  {
    id: "rings",
    label: "Rings",
    blurb: "Solitaires, bands & halos — cut to catch the light.",
    banner: `${MEDIA_BASE}/1b3a31134_generated_71a9bc8c.png`,
    bg: "bg-[#F7F6F4]"
  },
  {
    id: "bracelets",
    label: "Bracelets",
    blurb: "Tennis, chain & filigree — gold that moves with you.",
    banner: `${MEDIA_BASE}/100c79495_generated_a3afb88c.png`,
    bg: "bg-[#F4F3F1]"
  },
  {
    id: "earrings",
    label: "Earrings",
    blurb: "Drops, studs & hoops — quiet brilliance, every day.",
    banner: `${MEDIA_BASE}/865a3db2d_generated_3bd3915e.png`,
    bg: "bg-[#F7F6F4]"
  },
  {
    id: "necklaces",
    label: "Necklaces",
    blurb: "Pendants & layers — the finishing touch.",
    banner: `${MEDIA_BASE}/17d7e788b_generated_528d380f.png`,
    bg: "bg-[#F4F3F1]"
  }
];

const PRODUCTS = [
  // Rings
  {
    id: "r1",
    category: "rings",
    name: "Thuraya",
    material: "18k Gold / 925 Silver • 0.8ct VVS1 Moissanite",
    price: "£65",
    numericPrice: 65,
    image: "assets/images/thurayagold.jpg",
    images: [
      "assets/images/thurayagold.jpg",
      "assets/images/Delicate%20Diamond%20Ring%20Beauty%20Portrait.png"
    ],
    description: "Crafted in 18k gold plating, 925 silver and VVS1 moissanite this delicate band features a shimmering array of D-color, VVS1 moissanite stones arranged like a constellation. Lightweight yet radiant, it’s designed to bring effortless everyday luxury to your collection—whether worn solo or stacked."
  },
  {
    id: "r2",
    category: "rings",
    name: "Zumurrud",
    material: "18k Gold / 925 Silver • 2ct VVS1 Moissanite",
    price: "£150",
    numericPrice: 150,
    image: "assets/images/zumurudring.jpg",
    images: [
      "assets/images/zumurudring.jpg",
      "assets/images/trilogymodel.jpg"
    ],
    description: "An Emerald-Cut Moissanite Accent Ring featuring a striking 2-carat emerald-cut center stone framed by tapered baguette and round brilliant accents. Crafted in rich 18k gold-plated 925 sterling silver, this design delivers timeless geometric symmetry and high-wattage brilliance."
  },
  {
    id: "r3",
    category: "rings",
    name: "Toi-Et-Moi",
    material: "18k Gold / 925 Silver • 1.5ctw VVS1 Moissanite",
    price: "£120",
    numericPrice: 120,
    image: "assets/images/toietmoigold.jpg",
    images: [
      "assets/images/toietmoigold.jpg",
      "assets/images/toietmoimodel.jpg"
    ],
    description: "Classic romance meets modern design. Featuring two high-brilliance pear-cut gems angled together in a timeless 'You and Me' setting, this ring symbolizes two souls united as one. Sleek, graceful, and dazzling, it offers a dramatic sparkle that instantly draws the eye."
  },
  {
    id: "r4",
    category: "rings",
    name: "Sanaa",
    material: "18k Gold / 925 Silver • 3x5mm VVS1 Moissanites",
    price: "£135",
    numericPrice: 135,
    image: "assets/images/sanaa.jpg",
    images: [
      "assets/images/sanaa.jpg",
      "assets/images/sanaa.jpg"
    ],
    description: "Sleek, modern, and brilliantly bold. This full eternity band features 3x5mm emerald-cut moissanite gems set horizontally in a smooth, protective 18k gold-plated frame. Its clean geometric lines deliver continuous sparkle with a comfortable, snag-free fit—perfect as a standalone statement or stacked."
  },
  {
    id: "r5",
    category: "rings",
    name: "Ayn",
    material: "18k Gold / 925 Silver • 1ct VVS1 Moissanites",
    price: "£85",
    numericPrice: 85,
    image: "assets/images/aynring.jpg",
    images: [
      "assets/images/aynring.jpg",
      "assets/images/Elegant%20Baguette%20Ring%20Portrait.png"
    ],
    description: "A captivating blend of modern geometry and timeless brilliance. Centered around a sleek 1.0ct emerald-cut moissanite, this ring is flanked by two custom-cut side stones, all encased in a seamless full-bezel setting."
  },
  {
    id: "r6",
    category: "rings",
    name: "Noor",
    material: "925 Silver • 1ct VVS1 Moissanite",
    price: "£90",
    numericPrice: 90,
    image: "assets/images/noorsilver.jpg",
    images: [
      "assets/images/noorsilver.jpg",
      "assets/images/noorsilvermodel.jpg"
    ],
    description: "An exquisite and delicate band featuring a brilliant, six-prong set center diamond accented by a graceful, winding vine-like pattern adorned with shimmering side stones."
  },

  // Bracelets
  {
    id: "b1",
    category: "bracelets",
    name: "Najma",
    material: "18k Gold / 925 Silver • 3mm VVS1 Moissanites",
    price: "£245",
    numericPrice: 245,
    image: "assets/images/Nijma.jpg",
    images: [
      "assets/images/Nijma.jpg",
      "assets/images/nijmamodel.jpg"
    ],
    description: "Handcrafted from solid 925 Sterling Silver, this piece features a continuous row of sparkling 3mm Moissanites highlighted by unique gold-plated 'X' cross motifs. The dynamic two-tone design brings extra warmth and shine, while a secure box clasp keeps it comfortably in place."
  },

  // Earrings
  {
    id: "e1",
    category: "earrings",
    name: "Stella Drop Earrings",
    material: "18k Gold • Star Drops",
    price: "$1,560",
    numericPrice: 1560,
    image: `${MEDIA_BASE}/6248d1d82_generated_b2dd475a.png`,
    images: [
      `${MEDIA_BASE}/6248d1d82_generated_b2dd475a.png`,
      `${MEDIA_BASE}/6248d1d82_generated_b2dd475a.png`
    ],
    description: "Delicate star-shaped drops in 18k gold that sway gently with movement. Light enough for every day, special enough for every night."
  },
  {
    id: "e2",
    category: "earrings",
    name: "Pearl Whisper Studs",
    material: "18k Gold • Akoya Pearl",
    price: "$980",
    numericPrice: 980,
    image: `${MEDIA_BASE}/98fdfbf2e_generated_ee0b306c.png`,
    images: [
      `${MEDIA_BASE}/98fdfbf2e_generated_ee0b306c.png`,
      `${MEDIA_BASE}/98fdfbf2e_generated_ee0b306c.png`
    ],
    description: "A pair of Akoya pearls set on 18k gold posts. The quietest kind of elegance."
  },
  {
    id: "e3",
    category: "earrings",
    name: "Cascade Hoop Earrings",
    material: "18k Gold • Cascading",
    price: "$1,290",
    numericPrice: 1290,
    image: `${MEDIA_BASE}/b5a096495_generated_7cd1d238.png`,
    images: [
      `${MEDIA_BASE}/b5a096495_generated_7cd1d238.png`,
      `${MEDIA_BASE}/b5a096495_generated_7cd1d238.png`
    ],
    description: "A cascading line of gold hoops that frame the face with soft movement. Hand-finished and effortlessly modern."
  },

  // Necklaces
  {
    id: "n1",
    category: "necklaces",
    name: "Solitaire Pendant Necklace",
    material: "18k Gold • 0.3ct Diamond",
    price: "$1,640",
    numericPrice: 1640,
    image: `${MEDIA_BASE}/d2d5e4e81_generated_f89b9be9.png`,
    images: [
      `${MEDIA_BASE}/d2d5e4e81_generated_f89b9be9.png`,
      `${MEDIA_BASE}/d2d5e4e81_generated_f89b9be9.png`
    ],
    description: "A single diamond suspended on a fine 18k gold chain. The pendant that needs nothing else."
  },
  {
    id: "n2",
    category: "necklaces",
    name: "Layered Gold Chain",
    material: "18k Gold • Triple Layer",
    price: "$1,120",
    numericPrice: 1120,
    image: `${MEDIA_BASE}/46015d035_generated_162e32ea.jpg`,
    images: [
      `${MEDIA_BASE}/46015d035_generated_162e32ea.jpg`,
      `${MEDIA_BASE}/46015d035_generated_162e32ea.jpg`
    ],
    description: "Three fine gold chains layered as one — texture and movement without the weight."
  },
  {
    id: "n3",
    category: "necklaces",
    name: "Amour Heart Pendant",
    material: "18k Gold • Heart Pendant",
    price: "$1,360",
    numericPrice: 1360,
    image: `${MEDIA_BASE}/2438cf786_generated_670b0ef5.jpg`,
    images: [
      `${MEDIA_BASE}/2438cf786_generated_670b0ef5.jpg`,
      `${MEDIA_BASE}/2438cf786_generated_670b0ef5.jpg`
    ],
    description: "A small gold heart on a delicate chain. A keepsake, made to be given and worn close."
  }
];

// Helpers
const getCurrency = (priceStr = "") => (priceStr.trim().startsWith("£") ? "£" : "$");

// Cart State
let cart = JSON.parse(localStorage.getItem("almaazi_cart") || "[]");

function saveCart() {
  localStorage.setItem("almaazi_cart", JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
}

function updateCartBadge() {
  const count = cart.reduce((total, item) => total + item.qty, 0);
  const badge = document.getElementById("cart-count-badge");
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? "grid" : "none";
  }
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  openCartDrawer();
}

function updateCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  saveCart();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
}

function openCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (!drawer) return;
  drawer.classList.remove("pointer-events-none");
  drawer.querySelector(".drawer-backdrop")?.classList.remove("opacity-0");
  drawer.querySelector(".drawer-panel")?.classList.remove("translate-x-full");
}

function closeCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (!drawer) return;
  drawer.querySelector(".drawer-backdrop")?.classList.add("opacity-0");
  drawer.querySelector(".drawer-panel")?.classList.add("translate-x-full");
  setTimeout(() => drawer.classList.add("pointer-events-none"), 350);
}

function renderCartDrawer() {
  const list = document.getElementById("cart-items-container");
  const subtotalEl = document.getElementById("cart-subtotal");
  const checkoutBtn = document.getElementById("cart-checkout-btn");
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="py-20 text-center text-obsidian/50">
        <svg class="h-8 w-8 mx-auto mb-4 text-obsidian/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <p class="font-heading text-xl text-obsidian mb-2">Your bag is empty.</p>
        <p class="text-xs text-obsidian/40 tracking-wide">Explore our handcrafted creations.</p>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = "£0";
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  let total = 0;
  list.innerHTML = cart.map(item => {
    const itemTotal = item.numericPrice * item.qty;
    const symbol = getCurrency(item.price);
    total += itemTotal;
    return `
      <div class="border-b border-obsidian/10 py-5 flex gap-4 items-center">
        <div class="overflow-hidden bg-[#F7F6F4] w-20 h-20 shrink-0">
          <img src="${item.image}" alt="${item.name}" class="h-full w-full object-contain p-2">
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="font-heading text-base text-obsidian truncate">${item.name}</h4>
          <p class="text-[11px] uppercase tracking-[0.12em] text-obsidian/45 mt-0.5 truncate">${item.material || ""}</p>
          <div class="flex items-center justify-between mt-3">
            <span class="font-body text-xs text-obsidian/90">${symbol}${itemTotal.toLocaleString()}</span>
            <div class="flex items-center gap-3 border border-obsidian/15 px-2.5 py-0.5">
              <button onclick="updateCartQty('${item.id}', -1)" class="text-xs text-obsidian/60 hover:text-obsidian">−</button>
              <span class="text-xs font-mono text-obsidian">${item.qty}</span>
              <button onclick="updateCartQty('${item.id}', 1)" class="text-xs text-obsidian/60 hover:text-obsidian">+</button>
            </div>
          </div>
        </div>
        <button onclick="removeFromCart('${item.id}')" class="text-obsidian/30 hover:text-obsidian p-1 transition-colors" aria-label="Remove item">
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
    `;
  }).join("");

  if (subtotalEl) subtotalEl.textContent = `£${total.toLocaleString()}`;
  if (checkoutBtn) checkoutBtn.disabled = false;
}

// Navigation
function openProductDetail(productId) {
  window.location.href = `product.html?id=${productId}`;
}

function closeProductDetail() {
  // no-op (kept for compatibility)
}

// Render Collection Sections (Tiffany / Cartier Editorial Split Banner + Gallery Grid)
function renderCollections() {
  const container = document.getElementById("collections-container");
  if (!container) return;

  container.innerHTML = CATEGORIES.map((cat, idx) => {
    const items = PRODUCTS.filter(p => p.category === cat.id);
    const featured = items[0]; // Single hero piece for the banner
    const featuredImg = featured ? (featured.images?.[0] || featured.image) : cat.banner;
    const indexNum = String(idx + 1).padStart(2, "0");

    const gridHTML = items.map(p => {
      const primaryImg = p.images?.[0] || p.image;
      const secondaryImg = p.images?.[1] || primaryImg;
      return `
        <a href="product.html?id=${p.id}" class="group flex flex-col text-center cursor-pointer">
          <div class="relative w-full aspect-square bg-[#FAF9F7] overflow-hidden mb-5">
            <img src="${primaryImg}" alt="${p.name}"
                 class="absolute inset-0 h-full w-full object-contain object-center p-6 sm:p-8 transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-105"
                 draggable="false"/>
            <img src="${secondaryImg}" alt="${p.name} - Model View"
                 class="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
                 draggable="false"/>
          </div>
          <div class="flex flex-col items-center gap-1.5 px-2 pb-4">
            <h3 class="font-heading text-xl sm:text-2xl text-obsidian font-normal tracking-wide">${p.name}</h3>
            <p class="text-[12px] sm:text-[13px] text-obsidian/55 font-light tracking-wide max-w-xs leading-snug">${p.material}</p>
            <div class="mt-1 text-[14px] sm:text-[15px] text-obsidian font-body tracking-wide">${p.price}</div>
          </div>
        </a>
      `;
    }).join("");

    return `
      <section id="${cat.id}" class="scroll-mt-24 px-4 sm:px-8 lg:px-14 py-14 sm:py-24">

        <!-- Clean Editorial Category Banner (Cartier / Tiffany style) -->
        <a href="collection.html?category=${cat.id}"
           class="group grid grid-cols-1 md:grid-cols-2 ${cat.bg} overflow-hidden mb-14 sm:mb-20 transition-colors duration-500">

          <!-- Left: Editorial Typography -->
          <div class="flex flex-col justify-center items-start px-8 py-14 sm:px-14 lg:px-20 order-2 md:order-1">
            <span class="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-obsidian/40 font-mono mb-4">
              ${indexNum} — Collection
            </span>
            <h2 class="font-heading text-4xl sm:text-5xl lg:text-6xl text-obsidian font-normal tracking-tight mb-4">
              ${cat.label}
            </h2>
            <p class="text-sm sm:text-[15px] text-obsidian/60 font-light leading-relaxed max-w-sm mb-8">
              ${cat.blurb}
            </p>
            <span class="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-obsidian border-b border-obsidian/40 pb-1.5 group-hover:border-obsidian transition-colors">
              Explore ${cat.label}
              <span class="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </div>

          <!-- Right: Single Featured Product on Clean Canvas -->
          <div class="relative aspect-[4/3] md:aspect-auto md:min-h-[400px] lg:min-h-[460px] flex items-center justify-center p-10 sm:p-14 order-1 md:order-2 overflow-hidden">
            <img src="${featuredImg}" alt="${cat.label} collection"
                 class="h-full w-full max-h-[340px] object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                 draggable="false"/>
          </div>

        </a>

        <!-- Minimal 3-Column Product Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12 lg:gap-x-12 lg:gap-y-16">
          ${gridHTML}
        </div>

      </section>
    `;
  }).join("");
}

// Mobile Menu Drawer
function toggleMobileMenu(open) {
  const menu = document.getElementById("mobile-menu-drawer");
  if (!menu) return;
  const backdrop = menu.querySelector(".mobile-drawer-backdrop");
  const panel = menu.querySelector(".mobile-drawer-panel");
  if (open) {
    menu.classList.remove("pointer-events-none");
    backdrop?.classList.remove("opacity-0");
    panel?.classList.remove("translate-x-full");
  } else {
    backdrop?.classList.add("opacity-0");
    panel?.classList.add("translate-x-full");
    setTimeout(() => menu.classList.add("pointer-events-none"), 300);
  }
}

// Preloader Control
let preloaderTimer = null;

function dismissPreloader() {
  const preloader = document.getElementById("diamond-preloader");
  if (!preloader) return;
  if (preloaderTimer) {
    clearTimeout(preloaderTimer);
    preloaderTimer = null;
  }
  preloader.classList.add("fade-out");
  setTimeout(() => {
    preloader.style.display = "none";
  }, 600);
}

function replayPreloader() {
  const preloader = document.getElementById("diamond-preloader");
  if (!preloader) return;
  if (preloaderTimer) clearTimeout(preloaderTimer);
  preloader.style.display = "flex";
  preloader.classList.remove("fade-out");

  const svg = preloader.querySelector(".almaazi-write-svg");
  if (svg) {
    const clone = svg.cloneNode(true);
    svg.parentNode.replaceChild(clone, svg);
  }

  preloaderTimer = setTimeout(dismissPreloader, 3300);
}

// Hero Parallax Scroll Controller
function initHeroParallax() {
  const header = document.querySelector("header");
  if (!header) return;
  const diamonds = header.querySelectorAll(".floating-diamond");
  if (!diamonds.length) return;

  let ticking = false;

  function onScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const headerTop = header.offsetTop;
    const headerHeight = header.offsetHeight || 600;
    const progress = Math.max(0, Math.min(1, (scrollY - headerTop) / headerHeight));

    diamonds.forEach(el => {
      const drift = parseFloat(el.getAttribute("data-drift")) || 150;
      const rotate = parseFloat(el.getAttribute("data-rotate")) || 0;
      const y = -drift * progress;
      const opacity = Math.max(0, 0.5 * (1 - progress / 0.75));
      el.style.transform = `translate3d(0, ${y}px, 0) rotate(${rotate}deg)`;
      el.style.opacity = opacity.toFixed(3);
    });

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
}

// Initial Run
document.addEventListener("DOMContentLoaded", () => {
  renderCollections();
  updateCartBadge();
  renderCartDrawer();
  initHeroParallax();

  preloaderTimer = setTimeout(dismissPreloader, 3200);
});
