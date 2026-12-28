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
  
    function escapeSvgText(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }
  
    // Получаем официальный логотип бренда
    function getBrandLogoUrl(item) {
      if (item.brandImage) return item.brandImage;
  
      if (typeof BRAND_DOMAINS !== "undefined" && BRAND_DOMAINS[item.brand]) {
        return `https://favicon.yandex.net/favicon/v2/${BRAND_DOMAINS[item.brand]}?size=120`;
      }
      return "";
    }
  
    // Простой аккуратный текстовый фолбэк, если логотип бренда вдруг не загрузился
    function getTextFallbackLogo(brand, subtitle) {
      const safeBrand = escapeSvgText(brand);
      const safeSub = escapeSvgText(subtitle || "");
      const fontSize = brand.length > 16 ? 22 : brand.length > 11 ? 26 : 30;
  
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
          <rect width="600" height="400" fill="#ffffff"/>
          <rect x="30" y="30" width="540" height="340" rx="22" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
          <text x="300" y="205" text-anchor="middle"
                font-family="Arial, sans-serif" font-weight="800"
                font-size="${fontSize}" fill="#0f3d91">${safeBrand}</text>
          <text x="300" y="245" text-anchor="middle"
                font-family="Arial, sans-serif" font-weight="600"
                font-size="16" fill="#64748b">${safeSub}</text>
        </svg>
      `;
      return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    }
  
    // Навешиваем умную подмену: сначала официальный логотип бренда, при ошибке — текстовая карточка
    function attachBrandLogoFallback(container) {
      container.querySelectorAll("img[data-brand-logo]").forEach((img) => {
        const logoUrl = img.dataset.brandLogo;
        const textFallback = getTextFallbackLogo(img.dataset.fallbackBrand, img.dataset.fallbackSub);
  
        const applyFallback = () => {
          if (img.dataset.fallbackStage === "1") {
            if (img.dataset.fallbackStage === "1" && img.dataset.svgApplied === "1") return;
            img.dataset.fallbackStage = "2";
            img.dataset.svgApplied = "1";
            img.src = textFallback;
            return;
          }
  
          if (logoUrl && img.src !== logoUrl) {
            img.dataset.fallbackStage = "1";
            img.src = logoUrl;
            return;
          }
  
          img.dataset.fallbackStage = "2";
          img.dataset.svgApplied = "1";
          img.src = textFallback;
        };
  
        img.addEventListener("error", applyFallback);
  
        // Если логотип слишком мелкий (например, битый favicon 16x16/заглушка) — меняем на текстовый
        img.addEventListener("load", () => {
          if (img.dataset.fallbackStage === "1" && img.naturalWidth > 0 && img.naturalWidth < 24) {
            img.dataset.fallbackStage = "2";
            img.dataset.svgApplied = "1";
            img.src = textFallback;
          }
        });
  
        if (img.complete) {
          if (img.naturalWidth === 0) applyFallback();
          else if (img.naturalWidth < 24 && img.dataset.fallbackStage !== "1" && logoUrl) {
            img.dataset.fallbackStage = "1";
            img.src = logoUrl;
          }
        }
      });
    }
  
    // Фото внутри карточки товара: сначала конкретное фото масла, потом логотип бренда, потом текст
    function attachModalPhotoFallback(container, brand, variantName, brandLogoUrl) {
      const img = container.querySelector("img.product-modal-photo");
      if (!img) return;
  
      const logoFallback =
        brandLogoUrl ||
        (typeof BRAND_DOMAINS !== "undefined" && BRAND_DOMAINS[brand]
          ? `https://favicon.yandex.net/favicon/v2/${BRAND_DOMAINS[brand]}?size=120`
          : "");
      const textFallback = getTextFallbackLogo(brand, variantName);
  
      let stage = 0;
      const applyFallback = () => {
        if (stage === 0 && logoFallback) {
          stage = 1;
          img.src = logoFallback;
          return;
        }
        if (stage === 1) {
          stage = 2;
          img.src = textFallback;
          return;
        }
        if (stage === 2) {
          img.src = textFallback;
        }
      };
  
      img.addEventListener("error", applyFallback);
  
      img.addEventListener("load", () => {
        if (stage === 1 && img.naturalWidth > 0 && img.naturalWidth < 24) {
          stage = 2;
          img.src = textFallback;
        }
      });
  
      if (img.complete && img.naturalWidth === 0) applyFallback();
    }
  
    function openProductModal(product) {
      if (!modalBody || !bootstrapModal) return;
  
      const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;
      let activeVariantIndex = 0;
      const brandLogoUrl = getBrandLogoUrl(product);
  
      function renderModalContent() {
        const variant = hasVariants ? product.variants[activeVariantIndex] : null;
        const activePhoto =
          hasVariants && variant && variant.image
            ? variant.image
            : product.image;
  
        const fallbackSub = hasVariants && variant ? variant.name : product.categoryName;
  
        modalBody.innerHTML = `
          <div class="row g-4">
            <div class="col-md-5">
              <div class="product-modal-img-wrap rounded-4 overflow-hidden">
                <img src="${activePhoto}" alt="${product.brand}" class="product-modal-photo">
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
  
        attachModalPhotoFallback(modalBody, product.brand, fallbackSub, brandLogoUrl);
  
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
            const logoUrl = getBrandLogoUrl(item) || getTextFallbackLogo(item.brand, item.categoryName);
            return `
              <div class="col-12 col-sm-6 col-lg-4" data-aos="fade-up">
                <div class="product-card h-100 d-flex flex-column" data-product-id="${item.id}">
                  <div class="product-img-wrap">
                    <img src="${logoUrl}"
                         alt="${item.brand}"
                         class="brand-logo-img"
                         loading="lazy"
                         data-brand-logo="${getBrandLogoUrl(item)}"
                         data-fallback-brand="${item.brand}"
                         data-fallback-sub="${item.categoryName}">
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
  
        attachBrandLogoFallback(grid);
  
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
          const logoUrl = getBrandLogoUrl(item) || getTextFallbackLogo(item.brand, item.categoryName);
          return `
            <div class="popular-slide">
              <div class="product-card h-100 d-flex flex-column" data-product-id="${item.id}">
                <div class="product-img-wrap">
                  <img src="${logoUrl}"
                       alt="${item.brand}"
                       class="brand-logo-img"
                       loading="lazy"
                       data-brand-logo="${getBrandLogoUrl(item)}"
                       data-fallback-brand="${item.brand}"
                       data-fallback-sub="${item.categoryName}">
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
  
      attachBrandLogoFallback(slider);
  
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