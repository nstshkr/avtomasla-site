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
  
    // Безопасный SVG-текст
    function escapeSvgText(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }
  
    // Генерация красивой обложки с названием бренда (для каталога, слайдера и фолбэка)
    function getBrandPlaceholder(brand, subtitle, categoryKey) {
      const safeBrand = escapeSvgText(brand);
      const safeSub = escapeSvgText(subtitle || "");
  
      // Подбираем размер шрифта, чтобы длинные названия влезали
      let brandFontSize = 32;
      if (brand.length > 16) brandFontSize = 22;
      else if (brand.length > 11) brandFontSize = 26;
  
      // Иконка по категории
      let iconMarkup = "";
      if (categoryKey === "filter") {
        // Иконка фильтра (цилиндр с рёбрами)
        iconMarkup = `
          <rect x="262" y="62" width="76" height="22" rx="6" fill="#0f3d91"/>
          <rect x="268" y="88" width="64" height="72" rx="8" fill="#ffffff" stroke="#0f3d91" stroke-width="6"/>
          <line x1="280" y1="102" x2="320" y2="102" stroke="#0f3d91" stroke-width="4" stroke-linecap="round"/>
          <line x1="280" y1="116" x2="320" y2="116" stroke="#0f3d91" stroke-width="4" stroke-linecap="round"/>
          <line x1="280" y1="130" x2="320" y2="130" stroke="#0f3d91" stroke-width="4" stroke-linecap="round"/>
          <line x1="280" y1="144" x2="320" y2="144" stroke="#0f3d91" stroke-width="4" stroke-linecap="round"/>
          <circle cx="330" cy="84" r="7" fill="#e1251b"/>
        `;
      } else if (categoryKey === "liquid") {
        // Иконка капли / жидкости
        iconMarkup = `
          <path d="M300 55 C300 55 255 112 255 142 C255 167 275 187 300 187 C325 187 345 167 345 142 C345 112 300 55 300 55 Z"
                fill="#0f3d91"/>
          <path d="M282 142 C282 156 290 166 300 170" stroke="#ffffff" stroke-width="6" stroke-linecap="round" fill="none"/>
          <circle cx="332" cy="80" r="7" fill="#e1251b"/>
        `;
      } else if (categoryKey === "misc") {
        // Иконка щётки/аксессуаров
        iconMarkup = `
          <rect x="248" y="70" width="104" height="18" rx="6" fill="#0f3d91"/>
          <rect x="256" y="94" width="88" height="76" rx="8" fill="#ffffff" stroke="#0f3d91" stroke-width="6"/>
          <path d="M276 110 L324 110 M276 126 L324 126 M276 142 L310 142" stroke="#0f3d91" stroke-width="4" stroke-linecap="round"/>
          <circle cx="330" cy="84" r="7" fill="#e1251b"/>
        `;
      } else {
        // Моторное масло — канистра
        iconMarkup = `
          <path d="M276 66 L312 66 L312 80 L326 92 L326 164 C326 170 321 175 315 175 L265 175 C259 175 254 170 254 164 L254 104 C254 98 258 93 264 92 L276 80 Z"
                fill="#0f3d91"/>
          <rect x="282" y="55" width="26" height="11" rx="4" fill="#0f3d91"/>
          <path d="M270 108 L286 96 L302 108 L302 128 L270 128 Z" fill="#ffffff" opacity="0.92"/>
          <circle cx="290" cy="114" r="7" fill="#0f3d91"/>
          <line x1="270" y1="142" x2="308" y2="142" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
          <line x1="270" y1="154" x2="298" y2="154" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
          <circle cx="318" cy="146" r="7" fill="#e1251b"/>
        `;
      }
  
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
          <defs>
            <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#eef3fc"/>
              <stop offset="100%" stop-color="#dce7fa"/>
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#bgGrad)"/>
          <circle cx="520" cy="70" r="110" fill="#ffffff" opacity="0.45"/>
          <circle cx="80" cy="340" r="90" fill="#ffffff" opacity="0.35"/>
          <rect x="36" y="36" width="528" height="328" rx="26" fill="#ffffff" stroke="#d6e2f5" stroke-width="2"/>
  
          ${iconMarkup}
  
          <text x="300" y="248" text-anchor="middle"
                font-family="Arial, sans-serif" font-weight="800"
                font-size="${brandFontSize}" fill="#0f3d91">${safeBrand}</text>
  
          <text x="300" y="284" text-anchor="middle"
                font-family="Arial, sans-serif" font-weight="600"
                font-size="16" fill="#64748b">${safeSub}</text>
  
          <text x="300" y="332" text-anchor="middle"
                font-family="Arial, sans-serif" font-weight="600"
                font-size="13" fill="#94a3b8" letter-spacing="0.08em">НАЛИЧИЕ УТОЧНЯЙТЕ ПО ТЕЛЕФОНУ</text>
        </svg>
      `;
  
      return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    }
  
    // Фолбэк для фото внутри модального окна
    function attachModalImageFallback(container, brand, variantName, categoryKey) {
      const img = container.querySelector("img.product-modal-photo");
      if (!img) return;
  
      const applyFallback = () => {
        if (img.dataset.fallbackApplied === "1") return;
        img.dataset.fallbackApplied = "1";
        img.src = getBrandPlaceholder(brand, variantName, categoryKey);
      };
  
      img.addEventListener("error", applyFallback);
      if (img.complete && img.naturalWidth === 0) applyFallback();
    }
  
    function openProductModal(product) {
      if (!modalBody || !bootstrapModal) return;
  
      const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;
      let activeVariantIndex = 0;
  
      function renderModalContent() {
        const variant = hasVariants ? product.variants[activeVariantIndex] : null;
        const activeImage =
          hasVariants && variant && variant.image
            ? variant.image
            : getBrandPlaceholder(
                product.brand,
                product.categoryName,
                product.category
              );
  
        const fallbackSub = hasVariants && variant ? variant.name : product.categoryName;
  
        modalBody.innerHTML = `
          <div class="row g-4">
            <div class="col-md-5">
              <div class="product-modal-img-wrap rounded-4 overflow-hidden bg-light">
                <img src="${activeImage}" alt="${product.brand}" class="w-100 h-100 product-modal-photo">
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
  
        attachModalImageFallback(modalBody, product.brand, fallbackSub, product.category);
  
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
  
      let currentCategory = "oil";
      let currentSearch = "";
  
      function updateClearButton() {
        if (!clearBtn) return;
        clearBtn.classList.toggle("d-none", currentSearch.trim().length === 0);
      }
  
      function renderCatalog() {
        const query = currentSearch.trim().toLowerCase();
        const isSearching = query.length > 0;
  
        const matchesQuery = (item) =>
          !isSearching ||
          item.brand.toLowerCase().includes(query) ||
          (item.shortDesc && item.shortDesc.toLowerCase().includes(query));
  
        const filtered = ALL_PRODUCTS_SAFE.filter(
          (item) => item.category === currentCategory && matchesQuery(item)
        );
  
        const globalMatches = isSearching ? ALL_PRODUCTS_SAFE.filter(matchesQuery) : [];
  
        if (filtered.length === 0) {
          grid.innerHTML = "";
          if (emptyState) emptyState.classList.remove("d-none");
  
          if (!isSearching) {
            if (emptyStateTitle) emptyStateTitle.textContent = "В этом разделе пока пусто";
            if (emptyStateText) emptyStateText.textContent = "Попробуйте выбрать другой раздел или позвоните нам.";
            if (otherHint) otherHint.classList.add("d-none");
          } else if (globalMatches.length > 0) {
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
          .map((item) => {
            const cover = getBrandPlaceholder(item.brand, item.categoryName, item.category);
            return `
              <div class="col-12 col-sm-6 col-lg-4" data-aos="fade-up">
                <div class="product-card h-100 d-flex flex-column" data-product-id="${item.id}">
                  <div class="product-img-wrap">
                    <img src="${cover}" alt="${item.brand}" class="product-img" loading="lazy">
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
              </div>`;
          })
          .join("");
  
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
          renderCatalog();
        });
      });
  
      if (searchInput) {
        searchInput.addEventListener("input", () => {
          currentSearch = searchInput.value;
          updateClearButton();
          renderCatalog();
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
          filterButtons.forEach((b) =>
            b.classList.toggle("active", b.dataset.category === "oil")
          );
          updateClearButton();
          renderCatalog();
        });
      }
  
      updateClearButton();
      renderCatalog();
    }
  
    // ====== ГЛАВНАЯ: горизонтальная лента хитов ======
    const slider = document.getElementById("popularSlider");
    if (slider && typeof POPULAR_BRANDS !== "undefined") {
      const popularItems = POPULAR_BRANDS
        .map((b) => ALL_PRODUCTS_SAFE.find((p) => p.brand === b))
        .filter(Boolean);
  
      slider.innerHTML = popularItems
        .map((item) => {
          const cover = getBrandPlaceholder(item.brand, item.categoryName, item.category);
          return `
            <div class="popular-slide">
              <div class="product-card h-100 d-flex flex-column" data-product-id="${item.id}">
                <div class="product-img-wrap">
                  <img src="${cover}" alt="${item.brand}" class="product-img" loading="lazy">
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
            </div>`;
        })
        .join("");
  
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