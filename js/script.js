/**
 * LUMINA — Premium Interactive Image Gallery
 * Modular Vanilla JavaScript (ES6+)
 */

"use strict";

/* ==========================================================================
   1. Curated Photography Dataset (24 High-Resolution Works)
   ========================================================================== */

const FALLBACK_IMAGE = "assets/images/fallback.svg";
const FAVORITES_STORAGE_KEY = "lumina_favorites_v1";

const GALLERY_IMAGES = [
  // Nature (5)
  {
    id: 1,
    title: "Alpine Mist at Dawn",
    category: "Nature",
    location: "Dolomites, Italy",
    keywords: ["mountains", "fog", "mist", "sunrise", "peaks", "valley", "landscape"],
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=88",
    alt: "Morning mist drifting across layered mountain ridges in the Dolomites"
  },
  {
    id: 2,
    title: "Emerald Cascade",
    category: "Nature",
    location: "Skógafoss, Iceland",
    keywords: ["waterfall", "water", "moss", "cliff", "iceland", "river"],
    src: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1600&q=88",
    alt: "Tall waterfall plunging down moss-covered volcanic cliffs"
  },
  {
    id: 3,
    title: "Silent Pine Canopy",
    category: "Nature",
    location: "Pacific Northwest, USA",
    keywords: ["forest", "trees", "woods", "fog", "pine", "green"],
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=88",
    alt: "Sunbeams filtering through a dense misty pine forest"
  },
  {
    id: 4,
    title: "Obsidian Shorelines",
    category: "Nature",
    location: "Reynisfjara, Iceland",
    keywords: ["ocean", "waves", "sea", "black sand", "coast", "moody"],
    src: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1600&q=88",
    alt: "Dramatic ocean waves breaking against a dark volcanic shoreline"
  },
  {
    id: 5,
    title: "Golden Meadow Horizon",
    category: "Nature",
    location: "Tuscany, Italy",
    keywords: ["sunset", "hills", "golden hour", "field", "warm", "sky"],
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=88",
    alt: "Warm golden light illuminating rolling hills at dusk"
  },

  // Architecture (5)
  {
    id: 6,
    title: "Glass & Steel Ascent",
    category: "Architecture",
    location: "Chicago, USA",
    keywords: ["skyscraper", "building", "glass", "modern", "geometry", "urban"],
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=88",
    alt: "Upward perspective of a sleek glass and steel skyscraper facade"
  },
  {
    id: 7,
    title: "Spiral Symmetry",
    category: "Architecture",
    location: "Vatican City",
    keywords: ["staircase", "spiral", "minimal", "interior", "curves", "design"],
    src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=88",
    alt: "Minimalist architectural interior with clean geometric lines and soft light"
  },
  {
    id: 8,
    title: "Monolith in Concrete",
    category: "Architecture",
    location: "Berlin, Germany",
    keywords: ["brutalist", "concrete", "shadow", "minimalist", "structure"],
    src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=88",
    alt: "Contemporary concrete museum structure with dramatic angular shadows"
  },
  {
    id: 9,
    title: "Vaulted Light",
    category: "Architecture",
    location: "London, UK",
    keywords: ["hall", "museum", "arches", "symmetry", "light", "interior"],
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=88",
    alt: "Architectural blueprint and structural perspective in warm studio light"
  },
  {
    id: 10,
    title: "Bridge at Blue Hour",
    category: "Architecture",
    location: "San Francisco, USA",
    keywords: ["bridge", "suspension", "evening", "steel", "lights", "water"],
    src: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=1600&q=88",
    alt: "Iconic suspension bridge emerging from coastal fog at twilight"
  },

  // Travel (5)
  {
    id: 11,
    title: "Twilight Over Paris",
    category: "Travel",
    location: "Paris, France",
    keywords: ["eiffel", "city", "europe", "evening", "street", "romance"],
    src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=88",
    alt: "Parisian rooftops and the Eiffel Tower glowing at sunset"
  },
  {
    id: 12,
    title: "Lanterns of Kyoto",
    category: "Travel",
    location: "Kyoto, Japan",
    keywords: ["japan", "alley", "night", "lanterns", "culture", "asia"],
    src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=88",
    alt: "Traditional wooden street and pagoda silhouette in Kyoto at dusk"
  },
  {
    id: 13,
    title: "Sahara Dunes",
    category: "Travel",
    location: "Merzouga, Morocco",
    keywords: ["desert", "sand", "dunes", "shadows", "expedition", "africa"],
    src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1600&q=88",
    alt: "Sweeping golden sand dunes sculpted by desert winds"
  },
  {
    id: 14,
    title: "Venetian Dawn",
    category: "Travel",
    location: "Venice, Italy",
    keywords: ["canal", "gondola", "water", "boats", "morning", "italy"],
    src: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1600&q=88",
    alt: "Quiet Venetian canal bathed in soft morning light"
  },
  {
    id: 15,
    title: "Santorini Cliffside",
    category: "Travel",
    location: "Oia, Greece",
    keywords: ["island", "sea", "mediterranean", "white", "sunset", "greece"],
    src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=88",
    alt: "Whitewashed cliffside village overlooking the deep blue Aegean Sea"
  },

  // Animals (5)
  {
    id: 16,
    title: "Winter Fox Gaze",
    category: "Animals",
    location: "Hokkaido, Japan",
    keywords: ["fox", "wildlife", "portrait", "fur", "wild", "nature"],
    src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1600&q=88",
    alt: "Close-up portrait of a red fox looking attentively into the distance"
  },
  {
    id: 17,
    title: "Monarch of the Highlands",
    category: "Animals",
    location: "Scottish Highlands, UK",
    keywords: ["stag", "deer", "antlers", "mist", "wildlife", "scotland"],
    src: "https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=1600&q=88",
    alt: "Majestic stag with antlers standing in a misty highland meadow"
  },
  {
    id: 18,
    title: "Arctic Owl in Flight",
    category: "Animals",
    location: "Yukon, Canada",
    keywords: ["owl", "bird", "wings", "feathers", "flight", "wild"],
    src: "https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?auto=format&fit=crop&w=1600&q=88",
    alt: "Owl perched silently with piercing amber eyes"
  },
  {
    id: 19,
    title: "Savannah Silhouette",
    category: "Animals",
    location: "Serengeti, Tanzania",
    keywords: ["elephant", "safari", "africa", "sunset", "wildlife", "herd"],
    src: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1600&q=88",
    alt: "African elephant walking across the savannah at golden hour"
  },
  {
    id: 20,
    title: "Deep Blue Grace",
    category: "Animals",
    location: "Pacific Ocean",
    keywords: ["jellyfish", "ocean", "underwater", "glow", "marine", "dark"],
    src: "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?auto=format&fit=crop&w=1600&q=88",
    alt: "Bioluminescent jellyfish drifting gracefully through dark ocean water"
  },

  // Abstract (4)
  {
    id: 21,
    title: "Chromatic Drift",
    category: "Abstract",
    location: "Studio Series I",
    keywords: ["light", "neon", "waves", "color", "fluid", "gradient"],
    src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1600&q=88",
    alt: "Abstract composition of flowing neon light and deep shadows"
  },
  {
    id: 22,
    title: "Liquid Obsidian",
    category: "Abstract",
    location: "Studio Series II",
    keywords: ["dark", "texture", "waves", "minimal", "monochrome", "3d"],
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=88",
    alt: "Smooth dark sculptural waves in abstract monochrome"
  },
  {
    id: 23,
    title: "Prism Refraction",
    category: "Abstract",
    location: "Studio Series III",
    keywords: ["glass", "prism", "spectrum", "light", "refraction", "minimal"],
    src: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&w=1600&q=88",
    alt: "Fluid marbled paint texture with warm and cool abstract tones"
  },
  {
    id: 24,
    title: "Nocturne Trails",
    category: "Abstract",
    location: "Tokyo, Japan",
    keywords: ["long exposure", "light trails", "night", "motion", "blur"],
    src: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=900&q=80",
    fullSrc: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=88",
    alt: "Long-exposure streaks of warm light against a deep night backdrop"
  }
];

/* ==========================================================================
   2. Application State
   ========================================================================== */

const state = {
  activeCategory: "All",
  searchQuery: "",
  favorites: loadFavorites(),
  filteredImages: [...GALLERY_IMAGES],
  lightboxIndex: -1,
  lastFocusedElement: null
};

/* ==========================================================================
   3. DOM References
   ========================================================================== */

const dom = {
  header: document.getElementById("site-header"),
  mainNav: document.getElementById("main-nav"),
  mobileMenuBtn: document.getElementById("mobile-menu-btn"),
  navLinks: document.querySelectorAll(".nav-link"),

  headerSearch: document.getElementById("header-search"),
  searchToggleBtn: document.getElementById("search-toggle-btn"),
  headerSearchInput: document.getElementById("header-search-input"),

  gallerySearchInput: document.getElementById("gallery-search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),

  filterButtons: document.querySelectorAll(".filter-btn"),
  collectionCards: document.querySelectorAll(".collection-card"),
  favoritesCount: document.getElementById("favorites-count"),
  resultsMeta: document.getElementById("results-meta"),

  galleryGrid: document.getElementById("gallery-grid"),
  emptyState: document.getElementById("empty-state"),
  emptyStateTitle: document.getElementById("empty-state-title"),
  emptyStateText: document.getElementById("empty-state-text"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),

  lightbox: document.getElementById("lightbox"),
  lightboxBackdrop: document.getElementById("lightbox-backdrop"),
  lightboxImg: document.getElementById("lightbox-img"),
  lightboxCategory: document.getElementById("lightbox-category"),
  lightboxTitle: document.getElementById("lightbox-title"),
  lightboxLocation: document.getElementById("lightbox-location"),
  lightboxCounter: document.getElementById("lightbox-counter"),
  lightboxFavBtn: document.getElementById("lightbox-fav-btn"),
  lightboxClose: document.getElementById("lightbox-close"),
  lightboxPrev: document.getElementById("lightbox-prev"),
  lightboxNext: document.getElementById("lightbox-next")
};

/* ==========================================================================
   4. Persistence & Helper Utilities
   ========================================================================== */

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch (error) {
    console.warn("Unable to read favorites from localStorage:", error);
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...state.favorites]));
  } catch (error) {
    console.warn("Unable to save favorites to localStorage:", error);
  }
}

function applyImageFallback(imgElement) {
  if (imgElement.dataset.fallbackApplied === "true") return;
  imgElement.dataset.fallbackApplied = "true";
  imgElement.src = FALLBACK_IMAGE;
}

function updateFavoritesBadge() {
  dom.favoritesCount.textContent = String(state.favorites.size);
}

/* ==========================================================================
   5. Filtering & Rendering
   ========================================================================== */

function getFilteredImages() {
  const query = state.searchQuery.trim().toLowerCase();

  return GALLERY_IMAGES.filter((item) => {
    const matchesCategory =
      state.activeCategory === "All"
        ? true
        : state.activeCategory === "Favorites"
        ? state.favorites.has(item.id)
        : item.category === state.activeCategory;

    if (!matchesCategory) return false;
    if (!query) return true;

    const searchableText = [
      item.title,
      item.category,
      item.location,
      ...item.keywords
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });
}

function createGalleryCard(item, index) {
  const isFav = state.favorites.has(item.id);
  const article = document.createElement("article");
  article.className = "gallery-card";
  article.style.animationDelay = `${Math.min(index * 40, 320)}ms`;
  article.tabIndex = 0;
  article.setAttribute("role", "button");
  article.setAttribute("aria-label", `View ${item.title} (${item.category}) in lightbox`);

  article.innerHTML = `
    <div class="gallery-card-media">
      <img
        src="${item.src}"
        alt="${item.alt}"
        class="gallery-card-img"
        loading="lazy"
      />
      <div class="gallery-card-overlay">
        <div class="card-top-actions">
          <span class="card-category-pill">${item.category}</span>
          <button
            type="button"
            class="card-fav-btn ${isFav ? "is-favorite" : ""}"
            aria-label="${isFav ? "Remove from favorites" : "Add to favorites"}"
            aria-pressed="${isFav}"
            data-fav-id="${item.id}"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>
        <div class="card-bottom-info">
          <div>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-location">${item.location}</p>
          </div>
          <span class="card-view-cue" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  `;

  const img = article.querySelector(".gallery-card-img");
  img.addEventListener("error", () => applyImageFallback(img));

  const favBtn = article.querySelector(".card-fav-btn");
  favBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleFavorite(item.id);
  });

  article.addEventListener("click", () => openLightbox(index));
  article.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(index);
    }
  });

  return article;
}

function renderGallery() {
  state.filteredImages = getFilteredImages();
  dom.galleryGrid.innerHTML = "";

  const count = state.filteredImages.length;
  dom.resultsMeta.textContent =
    count === 1 ? "Showing 1 photograph" : `Showing ${count} photographs`;

  if (count === 0) {
    dom.emptyState.classList.remove("hidden");

    if (state.activeCategory === "Favorites" && state.favorites.size === 0) {
      dom.emptyStateTitle.textContent = "No favorites saved yet";
      dom.emptyStateText.textContent =
        "Click the heart icon on any photograph to curate your personal collection.";
    } else {
      dom.emptyStateTitle.textContent = "No photographs found";
      dom.emptyStateText.textContent =
        "We couldn't find any images matching your current search or filter criteria.";
    }
    return;
  }

  dom.emptyState.classList.add("hidden");
  const fragment = document.createDocumentFragment();
  state.filteredImages.forEach((item, index) => {
    fragment.appendChild(createGalleryCard(item, index));
  });
  dom.galleryGrid.appendChild(fragment);
}

function setActiveCategory(category) {
  state.activeCategory = category;

  dom.filterButtons.forEach((btn) => {
    const isMatch = btn.dataset.category === category;
    btn.classList.toggle("active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });

  renderGallery();
}

function syncSearchInputs(value) {
  state.searchQuery = value;
  if (dom.gallerySearchInput.value !== value) {
    dom.gallerySearchInput.value = value;
  }
  if (dom.headerSearchInput.value !== value) {
    dom.headerSearchInput.value = value;
  }

  dom.clearSearchBtn.classList.toggle("hidden", value.trim().length === 0);
  renderGallery();
}

function resetAllFilters() {
  syncSearchInputs("");
  setActiveCategory("All");
}

/* ==========================================================================
   6. Favorites Management
   ========================================================================== */

function toggleFavorite(imageId) {
  if (state.favorites.has(imageId)) {
    state.favorites.delete(imageId);
  } else {
    state.favorites.add(imageId);
  }

  saveFavorites();
  updateFavoritesBadge();

  // Update card button state in DOM without full re-render unless viewing Favorites
  if (state.activeCategory === "Favorites") {
    renderGallery();
  } else {
    const cardBtn = dom.galleryGrid.querySelector(`[data-fav-id="${imageId}"]`);
    if (cardBtn) {
      const isFav = state.favorites.has(imageId);
      cardBtn.classList.toggle("is-favorite", isFav);
      cardBtn.setAttribute("aria-pressed", String(isFav));
      cardBtn.setAttribute(
        "aria-label",
        isFav ? "Remove from favorites" : "Add to favorites"
      );
    }
  }

  // Keep lightbox favorite button synced if currently open
  if (state.lightboxIndex >= 0 && state.filteredImages[state.lightboxIndex]?.id === imageId) {
    updateLightboxFavoriteButton(imageId);
  }
}

function updateLightboxFavoriteButton(imageId) {
  const isFav = state.favorites.has(imageId);
  dom.lightboxFavBtn.classList.toggle("is-favorite", isFav);
  dom.lightboxFavBtn.setAttribute("aria-pressed", String(isFav));
  dom.lightboxFavBtn.setAttribute(
    "aria-label",
    isFav ? "Remove from favorites" : "Add to favorites"
  );
}

/* ==========================================================================
   7. Lightbox Functionality
   ========================================================================== */

function updateLightboxContent() {
  const item = state.filteredImages[state.lightboxIndex];
  if (!item) return;

  dom.lightboxImg.dataset.fallbackApplied = "false";
  dom.lightboxImg.src = item.fullSrc;
  dom.lightboxImg.alt = item.alt;
  dom.lightboxCategory.textContent = item.category;
  dom.lightboxTitle.textContent = item.title;
  dom.lightboxLocation.textContent = item.location;
  dom.lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${state.filteredImages.length}`;

  updateLightboxFavoriteButton(item.id);

  const hasMultiple = state.filteredImages.length > 1;
  dom.lightboxPrev.classList.toggle("hidden", !hasMultiple);
  dom.lightboxNext.classList.toggle("hidden", !hasMultiple);
}

function openLightbox(index) {
  if (index < 0 || index >= state.filteredImages.length) return;

  state.lastFocusedElement = document.activeElement;
  state.lightboxIndex = index;

  updateLightboxContent();
  dom.lightbox.classList.add("is-open");
  dom.lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  dom.lightboxClose.focus();
}

function closeLightbox() {
  if (!dom.lightbox.classList.contains("is-open")) return;

  dom.lightbox.classList.remove("is-open");
  dom.lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  state.lightboxIndex = -1;

  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
    state.lastFocusedElement.focus();
  }
}

function showPreviousImage() {
  if (state.filteredImages.length <= 1) return;
  state.lightboxIndex =
    (state.lightboxIndex - 1 + state.filteredImages.length) % state.filteredImages.length;
  updateLightboxContent();
}

function showNextImage() {
  if (state.filteredImages.length <= 1) return;
  state.lightboxIndex = (state.lightboxIndex + 1) % state.filteredImages.length;
  updateLightboxContent();
}

/* ==========================================================================
   8. Event Listeners & Initialization
   ========================================================================== */

function initEventListeners() {
  // Sticky header scroll state & active nav highlight
  window.addEventListener(
    "scroll",
    () => {
      dom.header.classList.toggle("scrolled", window.scrollY > 24);
      updateActiveNavOnScroll();
    },
    { passive: true }
  );

  // Mobile navigation drawer
  dom.mobileMenuBtn.addEventListener("click", () => {
    const isExpanded = dom.mobileMenuBtn.getAttribute("aria-expanded") === "true";
    dom.mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
    dom.mainNav.classList.toggle("open", !isExpanded);
  });

  dom.navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      dom.mainNav.classList.remove("open");
      dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Header expandable search
  dom.searchToggleBtn.addEventListener("click", () => {
    const isOpen = dom.headerSearch.classList.toggle("open");
    dom.searchToggleBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      dom.headerSearchInput.focus();
    }
  });

  dom.headerSearchInput.addEventListener("input", (event) => {
    syncSearchInputs(event.target.value);
  });

  dom.headerSearchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    }
  });

  // Gallery search
  dom.gallerySearchInput.addEventListener("input", (event) => {
    syncSearchInputs(event.target.value);
  });

  dom.clearSearchBtn.addEventListener("click", () => {
    syncSearchInputs("");
    dom.gallerySearchInput.focus();
  });

  // Category filter buttons
  dom.filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveCategory(btn.dataset.category);
    });
  });

  // Collection cards jump to gallery & filter
  dom.collectionCards.forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.dataset.collection;
      setActiveCategory(category);
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Empty state reset button
  dom.resetFiltersBtn.addEventListener("click", resetAllFilters);

  // Lightbox controls
  dom.lightboxImg.addEventListener("error", () => applyImageFallback(dom.lightboxImg));
  dom.lightboxClose.addEventListener("click", closeLightbox);
  dom.lightboxPrev.addEventListener("click", showPreviousImage);
  dom.lightboxNext.addEventListener("click", showNextImage);

  dom.lightboxFavBtn.addEventListener("click", () => {
    const currentItem = state.filteredImages[state.lightboxIndex];
    if (currentItem) {
      toggleFavorite(currentItem.id);
    }
  });

  // Click outside image to close lightbox
  dom.lightboxBackdrop.addEventListener("click", closeLightbox);
  dom.lightbox.addEventListener("click", (event) => {
    if (event.target.classList.contains("lightbox-container")) {
      closeLightbox();
    }
  });

  // Keyboard navigation for lightbox
  document.addEventListener("keydown", (event) => {
    if (!dom.lightbox.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPreviousImage();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNextImage();
    }
  });
}

function updateActiveNavOnScroll() {
  const sections = ["home", "collections", "gallery", "about"];
  const scrollPos = window.scrollY + 140;

  let currentSection = "home";
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollPos) {
      currentSection = id;
    }
  });

  dom.navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("active", href === `#${currentSection}`);
  });
}

function init() {
  updateFavoritesBadge();
  renderGallery();
  initEventListeners();
}

document.addEventListener("DOMContentLoaded", init);

