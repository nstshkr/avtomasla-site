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
  
    // ====== ПОИСК: русские слова, транслит, нормализация ======
    const SEARCH_TRANSLIT = {
      а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z",
      и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
      с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh",
      щ: "sh", ъ: "", ы: "i", ь: "", э: "e", ю: "u", я: "a"
    };
  
    function normalizeSearchText(str) {
      if (!str) return "";
      let s = String(str).toLowerCase().replace(/ё/g, "е");
  
      s = s
        .split("")
        .map((ch) => (SEARCH_TRANSLIT[ch] !== undefined ? SEARCH_TRANSLIT[ch] : ch))
        .join("");
  
      s = s
        .replace(/sch/g, "sh")
        .replace(/ph/g, "f")
        .replace(/ck/g, "k")
        .replace(/c/g, "k")
        .replace(/w/g, "v")
        .replace(/y/g, "i")
        .replace(/j/g, "i")
        .replace(/x/g, "ks")
        .replace(/([a-z])\1+/g, "$1")
        .replace(/[^a-z0-9]+/g, "");
  
      return s;
    }
  
    const BRAND_ALIASES = {
      "LUKOIL": ["лукоил", "лукойл", "лук", "лук ойл"],
      "GENERAL MOTORS": ["джи эм", "джм", "gm", "дженерал моторс"],
      "ZIC": ["зик"],
      "TOYOTA": ["тойота", "тайота"],
      "SINTEC": ["синтек"],
      "Hyundai-KIA": ["хендай", "хёндай", "хундай", "киа", "хендай-киа", "хендай киа"],
      "NISSAN": ["ниссан", "нисан"],
      "S-Oil": ["с-оил", "с оил", "с-ойл", "соил", "эс оил"],
      "FORD": ["форд"],
      "BMW": ["бмв"],
      "Mobil": ["мобил", "мобил 1"],
      "Rosneft": ["роснефть", "роснефт"],
      "VAG": ["ваг", "фольксваген", "ауди", "шкода", "vw"],
      "ELF": ["эльф", "элф"],
      "LIQUI MOLY": ["ликви моли", "ликвимоли", "ликви-моли"],
      "Shell": ["шелл", "шел", "шель"],
      "TotalEnergies": ["тотал", "тоталь", "тоталэнерджи", "тотал энерджи", "тоталэнержи"],
      "Gazpromneft": ["газпромнефть", "газпром", "газпром нефть"],
      "MERCEDES-BENZ": ["мерседес", "мерс", "мерседес-бенц", "мерседес бенц"],
      "Castrol": ["кастрол"],
      "MITSUBISHI": ["мицубиси", "митсубиси", "мицубиши"],
      "FUCHS": ["фукс"],
      "IDEMITSU": ["идемицу"],
      "MAZDA": ["мазда"],
      "SRS": ["срс", "с-р-с", "эс ар эс"],
      "ARAL": ["арал"],
      "NOMAD LUBRICANTS": ["номад", "номад лурикантс", "номад смазки"],
      "Motorex": ["моторекс"],
      "MANNOL": ["маннол", "манол"],
      "PENTOLUB": ["пентошиб", "пенто луб", "пенто"],
      "TAIF Lubricants": ["таиф", "таиф смазки"],
      "EUROREPAR": ["еврорепар", "еурорепар"],
      "Pentosin": ["пентосин"],
      "TATNEFT": ["татнефть", "татнефт"],
      "NOVONOL": ["новонол"],
      "Everest": ["эверест"],
      "Swag": ["сваг"],
      "UNIL": ["унил"],
      "BP": ["бп", "би-пи", "би пи"],
      "SUBARU": ["субару"],
      "Хадо": ["хадо", "xado"],
      "FQ": ["фк", "эф кью", "фкью"],
      "Taneco": ["танеко"],
      "MANN": ["ман", "манн", "манн-фильтр", "ман фильтр"],
      "Bosch": ["бош"],
      "Filtron": ["фильтрон", "филтрон"],
      "Mahle": ["мале", "махле"],
      "Антифризы": ["антифриз", "охлаждающая жидкость"],
      "Тормозные жидкости": ["тормозная жидкость", "тормозуха", "тормозная"],
      "Смазки": ["смазка", "литол", "солидол", "графитка"],
      "Автохимия": ["химия", "присадки", "очистители", "автохимия"],
      "Щётки и аксессуары": ["щетки", "щётки", "дворники", "аксессуары"]
    };
  
    function itemMatchesSearch(item, query) {
      const qRaw = query.trim().toLowerCase();
      if (!qRaw) return true;
  
      const qNorm = normalizeSearchText(qRaw);
      if (!qNorm) return true;
  
      const rawFields = [
        item.brand || "",
        item.shortDesc || "",
        item.specs || "",
        ...(item.variants || []).flatMap((v) => [
          v.name || "",
          v.type || "",
          v.viscosities || "",
          v.approvals || "",
          v.desc || ""
        ])
      ];
  
      const aliases =
        typeof BRAND_ALIASES !== "undefined" && BRAND_ALIASES[item.brand]
          ? BRAND_ALIASES[item.brand]
          : [];
  
      rawFields.push(...aliases);
  
      for (const f of rawFields) {
        if (f && f.toLowerCase().includes(qRaw)) return true;
      }
  
      const normalizedFields = rawFields.map((f) => normalizeSearchText(f));
      return normalizedFields.some((nf) => nf.includes(qNorm));
    }
  
    // ====== Модальное окно + галерея + лайтбокс ======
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
  
    function getBrandLogoUrl(item) {
      if (item.brandImage) return item.brandImage;
  
      if (typeof BRAND_DOMAINS !== "undefined" && BRAND_DOMAINS[item.brand]) {
        return `https://favicon.yandex.net/favicon/v2/${BRAND_DOMAINS[item.brand]}?size=120`;
      }
      return "";
    }
  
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
  
    function attachBrandLogoFallback(container) {
      container.querySelectorAll("img[data-brand-logo]").forEach((img) => {
        const logoUrl = img.dataset.brandLogo;
        const textFallback = getTextFallbackLogo(
          img.dataset.fallbackBrand,
          img.dataset.fallbackSub
        );
  
        const applyFallback = () => {
          if (img.dataset.fallbackStage === "1") {
            if (img.dataset.svgApplied === "1") return;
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
        img.addEventListener("load", () => {
          if (
            img.dataset.fallbackStage === "1" &&
            img.naturalWidth > 0 &&
            img.naturalWidth < 24
          ) {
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
  
    function getProductImages(product, variant) {
      if (variant) {
        if (Array.isArray(variant.images) && variant.images.length) return variant.images;
        if (Array.isArray(variant.image)) return variant.image;
        if (variant.image) return [variant.image];
      }
      if (Array.isArray(product.images) && product.images.length) return product.images;
      if (product.image) return [product.image];
      return [];
    }
  
    function attachModalPhotoFallback(img, brand, variantName, brandLogoUrl) {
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
  
    // ====== Лайтбокс ======
    let lightboxEl = document.getElementById("imageLightbox");
    if (!lightboxEl) {
      lightboxEl = document.createElement("div");
      lightboxEl.id = "imageLightbox";
      lightboxEl.className = "image-lightbox";
      lightboxEl.innerHTML = `
        <div class="lightbox-backdrop"></div>
        <button type="button" class="lightbox-close" aria-label="Закрыть"><i class="bi bi-x-lg"></i></button>
        <button type="button" class="lightbox-nav lightbox-prev" aria-label="Предыдущее"><i class="bi bi-chevron-left"></i></button>
        <button type="button" class="lightbox-nav lightbox-next" aria-label="Следующее"><i class="bi bi-chevron-right"></i></button>
        <div class="lightbox-stage">
          <img class="lightbox-img" src="" alt="">
        </div>
        <div class="lightbox-counter"></div>
        <div class="lightbox-hint">Нажмите на фото, чтобы приблизить</div>
        <button type="button" class="lightbox-close-bottom" aria-label="Закрыть просмотр">
          <i class="bi bi-x-circle"></i> Закрыть фото
        </button>
      `;
      document.body.appendChild(lightboxEl);
    }
  
    const lbBackdrop = lightboxEl.querySelector(".lightbox-backdrop");
    const lbClose = lightboxEl.querySelector(".lightbox-close");
    const lbCloseBottom = lightboxEl.querySelector(".lightbox-close-bottom");
    const lbPrev = lightboxEl.querySelector(".lightbox-prev");
    const lbNext = lightboxEl.querySelector(".lightbox-next");
    const lbStage = lightboxEl.querySelector(".lightbox-stage");
    const lbImg = lightboxEl.querySelector(".lightbox-img");
    const lbCounter = lightboxEl.querySelector(".lightbox-counter");
    const lbHint = lightboxEl.querySelector(".lightbox-hint");
  
    let lbImages = [];
    let lbIndex = 0;
    let lbBrand = "";
    let lbSub = "";
    let lbLogo = "";
  
    function lbApplyFallback() {
      const textFallback = getTextFallbackLogo(lbBrand, lbSub);
      if (lbImg.dataset.stage === "0" && lbLogo) {
        lbImg.dataset.stage = "1";
        lbImg.src = lbLogo;
      } else {
        lbImg.dataset.stage = "2";
        lbImg.src = textFallback;
      }
    }
  
    function renderLightbox() {
      if (!lbImages.length) return;
      lbImg.dataset.stage = "0";
      lbImg.classList.remove("is-zoomed");
      lbStage.classList.remove("is-zoomed");
      lbImg.src = lbImages[lbIndex];
      lbImg.alt = `${lbBrand} — фото ${lbIndex + 1}`;
  
      lbCounter.textContent = lbImages.length > 1 ? `${lbIndex + 1} / ${lbImages.length}` : "";
      lbPrev.style.display = lbImages.length > 1 ? "flex" : "none";
      lbNext.style.display = lbImages.length > 1 ? "flex" : "none";
      lbHint.textContent = "Нажмите на фото, чтобы приблизить";
    }
  
    function openLightbox(images, startIndex, brand, sub, logoUrl) {
      lbImages = images.length ? images : [""];
      lbIndex = Math.min(Math.max(0, startIndex), lbImages.length - 1);
      lbBrand = brand || "";
      lbSub = sub || "";
      lbLogo = logoUrl || "";
      renderLightbox();
      lightboxEl.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
  
    function closeLightbox() {
      lightboxEl.classList.remove("is-open");
      lbImg.classList.remove("is-zoomed");
      lbStage.classList.remove("is-zoomed");
      if (!document.querySelector(".modal.show")) {
        document.body.style.overflow = "";
      }
    }
  
    lbImg.addEventListener("error", lbApplyFallback);
    lbImg.addEventListener("click", () => {
      const zoomed = !lbImg.classList.contains("is-zoomed");
      lbImg.classList.toggle("is-zoomed", zoomed);
      lbStage.classList.toggle("is-zoomed", zoomed);
      lbHint.textContent = zoomed
        ? "Нажмите ещё раз, чтобы уменьшить"
        : "Нажмите на фото, чтобы приблизить";
    });
    lbStage.addEventListener("click", (e) => {
      if (e.target === lbStage) closeLightbox();
    });
    lbBackdrop.addEventListener("click", closeLightbox);
    lbClose.addEventListener("click", closeLightbox);
    if (lbCloseBottom) lbCloseBottom.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", (e) => {
      e.stopPropagation();
      lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length;
      renderLightbox();
    });
    lbNext.addEventListener("click", (e) => {
      e.stopPropagation();
      lbIndex = (lbIndex + 1) % lbImages.length;
      renderLightbox();
    });
  
    document.addEventListener("keydown", (e) => {
      if (!lightboxEl.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lbImages.length > 1) {
        lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length;
        renderLightbox();
      }
      if (e.key === "ArrowRight" && lbImages.length > 1) {
        lbIndex = (lbIndex + 1) % lbImages.length;
        renderLightbox();
      }
    });
  
    if (modalElement) {
      modalElement.addEventListener("hidden.bs.modal", () => {
        closeLightbox();
        document.body.style.overflow = "";
      });
    }
  
    function openProductModal(product) {
      if (!modalBody || !bootstrapModal) return;
  
      const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;
      let activeVariantIndex = 0;
      let activeImageIndex = 0;
      const brandLogoUrl = getBrandLogoUrl(product);
  
      function renderModalContent() {
        const variant = hasVariants ? product.variants[activeVariantIndex] : null;
        const images = getProductImages(product, variant);
        if (!images.length) images.push(product.image || "");
        if (activeImageIndex >= images.length) activeImageIndex = 0;
  
        const activePhoto = images[activeImageIndex];
        const fallbackSub = hasVariants && variant ? variant.name : product.categoryName;
  
        modalBody.innerHTML = `
          <div class="row g-4">
            <div class="col-md-5">
              <div class="product-gallery">
                <div class="product-modal-img-wrap rounded-4 overflow-hidden position-relative">
                  <img src="${activePhoto}" alt="${product.brand}" class="product-modal-photo" title="Нажмите, чтобы увеличить">
                  <button type="button" class="gallery-zoom-btn" id="modalZoomBtn" title="Увеличить фото" aria-label="Увеличить фото">
                    <i class="bi bi-arrows-fullscreen"></i>
                  </button>
                  ${images.length > 1 ? `
                    <button type="button" class="gallery-nav-btn gallery-prev" id="galleryPrevBtn" aria-label="Предыдущее фото">
                      <i class="bi bi-chevron-left"></i>
                    </button>
                    <button type="button" class="gallery-nav-btn gallery-next" id="galleryNextBtn" aria-label="Следующее фото">
                      <i class="bi bi-chevron-right"></i>
                    </button>
                    <div class="gallery-counter">${activeImageIndex + 1} / ${images.length}</div>
                  ` : ""}
                </div>
  
                ${images.length > 1 ? `
                  <div class="product-thumbs">
                    ${images
                      .map(
                        (url, idx) => `
                      <button type="button" class="product-thumb ${idx === activeImageIndex ? "active" : ""}" data-img-index="${idx}" aria-label="Фото ${idx + 1}">
                        <img src="${url}" alt="${product.brand} фото ${idx + 1}">
                      </button>`
                      )
                      .join("")}
                  </div>
                ` : ""}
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
  
              ${product.category === "oil" ? `
                <div class="alert alert-warning py-2 px-3 mb-3 small">
                  <strong><i class="bi bi-gift me-1"></i> Бесплатная замена масла!</strong><br>
                  При покупке масла у нас замена бесплатно. Уточняйте условия по телефону — действует не на всю продукцию.
                </div>
              ` : ""}
  
              <a href="tel:+79914114039" class="btn btn-brand-red w-100">
                <i class="bi bi-telephone me-1"></i> Уточнить наличие: +7 (991) 411-40-39
              </a>
            </div>
          </div>
  
          ${hasVariants ? `
            <hr class="my-4">
            <div class="small fw-semibold text-muted mb-2">Выберите линейку (фото и характеристики обновятся):</div>
            <div class="brand-switcher">
              ${product.variants
                .map(
                  (v, idx) => `
                <button type="button" class="brand-switch-btn ${idx === activeVariantIndex ? "active" : ""}" data-index="${idx}">
                  <span class="brand-switch-name">${v.name}</span>
                  <span class="brand-switch-country">${v.type}</span>
                </button>`
                )
                .join("")}
            </div>
          ` : ""}
        `;
  
        const modalPhoto = modalBody.querySelector(".product-modal-photo");
        attachModalPhotoFallback(modalPhoto, product.brand, fallbackSub, brandLogoUrl);
  
        const openZoom = () => {
          openLightbox(images, activeImageIndex, product.brand, fallbackSub, brandLogoUrl);
        };
  
        if (modalPhoto) modalPhoto.addEventListener("click", openZoom);
        const zoomBtn = modalBody.querySelector("#modalZoomBtn");
        if (zoomBtn) zoomBtn.addEventListener("click", openZoom);
  
        const prevBtn = modalBody.querySelector("#galleryPrevBtn");
        const nextBtn = modalBody.querySelector("#galleryNextBtn");
        if (prevBtn) {
          prevBtn.addEventListener("click", () => {
            activeImageIndex = (activeImageIndex - 1 + images.length) % images.length;
            renderModalContent();
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener("click", () => {
            activeImageIndex = (activeImageIndex + 1) % images.length;
            renderModalContent();
          });
        }
  
        modalBody.querySelectorAll(".product-thumb").forEach((thumb) => {
          thumb.addEventListener("click", () => {
            activeImageIndex = Number(thumb.dataset.imgIndex);
            renderModalContent();
          });
        });
  
        modalBody.querySelectorAll(".product-thumb img").forEach((tImg) => {
          tImg.addEventListener("error", () => {
            if (tImg.dataset.thumbFallback === "1") return;
            tImg.dataset.thumbFallback = "1";
            tImg.src = brandLogoUrl || getTextFallbackLogo(product.brand, fallbackSub);
          });
        });
  
        if (hasVariants) {
          modalBody.querySelectorAll(".brand-switch-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
              activeVariantIndex = Number(btn.dataset.index);
              activeImageIndex = 0;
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
        const query = currentSearch.trim();
        const isSearching = query.length > 0;
  
        const filtered = ALL_PRODUCTS_SAFE.filter(
          (item) => item.category === currentCategory && itemMatchesSearch(item, query)
        );
  
        const globalMatches = isSearching
          ? ALL_PRODUCTS_SAFE.filter((item) => itemMatchesSearch(item, query))
          : [];
  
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
                `По запросу «${query}» в разделе «${CATEGORY_LABELS[currentCategory]}» ничего нет, но есть совпадения в других разделах.`;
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
              emptyStateText.textContent = `По запросу «${query}» ничего не найдено. Проверьте написание или позвоните нам.`;
            }
            if (otherHint) otherHint.classList.add("d-none");
          }
  
          if (typeof AOS !== "undefined") AOS.refresh();
          return;
        }
  
        if (emptyState) emptyState.classList.add("d-none");
  
        grid.innerHTML = filtered
          .map((item) => {
            const logoUrl =
              getBrandLogoUrl(item) || getTextFallbackLogo(item.brand, item.categoryName);
  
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
          const logoUrl =
            getBrandLogoUrl(item) || getTextFallbackLogo(item.brand, item.categoryName);
  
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
  
      if (prevBtn)
        prevBtn.addEventListener("click", () =>
          slider.scrollBy({ left: -scrollAmount(), behavior: "smooth" })
        );
      if (nextBtn)
        nextBtn.addEventListener("click", () =>
          slider.scrollBy({ left: scrollAmount(), behavior: "smooth" })
        );
    }
  });