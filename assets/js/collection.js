/**
 * ALMAAZI — Dedicated Collection Page Logic
 * Editorial High-Jewelry Layout (Tiffany / Cartier inspired)
 * Reads ?category=<category_id> (rings, bracelets, earrings, necklaces)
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
  document.title = `ALMAAZI — ${category.label}`;

  // Highlight active top-nav link if present
  document.querySelectorAll(".cat-nav-link").forEach(link => {
    const isActive = link.getAttribute("data-cat") === category.id;
    link.classList.toggle("text-obsidian", isActive);
    link.classList.toggle("font-medium", isActive);
    const underline = link.querySelector("span");
    if (underline) {
      underline.classList.toggle("scale-x-100", isActive);
      underline.classList.toggle("scale-x-0", !isActive);
    }
  });

  const root = document.getElementById("collection-root");
  if (!root) return;

  root.innerHTML = `
    <!-- Minimalist Breadcrumb -->
    <div class="pt-4 pb-8 sm:pt-6 sm:pb-12">
      <nav class="flex items-center justify-center sm:justify-start gap-2.5 text-[10px] uppercase tracking-[0.22em] text-obsidian/45">
        <a href="index.html" class="hover:text-obsidian transition-colors">Home</a>
        <span class="text-obsidian/25">/</span>
        <span class="text-obsidian">${category.label}</span>
      </nav>
    </div>

    <!-- Editorial Collection Header (No Boxy AI Banner) -->
    <header class="max-w-2xl mx-auto text-center px-4 pb-12 sm:pb-16">
      <h1 class="font-heading text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-obsidian leading-[1.1]">
        ${category.label}
      </h1>
      <p class="mt-4 sm:mt-5 text-[13px] sm:text-[14px] text-obsidian/65 leading-[1.75] font-light max-w-lg mx-auto">
        ${category.blurb}
      </p>
    </header>

    <!-- Underlined Category Switcher (Replaces Techy Pills) -->
    <nav class="flex items-center justify-center gap-6 sm:gap-10 border-b border-obsidian/10 mb-8 sm:mb-10 overflow-x-auto no-scrollbar">
      ${CATEGORIES.map(c => {
        const isActive = c.id === category.id;
        return `
          <a 
            href="collection.html?category=${c.id}" 
            class="relative pb-3.5 text-[11px] uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${
              isActive 
                ? "text-obsidian font-medium" 
                : "text-obsidian/45 hover:text-obsidian"
            }"
          >
            ${c.label}
            ${isActive ? `<span class="absolute bottom-0 left-0 right-0 h-[1px] bg-obsidian"></span>` : ""}
          </a>
        `;
      }).join("")}
    </nav>

    <!-- Quiet Toolbar: Item Count & Borderless Sort -->
    <div class="flex items-center justify-between mb-10 sm:mb-14 text-[11px] uppercase tracking-[0.18em] text-obsidian/55">
      <span>
        ${items.length} ${items.length === 1 ? "Creation" : "Creations"}
      </span>

      <div class="flex items-center gap-2">
        <label for="collection-sort" class="hidden sm:inline text-obsidian/40">Sort By</label>
        <select 
          id="collection-sort"
          onchange="setSort(this.value)" 
          class="bg-transparent text-obsidian text-[11px] uppercase tracking-[0.16em] py-1 pr-2 border-b border-obsidian/20 focus:border-obsidian outline-none cursor-pointer transition-colors"
        >
          <option value="featured" ${currentSort === 'featured' ? 'selected' : ''}>Featured</option>
          <option value="price-low" ${currentSort === 'price-low' ? 'selected' : ''}>Price, Low to High</option>
          <option value="price-high" ${currentSort === 'price-high' ? 'selected' : ''}>Price, High to Low</option>
        </select>
      </div>
    </div>

    <!-- Luxury 3-Column Gallery Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14 sm:gap-x-8 sm:gap-y-20 lg:gap-x-10 lg:gap-y-24 pb-20">
      ${items.map(p => {
        const primaryImg = p.images && p.images[0] ? p.images[0] : p.image;
        const secondaryImg = p.images && p.images[1] ? p.images[1] : primaryImg;

        return `
          <a href="product.html?id=${p.id}" class="group flex flex-col cursor-pointer">
            
            <!-- Sharp Studio Frame with Subtle Hover Crossfade -->
            <div class="relative aspect-[4/5] w-full overflow-hidden bg-[#F7F6F3] mb-5">
              <!-- Primary Image: Studio piece -->
              <img 
                src="${primaryImg}" 
                alt="${p.name}" 
                class="absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-[1.02]"
                draggable="false"
              />
              <!-- Secondary Image: On-model view -->
              <img 
                src="${secondaryImg}" 
                alt="${p.name} worn view" 
                class="absolute inset-0 h-full w-full object-cover object-center opacity-0 scale-[1.02] transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
                draggable="false"
              />
            </div>

            <!-- Centered Tiffany-Style Typography -->
            <div class="flex flex-col items-center text-center gap-1.5 px-2">
              <h2 class="font-heading text-[19px] sm:text-[21px] text-obsidian font-normal tracking-[0.01em] group-hover:opacity-70 transition-opacity">
                ${p.name}
              </h2>
              <p class="text-[12px] text-obsidian/55 font-light tracking-[0.03em] line-clamp-1">
                ${p.material}
              </p>
              <span class="mt-1.5 text-[13px] text-obsidian font-light tracking-[0.04em]">
                ${p.price}
              </span>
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
