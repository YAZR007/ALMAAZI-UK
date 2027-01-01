/**
 * ALMAAZI — Dedicated Collection Page Logic
 * Reads ?category=<category_id> (rings, bracelets, earrings, necklaces)
 * Renders ONLY the pieces belonging to that category with Tiffany-style 3-column layout, clean background, and hover crossfade.
 */

let currentSort = "featured";

function setSort(val) {
  currentSort = val;
  const params = new URLSearchParams(window.location.search);
  const catId = params.get("category") || "rings";
  renderCategoryPage(catId);
}

function renderCategoryPage(catId) {
  const category = CATEGORIES.find(c => c.id === catId) || CATEGORIES[0];
  let items = PRODUCTS.filter(p => p.category === category.id);

  if (currentSort === "price-low") {
    items = [...items].sort((a, b) => a.numericPrice - b.numericPrice);
  } else if (currentSort === "price-high") {
    items = [...items].sort((a, b) => b.numericPrice - a.numericPrice);
  }

  // Update Page Title
  document.title = `ALMAAZI — ${category.label} Collection`;

  // Highlight active nav link
  document.querySelectorAll(".cat-nav-link").forEach(link => {
    if (link.getAttribute("data-cat") === category.id) {
      link.classList.add("text-obsidian", "font-medium");
      link.querySelector("span")?.classList.remove("scale-x-0");
      link.querySelector("span")?.classList.add("scale-x-100");
    } else {
      link.classList.remove("text-obsidian", "font-medium");
      link.querySelector("span")?.classList.remove("scale-x-100");
      link.querySelector("span")?.classList.add("scale-x-0");
    }
  });

  const root = document.getElementById("collection-root");
  if (!root) return;

  root.innerHTML = `
    <!-- Breadcrumb -->
    <div class="flex items-center mb-6 sm:mb-8">
      <nav class="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-obsidian/45">
        <a href="index.html" class="hover:text-obsidian transition-colors">Maison</a>
        <span class="opacity-30">/</span>
        <span class="text-obsidian font-medium">${category.label}</span>
      </nav>
    </div>

    <!-- Category Hero Banner — Minimal Full-Bleed -->
    <div class="relative overflow-hidden -mx-3 sm:-mx-6 lg:-mx-10 mb-12 sm:mb-16">
      <div class="relative w-full" style="height:clamp(280px,36vw,460px);">
        <img src="${encodeURI(category.banner)}" alt="${category.label}" class="absolute inset-0 h-full w-full object-cover object-center" />
        <div class="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-obsidian/10 to-transparent"></div>
        <div class="absolute inset-0 flex items-end">
          <div class="px-6 sm:px-10 lg:px-14 pb-8 sm:pb-12">
            <h1 class="font-heading text-4xl sm:text-5xl lg:text-6xl text-alabaster leading-[1.05] tracking-wide mb-2">
              ${category.label}
            </h1>
            <p class="text-[13px] sm:text-[14px] text-alabaster/70 font-light tracking-wide max-w-sm">
              ${category.blurb}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Collection Toolbar: Count & Sort -->
    <div class="flex items-center justify-between pb-6 mb-10 border-b border-obsidian/10">
      <span class="text-[11px] uppercase tracking-[0.2em] text-obsidian/50 font-mono">
        ${items.length} Products
      </span>

      <div class="flex items-center gap-2">
        <span class="text-[11px] uppercase tracking-[0.18em] text-obsidian/45 hidden sm:inline">Sort by:</span>
        <select 
          onchange="setSort(this.value)" 
          class="glass squircle-sm px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-obsidian bg-transparent border border-obsidian/10 outline-none cursor-pointer"
        >
          <option value="featured" ${currentSort === 'featured' ? 'selected' : ''}>Featured</option>
          <option value="price-low" ${currentSort === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
          <option value="price-high" ${currentSort === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
        </select>
      </div>
    </div>

    <!-- Tiffany-Style 3-Column Product Grid with Invisible Background & Hover Crossfade -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
      ${items.map(p => {
        const primaryImg = p.images && p.images[0] ? p.images[0] : p.image;
        const secondaryImg = p.images && p.images[1] ? p.images[1] : primaryImg;

        return `
          <a href="product.html?id=${p.id}" class="group flex flex-col text-center cursor-pointer">
            
            <!-- Image Container with Invisible White Background & Hover Crossfade -->
            <div class="relative aspect-square overflow-hidden bg-transparent mb-5">
              <!-- Primary Image: Actual jewelry piece -->
              <img 
                src="${primaryImg}" 
                alt="${p.name}" 
                class="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ease-out group-hover:opacity-0${p.id === 'b1' ? ' mix-blend-multiply' : ''}"
                draggable="false"
              />
              <!-- Secondary Image: Model wearing the piece (Fades in on hover) -->
              <img 
                src="${secondaryImg}" 
                alt="${p.name} - Model View" 
                class="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                draggable="false"
              />
            </div>

            <!-- Centered Product Information (Tiffany Style) -->
            <div class="flex flex-col items-center gap-1.5 px-2">
              <h3 class="font-heading text-xl sm:text-2xl text-obsidian font-normal tracking-wide">
                ${p.name}
              </h3>
              <p class="text-[12px] text-obsidian/60 font-light tracking-wide max-w-xs">
                ${p.material}
              </p>
              <div class="mt-2 text-[14px] sm:text-[15px] text-obsidian font-body font-medium">
                ${p.price}
              </div>
            </div>

          </a>
        `;
      }).join("")}
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const catId = params.get("category") || "rings";
  renderCategoryPage(catId);
  updateCartBadge();
  renderCartDrawer();
});
