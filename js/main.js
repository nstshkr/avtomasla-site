document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== "undefined") {
      AOS.init({ duration: 700, once: true, offset: 60 });
    }
  
    const ALL_PRODUCTS_SAFE =
      typeof ALL_PRODUCTS !== "undefined"
        ? ALL_PRODUCTS
        : [
            ...(typeof PRODUCTS !== "undefined" ? PRODUCTS : []),
            ...(typeof FILTER_BRANDS !== "undefined" ? FILTER_BRANDS : []),
            ...(typeof LIQUID_BRANDS !== "undefined" ? LIQUID_BRANDS : []),
            ...(typeof MISC_BRANDS !== "undefined" ? MISC_BRANDS : [])
          ];
  
    const CATEGORY_LABELS = {
      oil: "Моторные масла",
      filter: "Фильтры",
      liquid: "Жидкости и смазки",
      misc: "Автотовары и аксессуары"
    };
  
    const modalElement = document.getElementById("productModal");
    const modalBody = document.getElementById("productModalBody");
    let bootstrapModal = null;
  
    if (modalElement && typeof bootstrap !== "undefined") {
      bootstrapModal = new bootstrap.Modal(modalElement);
    }
  
    function getFallbackImage(brand, subtitle) {
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
          <rect width="600" height="400" fill="#eaf0fb"/>
          <rect x="40" y="40" width="520" height="320" rx="24" fill="#ffffff" stroke="#d9e2ec" stroke-width="2"/>
          <circle cx="300" cy="140" r="44" fill="#0f3d91"/>
          <path d="M280 135h40M280 150h28" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
          <circle cx="328" cy="158" r="6" fill="#e1251b"/>
          <text x="300" y="225" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="800" fill="#0f3d91">${brand}</text>
          <text x="300" y="260" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#64748b">${subtitle || ""}</text>
        </svg>
      `;
      return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    }
  
    function attachImageFallbacks(container) {
      container.querySelectorAll("img[data-fallback-brand]").forEach((img) => {
        let stage = 0;
  
        const applyFallback = () => {
          if (stage === 0 && img.dataset.brandImage && img.dataset.brandImage !== img.getAttribute("src")) {
            stage = 1;
            img.dataset.fallbackApplied = "1";
            img.src = img.dataset.brandImage;
            return;
          }
          if (img.dataset.fallbackApplied === "svg") return;
          img.dataset.fallbackApplied = "svg";
          img.src = getFallbackImage(
            img.dataset.fallbackBrand,
            img.dataset.fallbackSub || img.dataset.fallbackCategory
          );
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
        const activeImage = hasVariants && variant.image ? variant.image : product.image;
        const fallbackSub = hasVariants ? variant.name : product.categoryName;
  
        modalBody.innerHTML = `
          <div class="row g-4">
            <div class="col-md-5">
              <div class="product-modal-img-wrap rounded-4 overflow-hidden bg-light">
                <img src="${activeImage}" alt="${product.brand}" class="w-100 h-100"
                     data-fallback-brand="${product.brand}"
                     data-fallback-sub="${fallbackSub}"
                     data-fallback-category="${product.categoryName}"
                     data-brand-image="${product.image}">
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
            <div class="small fw-semibold text-muted mb-2">Выберите линейку (фото и характеристики обновятся):</div>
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
      const emptyStateTitle = document.getElementById("emptyStateTitle");
      const emptyStateText = document.getElementById("emptyStateText");
      const resetBtn = document.getElementById("resetFiltersBtn");
      const otherHint = document.getElementById("otherCategoriesHint");
      const otherButtons = document.getElementById("otherCategoriesButtons");
      const globalBanner = document.getElementById("globalSearchBanner");
      const backToCategoryBtn = document.getElementById("backToCategoryBtn");
  
      let currentCategory = "oil";
      let currentSearch = "";
      let searchAllCategories = false;
  
      function updateClearButton() {
        if (!clearBtn) return;
        clearBtn.classList.toggle("d-none", currentSearch.trim().length === 0);
      }
  
      function updateBanner() {
        if (!globalBanner) return;
        globalBanner.classList.toggle("d-none", !searchAllCategories);
      }
  
      function renderCatalog() {
        const query = currentSearch.trim().toLowerCase();
        const isSearching = query.length > 0;
  
        const matchesQuery = (item) =>
          !isSearching ||
          item.brand.toLowerCase().includes(query) ||
          (item.shortDesc && item.shortDesc.toLowerCase().includes(query));
  
        let filtered;
  
        if (!isSearching) {
          filtered = ALL_PRODUCTS_SAFE.filter((item) => item.category === currentCategory);
        } else if (searchAllCategories) {
          filtered = ALL_PRODUCTS_SAFE.filter(matchesQuery);
        } else {
          filtered = ALL_PRODUCTS_SAFE.filter(
            (item) => item.category === currentCategory && matchesQuery(item)
          );
        }
  
        const globalMatches = isSearching ? ALL_PRODUCTS_SAFE.filter(matchesQuery) : [];
  
        if (filtered.length === 0) {
          grid.innerHTML = "";
          if (emptyState) emptyState.classList.remove("d-none");
  
          if (!isSearching) {
            if (emptyStateTitle) emptyStateTitle.textContent = "В этом разделе пока пусто";
            if (emptyStateText) emptyStateText.textContent = "Попробуйте выбрать другой раздел или позвоните нам.";
            if (otherHint) otherHint.classList.add("d-none");
          } else if (globalMatches.length > 0 && !searchAllCategories) {
            const byCategory = {};
            globalMatches.forEach((item) => {
              byCategory[item.category] = (byCategory[item.category] || 0) + 1;
            });
  
            if (emptyStateTitle) emptyStateTitle.textContent = "В этом разделе не найдено";
            if (emptyStateText) {
              emptyStateText.textContent =
                `По запросу «${currentSearch.trim()}» в разделе «${CATEGORY_LABELS[currentCategory]}» ничего нет, но есть совпадения в других разделах.`;
            }
  
            if (otherHint && otherButtons) {
              otherHint.classList.remove("d-none");
              otherButtons.innerHTML = Object.entries(byCategory)
                .map(
                  ([cat, count]) => `
                  <button type="button" class="btn btn-sm btn-outline-brand" data-goto-cat="${cat}">
                    ${CATEGORY_LABELS[cat] || cat} (${count})
                  </button>`
                )
                .join("");
  
              otherButtons.querySelectorAll("[data-goto-cat]").forEach((btn) => {
                btn.addEventListener("click", () => {
                  currentCategory = btn.dataset.gotoCat;
                  filterButtons.forEach((b) =>
                    b.classList.toggle("active", b.dataset.category === currentCategory)
                  );
                  searchAllCategories = false;
                  updateBanner();
                  renderCatalog();
                });
              });
            }
          } else {
            if (emptyStateTitle) emptyStateTitle.textContent = "Бренд не найден";
            if (emptyStateText) {
              emptyStateText.textContent = `По запросу «${currentSearch.trim()}» ничего не найдено. Проверьте написание или позвоните нам.`;
            }
            if (otherHint) otherHint.classList.add("d-none");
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
          searchAllCategories = false;
          updateBanner();
          renderCatalog();
        });
      });
  
      if (searchInput) {
        searchInput.addEventListener("input", () => {
          currentSearch = searchInput.value;
          searchAllCategories = false;
          updateClearButton();
          updateBanner();
          renderCatalog();
        });
      }
  
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          currentSearch = "";
          searchAllCategories = false;
          if (searchInput) searchInput.value = "";
          updateClearButton();
          updateBanner();
          renderCatalog();
          if (searchInput) searchInput.focus();
        });
      }
  
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          currentSearch = "";
          searchAllCategories = false;
          if (searchInput) searchInput.value = "";
          currentCategory = "oil";
          filterButtons.forEach((b) =>
            b.classList.toggle("active", b.dataset.category === "oil")
          );
          updateClearButton();
          updateBanner();
          renderCatalog();
        });
      }
  
      if (backToCategoryBtn) {
        backToCategoryBtn.addEventListener("click", () => {
          searchAllCategories = false;
          updateBanner();
          renderCatalog();
        });
      }
  
      updateClearButton();
      updateBanner();
      renderCatalog();
    }
  
    // ====== ГЛАВНАЯ: горизонтальная лента хитов ======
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