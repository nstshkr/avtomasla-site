document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== "undefined") {
      AOS.init({ duration: 700, once: true, offset: 60 });
    }
  
    // Собираем полный список товаров даже если ALL_PRODUCTS не определён
    const ALL_PRODUCTS_SAFE =
      typeof ALL_PRODUCTS !== "undefined"
        ? ALL_PRODUCTS
        : [
            ...(typeof PRODUCTS !== "undefined" ? PRODUCTS : []),
            ...(typeof FILTER_BRANDS !== "undefined" ? FILTER_BRANDS : []),
            ...(typeof LIQUID_BRANDS !== "undefined" ? LIQUID_BRANDS : []),
            ...(typeof MISC_BRANDS !== "undefined" ? MISC_BRANDS : [])
          ];
  
    const modalElement = document.getElementById("productModal");
    const modalBody = document.getElementById("productModalBody");
    let bootstrapModal = null;
  
    if (modalElement && typeof bootstrap !== "undefined") {
      bootstrapModal = new bootstrap.Modal(modalElement);
    }
  
    function getFallbackImage(brand, categoryName) {
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
          <rect width="600" height="400" fill="#eaf0fb"/>
          <rect x="40" y="40" width="520" height="320" rx="24" fill="#ffffff" stroke="#d9e2ec" stroke-width="2"/>
          <circle cx="300" cy="145" r="48" fill="#0f3d91"/>
          <path d="M278 140h44M278 155h30" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
          <circle cx="330" cy="164" r="7" fill="#e1251b"/>
          <text x="300" y="235" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="800" fill="#0f3d91">${brand}</text>
          <text x="300" y="270" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" fill="#64748b">${categoryName}</text>
        </svg>
      `;
      return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    }
  
    function attachImageFallbacks(container) {
      container.querySelectorAll("img[data-fallback-brand]").forEach((img) => {
        const applyFallback = () => {
          if (img.dataset.fallbackApplied === "1") return;
          img.dataset.fallbackApplied = "1";
          img.src = getFallbackImage(img.dataset.fallbackBrand, img.dataset.fallbackCategory);
        };
  
        img.addEventListener("error", applyFallback);
        if (img.complete && img.naturalWidth === 0) applyFallback();
      });
    }
  
    function openProductModal(product) {
      if (!modalBody || !bootstrapModal) return;
  
      const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;
      let activeVariantIndex = 0;
  
      function renderModalContent() {
        const variant = hasVariants ? product.variants[activeVariantIndex] : null;
  
        modalBody.innerHTML = `
          <div class="row g-4">
            <div class="col-md-5">
              <div class="product-modal-img-wrap rounded-4 overflow-hidden bg-light">
                <img src="${product.image}" alt="${product.brand}" class="w-100 h-100"
                     data-fallback-brand="${product.brand}" data-fallback-category="${product.categoryName}">
              </div>
            </div>
            <div class="col-md-7">
              <span class="badge bg-primary-subtle text-primary mb-2">${product.categoryName}</span>
              <h3 class="fw-bold mb-2">${product.brand}</h3>
              <p class="text-muted mb-3">${product.shortDesc}</p>
  
              ${hasVariants ? `
                <div class="brand-info-box p-3 rounded-3 bg-light mb-3">
                  <p class="mb-2"><strong>${variant.name}</strong> — ${variant.type}</p>
                  <p class="mb-2"><strong>Вязкости:</strong> ${variant.viscosities}</p>
                  <p class="mb-2"><strong>Допуски:</strong> ${variant.approvals}</p>
                  <p class="mb-0">${variant.desc}</p>
                </div>
              ` : `
                <div class="brand-info-box p-3 rounded-3 bg-light mb-3">
                  <p class="mb-2"><strong>Характеристики:</strong> ${product.specs || "Уточняйте по телефону"}</p>
                </div>
              `}
  
              <a href="tel:+79914114039" class="btn btn-brand-red w-100">
                <i class="bi bi-telephone me-1"></i> Уточнить наличие: +7 (991) 411-40-39
              </a>
            </div>
          </div>
  
          ${hasVariants ? `
            <hr class="my-4">
            <div class="small fw-semibold text-muted mb-2">Выберите линейку:</div>
            <div class="brand-switcher">
              ${product.variants.map((v, idx) => `
                <button type="button" class="brand-switch-btn ${idx === activeVariantIndex ? "active" : ""}" data-index="${idx}">
                  <span class="brand-switch-name">${v.name}</span>
                  <span class="brand-switch-country">${v.type}</span>
                </button>
              `).join("")}
            </div>
          ` : ""}
        `;
  
        attachImageFallbacks(modalBody);
  
        if (hasVariants) {
          modalBody.querySelectorAll(".brand-switch-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              activeVariantIndex = Number(btn.dataset.index);
              renderModalContent();
            });
          });
        }
      }
  
      renderModalContent();
      bootstrapModal.show();
    }
  
    // ====== КАТАЛОГ (catalog.html) ======
    const grid = document.getElementById("productsGrid");
    if (grid) {
      const filterButtons = document.querySelectorAll(".category-filter-btn");
      const searchInput = document.getElementById("catalogSearch");
      const clearBtn = document.getElementById("clearSearch");
      const emptyState = document.getElementById("emptyState");
      const emptyStateText = document.getElementById("emptyStateText");
      const resetBtn = document.getElementById("resetFiltersBtn");
  
      let currentCategory = "oil";
      let currentSearch = "";
  
      function updateClearButton() {
        if (!clearBtn) return;
        clearBtn.classList.toggle("d-none", currentSearch.trim().length === 0);
      }
  
      function renderCatalog() {
        const query = currentSearch.trim().toLowerCase();
        const isSearching = query.length > 0;
  
        const filtered = ALL_PRODUCTS_SAFE.filter((item) => {
          const matchBrand =
            !isSearching ||
            item.brand.toLowerCase().includes(query) ||
            (item.shortDesc && item.shortDesc.toLowerCase().includes(query));
  
          // Если введён поиск — ищем по всем категориям; если поиск пуст — по выбранной вкладке
          const matchCategory = isSearching ? true : item.category === currentCategory;
  
          return matchBrand && matchCategory;
        });
  
        if (filtered.length === 0) {
          grid.innerHTML = "";
          if (emptyState) emptyState.classList.remove("d-none");
          if (emptyStateText) {
            emptyStateText.textContent = isSearching
              ? `По запросу «${currentSearch.trim()}» ничего не найдено. Проверьте написание или позвоните нам.`
              : "Попробуйте выбрать другую категорию или позвоните нам — уточним наличие.";
          }
          if (typeof AOS !== "undefined") AOS.refresh();
          return;
        }
  
        if (emptyState) emptyState.classList.add("d-none");
  
        grid.innerHTML = filtered
          .map(
            (item) => `
          <div class="col-12 col-sm-6 col-lg-4" data-aos="fade-up">
            <div class="product-card h-100 d-flex flex-column" data-product-id="${item.id}">
              <div class="product-img-wrap">
                <img src="${item.image}" alt="${item.brand}" class="product-img" loading="lazy"
                     data-fallback-brand="${item.brand}" data-fallback-category="${item.categoryName}">
                <span class="product-badge">${item.categoryName}</span>
              </div>
              <div class="p-3 d-flex flex-column flex-grow-1">
                <h5 class="product-title mb-2">${item.brand}</h5>
                <p class="product-specs mb-3">${item.shortDesc}</p>
                <div class="mt-auto d-flex align-items-center justify-content-between pt-2 border-top">
                  <span class="stock-label"><i class="bi bi-check-circle-fill me-1"></i>Уточняйте наличие</span>
                  <span class="btn btn-sm btn-outline-brand">Подробнее</span>
                </div>
              </div>
            </div>
          </div>`
          )
          .join("");
  
        attachImageFallbacks(grid);
  
        grid.querySelectorAll(".product-card").forEach((card) => {
          card.addEventListener("click", () => {
            const id = Number(card.dataset.productId);
            const product = ALL_PRODUCTS_SAFE.find((p) => p.id === id);
            if (product) openProductModal(product);
          });
        });
  
        if (typeof AOS !== "undefined") AOS.refresh();
      }
  
      filterButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === currentCategory);
  
        btn.addEventListener("click", () => {
          filterButtons.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          currentCategory = btn.dataset.category;
  
          // Если был активен поиск — сбрасываем его при переключении вкладки
          if (currentSearch.trim().length > 0) {
            currentSearch = "";
            if (searchInput) searchInput.value = "";
            updateClearButton();
          }
  
          renderCatalog();
        });
      });
  
      if (searchInput) {
        const handleSearch = () => {
          currentSearch = searchInput.value;
          updateClearButton();
          renderCatalog();
        };
  
        searchInput.addEventListener("input", handleSearch);
        searchInput.addEventListener("keyup", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            handleSearch();
          }
        });
      }
  
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          currentSearch = "";
          if (searchInput) searchInput.value = "";
          updateClearButton();
          renderCatalog();
          if (searchInput) searchInput.focus();
        });
      }
  
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          currentSearch = "";
          if (searchInput) searchInput.value = "";
          currentCategory = "oil";
          filterButtons.forEach((b) => {
            b.classList.toggle("active", b.dataset.category === "oil");
          });
          updateClearButton();
          renderCatalog();
        });
      }
  
      updateClearButton();
      renderCatalog();
    }
  
    // ====== ГЛАВНАЯ (index.html): горизонтальная лента хитов ======
    const slider = document.getElementById("popularSlider");
    if (slider && typeof POPULAR_BRANDS !== "undefined") {
      const popularItems = POPULAR_BRANDS
        .map((b) => ALL_PRODUCTS_SAFE.find((p) => p.brand === b))
        .filter(Boolean);
  
      slider.innerHTML = popularItems
        .map(
          (item) => `
        <div class="popular-slide">
          <div class="product-card h-100 d-flex flex-column" data-product-id="${item.id}">
            <div class="product-img-wrap">
              <img src="${item.image}" alt="${item.brand}" class="product-img" loading="lazy"
                   data-fallback-brand="${item.brand}" data-fallback-category="${item.categoryName}">
              <span class="product-badge">${item.categoryName}</span>
            </div>
            <div class="p-3 d-flex flex-column flex-grow-1">
              <h5 class="product-title mb-2">${item.brand}</h5>
              <p class="product-specs mb-3">${item.shortDesc}</p>
              <div class="mt-auto d-flex align-items-center justify-content-between pt-2 border-top">
                <span class="stock-label"><i class="bi bi-check-circle-fill me-1"></i>Уточняйте наличие</span>
                <span class="btn btn-sm btn-outline-brand">Подробнее</span>
              </div>
            </div>
          </div>
        </div>`
        )
        .join("");
  
      attachImageFallbacks(slider);
  
      slider.querySelectorAll(".product-card").forEach((card) => {
        card.addEventListener("click", () => {
          const id = Number(card.dataset.productId);
          const product = ALL_PRODUCTS_SAFE.find((p) => p.id === id);
          if (product) openProductModal(product);
        });
      });
  
      const prevBtn = document.getElementById("popularPrev");
      const nextBtn = document.getElementById("popularNext");
      const scrollAmount = () => Math.min(slider.clientWidth * 0.8, 300);
  
      if (prevBtn) prevBtn.addEventListener("click", () => slider.scrollBy({ left: -scrollAmount(), behavior: "smooth" }));
      if (nextBtn) nextBtn.addEventListener("click", () => slider.scrollBy({ left: scrollAmount(), behavior: "smooth" }));
    }
  });